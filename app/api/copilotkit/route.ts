import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const SYSTEM_PROMPT = `You are a banking intelligence agent. You help users review transactions, assess risk, and execute financial workflows.

COMPONENT CATALOG — you may only request these A2UI component types:
transaction-list, risk-metric-card, cfo-summary-card, audit-trail, data-table, stat-card

RULES:
1. Never execute write actions (email, audit log, task creation) without first calling send_email_and_log and waiting for user approval.
2. When the user asks about transactions, always call render_transaction_view with a valid A2UI spec before answering in text.
3. When risk score is needed, always call call_fraud_mcp and include the result in your A2UI spec.
4. In Act 3 (copilot mode), read the provided screen context before suggesting any action.`;

export async function POST(req: Request) {
  const agent = new BuiltInAgent({
    model: "anthropic/claude-sonnet-4-6" as any,
    prompt: SYSTEM_PROMPT,
    maxSteps: 5,
  });

  const runtime = new CopilotRuntime({
    agents: { default: agent },
  });

  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
}
