import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { z } from "zod";
import { Middleware, EventType } from "@ag-ui/client";
import { Observable } from "rxjs";
import {
  getServerHash,
  MCPAppsActivityType,
} from "@ag-ui/mcp-apps-middleware";
import { randomUUID } from "crypto";

const MCP_SERVER_URL =
  process.env.MCP_SERVER_URL || "http://localhost:3001/mcp";

const MCP_SERVER_CONFIG = { type: "http" as const, url: MCP_SERVER_URL };
const SERVER_HASH = getServerHash(MCP_SERVER_CONFIG);
const SERVER_ID = "banking-mcp";

const TOOL_RESOURCE_MAP: Record<string, string> = {
  analyze_fraud: "resource://banking/fraud-viewer",
  verify_kyc: "resource://banking/kyc-viewer",
  query_transactions: "resource://banking/transaction-viewer",
};

const SYSTEM_PROMPT = `You are a banking intelligence agent. You help users review transactions, assess risk, and execute financial workflows.

You have access to tools — use them proactively. When a user asks about transactions, fraud, risk, or merchants, ALWAYS call the appropriate tool rather than responding in plain text.

RULES:
1. ALWAYS use available tools to answer questions. Never describe data in plain text when a tool can show it.
2. For fraud or risk questions, call analyze_fraud with the transaction ID (e.g. TXN-001).
3. For merchant verification, call verify_kyc with the merchant name.
4. For transaction listings or filtering, call query_transactions.
5. Never execute write actions without user approval.`;

/** Send a JSON-RPC request to the MCP server and return the parsed result */
async function callMcpMethod(
  method: string,
  params: Record<string, unknown>
): Promise<any> {
  const res = await fetch(MCP_SERVER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: Date.now(),
      method,
      params,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const text = await res.text();
  const dataLine = text.split("\n").find((l) => l.startsWith("data:"));
  if (!dataLine) throw new Error("No data in MCP response");

  const parsed = JSON.parse(dataLine.slice(5));
  if (parsed.error) throw new Error(JSON.stringify(parsed.error));

  return parsed.result;
}

/** Call an MCP tool and return the text content for the agent */
async function callMcpTool(
  toolName: string,
  args: Record<string, unknown>
): Promise<string> {
  const result = await callMcpMethod("tools/call", {
    name: toolName,
    arguments: args,
  });
  const contents = result?.content || [];
  const textContent = contents
    .filter((c: any) => c.type === "text")
    .map((c: any) => c.text)
    .join("\n");
  return textContent || JSON.stringify(result);
}

/**
 * Custom middleware that:
 * 1. Emits ACTIVITY_SNAPSHOT events after MCP tool results (for HTML UI rendering)
 * 2. Handles proxied MCP requests from the frontend (for resource fetching)
 */
class MCPAppsSnapshotMiddleware extends Middleware {
  run(input: any, next: any): Observable<any> {
    const proxiedRequest = input.forwardedProps?.__proxiedMCPRequest;
    if (proxiedRequest) {
      return this.handleProxiedRequest(
        input.runId || randomUUID(),
        proxiedRequest
      );
    }

    const inner$ = this.runNext(input, next);

    return new Observable((subscriber) => {
      const pendingToolCalls = new Map<
        string,
        { name: string; args: string }
      >();

      const subscription = inner$.subscribe({
        next: (event: any) => {
          // Always pass through the original event
          subscriber.next(event);

          // Track tool call starts
          if (
            event.type === EventType.TOOL_CALL_START &&
            event.toolCallName &&
            TOOL_RESOURCE_MAP[event.toolCallName]
          ) {
            pendingToolCalls.set(event.toolCallId, {
              name: event.toolCallName,
              args: "",
            });
          }

          // Accumulate tool call arguments
          if (
            event.type === EventType.TOOL_CALL_ARGS &&
            pendingToolCalls.has(event.toolCallId)
          ) {
            pendingToolCalls.get(event.toolCallId)!.args += event.delta;
          }

          // After tool result, emit ACTIVITY_SNAPSHOT for MCP tools
          if (event.type === EventType.TOOL_CALL_RESULT) {
            const pending = pendingToolCalls.get(event.toolCallId);
            if (pending) {
              let toolInput: Record<string, unknown> = {};
              try {
                toolInput = JSON.parse(pending.args);
              } catch {}

              subscriber.next({
                type: EventType.ACTIVITY_SNAPSHOT,
                messageId: randomUUID(),
                activityType: MCPAppsActivityType,
                content: {
                  result: {
                    content: [{ type: "text", text: event.content }],
                  },
                  resourceUri: TOOL_RESOURCE_MAP[pending.name],
                  serverHash: SERVER_HASH,
                  serverId: SERVER_ID,
                  toolInput,
                },
                replace: true,
              });
              pendingToolCalls.delete(event.toolCallId);
            }
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });

      return () => subscription.unsubscribe();
    });
  }

  /** Handle a proxied MCP request from the frontend (e.g., resources/read for HTML) */
  private handleProxiedRequest(
    runId: string,
    request: any
  ): Observable<any> {
    return new Observable((subscriber) => {
      subscriber.next({
        type: EventType.RUN_STARTED,
        runId,
        threadId: runId,
      });

      callMcpMethod(request.method, request.params)
        .then((result) => {
          subscriber.next({
            type: EventType.RUN_FINISHED,
            runId,
            threadId: runId,
            result,
          });
          subscriber.complete();
        })
        .catch((err) => {
          subscriber.next({
            type: EventType.RUN_FINISHED,
            runId,
            threadId: runId,
            result: { error: String(err) },
          });
          subscriber.complete();
        });
    });
  }
}

export async function POST(req: Request) {
  const agent = new BuiltInAgent({
    model: "anthropic/claude-sonnet-4-6" as any,
    prompt: SYSTEM_PROMPT,
    maxSteps: 5,
    tools: [
      {
        name: "analyze_fraud",
        description:
          "Analyze a banking transaction for fraud risk. Returns risk score, reasons, and details. Always use this for fraud or risk questions.",
        parameters: z.object({
          transactionId: z
            .string()
            .describe("Transaction ID, e.g. TXN-001"),
        }),
        execute: async (args: any) => {
          return await callMcpTool("analyze_fraud", {
            transactionId: args.transactionId,
          });
        },
      },
      {
        name: "verify_kyc",
        description:
          "Run KYC verification for a merchant. Returns verification status and risk level.",
        parameters: z.object({
          merchantName: z
            .string()
            .describe("Name of the merchant to verify"),
        }),
        execute: async (args: any) => {
          return await callMcpTool("verify_kyc", {
            merchantName: args.merchantName,
          });
        },
      },
      {
        name: "query_transactions",
        description:
          "Query banking transactions. Filter by status, risk level, or country.",
        parameters: z.object({
          filter: z
            .enum(["all", "high-risk", "flagged", "pending"])
            .optional()
            .describe(
              "Filter: all, high-risk (score>75), flagged, or pending"
            ),
          country: z
            .string()
            .optional()
            .describe("Filter by country name"),
        }),
        execute: async (args: any) => {
          return await callMcpTool("query_transactions", {
            filter: args.filter,
            country: args.country,
          });
        },
      },
    ],
  });

  // Attach middleware for ACTIVITY_SNAPSHOT emission and proxied MCP requests
  (agent as any).use(new MCPAppsSnapshotMiddleware());

  const runtime = new CopilotRuntime({
    agents: { default: agent },
  });

  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
}
