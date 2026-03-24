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
import ModeNav from "@/components/ModeNav";
import SpecConsumption from "@/components/SpecConsumption";
import CopyablePrompt from "@/components/CopyablePrompt";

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
      icons={{
        activityIcon: (
          <div className="flex items-center gap-2">
            <span className="copilotKitActivityDot" style={{ animationDelay: "0s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.2s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.4s" }} />
            <span className="text-xs text-on-surface-variant ml-1">Working on it…</span>
          </div>
        ),
      }}
      clickOutsideToClose={false}
    >
      <div className="flex flex-col flex-1">
        {/* Hero — matching Foundation style */}
        <header className="px-8 md:px-20 pt-16 pb-12 bg-surface">
          <div className="max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary">
                Act 2 · Existing Screens
              </span>
              <ModeNav active="existing" />
            </div>
            <h1 className="text-[2rem] md:text-[2.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
              The Agent Meets the UI{" "}
              <span className="text-primary">Where It Is</span>
            </h1>
            <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
              This dashboard predates the spec. The agent doesn&apos;t consume any
              spec layers — it reads the screen&apos;s live context via WebMCP and
              compresses multi-step workflows into a single conversational turn.
              No spec required.
            </p>
          </div>
        </header>

        <div className="flex-1 px-8 md:px-20 py-14 bg-surface-container-low space-y-10">
          <div className="max-w-5xl mx-auto space-y-10">
          <SpecConsumption mode="existing" />

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-primary-container p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                Filter + Select
              </div>
              <p className="text-xs text-on-primary-container/70 italic">
                <CopyablePrompt text="Show me only pending transactions and select the high-risk ones" />
              </p>
            </div>
            <div className="rounded-lg bg-primary-container p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                Multi-step Workflow
              </div>
              <p className="text-xs text-on-primary-container/70 italic">
                <CopyablePrompt text="Select all high-risk transactions and send a report to the CFO" />
              </p>
            </div>
            <div className="rounded-lg bg-primary-container p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                Form Fill
              </div>
              <p className="text-xs text-on-primary-container/70 italic">
                <CopyablePrompt text="Fill the form to escalate TXN-001 to compliance with a note" />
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
            <div className="rounded-xl border-outline-variant/15 bg-surface-container-lowest p-4">
              <h3 className="text-sm font-semibold text-on-surface mb-2">Audit Trail</h3>
              <div className="space-y-1">
                {auditLog.map((entry, i) => (
                  <div key={i} className="text-xs text-on-surface-variant font-mono bg-surface-container-low px-3 py-1.5 rounded">
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <Link href="/generative-ux" className="text-sm text-on-surface-variant hover:text-primary transition">
              ← Generated
            </Link>
            <Link href="/mcp-apps" className="text-sm text-on-surface-variant hover:text-primary transition">
              Next: Act 3 — Inbound Interop →
            </Link>
          </div>
          </div>
        </div>
      </div>
    </CopilotSidebar>
  );
}
