"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState, useEffect } from "react";
import { transactions } from "@/lib/mock-data";
import { McpViewerFrame } from "@/components/mcp-viewer-frame";
import Link from "next/link";

export default function MCPAppsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useCopilotReadable({
    description:
      "Available transaction IDs for MCP tool calls. Use these IDs with analyze_fraud.",
    value: transactions.map((t) => ({
      id: t.id,
      merchant: t.merchant,
      amount: t.amount,
      riskScore: t.riskScore,
    })),
  });

  // Frontend actions with handlers that call MCP server via proxy,
  // and render functions that show interactive HTML viewers inline in chat
  async function callMcpTool(name: string, args: Record<string, unknown>) {
    const res = await fetch("/api/mcp-tool", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, arguments: args }),
    });
    return await res.text();
  }

  useCopilotAction({
    name: "analyze_fraud",
    description:
      "Analyze a banking transaction for fraud risk. Returns risk score, reasons, and details. Always use this for fraud or risk questions.",
    parameters: [
      {
        name: "transactionId",
        type: "string",
        description: "Transaction ID, e.g. TXN-001",
        required: true,
      },
    ],
    handler: async ({ transactionId }) => {
      return await callMcpTool("analyze_fraud", { transactionId });
    },
    render: ({ args, status, result }: any) => {
      if (status === "complete" && result) {
        return (
          <McpViewerFrame
            resourceUri="resource://banking/fraud-viewer"
            toolResult={typeof result === "string" ? result : JSON.stringify(result)}
            toolInput={args}
          />
        );
      }
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-slate-500 p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            Analyzing fraud risk
            {args?.transactionId ? ` for ${args.transactionId}` : ""}...
          </div>
        );
      }
      return <></>;
    },
  });

  useCopilotAction({
    name: "verify_kyc",
    description:
      "Run KYC verification for a merchant. Returns verification status and risk level.",
    parameters: [
      {
        name: "merchantName",
        type: "string",
        description: "Name of the merchant to verify",
        required: true,
      },
    ],
    handler: async ({ merchantName }) => {
      return await callMcpTool("verify_kyc", { merchantName });
    },
    render: ({ args, status, result }: any) => {
      if (status === "complete" && result) {
        return (
          <McpViewerFrame
            resourceUri="resource://banking/kyc-viewer"
            toolResult={typeof result === "string" ? result : JSON.stringify(result)}
            toolInput={args}
          />
        );
      }
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-slate-500 p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Verifying {args?.merchantName || "merchant"}...
          </div>
        );
      }
      return <></>;
    },
  });

  useCopilotAction({
    name: "query_transactions",
    description:
      "Query banking transactions. Filter by status, risk level, or country.",
    parameters: [
      {
        name: "filter",
        type: "string",
        description: "Filter: all, high-risk, flagged, or pending",
        required: false,
      },
      {
        name: "country",
        type: "string",
        description: "Filter by country name",
        required: false,
      },
    ],
    handler: async ({ filter, country }) => {
      return await callMcpTool("query_transactions", { filter, country });
    },
    render: ({ args, status, result }: any) => {
      if (status === "complete" && result) {
        return (
          <McpViewerFrame
            resourceUri="resource://banking/transaction-viewer"
            toolResult={typeof result === "string" ? result : JSON.stringify(result)}
            toolInput={args}
          />
        );
      }
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-slate-500 p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Querying transactions...
          </div>
        );
      }
      return <></>;
    },
  });

  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-400 text-sm">Act 3: Interop</span>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">Inbound</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-teal-50 text-teal-600 font-medium uppercase tracking-wide">
          Act 3 · Inbound
        </span>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Consuming External Capabilities
          </h2>
          <p className="text-sm text-slate-600">
            The agent reaches beyond the bank. It connects to a real MCP
            server over Streamable HTTP, discovers tools automatically, and
            renders their interactive UI inline in the chat. Fraud analysis,
            KYC verification, transaction queries — all consumed as external
            capabilities without custom integration code.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-teal-600 mb-1">
              Fraud Analysis
            </div>
            <p className="text-xs text-teal-700 mb-2">
              MCP tool analyzes transaction risk and renders an interactive
              fraud report inline.
            </p>
            <p className="text-xs text-teal-500 italic">
              Try: &quot;Analyze TXN-001 for fraud&quot;
            </p>
          </div>
          <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-cyan-600 mb-1">
              KYC Verification
            </div>
            <p className="text-xs text-cyan-700 mb-2">
              Verify merchant identity through the MCP KYC tool with
              interactive results.
            </p>
            <p className="text-xs text-cyan-500 italic">
              Try: &quot;Verify Offshore Holdings Ltd&quot;
            </p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-sky-600 mb-1">
              Transaction Query
            </div>
            <p className="text-xs text-sky-700 mb-2">
              Query and filter transactions with results displayed in an
              interactive table.
            </p>
            <p className="text-xs text-sky-500 italic">
              Try: &quot;Show all high-risk transactions&quot;
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500 mb-3">
            Architecture
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 flex-wrap">
            <div className="px-3 py-1.5 bg-white rounded border border-slate-200 font-medium">
              CopilotPopup + useCopilotAction
            </div>
            <span className="text-slate-400">&rarr;</span>
            <div className="px-3 py-1.5 bg-white rounded border border-slate-200 font-medium">
              Frontend Handler → /api/mcp-tool
            </div>
            <span className="text-slate-400">&rarr;</span>
            <div className="px-3 py-1.5 bg-teal-50 rounded border border-teal-200 font-medium text-teal-700">
              MCP Server (Streamable HTTP)
            </div>
            <span className="text-slate-400">&rarr;</span>
            <div className="px-3 py-1.5 bg-white rounded border border-slate-200 font-medium">
              HTML Resource → Sandboxed Iframe
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Frontend actions call MCP tools via a proxy API. The render
            function fetches the MCP server&apos;s HTML resource and displays it
            in a sandboxed iframe inline in the chat, receiving data via
            postMessage.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center h-32 text-center">
          <div className="text-4xl mb-3 text-slate-300">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-600 mb-1">
            Open the chat to get started
          </h3>
          <p className="text-sm text-slate-500 max-w-md">
            Ask about fraud analysis, KYC verification, or transaction
            queries. The agent will call MCP tools and render interactive
            results.
          </p>
        </div>

        <div className="flex justify-between pt-2">
          <Link href="/existing-screens" className="text-sm text-slate-500 hover:text-blue-600 transition">
            ← Act 2: Existing Screens
          </Link>
          <Link href="/third-party" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Next: Outbound Interop →
          </Link>
        </div>
      </div>

      {mounted && (
        <CopilotPopup
          labels={{
            title: "MCP Apps Agent",
            initial:
              'I connect to a real MCP server for banking operations. Try: "Analyze TXN-003 for fraud" or "Show all high-risk transactions"',
          }}
          clickOutsideToClose={false}
        />
      )}
    </div>
  );
}
