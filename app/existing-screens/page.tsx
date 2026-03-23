"use client";

import { useState, useCallback } from "react";
import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import Link from "next/link";
import { transactions } from "@/lib/mock-data";
import { captureScreenContext } from "@/lib/webmcp-context";
import LegacyDashboard from "@/components/dashboard/LegacyDashboard";
import InterruptPanel from "@/components/catalog/InterruptPanel";
import WebMCPBridge from "@/components/webmcp/WebMCPBridge";

export default function ExistingScreensPage() {
  const [filters, setFilters] = useState({ status: "all", minAmount: "" });
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [formValues, setFormValues] = useState({ recipient: "", amount: "", note: "" });
  const [auditLog, setAuditLog] = useState<string[]>([]);

  const handleFilterChange = useCallback((field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleRowSelect = useCallback((id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleFormChange = useCallback((field: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSelectRows = useCallback((ids: string[]) => {
    setSelectedRows(new Set(ids));
  }, []);

  // WebMCP: expose live screen state to the agent
  const screenContext = captureScreenContext(transactions, filters, selectedRows, formValues);
  useCopilotReadable({
    description: "Current dashboard screen state (visible transactions, active filters, selected rows, form values)",
    value: screenContext,
  });

  // Frontend tool: apply filter
  useCopilotAction({
    name: "applyFilter",
    description: "Apply a filter to the dashboard. Fields: 'status' (all|pending|approved|under_review|declined) or 'minAmount' (number).",
    parameters: [
      { name: "field", type: "string", description: "Filter field name: 'status' or 'minAmount'", required: true },
      { name: "value", type: "string", description: "Filter value", required: true },
    ],
    handler: async ({ field, value }) => {
      handleFilterChange(field, value);
      return `Filter applied: ${field} = ${value}`;
    },
  });

  // Frontend tool: select rows
  useCopilotAction({
    name: "selectRows",
    description: "Select specific transaction rows by their IDs.",
    parameters: [
      { name: "ids", type: "string", description: "Comma-separated transaction IDs (e.g. 'TXN-001,TXN-003')", required: true },
    ],
    handler: async ({ ids }) => {
      const idList = ids.split(",").map((s: string) => s.trim());
      setSelectedRows(new Set(idList));
      return `Selected rows: ${idList.join(", ")}`;
    },
  });

  // Frontend tool: fill form
  useCopilotAction({
    name: "fillForm",
    description: "Fill a field in the Quick Action Form. Fields: 'recipient', 'amount', 'note'.",
    parameters: [
      { name: "fieldId", type: "string", description: "Form field: 'recipient', 'amount', or 'note'", required: true },
      { name: "value", type: "string", description: "Value to set", required: true },
    ],
    handler: async ({ fieldId, value }) => {
      handleFormChange(fieldId, value);
      return `Form field ${fieldId} set to "${value}"`;
    },
  });

  // Frontend tool: submit action — goes through interrupt
  useCopilotAction({
    name: "submitAction",
    description: "Execute a workflow action. This is a WRITE action requiring user approval. Use after selecting rows and filling the form.",
    parameters: [
      { name: "actionId", type: "string", description: "Action to perform: 'flag_review', 'send_report', 'escalate'", required: true },
      { name: "summary", type: "string", description: "Summary of what will be done", required: true },
    ],
    renderAndWaitForResponse: ({ args, respond }) => {
      const steps = [
        { action: `Execute: ${args.actionId || "..."}`, detail: args.summary || "..." },
        { action: "Update transaction status", detail: `For ${selectedRows.size} selected transactions` },
        { action: "Create audit log entry", detail: "Full trail recorded" },
      ];
      return (
        <InterruptPanel
          title="Copilot Action Requires Approval"
          description="The copilot wants to execute the following workflow on the live dashboard."
          steps={steps}
          onApprove={() => respond?.("APPROVED")}
          onReject={() => respond?.("REJECTED")}
        />
      );
    },
  });

  return (
    <CopilotSidebar
      labels={{
        title: "Banking Copilot",
        initial: "I can see your dashboard. Ask me anything — e.g. \"Select all high-risk transactions and send a report to the CFO.\"",
      }}
      clickOutsideToClose={false}
    >
      <div className="flex flex-col flex-1">
        <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400 text-sm">Act 2: The UX Spectrum</span>
            <span className="text-slate-300">/</span>
            <h1 className="text-lg font-semibold">Existing Screens</h1>
          </div>
          <span className="text-[10px] px-2 py-1 rounded bg-amber-50 text-amber-600 font-medium uppercase tracking-wide">
            Act 2 · Existing Screens
          </span>
        </div>

        <div className="flex-1 p-6 space-y-6">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-slate-800 mb-2">
              The Agent Meets the UI Where It Is
            </h2>
            <p className="text-sm text-slate-600">
              Not everything gets rebuilt. The existing transaction dashboard stays
              exactly as-is — the agent reads its live context via WebMCP and compresses
              multi-step workflows (filter, select, act) into a single conversational
              turn. This is how agents add value to screens that already exist.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-amber-600 mb-1">
                Filter + Select
              </div>
              <p className="text-xs text-amber-500 italic">
                &quot;Show me only pending transactions and select the high-risk ones&quot;
              </p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-amber-600 mb-1">
                Multi-step Workflow
              </div>
              <p className="text-xs text-amber-500 italic">
                &quot;Select all high-risk transactions and send a report to the CFO&quot;
              </p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-amber-600 mb-1">
                Form Fill
              </div>
              <p className="text-xs text-amber-500 italic">
                &quot;Fill the form to escalate TXN-001 to compliance with a note&quot;
              </p>
            </div>
          </div>

          <WebMCPBridge
            screenContext={screenContext}
            onFilterChange={handleFilterChange}
            onSelectRows={handleSelectRows}
            onFormChange={handleFormChange}
            transactions={transactions}
          />
          <LegacyDashboard
            transactions={transactions}
            filters={filters}
            selectedRows={selectedRows}
            onFilterChange={handleFilterChange}
            onRowSelect={handleRowSelect}
            formValues={formValues}
            onFormChange={handleFormChange}
          />

          {auditLog.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-700 mb-2">Audit Trail</h3>
              <div className="space-y-1">
                {auditLog.map((entry, i) => (
                  <div key={i} className="text-xs text-slate-600 font-mono bg-slate-50 px-3 py-1.5 rounded">
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <Link href="/generative-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
              ← Generated
            </Link>
            <Link href="/mcp-apps" className="text-sm text-slate-500 hover:text-blue-600 transition">
              Next: Act 3 — Inbound Interop →
            </Link>
          </div>
        </div>
      </div>
    </CopilotSidebar>
  );
}
