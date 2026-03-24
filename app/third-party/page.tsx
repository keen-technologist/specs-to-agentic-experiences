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
      <div className="bg-surface-container-lowest px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-on-surface-variant hover:text-on-surface text-sm">
            Home
          </Link>
          <span className="text-outline-variant">/</span>
          <span className="text-on-surface-variant text-sm">Act 3: Interop</span>
          <span className="text-outline-variant">/</span>
          <h1 className="text-lg font-semibold">Outbound</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-primary-container text-on-primary-container font-medium uppercase tracking-wide">
          Act 3 · Outbound
        </span>
      </div>

      <div className="flex-1 p-6">
        <div className="max-w-3xl mb-6">
          <h2 className="text-xl font-bold text-on-surface mb-2">
            Exposing Capabilities to Partners
          </h2>
          <p className="text-sm text-on-surface-variant">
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
              <div className="w-3 h-3 rounded-full bg-primary" />
              <h2 className="font-semibold text-on-surface">Bank Agent (Internal)</h2>
            </div>

            <div className="rounded-xl bg-surface-container-lowest p-4 space-y-3">
              <h3 className="text-sm font-medium text-on-surface-variant">Agent Card</h3>
              {agentCard ? (
                <pre className="text-xs bg-surface-container-low rounded-lg p-3 overflow-auto text-on-surface-variant">
                  {JSON.stringify(agentCard, null, 2)}
                </pre>
              ) : (
                <p className="text-sm text-on-surface-variant">
                  Not discovered yet. Click below to fetch the agent card.
                </p>
              )}
              <button
                onClick={discoverAgent}
                disabled={loading === "discover"}
                className="w-full px-3 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-dim disabled:opacity-50 transition"
              >
                {loading === "discover" ? "Discovering..." : "1. Discover Agent Card"}
              </button>
            </div>

            <div className="rounded-xl bg-surface-container-lowest p-4 space-y-3">
              <h3 className="text-sm font-medium text-on-surface-variant">A2A Capabilities</h3>
              <div className="flex gap-2">
                <button
                  onClick={requestTransactionReview}
                  disabled={!agentCard || loading === "a2a"}
                  className="flex-1 px-3 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-dim disabled:opacity-50 transition"
                >
                  {loading === "a2a" ? "Requesting..." : "2. Request Transaction Review"}
                </button>
                <button
                  onClick={directMCPCall}
                  disabled={!agentCard || loading === "mcp"}
                  className="flex-1 px-3 py-2 bg-tertiary text-white text-sm rounded-lg hover:bg-tertiary/90 disabled:opacity-50 transition"
                >
                  {loading === "mcp" ? "Calling..." : "3. Direct MCP: Fraud Score"}
                </button>
              </div>
            </div>
          </div>

          {/* Partner side */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <h2 className="font-semibold text-on-surface">Partner App (External)</h2>
            </div>

            <div
              className="rounded-xl border-2 border-dashed border-outline-variant/15 bg-surface-container-low p-4 min-h-[200px]"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {!partnerSpec && !fraudResult && (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <p className="text-sm text-primary">
                    Partner app waiting for data...
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Same A2UI spec, different visual theme
                  </p>
                </div>
              )}

              {partnerSpec && (
                <div className="space-y-4">
                  <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                    Received A2UI Spec — Partner Rendering
                  </div>
                  <div className="[&_*]:!border-outline-variant/15">
                    <A2UIRenderer spec={partnerSpec} />
                  </div>
                </div>
              )}

              {fraudResult && (
                <div className="space-y-4">
                  <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                    Direct MCP Result — Partner Rendering
                  </div>
                  <MCPAppFrame
                    url="/mcp-apps/fraud-viewer.html"
                    title="Partner Fraud View (via MCP)"
                    height={300}
                  />
                  <pre className="text-xs bg-surface-container-lowest rounded-lg p-3 overflow-auto text-on-surface-variant border border-outline-variant/15">
                    {JSON.stringify(fraudResult, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-2 px-6 pb-6">
          <Link href="/mcp-apps" className="text-sm text-on-surface-variant hover:text-primary transition">
            ← Inbound
          </Link>
          <Link href="/" className="text-sm text-on-surface-variant hover:text-primary transition">
            Back to Overview →
          </Link>
        </div>
      </div>
    </div>
  );
}
