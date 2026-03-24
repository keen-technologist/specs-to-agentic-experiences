"use client";

import { useState } from "react";
import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { transactions } from "@/lib/mock-data";
import Link from "next/link";
import ModeNav from "@/components/ModeNav";
import SpecConsumption from "@/components/SpecConsumption";
import CFOSummaryCard from "@/components/catalog/CFOSummaryCard";
import RiskMetricCard from "@/components/catalog/RiskMetricCard";
import StatCard from "@/components/catalog/StatCard";
import TransactionList from "@/components/catalog/TransactionList";
import CopyablePrompt from "@/components/CopyablePrompt";

interface DashboardData {
  summary: string;
  highlights: string[];
  totalExposure: number;
  recommendation: string;
  fraudScore: number;
  flaggedCount: number;
  resolvedCount: number;
}

export default function StaticUXPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Share transaction data with the agent
  useCopilotReadable({
    description: "Available banking transactions for review",
    value: transactions,
  });

  // Action: Surface the pre-built CFO Risk Dashboard with agent-provided data
  useCopilotAction({
    name: "show_cfo_dashboard",
    description:
      "Show the CFO Risk Dashboard — a pre-built view composed from catalog components (CFOSummaryCard, RiskMetricCard, StatCard, TransactionList). This is a pre-built capability — the agent does not compose or generate it, it surfaces the whole view populated with data. Use when the user asks about risk, transactions, cash flow, exposure, or the CFO dashboard.",
    parameters: [
      { name: "summary", type: "string", description: "Executive summary of the risk situation for the CFO", required: true },
      { name: "highlights", type: "string", description: "Key findings as a pipe-separated list, e.g. '3 transactions flagged for immediate review|KYC pending for 2 merchants'", required: true },
      { name: "totalExposure", type: "number", description: "Total dollar exposure amount", required: true },
      { name: "recommendation", type: "string", description: "Recommended action for the CFO", required: true },
      { name: "fraudScore", type: "number", description: "Current fraud risk score (0-100)", required: true },
      { name: "flaggedCount", type: "number", description: "Number of flagged transactions", required: true },
      { name: "resolvedCount", type: "number", description: "Number of resolved transactions this week", required: true },
    ],
    render: ({ status }) => {
      if (status === "executing") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Surfacing CFO Risk Dashboard...
          </div>
        );
      }
      if (status === "complete") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary" />
            Dashboard surfaced in the main view.
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ summary, highlights, totalExposure, recommendation, fraudScore, flaggedCount, resolvedCount }) => {
      setIsLoading(true);
      // Small delay to show the loading skeleton
      await new Promise((r) => setTimeout(r, 600));
      setDashboardData({
        summary,
        highlights: highlights.split("|").map((s: string) => s.trim()),
        totalExposure,
        recommendation,
        fraudScore,
        flaggedCount,
        resolvedCount,
      });
      setIsLoading(false);
      return "CFO Risk Dashboard displayed with the provided data. This is a pre-built view — composed from catalog components at dev time, surfaced whole at runtime.";
    },
  });

  const flaggedTransactions = transactions.filter((t) => t.flagged);

  return (
    <CopilotSidebar
      labels={{
        title: "Banking Agent",
        initial: "Ask about risk exposure, flagged transactions, or cash flow — I'll surface the right view.",
      }}
      icons={{
        activityIcon: (
          <div className="flex items-center gap-2">
            <span className="copilotKitActivityDot" style={{ animationDelay: "0s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.2s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.4s" }} />
            <span className="text-xs text-on-surface-variant ml-1">Analyzing transactions…</span>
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
                Act 2 · Pre-built
              </span>
              <ModeNav active="pre-built" />
            </div>
            <h1 className="text-[2rem] md:text-[2.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
              The Agent Routes,{" "}
              <span className="text-primary">Not Composes</span>
            </h1>
            <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
              The CFO asks about risk exposure. The agent doesn&apos;t build
              anything — it surfaces a view that was fully assembled at dev time
              from all three spec layers. The only runtime decision
              is <em>when</em> to show it.
            </p>
          </div>
        </header>

        <section className="px-8 md:px-20 py-14 bg-surface-container-low">
          <div className="max-w-5xl mx-auto space-y-10">
            <SpecConsumption mode="pre-built" />

            {/* Dashboard area — populated by the agent */}
            {dashboardData ? (
              <div className="space-y-6">
                <div className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
                  CFO Risk Dashboard — surfaced by agent
                </div>

                <CFOSummaryCard
                  summary={dashboardData.summary}
                  highlights={dashboardData.highlights}
                  totalExposure={dashboardData.totalExposure}
                  recommendation={dashboardData.recommendation}
                />

                <div className="grid grid-cols-3 gap-5">
                  <RiskMetricCard
                    title="Fraud Score"
                    value={dashboardData.fraudScore}
                    variant="danger"
                    trend="up"
                    subtitle="Last 7 days"
                  />
                  <StatCard
                    label="Flagged"
                    value={dashboardData.flaggedCount}
                    description="Pending review"
                  />
                  <StatCard
                    label="Resolved"
                    value={dashboardData.resolvedCount}
                    description="This week"
                  />
                </div>

                <TransactionList
                  title="Flagged Transactions"
                  transactions={flaggedTransactions}
                />
              </div>
            ) : isLoading ? (
              /* Loading skeleton — shown while agent is processing */
              <div className="space-y-6 animate-pulse">
                <div className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-primary">
                  Surfacing dashboard...
                </div>
                <div className="bg-surface-container-lowest rounded-lg p-7 space-y-4">
                  <div className="h-4 bg-surface-container-high rounded w-1/3" />
                  <div className="h-3 bg-surface-container-high rounded w-full" />
                  <div className="h-3 bg-surface-container-high rounded w-4/5" />
                  <div className="h-10 bg-surface-container-high rounded w-full mt-4" />
                </div>
                <div className="grid grid-cols-3 gap-5">
                  <div className="bg-surface-container-lowest rounded-lg p-7">
                    <div className="h-3 bg-surface-container-high rounded w-1/2 mb-3" />
                    <div className="h-8 bg-surface-container-high rounded w-1/3" />
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-7">
                    <div className="h-3 bg-surface-container-high rounded w-1/2 mb-3" />
                    <div className="h-8 bg-surface-container-high rounded w-1/3" />
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-7">
                    <div className="h-3 bg-surface-container-high rounded w-1/2 mb-3" />
                    <div className="h-8 bg-surface-container-high rounded w-1/3" />
                  </div>
                </div>
                <div className="bg-surface-container-lowest rounded-lg p-7">
                  <div className="h-3 bg-surface-container-high rounded w-1/4 mb-4" />
                  <div className="space-y-3">
                    <div className="h-3 bg-surface-container-high rounded w-full" />
                    <div className="h-3 bg-surface-container-high rounded w-full" />
                    <div className="h-3 bg-surface-container-high rounded w-full" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-surface-container rounded-lg px-8 py-16 text-center">
                <span className="material-symbols-outlined text-on-surface-variant/30 text-4xl mb-4 block">
                  dashboard
                </span>
                <p className="text-sm text-on-surface-variant mb-2">
                  The pre-built CFO Risk Dashboard will appear here when surfaced by the agent.
                </p>
                <p className="text-xs text-on-surface-variant/60">
                  Try asking: <CopyablePrompt text="What does our risk exposure look like?" />
                </p>
              </div>
            )}
          </div>
        </section>

        <div className="px-8 md:px-20 py-6 bg-surface flex justify-between">
          <Link href="/foundation" className="text-sm text-on-surface-variant hover:text-primary transition">
            ← Act 1: Foundation
          </Link>
          <Link href="/dynamic-ux" className="text-sm text-on-surface-variant hover:text-primary transition">
            Next: Composed UX →
          </Link>
        </div>
      </div>
    </CopilotSidebar>
  );
}
