"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState, useRef, useEffect } from "react";
import { transactions } from "@/lib/mock-data";
import A2UIRenderer, { A2UISpec } from "@/lib/a2ui-renderer";
import MCPAppFrame from "@/components/mcp-app/MCPAppFrame";
import InterruptPanel from "@/components/catalog/InterruptPanel";
import Link from "next/link";

export default function DynamicUXPage() {
  const [mounted, setMounted] = useState(false);
  const [renderedSpecs, setRenderedSpecs] = useState<A2UISpec[]>([]);
  const [reports, setReports] = useState<{ title: string; html: string }[]>([]);
  const chartConfigRef = useRef<string>("");

  useEffect(() => setMounted(true), []);

  // Share transaction data with the agent
  useCopilotReadable({
    description: "Available banking transactions for review",
    value: transactions,
  });

  // Helper: resolve transaction IDs to real data
  const resolveTransactions = (ids: string) => {
    if (ids === "all") return transactions;
    if (ids === "high-risk") return transactions.filter((t) => t.riskScore >= 75);
    if (ids === "flagged") return transactions.filter((t) => t.flagged);
    if (ids === "pending") return transactions.filter((t) => t.status === "pending");
    const idList = ids.split(",").map((s) => s.trim());
    return transactions.filter((t) => idList.includes(t.id));
  };

  // Action: Agent assembles UI from A2UI spec
  useCopilotAction({
    name: "render_transaction_view",
    description:
      "Render a UI composed of catalog components. Use this whenever the user asks about transactions, risk, summaries, forms, dashboards, or any visual interface.",
    parameters: [
      {
        name: "a2ui_spec",
        type: "string",
        description: `JSON string of an A2UI spec. Must be valid JSON with a "components" array. Each component has "type", "props" object, and optional "children" array for nesting.

Component types: transaction-list, risk-metric-card, cfo-summary-card, audit-trail, data-table, stat-card, text, row, column, list, card, tabs, button, text-field, checkbox, slider, date-time-input, choice-picker, icon, divider, image.

Key props by type:
- transaction-list: title, transaction_ids ("all"|"high-risk"|"flagged"|"pending"|comma-separated IDs). Do NOT pass transactions array.
- risk-metric-card: title, value, subtitle, variant (default|danger|warning|success), trend (up|down|neutral)
- cfo-summary-card: summary, highlights (string[]), totalExposure (number), recommendation
- stat-card: label, value, description
- text: text, variant (h1|h2|h3|h4|h5|caption|body)
- button: label, variant (primary|secondary|outline|ghost)
- text-field: label, placeholder, textFieldType (shortText|longText|number|date)
- choice-picker: label, options (string[])
- slider: label, value, minValue, maxValue
- checkbox: label, value (boolean)
- card: title, variant (elevated|outlined|filled). Use "children" array for nested components.
- tabs: tabItems ([{title, content}])
- row/column: justify, align, gap. Use "children" array for nested components.

Example: {"components":[{"type":"text","props":{"text":"Dashboard","variant":"h2"}},{"type":"stat-card","props":{"label":"Total","value":"12"}}]}`,
        required: true,
      },
    ],
    render: ({ args, status }) => {
      if (status === "complete" && args.a2ui_spec) {
        try {
          const spec: A2UISpec =
            typeof args.a2ui_spec === "string"
              ? JSON.parse(args.a2ui_spec)
              : args.a2ui_spec;
          if (!spec?.components?.length) return <></>;
          // Resolve transaction_ids → real transaction data before rendering
          const resolved: A2UISpec = {
            components: spec.components.map((c) => {
              if (c.type === "transaction-list") {
                const ids = c.props?.transaction_ids || "all";
                return {
                  ...c,
                  props: {
                    ...c.props,
                    transactions: resolveTransactions(ids),
                  },
                };
              }
              return c;
            }),
          };
          return <A2UIRenderer spec={resolved} />;
        } catch {
          return <div className="text-sm text-red-500 p-4">Failed to parse A2UI spec.</div>;
        }
      }
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Assembling interface...
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ a2ui_spec }) => {
      try {
        const spec: A2UISpec =
          typeof a2ui_spec === "string" ? JSON.parse(a2ui_spec) : a2ui_spec;
        setRenderedSpecs((prev) => [...prev, spec]);
      } catch {
        // ignore parse errors
      }
      return "UI rendered successfully.";
    },
  });

  // Action: Call fraud MCP and render iframe
  useCopilotAction({
    name: "call_fraud_mcp",
    description:
      "Call the internal fraud analysis engine via MCP. Returns a risk score and renders the fraud vendor UI in a sandboxed iframe. Use when detailed fraud analysis or risk scoring is needed.",
    parameters: [
      {
        name: "transaction_id",
        type: "string",
        description: "The transaction ID to analyze (e.g. TXN-001)",
        required: true,
      },
    ],
    render: ({ status }) => {
      if (status === "complete") {
        return (
          <MCPAppFrame
            url="/mcp-apps/fraud-viewer.html"
            title="Fraud Analysis Engine — MCP App"
            height={360}
          />
        );
      }
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Calling fraud engine...
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ transaction_id }) => {
      const res = await fetch("/api/mcp-fraud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactionId: transaction_id }),
      });
      const result = await res.json();
      return `Fraud analysis complete. Risk score: ${result.score}/100. Reasons: ${result.reasons.join(", ")}`;
    },
  });

  // Action: Call Chart MCP and render iframe — generic charting tool
  useCopilotAction({
    name: "call_chart_mcp",
    description:
      "Render an interactive Chart.js chart in a sandboxed iframe. The agent provides the chart configuration directly. Use when the user asks for charts, graphs, visualizations, or data breakdowns. Analyze the transaction data yourself to compute the labels and values.",
    parameters: [
      {
        name: "chart_type",
        type: "string",
        description: "Chart.js chart type: 'bar', 'doughnut', 'line', or 'pie'",
        required: true,
      },
      {
        name: "title",
        type: "string",
        description: "Chart title displayed above the chart",
        required: true,
      },
      {
        name: "labels",
        type: "string",
        description: "Comma-separated axis labels (e.g. 'United States,Panama,Nigeria')",
        required: true,
      },
      {
        name: "data",
        type: "string",
        description: "Comma-separated numeric values corresponding to each label (e.g. '7520,78500,28900')",
        required: true,
      },
      {
        name: "dataset_label",
        type: "string",
        description: "Label for the dataset (e.g. 'Transaction Amount ($)')",
        required: true,
      },
    ],
    render: ({ status }) => {
      if (status === "complete" && chartConfigRef.current) {
        return (
          <MCPAppFrame
            url={`/mcp-apps/chart-viewer.html?config=${chartConfigRef.current}`}
            title="Analytics Dashboard — MCP App"
            height={360}
          />
        );
      }
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Generating chart...
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ chart_type, title, labels, data, dataset_label }) => {
      const parsedLabels = labels.split(",").map((s: string) => s.trim());
      const parsedData = data.split(",").map((s: string) => Number(s.trim()));
      const colors = ["#6366f1", "#22c55e", "#eab308", "#ef4444", "#3b82f6", "#f97316", "#8b5cf6", "#ec4899", "#14b8a6", "#f43f5e"];
      const chartConfig = {
        type: chart_type,
        title,
        labels: parsedLabels,
        datasets: [
          {
            label: dataset_label,
            data: parsedData,
            backgroundColor: colors.slice(0, parsedLabels.length),
          },
        ],
      };
      chartConfigRef.current = btoa(JSON.stringify(chartConfig));
      return `Chart rendered: "${title}" — ${chart_type} chart with ${parsedLabels.length} data points`;
    },
  });

  // Action: Call KYC MCP and render iframe
  useCopilotAction({
    name: "call_kyc_mcp",
    description:
      "Call the external KYC verification vendor via MCP. Renders the KYC vendor portal in a sandboxed iframe. Use when merchant identity verification is needed.",
    parameters: [
      {
        name: "merchant_name",
        type: "string",
        description: "The merchant name to verify",
        required: true,
      },
    ],
    render: ({ status }) => {
      if (status === "complete") {
        return (
          <MCPAppFrame
            url="/mcp-apps/kyc-viewer.html"
            title="KYC Verification — External Vendor (Sandboxed)"
            height={360}
          />
        );
      }
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Calling KYC vendor...
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ merchant_name }) => {
      const res = await fetch("/api/mcp-kyc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ merchantName: merchant_name }),
      });
      const result = await res.json();
      return `KYC result: Status=${result.status}, Risk Level=${result.riskLevel}. ${result.details}`;
    },
  });

  // Action: Generate a dynamic report — agent writes full HTML, rendered in iframe
  useCopilotAction({
    name: "generate_report",
    description:
      "Generate a dynamic HTML report and render it live in a sandboxed iframe. Use this ONLY when the user explicitly asks for a report, compliance document, or exportable summary. For transaction views and dashboards, prefer the render_transaction_view action with A2UI catalog components instead.",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Report title shown in the frame header",
        required: true,
      },
      {
        name: "html_code",
        type: "string",
        description: "Complete HTML document with inline <style>. Use dark theme (bg: #0f172a, text: #e2e8f0, cards: #1e293b, borders: #334155). Include tables, metrics, and formatted content.",
        required: true,
      },
    ],
    render: ({ status }) => {
      if (status === "executing") {
        return (
          <div className="animate-pulse text-sm text-slate-500 p-4">
            Generating report...
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ title, html_code }) => {
      const res = await fetch("/api/save-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, html: html_code }),
      });
      const { url } = await res.json();
      setReports((prev) => [...prev, { title, html: html_code }]);
      return `Report generated: "${title}" — saved to ${url}. The user can open it in a new tab or bookmark it.`;
    },
  });

  // Action: Send email + audit log — AG-UI interrupt (renderAndWaitForResponse)
  useCopilotAction({
    name: "send_email_and_log",
    description:
      "Send an email notification and create an audit log entry. This is a WRITE action that requires user approval before execution. Always use this for any consequential actions like sending emails, creating audit entries, or flagging transactions.",
    parameters: [
      {
        name: "email_to",
        type: "string",
        description: "Email recipient",
        required: true,
      },
      {
        name: "email_subject",
        type: "string",
        description: "Email subject line",
        required: true,
      },
      {
        name: "email_body",
        type: "string",
        description: "Email body content",
        required: true,
      },
      {
        name: "audit_action",
        type: "string",
        description: "Audit log action description",
        required: true,
      },
      {
        name: "audit_details",
        type: "string",
        description: "Audit log details",
        required: true,
      },
    ],
    renderAndWaitForResponse: ({ args, respond }) => {
      const steps = [
        {
          action: `Send email to ${args.email_to || "..."}`,
          detail: args.email_subject || "...",
        },
        {
          action: "Create audit log entry",
          detail: args.audit_action || "...",
        },
      ];

      return (
        <InterruptPanel
          title="Agent Requires Approval"
          description="The agent wants to perform the following write actions. Review and approve or reject."
          steps={steps}
          onApprove={() => respond?.("APPROVED")}
          onReject={() => respond?.("REJECTED")}
        />
      );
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
          <h1 className="text-lg font-semibold">Composed</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-blue-50 text-blue-600 font-medium uppercase tracking-wide">
          Act 2 · Composed
        </span>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            The Agent Assembles from Trusted Parts
          </h2>
          <p className="text-sm text-slate-600">
            The CFO asks for a transaction review. No pre-built screen exists for this
            exact request — the agent assembles one from the component catalog.
            Transaction lists, risk cards, charts, summaries — all composed on the fly,
            but only from registered, trusted components. More flexible than pre-built,
            but still governed by the spec.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-blue-600 mb-1">
              A2UI Catalog
            </div>
            <p className="text-xs text-blue-700 mb-2">
              Agent composes UI from trusted catalog components.
            </p>
            <p className="text-xs text-blue-500 italic">
              Try: &quot;Show me the high-risk transactions with a CFO summary&quot;
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-indigo-600 mb-1">
              Generated Report
            </div>
            <p className="text-xs text-indigo-700 mb-2">
              Agent writes full HTML rendered live in a sandboxed iframe.
            </p>
            <p className="text-xs text-indigo-500 italic">
              Try: &quot;Generate an executive risk report for the CFO&quot;
            </p>
          </div>
        </div>

        {renderedSpecs.length === 0 && reports.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="text-4xl mb-3 text-slate-300">{"{ }"}</div>
            <h2 className="text-lg font-medium text-slate-600 mb-1">
              No screens pre-built
            </h2>
            <p className="text-sm text-slate-500 max-w-md">
              Open the chat and try one of the prompts above.
            </p>
          </div>
        )}

        {reports.map((report, i) => (
          <MCPAppFrame
            key={i}
            srcdoc={report.html}
            title={report.title}
            height={480}
          />
        ))}

        <div className="flex justify-between pt-2">
          <Link href="/static-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
            ← Pre-built
          </Link>
          <Link href="/generative-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Next: Generated UX →
          </Link>
        </div>
      </div>

      {mounted && (
        <CopilotPopup
          labels={{
            title: "Banking Agent",
            initial: "What would you like to review? Try: \"Show me high-risk transactions with a CFO summary.\"",
          }}
          clickOutsideToClose={false}
        />
      )}
    </div>
  );
}
