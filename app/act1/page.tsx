"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState, useRef } from "react";
import { transactions } from "@/lib/mock-data";
import A2UIRenderer, { A2UISpec } from "@/lib/a2ui-renderer";
import MCPAppFrame from "@/components/mcp-app/MCPAppFrame";
import InterruptPanel from "@/components/catalog/InterruptPanel";
import Link from "next/link";

export default function Act1Page() {
  const [renderedSpecs, setRenderedSpecs] = useState<A2UISpec[]>([]);
  const [reports, setReports] = useState<{ title: string; html: string }[]>([]);
  const chartConfigRef = useRef<string>("");

  // Share transaction data with the agent
  useCopilotReadable({
    description: "Available banking transactions for review",
    value: transactions,
  });

  // Action: Agent assembles UI from A2UI spec
  useCopilotAction({
    name: "render_transaction_view",
    description:
      "Render a transaction review UI composed of catalog components. Use this whenever the user asks about transactions, risk, or summaries.",
    parameters: [
      {
        name: "a2ui_spec",
        type: "object",
        description: `A2UI spec with a "components" array. Each component has "type" (one of: transaction-list, risk-metric-card, cfo-summary-card, audit-trail, data-table, stat-card) and "props" object. For transaction-list, props should include "title" and "transactions" (array of transaction objects with fields: id, date, amount, merchant, category, riskScore, flagged, status, country, reviewedBy). For risk-metric-card, props include "title", "value", "subtitle", "variant" (default|danger|warning|success), "trend" (up|down|neutral). For cfo-summary-card, props include "summary", "highlights" (string array), "totalExposure" (number), "recommendation". For stat-card, props include "label", "value", "description".`,
        required: true,
      },
    ],
    render: ({ args, status }) => {
      const spec = args.a2ui_spec as unknown as A2UISpec;
      if (status === "complete" && spec) {
        return <A2UIRenderer spec={spec} />;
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
      const spec = a2ui_spec as unknown as A2UISpec;
      setRenderedSpecs((prev) => [...prev, spec]);
      return "Transaction view rendered successfully.";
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

  // Action: Generate a dynamic report — agent writes HTML, rendered live in iframe
  useCopilotAction({
    name: "generate_report",
    description:
      "Generate a dynamic HTML report and render it live in a sandboxed iframe. Write a complete, self-contained HTML document with inline CSS. Use a dark theme (background: #0f172a, text: #e2e8f0) matching the banking app style. Include styled tables, metrics, headers, and summaries. Use this when the user asks for reports, summaries, compliance documents, or any formatted output that benefits from rich layout. You have full creative control over the HTML structure.",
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
      // Save to file for persistent access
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
          <h1 className="text-lg font-semibold">Act 1 — Agent is the App</h1>
        </div>
        <span className="text-xs text-slate-500 bg-blue-50 px-2 py-1 rounded">
          A2UI + MCP + AG-UI Interrupt
        </span>
      </div>

      <div className="flex-1 p-6 space-y-6">
        {renderedSpecs.length === 0 && reports.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-4xl mb-3 text-slate-300">{"{ }"}</div>
            <h2 className="text-lg font-medium text-slate-600 mb-1">
              No screens pre-built
            </h2>
            <p className="text-sm text-slate-500 max-w-md">
              Type an intent in the chat — the agent will assemble the exact UI
              you need from the component catalog at runtime.
            </p>
            <p className="text-xs text-slate-400 mt-3">
              Try: &quot;Show me the high-risk transactions from this week with a CFO summary.&quot;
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
      </div>

      <CopilotPopup
        labels={{
          title: "Banking Agent",
          initial: "What would you like to review? Try: \"Show me high-risk transactions with a CFO summary.\"",
        }}
        clickOutsideToClose={false}
      />
    </div>
  );
}
