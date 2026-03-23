"use client";

import { useState } from "react";
import Link from "next/link";
import A2UIRenderer, { A2UISpec } from "@/lib/a2ui-renderer";
import MCPAppFrame from "@/components/mcp-app/MCPAppFrame";

interface AgentCard {
  name: string;
  description: string;
  version: string;
  capabilities: string[];
}

export default function ThirdPartyPage() {
  const [agentCard, setAgentCard] = useState<AgentCard | null>(null);
  const [partnerSpec, setPartnerSpec] = useState<A2UISpec | null>(null);
  const [fraudResult, setFraudResult] = useState<any>(null);
  const [loading, setLoading] = useState<string | null>(null);

  const discoverAgent = async () => {
    setLoading("discover");
    const res = await fetch("/api/a2a");
    const card = await res.json();
    setAgentCard(card);
    setLoading(null);
  };

  const requestTransactionReview = async () => {
    setLoading("a2a");
    const res = await fetch("/api/a2a", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ capability: "transaction-review" }),
    });
    const data = await res.json();
    setPartnerSpec(data.a2ui_spec);
    setLoading(null);
  };

  const directMCPCall = async () => {
    setLoading("mcp");
    const res = await fetch("/api/mcp-fraud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactionId: "TXN-001" }),
    });
    const data = await res.json();
    setFraudResult(data);
    setLoading(null);
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-400 text-sm">Act 3: Interop</span>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">Outbound</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-emerald-50 text-emerald-600 font-medium uppercase tracking-wide">
          Act 3 · Outbound
        </span>
      </div>

      <div className="flex-1 p-6">
        <div className="max-w-3xl mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Exposing Capabilities to Partners
          </h2>
          <p className="text-sm text-slate-600">
            Now flip the direction. The bank&apos;s internal capabilities — the same
            catalog, the same A2UI specs — are exposed to partner agents via A2A. A
            partner app discovers the bank&apos;s agent card, requests a capability,
            and renders the same spec in its own UI. Your agent becomes a platform
            without building a separate partner portal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bank side */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <h2 className="font-semibold text-slate-800">Bank Agent (Internal)</h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <h3 className="text-sm font-medium text-slate-700">Agent Card</h3>
              {agentCard ? (
                <pre className="text-xs bg-slate-50 rounded-lg p-3 overflow-auto text-slate-700">
                  {JSON.stringify(agentCard, null, 2)}
                </pre>
              ) : (
                <p className="text-sm text-slate-500">
                  Not discovered yet. Click below to fetch the agent card.
                </p>
              )}
              <button
                onClick={discoverAgent}
                disabled={loading === "discover"}
                className="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
              >
                {loading === "discover" ? "Discovering..." : "1. Discover Agent Card"}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <h3 className="text-sm font-medium text-slate-700">A2A Capabilities</h3>
              <div className="flex gap-2">
                <button
                  onClick={requestTransactionReview}
                  disabled={!agentCard || loading === "a2a"}
                  className="flex-1 px-3 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition"
                >
                  {loading === "a2a" ? "Requesting..." : "2. Request Transaction Review"}
                </button>
                <button
                  onClick={directMCPCall}
                  disabled={!agentCard || loading === "mcp"}
                  className="flex-1 px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 disabled:opacity-50 transition"
                >
                  {loading === "mcp" ? "Calling..." : "3. Direct MCP: Fraud Score"}
                </button>
              </div>
            </div>
          </div>

          {/* Partner side */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <h2 className="font-semibold text-slate-800">Partner App (External)</h2>
            </div>

            <div
              className="rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/30 p-4 min-h-[200px]"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {!partnerSpec && !fraudResult && (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <p className="text-sm text-emerald-600">
                    Partner app waiting for data...
                  </p>
                  <p className="text-xs text-emerald-500 mt-1">
                    Same A2UI spec, different visual theme
                  </p>
                </div>
              )}

              {partnerSpec && (
                <div className="space-y-4">
                  <div className="text-xs font-medium text-emerald-700 uppercase tracking-wide">
                    Received A2UI Spec — Partner Rendering
                  </div>
                  <div className="[&_*]:!border-emerald-200">
                    <A2UIRenderer spec={partnerSpec} />
                  </div>
                </div>
              )}

              {fraudResult && (
                <div className="space-y-4">
                  <div className="text-xs font-medium text-purple-700 uppercase tracking-wide">
                    Direct MCP Result — Partner Rendering
                  </div>
                  <MCPAppFrame
                    url="/mcp-apps/fraud-viewer.html"
                    title="Partner Fraud View (via MCP)"
                    height={300}
                  />
                  <pre className="text-xs bg-white rounded-lg p-3 overflow-auto text-slate-700 border border-emerald-200">
                    {JSON.stringify(fraudResult, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-2 px-6 pb-6">
          <Link href="/mcp-apps" className="text-sm text-slate-500 hover:text-blue-600 transition">
            ← Inbound
          </Link>
          <Link href="/" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Back to Overview →
          </Link>
        </div>
      </div>
    </div>
  );
}
