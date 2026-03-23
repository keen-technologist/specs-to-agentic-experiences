"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useState, useEffect } from "react";
import { transactions } from "@/lib/mock-data";
import WidgetRenderer from "@/components/generative-ui/WidgetRenderer";
import Link from "next/link";

export default function GenerativeUXPage() {
  const [mounted, setMounted] = useState(false);
  const [visuals, setVisuals] = useState<
    { title: string; html: string; type: string }[]
  >([]);

  useEffect(() => setMounted(true), []);

  useCopilotReadable({
    description: "Banking transactions available for visualization",
    value: transactions,
  });

  // Core action: agent generates complete HTML at runtime
  useCopilotAction({
    name: "generate_visual",
    description:
      "Generate a rich, interactive visualization rendered in a sandboxed iframe. Use this when the user asks for any visual — chart, graph, diagram, heatmap, dashboard, or timeline. NEVER describe visuals in plain text; always call this tool instead.",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Title shown in the widget header",
        required: true,
      },
      {
        name: "html",
        type: "string",
        description: `HTML body content for the visualization. The framework wraps it with a full design system — do NOT include <html>, <head>, or <body> tags.

DESIGN SYSTEM — "The Engineering Editorial":

COLORS (CSS variables are pre-loaded):
- Surface base: var(--surface) #f9f9fd
- Cards: var(--surface-container-lowest) #ffffff on var(--surface-container-low) #f3f3f7
- Primary blue: var(--primary) #003ec7, var(--primary-container) #0052ff
- Text: var(--on-surface) #1a1c1f, secondary: var(--on-surface-variant) #434656
- Warnings/risk: var(--tertiary) #952200
- Positive: #16a34a
- Primary accent bg: var(--primary-fixed) #dde1ff

THE "NO-LINE" RULE: Never use 1px solid borders for layout. Define boundaries through background color shifts only. Use tonal layering (card on section).

TYPOGRAPHY CLASSES:
- Large metrics: class="display-md" or "display-sm" (letter-spacing: -0.02em)
- Section titles: class="headline-lg" or "headline-md"
- Body text: class="body-md", secondary: class="body-md text-muted"
- Labels/tags: class="label-sm" (uppercase, tracked)
- ALWAYS pair a large metric with a small label descriptor for the "Editorial" feel.

LAYOUT CLASSES:
- .card (white bg, rounded), .card-nested (gray bg), .section (light bg wrapper)
- .grid-2, .grid-3, .grid-4 (CSS grid), .flex-row, .flex-col
- .metric > .value + .label (KPI display)
- .btn-primary (gradient), .btn-secondary (ghost), .btn-tertiary (gray)
- .ghost-border (subtle 15% opacity border)
- .text-positive, .text-negative, .text-warning, .text-primary
- .bg-positive, .bg-negative, .bg-warning, .bg-primary

CHART.JS v4 is pre-loaded. Use it for line, bar, doughnut, pie charts.
- Chart colors: #003ec7 (primary), #0052ff, #952200 (warning), #16a34a (positive), #434656 (muted)
- Grid lines: rgba(195, 197, 217, 0.15) — ghost-level opacity

SVG: Use inline SVG for network graphs, heatmaps, timelines, and diagrams.

Include <script> tags for Chart.js initialization.`,
        required: true,
      },
      {
        name: "type",
        type: "string",
        description:
          "Visualization type: 'chart' | 'diagram' | 'dashboard' | 'timeline' | 'heatmap'",
        required: true,
      },
    ],
    render: ({ args, status }) => {
      if (status === "executing") {
        return (
          <div className="text-xs text-slate-500 px-3 py-2 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Generating{args.title ? `: ${args.title}` : "..."}
          </div>
        );
      }
      if (status === "complete") {
        return (
          <div className="text-xs text-slate-500 px-3 py-2 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400" />
            Rendered in main pane{args.title ? `: ${args.title}` : ""}
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ title, html, type }) => {
      setVisuals((prev) => [...prev, { title, html, type }]);
      return `Visualization rendered in main pane: "${title}" (${type})`;
    },
  });

  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-400 text-sm">Act 2: The UX Spectrum</span>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">Generated</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-purple-50 text-purple-600 font-medium uppercase tracking-wide">
          Act 2 · Generated
        </span>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="max-w-3xl">
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            The Agent Writes the UI from Scratch
          </h2>
          <p className="text-sm text-slate-600">
            The CFO needs a visualization that doesn&apos;t exist yet — a risk heatmap,
            a network graph, a custom dashboard. The agent generates complete HTML at
            runtime, styled by the Engineering Editorial design system from Stitch. This
            is the highest-trust point on the spectrum: maximum flexibility, but the
            design system still governs the look and feel.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-purple-600 mb-1">
              Charts & Graphs
            </div>
            <p className="text-xs text-purple-700 mb-2">
              Agent generates Chart.js visualizations with design system colors.
            </p>
            <p className="text-xs text-purple-500 italic">
              Try: &quot;Show a bar chart of transaction amounts by country&quot;
            </p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-indigo-600 mb-1">
              Dashboards
            </div>
            <p className="text-xs text-indigo-700 mb-2">
              Complete multi-metric dashboards with KPIs and trends.
            </p>
            <p className="text-xs text-indigo-500 italic">
              Try: &quot;Build an executive risk dashboard&quot;
            </p>
          </div>
          <div className="rounded-xl border border-pink-200 bg-pink-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-pink-600 mb-1">
              Diagrams & Heatmaps
            </div>
            <p className="text-xs text-pink-700 mb-2">
              SVG network graphs, risk heatmaps, and compliance timelines.
            </p>
            <p className="text-xs text-pink-500 italic">
              Try: &quot;Create a risk heatmap by category and day&quot;
            </p>
          </div>
        </div>

        {visuals.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="text-4xl mb-3 text-slate-300">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
            </div>
            <h2 className="text-lg font-medium text-slate-600 mb-1">
              No visuals generated yet
            </h2>
            <p className="text-sm text-slate-500 max-w-md">
              Open the chat and ask for a visualization. The agent will generate
              it live using your design system.
            </p>
          </div>
        )}

        {visuals.map((v, i) => (
          <WidgetRenderer key={i} html={v.html} title={v.title} type={v.type as any} />
        ))}

        <div className="flex justify-between pt-2">
          <Link href="/dynamic-ux" className="text-sm text-slate-500 hover:text-blue-600 transition">
            ← Composed
          </Link>
          <Link href="/existing-screens" className="text-sm text-slate-500 hover:text-blue-600 transition">
            Next: Existing Screens →
          </Link>
        </div>
      </div>

      {mounted && (
        <CopilotPopup
          labels={{
            title: "Generative UI Agent",
            initial:
              'I can generate rich interactive visuals at runtime. Try: "Build an executive risk dashboard" or "Show a fraud network graph"',
          }}
          clickOutsideToClose={false}
        />
      )}
    </div>
  );
}
