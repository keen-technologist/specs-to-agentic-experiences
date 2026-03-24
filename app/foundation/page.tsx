"use client";

import { useState } from "react";
import Link from "next/link";
import A2UIRenderer from "@/lib/a2ui-renderer";
import CFOSummaryCard from "@/components/catalog/CFOSummaryCard";
import RiskMetricCard from "@/components/catalog/RiskMetricCard";
import StatCard from "@/components/catalog/StatCard";
import TransactionList from "@/components/catalog/TransactionList";
import { SPEC_ITEMS } from "@/components/spec-data";

const LAYERS = [
  { label: "Design System", question: "Where does the design system come from?" },
  { label: "Component Catalog", question: "How does the catalog get built?" },
  { label: "Pre-built Views", question: "What are pre-built views?" },
];

/* ── Shared input/output tag component ── */

function Tag({ children, variant = "primary", highlight = false }: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  highlight?: boolean;
}) {
  const base = variant === "primary"
    ? "bg-primary-container text-on-primary-container"
    : "bg-surface-container text-on-surface-variant";
  return (
    <span className={`px-2.5 py-1 rounded text-xs font-semibold ${base} ${highlight ? "ring-2 ring-primary/30" : ""}`}>
      {children}
    </span>
  );
}

export default function FoundationPage() {
  const [activeLayer, setActiveLayer] = useState(1);
  const [showDesignMd, setShowDesignMd] = useState(false);

  return (
    <main className="flex-1">
      {/* ── Hero ── */}
      <header className="px-8 md:px-20 pt-20 pb-16 bg-surface">
        <div className="max-w-5xl">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-4 block">
            Act 1 · Foundation
          </span>
          <h1 className="text-[2.5rem] md:text-[3.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-8">
            Everything Starts
            <br />
            with a <span className="text-primary">Spec</span>
          </h1>
          <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
            Before any agent runs, the spec accumulates. Design tokens,
            components, complete views, compliance rules — all built at dev time.
            This is what the runtime agent inherits.
          </p>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          LAYER CONTENT
      ══════════════════════════════════════════════════════════════ */}
      <section className="px-8 md:px-20 py-20 bg-surface-container-low">
        <div className="max-w-5xl mx-auto">
          {/* Layer header */}
          <div className="mb-12">
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-4 block">
              Layer {activeLayer} of 3
            </span>
            <h3 className="text-[1.75rem] font-bold text-on-surface">
              {LAYERS[activeLayer - 1].label}
            </h3>
          </div>

          {/* ── Layer 1: Design System ── */}
          {activeLayer === 1 && (
            <div className="space-y-10">
              {/* Input → Output */}
              <div className="bg-surface-container rounded-lg p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Input</span>
                  <Tag variant="secondary">Design Brief</Tag>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-sm font-semibold text-on-surface">Stitch</span>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Output</span>
                  <button onClick={() => setShowDesignMd(true)} className="cursor-pointer">
                    <Tag highlight>design.md ↗</Tag>
                  </button>
                  <Tag>HTML / CSS</Tag>
                  <Tag>Tokens</Tag>
                  <Tag>Typography</Tag>
                </div>
              </div>

              <div className="max-w-2xl space-y-5">
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  <span className="font-semibold text-on-surface">design.md</span> is
                  an emerging standard — a machine-readable design specification that
                  captures colors, typography, spacing, elevation rules, and component
                  contracts in a single markdown file. It&apos;s the bridge between
                  design tools and dev-time agents.
                </p>
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  Tools like <span className="font-semibold text-on-surface">Stitch</span> generate
                  design.md alongside production HTML and CSS from a design brief.
                  Agents can consume the result directly — no manual translation.
                </p>
              </div>

              {/* Compact Stitch link */}
              <a
                href="https://stitch.withgoogle.com/projects/5898036951086630424"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-surface-container-lowest rounded-lg px-8 py-5 hover:bg-surface-container-lowest/80 transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-xl">open_in_new</span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">See it in Stitch</p>
                  <p className="text-xs text-on-surface-variant">18 screens generated from a design brief → design.md + HTML/CSS</p>
                </div>
                <span className="text-xs text-primary font-semibold ml-auto group-hover:underline">Open ↗</span>
              </a>
            </div>
          )}

          {/* ── Layer 2: Component Catalog ── */}
          {activeLayer === 2 && (
            <div className="space-y-10">
              {/* Input → Output */}
              <div className="bg-surface-container rounded-lg p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Input</span>
                  <Tag>design.md</Tag>
                  <Tag>HTML / CSS</Tag>
                  <Tag variant="secondary">A11y</Tag>
                  <Tag variant="secondary">Compliance</Tag>
                  <Tag variant="secondary">Security</Tag>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-sm font-semibold text-on-surface">Dev-time Agent</span>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Output</span>
                  <Tag highlight>Component Catalog</Tag>
                </div>
              </div>

              <div className="max-w-2xl space-y-5">
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  Dev-time agents consume the raw spec and generate a
                  bounded set of typed React components. At runtime, agents
                  compose UIs by writing JSON specs that reference these
                  components — they can&apos;t render anything outside the catalog.
                </p>
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  <span className="font-semibold text-on-surface">The catalog is the security boundary.</span>{" "}
                  It governs what the agent can produce — not just visually,
                  but structurally.
                </p>
              </div>

              {/* Split view: JSON spec ↔ rendered output */}
              <div>
                <div className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-on-surface-variant/50 mb-5">
                  How it works — JSON spec → rendered component
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* JSON spec */}
                  <div className="bg-[#0f172a] rounded-lg p-6 text-xs font-mono text-[#94a3b8] leading-relaxed overflow-x-auto">
                    <div className="text-[#64748b] mb-3">// Agent writes this JSON:</div>
                    <pre className="whitespace-pre-wrap text-[#e2e8f0]">{`{
  "components": [{
    "type": "row",
    "props": { "gap": 4 },
    "children": [
      {
        "type": "risk-metric-card",
        "props": {
          "title": "Fraud Score",
          "value": 87,
          "variant": "danger",
          "trend": "up"
        }
      },
      {
        "type": "risk-metric-card",
        "props": {
          "title": "Compliance",
          "value": "94%",
          "variant": "success",
          "trend": "up"
        }
      }
    ]
  }]
}`}</pre>
                  </div>

                  {/* Rendered output */}
                  <div className="bg-surface-container-lowest rounded-lg p-8 flex flex-col">
                    <div className="text-[0.6875rem] font-bold uppercase tracking-wide text-on-surface-variant mb-5">
                      Rendered Output
                    </div>
                    <div className="flex-1">
                      <A2UIRenderer spec={{
                        components: [{
                          type: "row",
                          props: { gap: 4 },
                          children: [
                            { type: "risk-metric-card", props: { title: "Fraud Score", value: 87, variant: "danger", trend: "up", subtitle: "Last 7 days" } },
                            { type: "risk-metric-card", props: { title: "Compliance", value: "94%", variant: "success", trend: "up", subtitle: "Monthly" } },
                          ],
                        }],
                      }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container rounded-lg p-6 flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-lg mt-0.5">security</span>
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  <span className="font-semibold text-on-surface">Only catalog types are allowed.</span>{" "}
                  If the agent writes <code className="text-xs bg-surface-container-high px-1.5 py-0.5 rounded font-mono">type: &quot;custom-widget&quot;</code>,
                  the renderer rejects it. The catalog defines what&apos;s possible.
                </p>
              </div>

              <Link href="/playground" className="text-primary font-semibold text-sm hover:underline inline-block">
                Try it in the playground →
              </Link>
            </div>
          )}

          {/* ── Layer 3: Pre-built Views ── */}
          {activeLayer === 3 && (
            <div className="space-y-10">
              {/* Input → Output */}
              <div className="bg-surface-container rounded-lg p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Input</span>
                  <Tag>Component Catalog</Tag>
                  <Tag>design.md</Tag>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-sm font-semibold text-on-surface">Claude (Dev-time)</span>
                  <span className="text-on-surface-variant mx-1">→</span>
                  <span className="text-[0.6rem] font-bold uppercase tracking-widest text-on-surface-variant/50 shrink-0">Output</span>
                  <Tag highlight>Pre-built Views</Tag>
                </div>
              </div>

              <div className="max-w-2xl">
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  Layer 2 gave us primitives. Now Claude composes those same
                  components into{" "}
                  <span className="font-semibold text-on-surface">complete views</span> at
                  dev time — reviewed, tested, and shipped as part of the product.
                </p>
              </div>

              {/* Composite view: CFO Risk Dashboard */}
              <div className="bg-surface-container-lowest rounded-lg p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-on-surface-variant">
                    CFO Risk Dashboard — composed from catalog
                  </div>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface-variant">CFOSummaryCard</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface-variant">RiskMetricCard</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface-variant">StatCard</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-container text-on-surface-variant">TransactionList</span>
                  </div>
                </div>

                <CFOSummaryCard
                  summary="Weekly risk exposure has increased 15% driven by cross-border transactions to high-risk jurisdictions."
                  highlights={["3 transactions flagged for immediate review", "KYC pending for 2 merchants"]}
                  totalExposure={136450}
                  recommendation="Hold Panama corridor pending AML review."
                />

                <div className="grid grid-cols-3 gap-5">
                  <RiskMetricCard title="Fraud Score" value={87} variant="danger" trend="up" subtitle="Last 7 days" />
                  <StatCard label="Flagged" value={23} description="Pending review" />
                  <StatCard label="Resolved" value={18} description="This week" />
                </div>

                <TransactionList
                  title="Flagged Transactions"
                  transactions={[
                    { id: "TXN-4821", date: "2026-03-17", amount: 47200, merchant: "GlobalTrade Panama", category: "Wire Transfer", riskScore: 82, flagged: true, status: "pending", country: "Panama", reviewedBy: null },
                    { id: "TXN-4835", date: "2026-03-17", amount: 31500, merchant: "EuroCorp Cyprus", category: "Wire Transfer", riskScore: 76, flagged: true, status: "under_review", country: "Cyprus", reviewedBy: null },
                    { id: "TXN-4912", date: "2026-03-18", amount: 57750, merchant: "Caribbean Holdings", category: "Wire Transfer", riskScore: 91, flagged: true, status: "pending", country: "Cayman Islands", reviewedBy: null },
                  ]}
                />
              </div>

              {/* Callout */}
              <div className="bg-surface-container rounded-lg p-6 flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-lg mt-0.5">layers</span>
                <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">
                  <span className="font-semibold text-on-surface">Same catalog, bigger composition.</span>{" "}
                  Every component in this dashboard comes from the Layer 2 catalog.
                  Claude just wires them together into a ready-to-ship view.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          ACCUMULATED SPEC — grows with each layer
      ══════════════════════════════════════════════════════════════ */}
      <section className="px-8 md:px-20 py-14 bg-surface-container">
        <div className="max-w-5xl mx-auto">
          <div className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-5">
            Accumulated Spec — after Layer {activeLayer}
          </div>
          <div className="flex flex-wrap gap-2.5 mb-5">
            {SPEC_ITEMS.filter((item) => item.layer <= activeLayer).map((item) => (
              <span
                key={item.label}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-all ${
                  item.layer === activeLayer
                    ? "bg-primary text-on-primary"
                    : item.primary
                      ? "bg-primary-container text-on-primary-container"
                      : "bg-surface-container text-on-surface-variant"
                }`}
              >
                {item.label}
                {item.layer === activeLayer && " ✦"}
              </span>
            ))}
          </div>
          <p className="text-sm text-on-surface-variant">
            {activeLayer === 3
              ? "This is everything the runtime agent has to work with. Act 2 shows how agents consume it at different trust levels."
              : `${SPEC_ITEMS.filter((s) => s.layer <= activeLayer).length} items so far. Navigate right to see what the next layer adds.`}
          </p>
        </div>
      </section>

      {/* ── design.md modal ── */}
      {showDesignMd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm"
          onClick={() => setShowDesignMd(false)}
        >
          <div
            className="bg-surface rounded-lg shadow-[0_24px_48px_rgba(17,48,105,0.06)] max-w-2xl w-full mx-4 max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-8 py-5">
              <span className="text-sm font-bold text-on-surface">design.md</span>
              <button
                onClick={() => setShowDesignMd(false)}
                className="material-symbols-outlined text-on-surface-variant hover:text-on-surface transition cursor-pointer text-xl"
              >
                close
              </button>
            </div>
            <div className="overflow-y-auto px-8 pb-8">
              <div className="bg-[#0f172a] rounded-lg p-6 text-xs font-mono text-[#94a3b8] leading-relaxed">
                <pre className="whitespace-pre-wrap">{`# Design System Strategy: Editorial Engineering

## 1. Overview & Creative North Star
Creative North Star: The Living Manuscript

This design system is engineered to feel less like
a "web application" and more like a high-end
technical journal. The aesthetic identity is rooted
in Dramatic Minimalism.

## 2. Colors
Palette: sophisticated interplay of slate and cool
grays, punctuated by a singular, electric Indigo.

- Base Foundation: surface (#FAF8FF)
- The Accent: primary (#494BD6) — reserved for
  interactive triggers and status badges
- Text: on-surface (#113069), on-surface-variant
  (#445D99)

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for
sectioning. Boundaries must be defined through
tonal shifts.

### Surface Hierarchy
- Level 0: surface (#FAF8FF)
- Level 1: surface-container-low (#F2F3FF)
- Level 2: surface-container (#EAEDFF)
- Level 3: surface-container-highest (#D9E2FF)

## 3. Typography
Inter — Dramatic Scale Contrast

- Display-LG (3.5rem): Act titles, massive
- Headline-MD (1.75rem): Sub-narratives
- Body-MD (0.875rem): Workhorse, line-height 1.6
- Label-SM (0.6875rem): All-caps, letter-spacing

## 4. Elevation & Depth
Depth is a function of light and tone, not shadow.
Avoid drop shadows — use Tonal Layering.

### Glassmorphism
- Background: surface at 80% opacity
- Backdrop-blur: 12px

## 5. Components
- Act Badges: primary-container + on-primary-container
- Primary Buttons: gradient primary → primary-dim
- Editorial Cards: surface-container-lowest, no border
- Technical Inputs: underline-only, focus → primary

## 6. Do's and Don'ts
✓ spacing-20 (7rem) between major Acts
✓ on-surface-variant for captions
✗ Never use #000000 — use on-surface palette
✗ Never crowd the screen — increase surface area
✗ No rounded corners larger than 0.5rem`}</pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Fixed side arrows ── */}
      {activeLayer > 1 ? (
        <button
          onClick={() => setActiveLayer(activeLayer - 1)}
          className="fixed left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-surface-container-high/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-all cursor-pointer shadow-[0_8px_24px_rgba(17,48,105,0.06)]"
          title={LAYERS[activeLayer - 2].label}
        >
          <span className="material-symbols-outlined text-xl">chevron_left</span>
        </button>
      ) : (
        <Link
          href="/"
          className="fixed left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-surface-container-high/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-all shadow-[0_8px_24px_rgba(17,48,105,0.06)]"
          title="Home"
        >
          <span className="material-symbols-outlined text-xl">chevron_left</span>
        </Link>
      )}

      {activeLayer < 3 ? (
        <button
          onClick={() => setActiveLayer(activeLayer + 1)}
          className="fixed right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-surface-container-high/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-all cursor-pointer shadow-[0_8px_24px_rgba(17,48,105,0.06)]"
          title={LAYERS[activeLayer].label}
        >
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </button>
      ) : (
        <Link
          href="/static-ux"
          className="fixed right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-surface-container-high/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-all shadow-[0_8px_24px_rgba(17,48,105,0.06)]"
          title="Act 2: Pre-built UX"
        >
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </Link>
      )}
    </main>
  );
}
