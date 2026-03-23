"use client";

import Link from "next/link";
import A2UIRenderer from "@/lib/a2ui-renderer";
import MCPAppFrame from "@/components/mcp-app/MCPAppFrame";

/* ── Curated component previews ── */

const COMPONENT_PREVIEWS = [
  {
    label: "Risk Metric Cards",
    spec: {
      components: [
        {
          type: "row",
          props: { gap: 4 },
          children: [
            { type: "risk-metric-card", props: { title: "Fraud Score", value: 87, variant: "danger", trend: "up", subtitle: "Last 7 days" } },
            { type: "risk-metric-card", props: { title: "Compliance", value: "94%", variant: "success", trend: "up", subtitle: "Monthly" } },
            { type: "risk-metric-card", props: { title: "AML Alerts", value: 5, variant: "warning", trend: "down", subtitle: "This week" } },
          ],
        },
      ],
    },
  },
  {
    label: "CFO Summary",
    spec: {
      components: [
        {
          type: "cfo-summary-card",
          props: {
            summary: "Weekly risk exposure has increased 15% driven by cross-border transactions to high-risk jurisdictions.",
            highlights: ["3 transactions flagged for immediate review", "KYC pending for 2 merchants"],
            totalExposure: 136450,
            recommendation: "Hold Panama corridor pending AML review.",
          },
        },
      ],
    },
  },
  {
    label: "Stat Cards",
    spec: {
      components: [
        {
          type: "row",
          props: { gap: 4 },
          children: [
            { type: "stat-card", props: { label: "Total Transactions", value: "1,247", description: "+12% MoM" } },
            { type: "stat-card", props: { label: "Flagged", value: 23, description: "Pending review" } },
            { type: "stat-card", props: { label: "Resolved", value: 18, description: "This week" } },
          ],
        },
      ],
    },
  },
];

export default function FoundationPage() {
  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-400 text-sm">Act 1: The Spec</span>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">Foundation</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-600 font-medium uppercase tracking-wide">
          Act 1 · Foundation
        </span>
      </div>

      <div className="flex-1 p-6 space-y-12 max-w-5xl mx-auto w-full overflow-y-auto">
        {/* Intro */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">
            Everything Starts with a Spec
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            The spec isn&apos;t a static document — it&apos;s a living contract that
            accumulates through the pipeline. Stitch produces the raw spec.
            Dev-time agents enrich it into components and views. Runtime agents
            consume it at different trust levels. Each layer builds on the last.
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            LAYER 1: Stitch → The Raw Spec
        ════════════════════════════════════════════════════════════════ */}
        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-violet-500">
              Layer 1
            </span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              Stitch → The Raw Spec
            </h3>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Stitch takes a design brief and generates production-ready HTML, CSS,
              and a design system specification. These outputs become the raw spec
              that everything else builds on.
            </p>
          </div>

          {/* Stitch project link */}
          <a
            href="https://stitch.withgoogle.com/projects/12196012522842606570"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-violet-200 bg-violet-50/30 overflow-hidden transition hover:shadow-lg hover:border-violet-300"
          >
            <div className="bg-violet-50 px-4 py-2 border-b border-violet-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-violet-400" />
                <span className="text-xs font-medium text-violet-700">Stitch Project — Mission Control Hub</span>
              </div>
              <span className="text-[10px] text-violet-500 group-hover:text-violet-700 transition">
                Open in Stitch ↗
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida/ADBb0uh36Xb0fU26QDhwa07CZhu9kvutEZfo2Z95FuIvX7t4hBUgdOT3oqwRBuAG2zBlre-BQ3X_w6-JTr99d9HYjUdNgJ0lgbnfJ6NvV6bFg0AGQxVY5qNTxtP-A8cCTwBjLTzseCoq57qV_lfNgNNrs-fyl3VXb6HspCdsRyfR35y1lgWxqCCR5zcH90fScQFCqAbH7-t9I8qKZGpz2C_B_U_xiRDQgZNus_WzaSw4f6iNyDePNWiEF9-jyC0"
              alt="Stitch project: Mission Control Hub — 18 screens generated from design brief"
              className="w-full h-64 object-cover object-top"
            />
            <div className="px-4 py-3 bg-white/80">
              <p className="text-xs text-violet-600">
                18 screens generated from a design brief. Stitch produces the design system,
                HTML components, and layout patterns that become the raw spec.
              </p>
            </div>
          </a>

          {/* Stitch outputs */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
              Stitch Outputs → The Raw Spec
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* design.md excerpt */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-medium uppercase tracking-wide">
                    design.md
                  </span>
                </div>
                <div className="bg-slate-900 rounded-lg p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-48 overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{`## The "No-Line" Rule
1px solid borders for sectioning are
strictly prohibited. Boundaries defined
through background shifts and tonal
transitions only.

## Surface Hierarchy
Base:    surface (#f9f9fd)
Sections: surface-container-low (#f3f3f7)
Cards:   surface-container-lowest (#fff)

## Typography: Inter
Display: tight letter-spacing (-0.02em)
Body:    0.875rem, on_surface_variant
Label:   uppercase, +0.05em tracking`}</pre>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  The design system specification — colors, typography, layout
                  rules, component patterns.
                </p>
              </div>

              {/* HTML/CSS output */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-medium uppercase tracking-wide">
                    HTML / CSS
                  </span>
                </div>
                <div className="bg-slate-900 rounded-lg p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-48 overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{`<div class="card surface-lowest">
  <div class="metric">
    <span class="display-md">87</span>
    <span class="label-sm">FRAUD SCORE</span>
  </div>
  <div class="trend trend-up text-warning">
    ↑ 12% from last week
  </div>
</div>

<style>
.card { border-radius: var(--radius-lg); }
.surface-lowest { background: #ffffff; }
.display-md { letter-spacing: -0.02em; }
</style>`}</pre>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Clean, semantic HTML with design system classes — ready for
                  agent consumption or React conversion.
                </p>
              </div>
            </div>
          </div>

          {/* Spec tag summary */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">The spec so far:</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-medium">design.md</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-medium">HTML / CSS</span>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            LAYER 2: Dev-time Agents → The Enriched Spec
        ════════════════════════════════════════════════════════════════ */}
        <div className="space-y-6 border-t border-slate-100 pt-12">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">
              Layer 2
            </span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              Dev-time Agents → The Enriched Spec
            </h3>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Dev-time agents (Claude, Copilot) consume the raw spec and generate
              typed React components and predefined views. The spec grows — it&apos;s
              no longer just a design doc, it&apos;s a component catalog and a set of
              ready-made capabilities.
            </p>
          </div>

          {/* Creation chain */}
          <div className="flex items-center gap-3 text-xs text-slate-600 flex-wrap">
            <div className="px-3 py-1.5 bg-blue-50 rounded border border-blue-200 font-medium text-blue-700">
              design.md
            </div>
            <span className="text-slate-300">+</span>
            <div className="px-3 py-1.5 bg-emerald-50 rounded border border-emerald-200 font-medium text-emerald-700">
              HTML / CSS
            </div>
            <span className="text-slate-300">+</span>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 font-medium text-slate-500 text-[11px]">A11y</span>
              <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 font-medium text-slate-500 text-[11px]">Compliance</span>
              <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 font-medium text-slate-500 text-[11px]">Content</span>
              <span className="px-2 py-1 bg-slate-100 rounded border border-slate-200 font-medium text-slate-500 text-[11px]">Security</span>
            </div>
            <span className="text-slate-400 font-medium">→ Dev-time Agent (Claude) →</span>
            <div className="px-3 py-1.5 bg-amber-50 rounded border border-amber-200 font-medium text-amber-700">
              Component Catalog
            </div>
            <span className="text-slate-300">+</span>
            <div className="px-3 py-1.5 bg-violet-50 rounded border border-violet-200 font-medium text-violet-700">
              Predefined Views
            </div>
          </div>

          {/* Component Shelf — live rendered */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Component Catalog — Live Preview
              </div>
              <Link href="/playground" className="text-xs text-blue-500 hover:text-blue-700 transition">
                Open full playground →
              </Link>
            </div>

            <div className="space-y-4">
              {COMPONENT_PREVIEWS.map((preview) => (
                <div key={preview.label} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-3">
                    {preview.label}
                  </div>
                  <A2UIRenderer spec={preview.spec} />
                </div>
              ))}
            </div>
          </div>

          {/* Predefined view */}
          <div className="space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Predefined View — CashFlowForecast
            </div>
            <MCPAppFrame
              url="/mcp-apps/cashflow-forecast.html"
              title="CashFlowForecast — Stitch-generated, delivered whole"
              height={300}
            />
            <p className="text-xs text-slate-500">
              Some views are generated complete — not composed from parts, but
              delivered whole as standalone capabilities. These become the
              &quot;pre-built&quot; tier of the UX spectrum.
            </p>
          </div>

          {/* Spec tag summary — accumulated */}
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="text-slate-400 font-medium">The spec now:</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-medium">design.md</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-medium">HTML / CSS</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">A11y</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">Compliance</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">Content</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">Security</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">Component Catalog</span>
            <span className="px-2 py-0.5 rounded bg-violet-50 text-violet-600 font-medium">Predefined Views</span>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            LAYER 3: Runtime Agents → The Spec in Action
        ════════════════════════════════════════════════════════════════ */}
        <div className="space-y-6 border-t border-slate-100 pt-12">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">
              Layer 3
            </span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              Runtime Agents → The Spec in Action
            </h3>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Runtime agents consume different layers of the accumulated spec.
              Which layer they use determines the trust level — and that&apos;s the
              UX spectrum you&apos;ll see in Act 2.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/static-ux"
              className="group rounded-xl border border-violet-200 bg-violet-50/50 p-5 transition hover:shadow-md hover:border-violet-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-violet-50 text-violet-600 text-[10px] font-medium uppercase tracking-wide">
                  Predefined Views
                </span>
              </div>
              <h4 className="text-sm font-semibold text-slate-800 mb-1">
                Pre-built UX
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Agent routes to complete, pre-built views. Lowest trust —
                output is predetermined.
              </p>
              <span className="text-xs text-violet-600 group-hover:text-violet-800 transition">
                See it live →
              </span>
            </Link>

            <Link
              href="/dynamic-ux"
              className="group rounded-xl border border-blue-200 bg-blue-50/50 p-5 transition hover:shadow-md hover:border-blue-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-medium uppercase tracking-wide">
                  Component Catalog
                </span>
              </div>
              <h4 className="text-sm font-semibold text-slate-800 mb-1">
                Composed UX
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Agent assembles screens from catalog components. Medium trust —
                flexible but governed.
              </p>
              <span className="text-xs text-blue-600 group-hover:text-blue-800 transition">
                See it live →
              </span>
            </Link>

            <Link
              href="/generative-ux"
              className="group rounded-xl border border-purple-200 bg-purple-50/50 p-5 transition hover:shadow-md hover:border-purple-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px] font-medium uppercase tracking-wide">
                  design.md
                </span>
              </div>
              <h4 className="text-sm font-semibold text-slate-800 mb-1">
                Generated UX
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                Agent writes HTML from scratch, styled by design.md. Highest
                trust — maximum flexibility.
              </p>
              <span className="text-xs text-purple-600 group-hover:text-purple-800 transition">
                See it live →
              </span>
            </Link>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-xs text-slate-500">
              The same spec, consumed at three trust levels. The agent doesn&apos;t
              choose the trust level — the platform does. That&apos;s the control plane.
            </p>
          </div>
        </div>

        {/* Nav */}
        <div className="flex justify-end pt-2 border-t border-slate-100">
          <Link href="/static-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Next: Act 2 — The UX Spectrum →
          </Link>
        </div>
      </div>
    </div>
  );
}
