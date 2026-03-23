"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { transactions } from "@/lib/mock-data";
import MCPAppFrame from "@/components/mcp-app/MCPAppFrame";
import Link from "next/link";

export default function StaticUXPage() {
  // Share transaction data with the agent
  useCopilotReadable({
    description: "Available banking transactions for review",
    value: transactions,
  });

  // Action: Surface CashFlowForecast as a pre-built MCP App
  useCopilotAction({
    name: "show_cashflow_forecast",
    description:
      "Show the CashFlowForecast visualization. This is a pre-built capability delivered as a sandboxed MCP App — the agent does not compose it, it surfaces it whole. Use when the user asks about cash flow, forecasting, or projections.",
    parameters: [],
    render: ({ status }) => {
      if (status === "complete") {
        return (
          <MCPAppFrame
            url="/mcp-apps/cashflow-forecast.html"
            title="Cash Flow Forecast — MCP App (Stitch-generated)"
            height={400}
          />
        );
      }
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Loading forecast...
          </div>
        );
      }
      return <></>;
    },
    handler: async () => {
      return "CashFlowForecast displayed. This is a pre-built capability — the agent surfaces it whole, it does not compose it from parts.";
    },
  });

  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-400 text-sm">Act 2: The UX Spectrum</span>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">Pre-built</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-violet-50 text-violet-600 font-medium uppercase tracking-wide">
          Act 2 · Pre-built
        </span>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            The Agent Routes, Not Composes
          </h2>
          <p className="text-sm text-slate-600">
            The CFO asks about cash flow projections. The agent doesn&apos;t build
            anything — it surfaces a pre-built CashFlowForecast capability, delivered
            whole as a sandboxed MCP App. This is the lowest-trust, highest-control
            point on the spectrum: the output is predetermined, the agent just decides
            when to show it.
          </p>
        </div>

        {/* Static preview of the MCP App */}
        <MCPAppFrame
          url="/mcp-apps/cashflow-forecast.html"
          title="Cash Flow Forecast — MCP App (Stitch-generated)"
          height={400}
        />

        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500">
            Try it: Ask the copilot &quot;What does our cash flow look like?&quot; — the
            agent will surface this same capability. Compare this with the Composed and
            Generated demos to see the spectrum.
          </p>
        </div>

        <div className="flex justify-between pt-2">
          <Link href="/foundation" className="text-sm text-slate-500 hover:text-blue-600 transition">
            ← Act 1: Foundation
          </Link>
          <Link href="/dynamic-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Next: Composed UX →
          </Link>
        </div>
      </div>

      <CopilotPopup
        labels={{
          title: "Banking Agent",
          initial: "Ask about cash flow or forecasting — I'll surface the right capability.",
        }}
        clickOutsideToClose={false}
      />
    </div>
  );
}
