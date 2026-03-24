"use client";

import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { useState, useEffect, useCallback } from "react";
import { transactions } from "@/lib/mock-data";
import WidgetRenderer from "@/components/generative-ui/WidgetRenderer";
import Link from "next/link";
import ModeNav from "@/components/ModeNav";
import SpecConsumption from "@/components/SpecConsumption";
import CopyablePrompt from "@/components/CopyablePrompt";

type PinnedItem = { id: string; title: string; html: string; type: string; kind: "visual" | "report" };

const PINNED_KEY = "generative-ux-pinned";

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

export default function GenerativeUXPage() {
  const [visuals, setVisuals] = useState<
    { title: string; html: string; type: string }[]
  >([]);
  const [reports, setReports] = useState<{ title: string; html: string }[]>([]);
  const [pinned, setPinned] = useState<PinnedItem[]>([]);
  const [activePinnedId, setActivePinnedId] = useState<string | null>(null);

  // Load pinned items from localStorage on mount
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

  useCopilotReadable({
    description: "Banking transactions available for visualization",
    value: transactions,
  });

  // Core action: agent generates complete HTML at runtime
  useCopilotAction({
    name: "generate_visual",
    description:
      "Generate a rich, interactive visualization rendered in a sandboxed iframe. Use this when the user asks for any visual — chart, graph, diagram, heatmap, dashboard, timeline, simulator, or interactive tool. NEVER describe visuals in plain text; always call this tool instead. You can generate INTERACTIVE apps with JavaScript: sliders, buttons, event listeners, Chart.js .update() calls, animations, and real-time recalculations. The iframe supports full JavaScript execution.",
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
        description: `HTML body content for the visualization. The framework wraps it with a full design system including CSS classes — do NOT include <html>, <head>, or <body> tags. You MUST use the pre-loaded CSS classes. Do NOT write inline styles for colors, borders, or shadows.

CRITICAL — CHART.JS COLORS:
Chart.js v4 is pre-loaded with design system defaults. Do NOT set custom backgroundColor arrays on datasets — the framework provides the correct palette automatically. If you must set colors explicitly, ONLY use these: #003ec7 (primary blue), #0052ff (bright blue), #4459a8 (secondary), #952200 (warning/risk), #16a34a (positive/green), #737688 (muted). NEVER use brown, orange, or off-palette colors.

USE THESE CSS CLASSES (pre-loaded):
- .card — white bg, rounded, padded. NEVER add border or box-shadow.
- .card-nested — gray bg for nesting inside .card. NEVER add border.
- .section — light wrapper with generous padding.
- .grid-2 / .grid-3 / .grid-4 — CSS grid layouts.
- .metric > .value + .label — KPI display (.value is 2.75rem bold, .label is 0.75rem muted).
- .display-md / .display-sm — large authoritative numbers.
- .headline-lg / .headline-md — section headings.
- .body-md — body text. .label-sm — uppercase tags.
- .text-positive / .text-negative / .text-primary — status colors.
- .text-muted — secondary text.
- .flex-row / .flex-col / .gap-sm / .gap-md / .gap-lg — flex utilities.

ABSOLUTE RULES:
1. ZERO BORDERS: Never write "border:" or "box-shadow:" in inline styles. Use tonal layering only.
2. ONLY PALETTE COLORS: #003ec7, #0052ff, #4459a8, #952200, #16a34a, #1a1c1f, #434656, #f9f9fd, #f3f3f7, #ffffff, #dde1ff (primary tint), #ffdbd2 (risk tint), #dcfce7 (positive tint). NEVER use red (#ef4444), coral, salmon, pink, brown, orange, or any off-palette color.
3. GENEROUS WHITESPACE: Use var(--sp-8) to var(--sp-10) between sections.
4. USE CSS CLASSES instead of inline styles whenever a class exists.

CHART.JS: Chart.js v4 is pre-loaded. Use <script> tags to initialize charts. For heatmaps, use a Chart.js matrix chart or an HTML table/grid with colored cells — use these intensity scales:
- General (low→high): #dde1ff → #b7c4ff → #95aafe → #0052ff → #003ec7
- Risk (low→high): #ffdbd2 → #bf3003 → #952200
Include a color legend below any heatmap.

INTERACTIVE JAVASCRIPT:
You can and SHOULD generate interactive apps when the user asks for simulators, planners, or what-if tools.
- Use <input type="range"> for sliders. Style with .control-group wrapper and .label-sm for labels. Use .control-row for label + value display.
- Hardcode the transaction data directly into the generated JavaScript — you have access to it in context.
- Keep all JS in a SINGLE <script> tag at the END of the HTML body content, AFTER all HTML elements.
- Use requestAnimationFrame for animations (e.g., Monte Carlo simulations).

CRITICAL INTERACTIVE PATTERN — follow this exact architecture for slider-driven interactive apps:

<div class="control-group"><div class="control-row"><span class="label-sm">RISK THRESHOLD</span><span class="body-md" id="threshold-val">50</span></div><input type="range" id="threshold" min="0" max="100" value="50"></div>
<div class="grid-3"><div class="card"><div class="metric"><span class="value" id="kpi-flagged">0</span><span class="label">FLAGGED</span></div></div></div>
<div class="card"><canvas id="myChart"></canvas></div>

<script>
// 1. Data array — hardcode from context
const txns = [{id:'TXN-001',amount:45200,riskScore:92,merchant:'Offshore Holdings Ltd',country:'Cayman Islands'}, ...];

// 2. DOM references — grab AFTER DOM is ready
const slider = document.getElementById('threshold');
const valDisplay = document.getElementById('threshold-val');
const kpiFlagged = document.getElementById('kpi-flagged');

// 3. Chart instance — create once
const chart = new Chart(document.getElementById('myChart'), {
  type: 'bar',
  data: { labels: [], datasets: [{ label: 'Amount', data: [] }] },
  options: { responsive: true, maintainAspectRatio: false }
});

// 4. Single update function that recomputes everything
function update() {
  const threshold = parseInt(slider.value);
  valDisplay.textContent = threshold;
  const flagged = txns.filter(t => t.riskScore >= threshold);
  kpiFlagged.textContent = flagged.length;
  // Update chart data and re-render
  chart.data.labels = flagged.map(t => t.id);
  chart.data.datasets[0].data = flagged.map(t => t.amount);
  chart.update();
}

// 5. Bind slider and run initial update
slider.addEventListener('input', update);
update();
</script>

KEY RULES for interactive JS:
- ALL getElementById calls MUST be in the <script> at the end, NEVER inline.
- ONE update() function that refilters data, updates all DOM elements AND all charts.
- Bind slider.addEventListener('input', update) — NOT oninput attribute.
- Call update() once at the end to set initial state.
- Give every canvas a fixed height: style="height:300px" on the container div.
- ALWAYS call chart.update() after modifying chart.data.`,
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
          <div className="text-xs text-on-surface-variant px-3 py-2 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Generating{args.title ? `: ${args.title}` : "..."}
          </div>
        );
      }
      if (status === "complete") {
        return (
          <div className="text-xs text-on-surface-variant px-3 py-2 flex items-center gap-2">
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

  // Action: Generate a dynamic report — agent writes full HTML, rendered in iframe
  useCopilotAction({
    name: "generate_report",
    description:
      "Generate a dynamic HTML report and render it live in a sandboxed iframe. Use this ONLY when the user explicitly asks for a report, compliance document, or exportable summary. For visualizations and dashboards, prefer the generate_visual action instead.",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "Report title shown in the frame header",
        required: true,
      },
      {
        name: "html_code",
        type: "string",
        description: `HTML body content for the report. The framework wraps it with a full design system including CSS classes — do NOT include <html>, <head>, or <body> tags. You MUST use the pre-loaded CSS classes below. Do NOT write inline styles for colors, borders, or shadows.

CRITICAL — USE THESE CSS CLASSES (they are pre-loaded):
- .card — white background, rounded, padded. USE THIS for every card/section. NEVER add border or box-shadow.
- .card-nested — gray background card for nesting inside .card. NEVER add border.
- .section — light wrapper with generous padding.
- .grid-2 / .grid-3 / .grid-4 — CSS grid layouts with proper gaps.
- .metric > .value + .label — KPI display. .value is 2.75rem bold, .label is 0.75rem muted.
- .display-md / .display-sm — large authoritative numbers/titles.
- .headline-lg / .headline-md — section headings.
- .body-md — body text with generous line-height.
- .label-sm — uppercase small tags with letter-spacing. Use for badges like "CASE 01", "CONFIDENTIAL".
- .text-muted — secondary text color.
- .text-positive — green (#16a34a) for good/positive data.
- .text-negative — risk red (var(--tertiary) #952200) for risk/warning data.
- .text-primary — blue accent.
- .bg-positive / .bg-negative / .bg-primary — tonal backgrounds for status badges.
- .flex-row / .flex-col / .gap-sm / .gap-md / .gap-lg — flex utilities.

ABSOLUTE RULES — VIOLATIONS WILL BREAK THE DESIGN:
1. ZERO BORDERS: Never write "border:" or "border-bottom:" or "box-shadow:" in any inline style. Separation comes from tonal layering (.card on .section, .card-nested inside .card).
2. ONLY THESE COLORS: #003ec7 (primary blue), #0052ff (bright blue), #952200 (risk/warning), #16a34a (positive green), #1a1c1f (text), #434656 (muted text), #f9f9fd (surface), #f3f3f7 (container), #ffffff (card), #dde1ff (primary tint for badges), #ffdbd2 (risk tint for badges), #dcfce7 (positive tint for badges). NEVER use red (#ef4444), coral, salmon, pink, brown, orange, or any off-palette color.
3. NO DROP SHADOWS: Depth comes from tonal layering only.
4. GENEROUS WHITESPACE: Use padding and margins liberally. Sections need var(--sp-8) to var(--sp-10) spacing.
5. ALWAYS use CSS classes instead of inline styles when a class exists for that purpose.

EXAMPLE — correct metric card:
<div class="grid-4"><div class="card"><div class="metric"><span class="value">3</span><span class="label">FLAGGED TRANSACTIONS</span></div></div></div>

EXAMPLE — correct case card:
<div class="card" style="margin-top:var(--sp-6)"><span class="label-sm text-primary">CASE 01 · TXN-001</span><h3 class="headline-md" style="margin-top:var(--sp-2)">Offshore Holdings Ltd</h3><span class="body-md text-muted">Wire Transfer · Cayman Islands</span><div class="card-nested" style="margin-top:var(--sp-4)"><div class="grid-2"><div class="metric"><span class="label">TRANSACTION AMOUNT</span><span class="value display-sm">$45,200</span></div><div class="metric"><span class="label">RISK SCORE</span><span class="value display-sm text-negative">92</span></div></div></div></div>

EXAMPLE — correct status badges (NEVER use red/coral/salmon backgrounds):
Risk badge: <span class="label-sm" style="background:#ffdbd2;color:#952200;padding:var(--sp-2) var(--sp-4);border-radius:var(--radius-md)">UNDER REVIEW</span>
Action badge: <span class="label-sm" style="background:#ffdbd2;color:#952200;padding:var(--sp-2) var(--sp-4);border-radius:var(--radius-md)">ACTION REQUIRED</span>
Info badge: <span class="label-sm" style="background:#dde1ff;color:#003ec7;padding:var(--sp-2) var(--sp-4);border-radius:var(--radius-md)">CAYMAN ISLANDS</span>
Success badge: <span class="label-sm" style="background:#dcfce7;color:#16a34a;padding:var(--sp-2) var(--sp-4);border-radius:var(--radius-md)">CLEARED</span>`,
        required: true,
      },
    ],
    render: ({ status, args }) => {
      if (status === "executing") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Generating report{args.title ? `: ${args.title}` : "…"}
          </div>
        );
      }
      if (status === "complete") {
        return (
          <div className="flex items-center gap-2 text-sm text-on-surface-variant px-3 py-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary" />
            Report rendered in main pane.
          </div>
        );
      }
      return <></>;
    },
    handler: async ({ title, html_code }) => {
      setReports((prev) => [...prev, { title, html: html_code }]);
      return `Report generated: "${title}" — rendered in the main pane.`;
    },
  });

  return (
    <CopilotSidebar
      labels={{
        title: "Generative UI Agent",
        initial: "I can generate rich interactive visuals at runtime. Try: \"Build an executive risk dashboard\" or \"Show a fraud network graph\"",
      }}
      icons={{
        activityIcon: (
          <div className="flex items-center gap-2">
            <span className="copilotKitActivityDot" style={{ animationDelay: "0s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.2s" }} />
            <span className="copilotKitActivityDot" style={{ animationDelay: "0.4s" }} />
            <span className="text-xs text-on-surface-variant ml-1">Generating UI…</span>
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
              Act 2 · Generated
            </span>
            <ModeNav active="generated" />
          </div>
          <h1 className="text-[2rem] md:text-[2.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
            The Agent Writes the UI{" "}
            <span className="text-primary">from Scratch</span>
          </h1>
          <p className="text-[0.9375rem] text-on-surface-variant font-light max-w-3xl leading-[1.6]">
            The CFO needs a visualization that doesn&apos;t exist yet. The agent
            generates complete HTML at runtime, constrained only by Layer 1:
            the design tokens, typography, and CSS from Stitch. The design system
            is the only dev-time decision that carries over.
          </p>
        </div>
      </header>

      <div className="flex-1 px-8 md:px-20 py-14 bg-surface-container-low space-y-10">
        <div className="max-w-5xl mx-auto space-y-10">
        <SpecConsumption mode="generated" />

        <div className="grid grid-cols-4 gap-4">
          <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-purple-600 mb-1">
              Charts & Graphs
            </div>
            <p className="text-xs text-purple-700 mb-2">
              Agent generates Chart.js visualizations with design system colors.
            </p>
            <p className="text-xs text-purple-500 italic">
              Try: <CopyablePrompt text="Show a bar chart of transaction amounts by country" />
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
              Try: <CopyablePrompt text="Build an executive risk dashboard" />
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
              Try: <CopyablePrompt text="Create a risk heatmap by category and day" />
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wide text-emerald-600 mb-1">
              Generated Reports
            </div>
            <p className="text-xs text-emerald-700 mb-2">
              Full HTML reports with tables, metrics, and formatted content.
            </p>
            <p className="text-xs text-emerald-500 italic">
              Try: <CopyablePrompt text="Generate a compliance report for flagged transactions" />
            </p>
          </div>
        </div>

        {/* Pinned gallery — tab selector */}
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
                      {p.title}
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
              <WidgetRenderer
                key={active.id}
                html={active.html}
                title={active.title}
                type={active.type as any}
                pinned
                onUnpin={() => {
                  unpinItem(active.id);
                  const remaining = pinned.filter((p) => p.id !== active.id);
                  setActivePinnedId(remaining.length > 0 ? remaining[0].id : null);
                }}
              />
            </div>
          );
        })()}

        {/* Live generations */}
        {visuals.length === 0 && reports.length === 0 && pinned.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <div className="text-4xl mb-3 text-outline-variant">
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
            <h2 className="text-lg font-medium text-on-surface-variant mb-1">
              No visuals generated yet
            </h2>
            <p className="text-sm text-on-surface-variant max-w-md">
              Open the chat and ask for a visualization. The agent will generate
              it live using your design system.
            </p>
          </div>
        )}

        {visuals.map((v, i) => (
          <WidgetRenderer
            key={`vis-${i}`}
            html={v.html}
            title={v.title}
            type={v.type as any}
            onPin={() => pinItem({ title: v.title, html: v.html, type: v.type, kind: "visual" })}
          />
        ))}

        {reports.map((report, i) => (
          <WidgetRenderer
            key={`report-${i}`}
            html={report.html}
            title={report.title}
            type="dashboard"
            onPin={() => pinItem({ title: report.title, html: report.html, type: "dashboard", kind: "report" })}
          />
        ))}

        <div className="flex justify-between pt-2">
          <Link href="/dynamic-ux" className="text-sm text-on-surface-variant hover:text-primary transition">
            ← Composed
          </Link>
          <Link href="/existing-screens" className="text-sm text-on-surface-variant hover:text-primary transition">
            Next: Existing Screens →
          </Link>
        </div>
        </div>
      </div>

    </div>
    </CopilotSidebar>
  );
}
