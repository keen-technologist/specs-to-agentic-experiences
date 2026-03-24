"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import { useCopilotReadable, useCopilotAction, useCopilotChat } from "@copilotkit/react-core";
import { TextMessage, Role } from "@copilotkit/runtime-client-gql";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { transactions } from "@/lib/mock-data";
import { McpViewerFrame } from "@/components/mcp-viewer-frame";
import Link from "next/link";
import CopyablePrompt from "@/components/CopyablePrompt";

interface ActiveViewer {
  id: string;
  label: string;
  resourceUri: string;
  toolResult: string;
  toolInput?: Record<string, unknown>;
}

// Custom event for render callback → page state communication
const VIEWER_EVENT = "mcp-push-viewer";

/**
 * Tiny component rendered inside the chat's render callback.
 * On mount it fires a CustomEvent so the page picks up the viewer data.
 * The ref prevents double-fire from React StrictMode.
 */
function ViewerPusher({ viewer }: { viewer: Omit<ActiveViewer, "id"> }) {
  const pushed = useRef(false);
  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    window.dispatchEvent(new CustomEvent(VIEWER_EVENT, { detail: viewer }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="text-xs text-on-surface-variant p-2">
      Result rendered on main page.
    </div>
  );
}

export default function MCPAppsPage() {
  const { appendMessage } = useCopilotChat();
  const [viewers, setViewers] = useState<ActiveViewer[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const countRef = useRef(0);

  // Listen for viewer push events from ViewerPusher components
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Omit<ActiveViewer, "id">;
      const id = `v-${++countRef.current}`;
      setViewers((prev) => [...prev, { ...detail, id }]);
      setActiveId(id);
    };
    window.addEventListener(VIEWER_EVENT, handler);
    return () => window.removeEventListener(VIEWER_EVENT, handler);
  }, []);

  // Send a message to the agent programmatically (triggered by iframe actions)
  const handleViewerAction = useCallback(
    (message: string) => {
      appendMessage(new TextMessage({ content: message, role: Role.User }));
    },
    [appendMessage]
  );

  // Share transaction context so the agent knows available IDs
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

  // --- Actions ---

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
      try {
        const res = await fetch("/api/mcp-fraud", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ transactionId }),
        });
        const result = await res.json();
        return JSON.stringify(result, null, 2);
      } catch {
        return `Fraud analysis simulated for ${transactionId}. Risk score: 72/100.`;
      }
    },
    render: ({ args, status, result }: any) => {
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-on-surface-variant p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Analyzing fraud risk{args?.transactionId ? ` for ${args.transactionId}` : ""}...
          </div>
        );
      }
      if (status === "complete" && result) {
        return (
          <ViewerPusher
            viewer={{
              label: `Fraud: ${args?.transactionId ?? "?"}`,
              resourceUri: "resource://banking/fraud-viewer",
              toolResult: typeof result === "string" ? result : JSON.stringify(result),
              toolInput: args,
            }}
          />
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
      try {
        const res = await fetch("/api/mcp-kyc", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ merchantName }),
        });
        const result = await res.json();
        return JSON.stringify(result, null, 2);
      } catch {
        return `KYC verification simulated for ${merchantName}. Status: Pending, Risk Level: Medium.`;
      }
    },
    render: ({ args, status, result }: any) => {
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-on-surface-variant p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Verifying {args?.merchantName || "merchant"}...
          </div>
        );
      }
      if (status === "complete" && result) {
        return (
          <ViewerPusher
            viewer={{
              label: `KYC: ${args?.merchantName ?? "?"}`,
              resourceUri: "resource://banking/kyc-viewer",
              toolResult: typeof result === "string" ? result : JSON.stringify(result),
              toolInput: args,
            }}
          />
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
      let results = [...transactions];
      if (filter === "high-risk") results = results.filter((t) => t.riskScore >= 75);
      else if (filter === "flagged") results = results.filter((t) => t.flagged);
      else if (filter === "pending") results = results.filter((t) => t.status === "pending");
      if (country) results = results.filter((t) => t.country.toLowerCase().includes(country.toLowerCase()));
      return JSON.stringify({ count: results.length, transactions: results }, null, 2);
    },
    render: ({ args, status, result }: any) => {
      if (status === "executing" || status === "inProgress") {
        return (
          <div className="flex items-center gap-2 text-xs text-on-surface-variant p-3">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Querying transactions...
          </div>
        );
      }
      if (status === "complete" && result) {
        const filter = args?.filter;
        const country = args?.country;
        return (
          <ViewerPusher
            viewer={{
              label: `Transactions${filter && filter !== "all" ? ` (${filter})` : ""}${country ? ` — ${country}` : ""}`,
              resourceUri: "resource://banking/transaction-viewer",
              toolResult: typeof result === "string" ? result : JSON.stringify(result),
              toolInput: args,
            }}
          />
        );
      }
      return <></>;
    },
  });

  const active = viewers.find((v) => v.id === activeId);

  return (
    <CopilotSidebar
      labels={{
        title: "MCP Apps Agent",
        initial:
          'I connect to a real MCP server for banking operations. Try: "Analyze TXN-003 for fraud" or "Show all high-risk transactions"',
      }}
      icons={{
        activityIcon: (
          <div className="flex items-center gap-2">
            <span className="copilotKitActivityDot" style={{ animationDelay: "0s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.2s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.4s" }} />
            <span className="text-xs text-on-surface-variant ml-1">Calling MCP server…</span>
          </div>
        ),
      }}
      clickOutsideToClose={false}
    >
      <div className="flex flex-col flex-1">
        {/* Hero */}
        <header className="px-8 md:px-20 pt-16 pb-12 bg-surface">
          <div className="max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary">
                Act 3 · Inbound Interop
              </span>
            </div>
            <h1 className="text-[2rem] md:text-[2.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
              The Agent Reaches{" "}
              <span className="text-primary">Beyond the Bank</span>
            </h1>
            <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
              The agent connects to a real MCP server over Streamable HTTP,
              discovers tools automatically, and renders their interactive UI
              on this page. Fraud analysis, KYC verification, transaction
              queries — all consumed as external capabilities via MCP Apps.
              Click buttons inside results to send follow-up requests back to
              the agent.
            </p>
          </div>
        </header>

        <div className="flex-1 px-8 md:px-20 py-14 bg-surface-container-low space-y-10">
          <div className="max-w-5xl mx-auto space-y-10">

            {/* MCP Viewer area */}
            {viewers.length > 0 ? (
              <div>
                {/* Tab bar */}
                {viewers.length > 1 && (
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {viewers.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setActiveId(v.id)}
                        className="text-[11px] px-3 py-1 rounded-full font-medium transition-colors"
                        style={{
                          background: v.id === activeId ? "#003ec7" : "#e8e8ec",
                          color: v.id === activeId ? "#ffffff" : "#434656",
                        }}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Active viewer */}
                {active && (
                  <div className="rounded-2xl overflow-hidden bg-white" style={{ minHeight: 320 }}>
                    <McpViewerFrame
                      key={active.id}
                      resourceUri={active.resourceUri}
                      toolResult={active.toolResult}
                      toolInput={active.toolInput}
                      onAction={handleViewerAction}
                    />
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Capability cards (shown before first result) */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl bg-primary-container p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                      Fraud Analysis
                    </div>
                    <p className="text-xs text-on-primary-container/80 mb-2">
                      MCP tool analyzes transaction risk and renders an interactive
                      fraud report on this page.
                    </p>
                    <p className="text-xs text-on-primary-container/60 italic">
                      Try: <CopyablePrompt text="Analyze TXN-001 for fraud" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-primary-container p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                      KYC Verification
                    </div>
                    <p className="text-xs text-on-primary-container/80 mb-2">
                      Verify merchant identity through the MCP KYC tool with
                      interactive results.
                    </p>
                    <p className="text-xs text-on-primary-container/60 italic">
                      Try: <CopyablePrompt text="Verify Offshore Holdings Ltd" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-primary-container p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-on-primary-container mb-1">
                      Transaction Query
                    </div>
                    <p className="text-xs text-on-primary-container/80 mb-2">
                      Query and filter transactions with results displayed in an
                      interactive table.
                    </p>
                    <p className="text-xs text-on-primary-container/60 italic">
                      Try: <CopyablePrompt text="Show all high-risk transactions" />
                    </p>
                  </div>
                </div>

                {/* Empty state */}
                <div className="flex flex-col items-center justify-center h-32 text-center">
                  <div className="text-4xl mb-3 text-outline-variant">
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
                  <h3 className="text-lg font-medium text-on-surface-variant mb-1">
                    Open the chat to get started
                  </h3>
                  <p className="text-sm text-on-surface-variant max-w-md">
                    Ask about fraud analysis, KYC verification, or transaction
                    queries. Results render here with interactive buttons that
                    talk back to the agent.
                  </p>
                </div>
              </>
            )}

            <div className="flex justify-between pt-2">
              <Link
                href="/existing-screens"
                className="text-sm text-on-surface-variant hover:text-primary transition"
              >
                ← Act 2: Existing Screens
              </Link>
              <Link
                href="/third-party"
                className="text-sm text-on-surface-variant hover:text-primary transition"
              >
                Next: Outbound Interop →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </CopilotSidebar>
  );
}
