"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { useState, useEffect, useCallback } from "react";
import { transactions } from "@/lib/mock-data";
import A2UIRenderer, { A2UISpec } from "@/lib/a2ui-renderer";
import InterruptPanel from "@/components/catalog/InterruptPanel";
import Link from "next/link";
import ModeNav from "@/components/ModeNav";
import SpecConsumption from "@/components/SpecConsumption";
import CopyablePrompt from "@/components/CopyablePrompt";

type RenderedItem = { spec: A2UISpec; prompt: string };
type PinnedItem = { id: string; spec: A2UISpec; prompt: string };

const PINNED_KEY = "dynamic-ux-pinned";

function loadPinned(): PinnedItem[] {
  try {
    return JSON.parse(localStorage.getItem(PINNED_KEY) || "[]");
  } catch {
    return [];
  }
}

function savePinned(items: PinnedItem[]) {
  localStorage.setItem(PINNED_KEY, JSON.stringify(items));
}

export default function DynamicUXPage() {
  const [renderedItems, setRenderedItems] = useState<RenderedItem[]>([]);
  const [pinned, setPinned] = useState<PinnedItem[]>([]);
  const [activePinnedId, setActivePinnedId] = useState<string | null>(null);
  useEffect(() => {
    const loaded = loadPinned();
    setPinned(loaded);
    if (loaded.length > 0) setActivePinnedId(loaded[0].id);
  }, []);

  const pinItem = useCallback((item: Omit<PinnedItem, "id">) => {
    setPinned((prev) => {
      const next = [...prev, { ...item, id: crypto.randomUUID() }];
      savePinned(next);
      return next;
    });
  }, []);

  const unpinItem = useCallback((id: string) => {
    setPinned((prev) => {
      const next = prev.filter((p) => p.id !== id);
      savePinned(next);
      return next;
    });
  }, []);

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

  // Helper: resolve transaction_ids in all components (recursively)
  const resolveSpec = (spec: A2UISpec): A2UISpec => {
    const resolveComponents = (components: A2UISpec["components"]): A2UISpec["components"] =>
      components.map((c) => {
        const resolved = c.type === "transaction-list"
          ? { ...c, props: { ...c.props, transactions: resolveTransactions(c.props?.transaction_ids || "all") } }
          : c;
        if (resolved.children?.length) {
          return { ...resolved, children: resolveComponents(resolved.children) };
        }
        return resolved;
      });
    return { components: resolveComponents(spec.components) };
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
- data-table: title, columns (string[]), rows (Record<string, string|number>[])
- text: text, variant (h1|h2|h3|h4|h5|caption|body)
- button: label, variant (primary|secondary|outline|ghost)
- text-field: label, placeholder, textFieldType (shortText|longText|number|date)
- choice-picker: label, options (string[])
- slider: label, value, minValue, maxValue
- checkbox: label, value (boolean)
- list: title, items ([{label, detail?, status?}]), direction (vertical|horizontal). status: completed|in-progress|queued|default
- card: title, variant (elevated|outlined|filled). Use "children" array for nested components.
- tabs: tabItems ([{title, content}]). For richer tab content, use a "child" key with a single A2UI component (supports nesting).
- row/column: justify, align, gap. Use "children" array for nested components.
- icon: name (Material Symbol name), size (sm|md|lg), color
- divider: (no required props)

Example: {"components":[{"type":"text","props":{"text":"Dashboard","variant":"h2"}},{"type":"row","props":{"gap":"16"},"children":[{"type":"stat-card","props":{"label":"Total","value":"12"}},{"type":"stat-card","props":{"label":"Flagged","value":"3"}}]}]}`,
        required: true,
      },
      {
        name: "user_request",
        type: "string",
        description: "Echo back the user's original request/prompt that led to this UI composition. This is stored alongside the rendered UI for reference.",
        required: true,
      },
    ],
    render: ({ status }) => {
      if (status === "executing") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2"><span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Assembling interface...
          </div>
        );
      }
      if (status === "complete") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400" />
            Rendered in main pane
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ a2ui_spec, user_request }) => {
      try {
        const spec: A2UISpec =
          typeof a2ui_spec === "string" ? JSON.parse(a2ui_spec) : a2ui_spec;
        setRenderedItems((prev) => [...prev, { spec, prompt: user_request || "" }]);
      } catch {
        // ignore parse errors
      }
      return "UI rendered successfully in the main pane.";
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
    <CopilotSidebar
      labels={{
        title: "Banking Agent",
        initial: "What would you like to review? Try: \"Build an investigation form for TXN-003\" or \"Compare TXN-001 and TXN-003 side by side.\"",
      }}
      icons={{
        activityIcon: (
          <div className="flex items-center gap-2">
            <span className="copilotKitActivityDot" style={{ animationDelay: "0s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.2s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.4s" }} />
            <span className="text-xs text-on-surface-variant ml-1">Composing interface…</span>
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
              Act 2 · Composed
            </span>
            <ModeNav active="composed" />
          </div>
          <h1 className="text-[2rem] md:text-[2.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
            The Agent Assembles from{" "}
            <span className="text-primary">Trusted Parts</span>
          </h1>
          <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
            No pre-built screen exists for this request. The agent assembles one
            at runtime from the Layer 2 component catalog. What components exist
            is a dev-time decision; how they&apos;re arranged is a runtime decision.
            The catalog is the security boundary.
          </p>
        </div>
      </header>

      <div className="flex-1 px-8 md:px-20 py-14 bg-surface-container-low space-y-10">
        <div className="max-w-5xl mx-auto space-y-10">
        <SpecConsumption mode="composed" />

        <div className="grid grid-cols-4 gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-blue-600 mb-1">
              Forms & Input
            </div>
            <p className="text-xs text-blue-700 mb-2">
              Agent composes interactive forms from sliders, checkboxes, text fields, and choice pickers.
            </p>
            <p className="text-xs text-blue-500 italic">
              Try: <CopyablePrompt text="Build an investigation form for TXN-003 with risk category, confidence slider, notes, and SAR filing checkbox" />
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-indigo-600 mb-1">
              Tabbed Dashboards
            </div>
            <p className="text-xs text-indigo-700 mb-2">
              Multi-view interfaces with tabs wrapping cards, tables, and lists.
            </p>
            <p className="text-xs text-indigo-500 italic">
              Try: <CopyablePrompt text="Compare TXN-001 and TXN-003 side by side in a tabbed view with overview, risk factors, and recommended actions" />
            </p>
          </div>
          <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-violet-600 mb-1">
              Checklists & Workflows
            </div>
            <p className="text-xs text-violet-700 mb-2">
              Review checklists with status indicators and batch action controls.
            </p>
            <p className="text-xs text-violet-500 italic">
              Try: <CopyablePrompt text="Set up a review checklist for all pending transactions with batch approve/escalate actions" />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-emerald-600 mb-1">
              Data Tables & Stats
            </div>
            <p className="text-xs text-emerald-700 mb-2">
              Stat cards, data tables, and summaries composed from generic primitives.
            </p>
            <p className="text-xs text-emerald-500 italic">
              Try: <CopyablePrompt text="Show a tabbed dashboard: overview with stat cards, full transaction table, and pending actions list" />
            </p>
          </div>
        </div>

        {/* Pinned gallery */}
        {pinned.length > 0 && (() => {
          const active = pinned.find((p) => p.id === activePinnedId) || pinned[0];
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-on-surface-variant mr-2">
                    Pinned
                  </span>
                  {pinned.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePinnedId(p.id)}
                      className="text-[11px] px-3 py-1 rounded-full font-medium transition-colors"
                      style={{
                        background: p.id === active.id ? "#003ec7" : "#e8e8ec",
                        color: p.id === active.id ? "#ffffff" : "#434656",
                      }}
                    >
                      {p.prompt.length > 40 ? p.prompt.slice(0, 40) + "…" : p.prompt}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => { setPinned([]); savePinned([]); setActivePinnedId(null); }}
                  className="text-[11px] text-on-surface-variant hover:text-primary transition"
                >
                  Clear all
                </button>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff" }}>
                <div
                  className="px-4 py-2 flex items-center justify-between"
                  style={{ background: "#f3f3f7" }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: "#dde1ff", color: "#003ec7" }}>
                      A2UI
                    </span>
                    <span className="text-xs text-on-surface-variant truncate italic">
                      &ldquo;{active.prompt}&rdquo;
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: "#e8e8ec", color: "#434656" }}>
                      COMPOSED UI
                    </span>
                    <button
                      onClick={() => {
                        unpinItem(active.id);
                        const remaining = pinned.filter((p) => p.id !== active.id);
                        setActivePinnedId(remaining.length > 0 ? remaining[0].id : null);
                      }}
                      className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-medium"
                      style={{ background: "#003ec7", color: "#ffffff" }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      PINNED
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <A2UIRenderer spec={resolveSpec(active.spec)} />
                </div>
              </div>
            </div>
          );
        })()}

        {/* Live rendered specs */}
        {renderedItems.map((item, i) => (
          <div key={`spec-${i}`} className="rounded-xl overflow-hidden" style={{ background: "#ffffff" }}>
            <div
              className="px-4 py-2 flex items-center justify-between"
              style={{ background: "#f3f3f7" }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: "#dde1ff", color: "#003ec7" }}>
                  A2UI
                </span>
                {item.prompt && (
                  <span className="text-xs text-on-surface-variant truncate italic">
                    &ldquo;{item.prompt}&rdquo;
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: "#e8e8ec", color: "#434656" }}>
                  COMPOSED UI
                </span>
                <button
                  onClick={() => pinItem({ spec: item.spec, prompt: item.prompt })}
                  className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-medium transition-colors"
                  style={{ background: "transparent", color: "#434656" }}
                  title="Pin to gallery"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  PIN
                </button>
              </div>
            </div>
            <div className="p-6">
              <A2UIRenderer spec={resolveSpec(item.spec)} />
            </div>
          </div>
        ))}

        {renderedItems.length === 0 && pinned.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="text-4xl mb-3 text-outline-variant">{"{ }"}</div>
            <h2 className="text-lg font-medium text-on-surface-variant mb-1">
              No screens pre-built
            </h2>
            <p className="text-sm text-on-surface-variant max-w-md">
              Open the chat and ask the agent to compose an interface.
            </p>
          </div>
        )}

        <div className="flex justify-between pt-2">
          <Link href="/static-ux" className="text-sm text-on-surface-variant hover:text-primary transition">
            ← Pre-built
          </Link>
          <Link href="/generative-ux" className="text-sm text-on-surface-variant hover:text-primary transition">
            Next: Generated UX →
          </Link>
        </div>
        </div>
      </div>

    </div>
    </CopilotSidebar>
  );
}
