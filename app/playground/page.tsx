"use client";

import { useState, useMemo } from "react";
import A2UIRenderer, { A2UISpec } from "@/lib/a2ui-renderer";
import { CATALOG } from "@/lib/a2ui-catalog";
import Link from "next/link";

/* ── Component schema definitions ── */

interface PropDef {
  type: string;
  default?: string;
  required?: boolean;
  options?: string[];
  description?: string;
}

interface ComponentSchema {
  category: string;
  description: string;
  props: Record<string, PropDef>;
  childrenAllowed?: boolean;
  example: A2UISpec;
}

const SCHEMAS: Record<string, ComponentSchema> = {
  // Domain-specific
  "transaction-list": {
    category: "Domain",
    description: "Table of banking transactions with risk scores",
    props: {
      title: { type: "string" },
      transaction_ids: {
        type: "string",
        default: '"all"',
        description: 'Use "all", "high-risk", "flagged", "pending", or comma-separated IDs',
      },
    },
    example: { components: [{ type: "transaction-list", props: { title: "Flagged Transactions", transaction_ids: "flagged" } }] },
  },
  "risk-metric-card": {
    category: "Domain",
    description: "Risk metric display with trend indicator",
    props: {
      title: { type: "string", required: true },
      value: { type: "number | string", required: true },
      subtitle: { type: "string" },
      variant: { type: "string", default: '"default"', options: ["default", "danger", "warning", "success"] },
      trend: { type: "string", default: '"neutral"', options: ["up", "down", "neutral"] },
    },
    example: {
      components: [
        {
          type: "row", props: { gap: 4 }, children: [
            { type: "risk-metric-card", props: { title: "Fraud Score", value: 87, variant: "danger", trend: "up", subtitle: "Last 7 days" } },
            { type: "risk-metric-card", props: { title: "Compliance", value: "94%", variant: "success", trend: "up", subtitle: "Monthly" } },
            { type: "risk-metric-card", props: { title: "AML Alerts", value: 5, variant: "warning", trend: "down", subtitle: "This week" } },
          ],
        },
      ],
    },
  },
  "cfo-summary-card": {
    category: "Domain",
    description: "Executive summary card for CFO",
    props: {
      title: { type: "string", default: '"CFO Summary"' },
      summary: { type: "string", required: true },
      highlights: { type: "string[]" },
      totalExposure: { type: "number" },
      recommendation: { type: "string" },
    },
    example: {
      components: [{
        type: "cfo-summary-card",
        props: {
          summary: "Risk exposure up 15% this week due to cross-border transactions.",
          highlights: ["3 flagged for review", "KYC pending for 2 merchants"],
          totalExposure: 285000,
          recommendation: "Hold Panama corridor pending AML review.",
        },
      }],
    },
  },
  "audit-trail": {
    category: "Domain",
    description: "Audit log with timestamped entries",
    props: {
      title: { type: "string", default: '"Audit Trail"' },
      entries: { type: "AuditEntry[]", required: true, description: "{ timestamp, action, actor, detail? }" },
    },
    example: {
      components: [{
        type: "audit-trail",
        props: {
          entries: [
            { timestamp: "2026-03-23 09:15", action: "Transaction flagged", actor: "System", detail: "TXN-007" },
            { timestamp: "2026-03-23 08:42", action: "KYC initiated", actor: "Agent", detail: "Global Trade LLC" },
          ],
        },
      }],
    },
  },
  "data-table": {
    category: "Domain",
    description: "Generic data table with columns and rows",
    props: {
      title: { type: "string" },
      columns: { type: "string[]", required: true },
      rows: { type: "Record<string, string | number>[]", required: true },
    },
    example: {
      components: [{
        type: "data-table",
        props: {
          title: "Top Risk Countries",
          columns: ["Country", "Transactions", "Risk Score"],
          rows: [
            { Country: "Nigeria", Transactions: 34, "Risk Score": 82 },
            { Country: "Panama", Transactions: 18, "Risk Score": 76 },
          ],
        },
      }],
    },
  },
  "stat-card": {
    category: "Domain",
    description: "Simple statistic card",
    props: {
      label: { type: "string", required: true },
      value: { type: "string | number", required: true },
      description: { type: "string" },
    },
    example: {
      components: [{
        type: "row", props: { gap: 4 }, children: [
          { type: "stat-card", props: { label: "Total", value: "1,247", description: "+12% MoM" } },
          { type: "stat-card", props: { label: "Flagged", value: 23, description: "Pending review" } },
        ],
      }],
    },
  },

  // Layout
  row: {
    category: "Layout",
    description: "Flexbox row container",
    childrenAllowed: true,
    props: {
      justify: { type: "string", default: '"start"', options: ["start", "center", "end", "between", "around", "evenly"] },
      align: { type: "string", default: '"center"', options: ["start", "center", "end", "stretch"] },
      gap: { type: "number", default: "4" },
    },
    example: {
      components: [{
        type: "row", props: { gap: 4, justify: "between", align: "center" }, children: [
          { type: "button", props: { label: "Left", variant: "outline" } },
          { type: "text", props: { text: "Center content", variant: "body" } },
          { type: "button", props: { label: "Right", variant: "primary" } },
        ],
      }],
    },
  },
  column: {
    category: "Layout",
    description: "Flexbox column container",
    childrenAllowed: true,
    props: {
      justify: { type: "string", default: '"start"', options: ["start", "center", "end", "between", "around"] },
      align: { type: "string", default: '"stretch"', options: ["start", "center", "end", "stretch"] },
      gap: { type: "number", default: "4" },
    },
    example: {
      components: [{
        type: "column", props: { gap: 3, align: "start" }, children: [
          { type: "text", props: { text: "First item", variant: "h4" } },
          { type: "text", props: { text: "Second item", variant: "body" } },
          { type: "button", props: { label: "Action", variant: "primary" } },
        ],
      }],
    },
  },
  list: {
    category: "Layout",
    description: "List of items with optional status",
    props: {
      title: { type: "string" },
      items: { type: "ListItem[]", required: true, description: "{ label, detail?, status? }" },
      direction: { type: "string", default: '"vertical"', options: ["vertical", "horizontal"] },
    },
    example: {
      components: [{
        type: "list",
        props: {
          title: "Task Progress",
          items: [
            { label: "KYC Verification", detail: "Global Trade LLC", status: "completed" },
            { label: "Fraud Analysis", detail: "TXN-007", status: "in-progress" },
            { label: "Compliance Report", detail: "Q1 2026", status: "queued" },
          ],
        },
      }],
    },
  },

  // Display
  text: {
    category: "Display",
    description: "Text with typography variants",
    props: {
      text: { type: "string", required: true },
      variant: { type: "string", default: '"body"', options: ["h1", "h2", "h3", "h4", "h5", "caption", "body"] },
    },
    example: {
      components: [
        { type: "text", props: { text: "Heading 1", variant: "h1" } },
        { type: "text", props: { text: "Heading 3", variant: "h3" } },
        { type: "text", props: { text: "Body text for paragraphs and descriptions.", variant: "body" } },
        { type: "text", props: { text: "Caption for secondary information", variant: "caption" } },
      ],
    },
  },
  image: {
    category: "Display",
    description: "Image with fit and shape options",
    props: {
      url: { type: "string", required: true },
      alt: { type: "string" },
      fit: { type: "string", default: '"cover"', options: ["cover", "contain", "fill", "none"] },
      variant: { type: "string", default: '"rounded"', options: ["rounded", "square", "circle"] },
    },
    example: {
      components: [{
        type: "row", props: { gap: 4 }, children: [
          { type: "image", props: { url: "https://picsum.photos/seed/a2ui/120/120", alt: "Rounded", variant: "rounded" } },
          { type: "image", props: { url: "https://picsum.photos/seed/a2ui2/120/120", alt: "Circle", variant: "circle" } },
          { type: "image", props: { url: "https://picsum.photos/seed/a2ui3/120/120", alt: "Square", variant: "square" } },
        ],
      }],
    },
  },
  icon: {
    category: "Display",
    description: "Icon from built-in icon set",
    props: {
      name: {
        type: "string",
        required: true,
        options: [
          "check", "close", "warning", "info", "error", "add", "remove", "search",
          "settings", "person", "security", "finance", "chart", "arrow_up", "arrow_down",
          "star", "flag", "clock", "mail", "database", "cloud",
        ],
      },
      size: { type: "string", default: '"md"', options: ["sm", "md", "lg"] },
    },
    example: {
      components: [{
        type: "row", props: { gap: 3 }, children: [
          { type: "icon", props: { name: "check", size: "lg" } },
          { type: "icon", props: { name: "warning", size: "lg" } },
          { type: "icon", props: { name: "security", size: "lg" } },
          { type: "icon", props: { name: "finance", size: "lg" } },
          { type: "icon", props: { name: "chart", size: "lg" } },
          { type: "icon", props: { name: "person", size: "lg" } },
          { type: "icon", props: { name: "database", size: "lg" } },
          { type: "icon", props: { name: "cloud", size: "lg" } },
          { type: "icon", props: { name: "star", size: "lg" } },
          { type: "icon", props: { name: "flag", size: "lg" } },
        ],
      }],
    },
  },
  divider: {
    category: "Display",
    description: "Horizontal or vertical divider line",
    props: {
      axis: { type: "string", default: '"horizontal"', options: ["horizontal", "vertical"] },
    },
    example: {
      components: [
        { type: "text", props: { text: "Above the divider", variant: "body" } },
        { type: "divider", props: { axis: "horizontal" } },
        { type: "text", props: { text: "Below the divider", variant: "caption" } },
      ],
    },
  },

  // Interactive
  button: {
    category: "Interactive",
    description: "Clickable button with variants",
    props: {
      label: { type: "string" },
      variant: { type: "string", default: '"primary"', options: ["primary", "secondary", "outline", "ghost"] },
      disabled: { type: "boolean", default: "false" },
    },
    example: {
      components: [{
        type: "row", props: { gap: 3 }, children: [
          { type: "button", props: { label: "Primary", variant: "primary" } },
          { type: "button", props: { label: "Secondary", variant: "secondary" } },
          { type: "button", props: { label: "Outline", variant: "outline" } },
          { type: "button", props: { label: "Ghost", variant: "ghost" } },
          { type: "button", props: { label: "Disabled", variant: "primary", disabled: true } },
        ],
      }],
    },
  },
  "text-field": {
    category: "Interactive",
    description: "Text input field",
    props: {
      label: { type: "string" },
      value: { type: "string" },
      placeholder: { type: "string" },
      textFieldType: { type: "string", default: '"shortText"', options: ["shortText", "longText", "number", "obscured", "date"] },
      error: { type: "string" },
    },
    example: {
      components: [
        { type: "text-field", props: { label: "Name", placeholder: "Enter your name" } },
        { type: "text-field", props: { label: "Bio", placeholder: "Tell us about yourself", textFieldType: "longText" } },
        { type: "text-field", props: { label: "Amount", placeholder: "0.00", textFieldType: "number" } },
        { type: "text-field", props: { label: "Email", value: "bad-email", error: "Invalid email address" } },
      ],
    },
  },
  checkbox: {
    category: "Interactive",
    description: "Boolean toggle checkbox",
    props: {
      label: { type: "string", required: true },
      value: { type: "boolean", default: "false" },
    },
    example: {
      components: [
        { type: "checkbox", props: { label: "Enable notifications", value: true } },
        { type: "checkbox", props: { label: "Subscribe to newsletter", value: false } },
      ],
    },
  },
  slider: {
    category: "Interactive",
    description: "Range slider input",
    props: {
      label: { type: "string" },
      value: { type: "number", default: "50" },
      minValue: { type: "number", default: "0" },
      maxValue: { type: "number", default: "100" },
    },
    example: {
      components: [
        { type: "slider", props: { label: "Risk Threshold", value: 75, minValue: 0, maxValue: 100 } },
        { type: "slider", props: { label: "Confidence", value: 30, minValue: 0, maxValue: 100 } },
      ],
    },
  },
  "date-time-input": {
    category: "Interactive",
    description: "Date and/or time picker",
    props: {
      label: { type: "string" },
      value: { type: "string" },
      enableDate: { type: "boolean", default: "true" },
      enableTime: { type: "boolean", default: "false" },
    },
    example: {
      components: [
        { type: "date-time-input", props: { label: "Start Date", enableDate: true, enableTime: false } },
        { type: "date-time-input", props: { label: "Deadline", enableDate: true, enableTime: true } },
      ],
    },
  },
  "choice-picker": {
    category: "Interactive",
    description: "Multi-select dropdown picker",
    props: {
      label: { type: "string" },
      options: { type: "string[]", required: true },
      selections: { type: "string[]" },
      maxAllowedSelections: { type: "number", default: "1" },
    },
    example: {
      components: [
        { type: "choice-picker", props: { label: "Department", options: ["Risk", "Compliance", "Engineering", "Finance"], maxAllowedSelections: 1 } },
        { type: "choice-picker", props: { label: "Tags", options: ["Urgent", "Review", "Approved", "Pending"], selections: ["Urgent"], maxAllowedSelections: 3 } },
      ],
    },
  },

  // Container
  card: {
    category: "Container",
    description: "Card container with visual variants",
    childrenAllowed: true,
    props: {
      title: { type: "string" },
      variant: { type: "string", default: '"elevated"', options: ["elevated", "outlined", "filled"] },
    },
    example: {
      components: [{
        type: "row", props: { gap: 4 }, children: [
          { type: "card", props: { title: "Elevated", variant: "elevated" }, children: [{ type: "text", props: { text: "Default shadow card", variant: "body" } }] },
          { type: "card", props: { title: "Outlined", variant: "outlined" }, children: [{ type: "text", props: { text: "Border-only card", variant: "body" } }] },
          { type: "card", props: { title: "Filled", variant: "filled" }, children: [{ type: "text", props: { text: "Background-filled card", variant: "body" } }] },
        ],
      }],
    },
  },
  modal: {
    category: "Container",
    description: "Modal dialog triggered by button",
    childrenAllowed: true,
    props: {
      triggerLabel: { type: "string", default: '"Open"' },
      title: { type: "string" },
    },
    example: {
      components: [{
        type: "modal",
        props: { triggerLabel: "Open Modal", title: "Example Modal" },
        children: [{ type: "text", props: { text: "This is content inside a modal dialog.", variant: "body" } }],
      }],
    },
  },
  tabs: {
    category: "Container",
    description: "Tabbed interface",
    props: {
      tabItems: { type: "TabItem[]", required: true, description: "{ title, content? }" },
    },
    example: {
      components: [{
        type: "tabs",
        props: {
          tabItems: [
            { title: "Overview", content: "High-level summary of all metrics and KPIs." },
            { title: "Details", content: "Detailed breakdown with supporting data." },
            { title: "Actions", content: "Recommended next steps and pending tasks." },
          ],
        },
      }],
    },
  },
};

/* ── Preset examples ── */

const PRESETS: { name: string; spec: A2UISpec }[] = [
  {
    name: "Risk Dashboard",
    spec: {
      components: [
        { type: "text", props: { text: "Risk Dashboard", variant: "h2" } },
        {
          type: "row",
          props: { gap: 4, justify: "between" },
          children: [
            { type: "risk-metric-card", props: { title: "Fraud Score", value: 87, variant: "danger", trend: "up", subtitle: "Last 7 days" } },
            { type: "risk-metric-card", props: { title: "KYC Compliance", value: "94%", variant: "success", trend: "up", subtitle: "Monthly avg" } },
            { type: "risk-metric-card", props: { title: "AML Alerts", value: 12, variant: "warning", trend: "down", subtitle: "This week" } },
          ],
        },
      ],
    },
  },
  {
    name: "Form Controls",
    spec: {
      components: [
        { type: "text", props: { text: "Interactive Controls", variant: "h3" } },
        {
          type: "card",
          props: { title: "User Preferences", variant: "outlined" },
          children: [
            { type: "text-field", props: { label: "Full Name", placeholder: "Enter your name" } },
            { type: "text-field", props: { label: "Email", placeholder: "user@example.com" } },
            { type: "choice-picker", props: { label: "Department", options: ["Risk", "Compliance", "Engineering", "Finance"], maxAllowedSelections: 1 } },
            { type: "slider", props: { label: "Risk Threshold", value: 75, minValue: 0, maxValue: 100 } },
            { type: "checkbox", props: { label: "Enable email notifications", value: true } },
            { type: "date-time-input", props: { label: "Review Date", enableDate: true, enableTime: false } },
            {
              type: "row",
              props: { gap: 3, justify: "end" },
              children: [
                { type: "button", props: { label: "Cancel", variant: "outline" } },
                { type: "button", props: { label: "Submit", variant: "primary" } },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    name: "Data Table + Stats",
    spec: {
      components: [
        { type: "text", props: { text: "Monthly Summary", variant: "h3" } },
        {
          type: "row",
          props: { gap: 4 },
          children: [
            { type: "stat-card", props: { label: "Total Transactions", value: "1,247", description: "+12% from last month" } },
            { type: "stat-card", props: { label: "Flagged", value: 23, description: "Pending review" } },
            { type: "stat-card", props: { label: "Resolved", value: 18, description: "This week" } },
          ],
        },
        { type: "divider", props: { axis: "horizontal" } },
        {
          type: "data-table",
          props: {
            title: "Top Risk Countries",
            columns: ["Country", "Transactions", "Avg Risk Score", "Flagged"],
            rows: [
              { Country: "Nigeria", Transactions: 34, "Avg Risk Score": 82, Flagged: 12 },
              { Country: "Panama", Transactions: 18, "Avg Risk Score": 76, Flagged: 7 },
              { Country: "Russia", Transactions: 22, "Avg Risk Score": 71, Flagged: 5 },
            ],
          },
        },
      ],
    },
  },
  {
    name: "CFO Summary",
    spec: {
      components: [
        {
          type: "cfo-summary-card",
          props: {
            summary: "Weekly risk exposure has increased 15% driven primarily by cross-border transactions to high-risk jurisdictions.",
            highlights: [
              "3 transactions flagged for immediate review",
              "KYC verification pending for 2 merchants",
              "AML threshold breached on Panama corridor",
            ],
            totalExposure: 285000,
            recommendation: "Recommend temporary hold on Panama corridor pending AML review completion.",
          },
        },
        {
          type: "audit-trail",
          props: {
            title: "Recent Actions",
            entries: [
              { timestamp: "2026-03-23 09:15", action: "Transaction flagged", actor: "System", detail: "TXN-007 auto-flagged by rule engine" },
              { timestamp: "2026-03-23 08:42", action: "KYC initiated", actor: "Agent", detail: "Merchant: Global Trade LLC" },
              { timestamp: "2026-03-22 16:30", action: "Report generated", actor: "CFO", detail: "Weekly risk summary exported" },
            ],
          },
        },
      ],
    },
  },
  {
    name: "Layout + Icons",
    spec: {
      components: [
        { type: "text", props: { text: "Layout & Display Demo", variant: "h3" } },
        {
          type: "tabs",
          props: {
            tabItems: [
              { title: "Icons", content: "See the icon grid below." },
              { title: "Lists", content: "Check out list variants." },
              { title: "Typography", content: "All text variants in one view." },
            ],
          },
        },
        {
          type: "card",
          props: { title: "Icon Gallery", variant: "filled" },
          children: [
            {
              type: "row",
              props: { gap: 4, justify: "start" },
              children: [
                { type: "icon", props: { name: "check", size: "lg" } },
                { type: "icon", props: { name: "warning", size: "lg" } },
                { type: "icon", props: { name: "security", size: "lg" } },
                { type: "icon", props: { name: "finance", size: "lg" } },
                { type: "icon", props: { name: "chart", size: "lg" } },
                { type: "icon", props: { name: "person", size: "lg" } },
                { type: "icon", props: { name: "database", size: "lg" } },
                { type: "icon", props: { name: "cloud", size: "lg" } },
              ],
            },
          ],
        },
        {
          type: "list",
          props: {
            title: "Task Progress",
            items: [
              { label: "KYC Verification", detail: "Global Trade LLC", status: "completed" },
              { label: "Fraud Analysis", detail: "TXN-007", status: "in-progress" },
              { label: "Compliance Report", detail: "Q1 2026", status: "queued" },
            ],
          },
        },
        {
          type: "column",
          props: { gap: 2 },
          children: [
            { type: "text", props: { text: "Heading 1", variant: "h1" } },
            { type: "text", props: { text: "Heading 2", variant: "h2" } },
            { type: "text", props: { text: "Heading 3", variant: "h3" } },
            { type: "text", props: { text: "Body text with default variant.", variant: "body" } },
            { type: "text", props: { text: "Caption text for secondary info.", variant: "caption" } },
          ],
        },
      ],
    },
  },
];

/* ── Page Component ── */

export default function PlaygroundPage() {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(PRESETS[0].spec, null, 2));
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parsedSpec = useMemo<A2UISpec | null>(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      setError(null);
      return parsed;
    } catch (e: any) {
      setError(e.message);
      return null;
    }
  }, [jsonInput]);

  const categories = useMemo(() => {
    const cats: Record<string, string[]> = {};
    for (const [key, schema] of Object.entries(SCHEMAS)) {
      const cat = schema.category;
      if (!cats[cat]) cats[cat] = [];
      cats[cat].push(key);
    }
    return cats;
  }, []);

  const loadPreset = (preset: (typeof PRESETS)[number]) => {
    setJsonInput(JSON.stringify(preset.spec, null, 2));
    setSelectedComponent(null);
  };

  const selectedSchema = selectedComponent ? SCHEMAS[selectedComponent] : null;

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <h1 className="text-lg font-semibold">A2UI Playground</h1>
        </div>
        <span className="text-[10px] px-2 py-1 rounded bg-emerald-50 text-emerald-600 font-medium uppercase tracking-wide">
          Playground
        </span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar — Catalog browser */}
        <div className="w-72 border-r border-slate-200 bg-white overflow-y-auto flex-shrink-0">
          <div className="p-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700">Component Catalog</h2>
            <p className="text-xs text-slate-500 mt-1">{Object.keys(CATALOG).length} components available</p>
          </div>

          {Object.entries(categories).map(([category, components]) => (
            <div key={category}>
              <div className="px-4 py-2 bg-slate-50 border-b border-slate-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{category}</span>
              </div>
              {components.map((name) => (
                <button
                  key={name}
                  onClick={() => setSelectedComponent(selectedComponent === name ? null : name)}
                  className={`w-full text-left px-4 py-2 text-sm border-b border-slate-50 transition-colors ${
                    selectedComponent === name
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <code className="text-xs">{name}</code>
                  <p className="text-[11px] text-slate-500 mt-0.5">{SCHEMAS[name]?.description}</p>
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Middle — Schema detail + JSON editor */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Schema detail panel */}
          {selectedSchema && selectedComponent && (
            <div className="border-b border-slate-200 bg-white overflow-y-auto" style={{ maxHeight: "50%" }}>
              <div className="p-4 pb-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-800">
                      <code>{selectedComponent}</code>
                    </h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                      {selectedSchema.category}
                    </span>
                    {selectedSchema.childrenAllowed && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-50 text-purple-600">
                        children
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedComponent(null)}
                    className="text-slate-400 hover:text-slate-600 text-xs"
                  >
                    Close
                  </button>
                </div>
                <p className="text-xs text-slate-600 mb-3">{selectedSchema.description}</p>

                <table className="w-full text-xs mb-4">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-slate-100">
                      <th className="pb-1 pr-3 font-medium">Prop</th>
                      <th className="pb-1 pr-3 font-medium">Type</th>
                      <th className="pb-1 pr-3 font-medium">Default</th>
                      <th className="pb-1 font-medium">Options / Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(selectedSchema.props).map(([propName, def]) => (
                      <tr key={propName} className="border-b border-slate-50">
                        <td className="py-1.5 pr-3 font-mono text-slate-800">
                          {propName}
                          {def.required && <span className="text-red-400 ml-0.5">*</span>}
                        </td>
                        <td className="py-1.5 pr-3 text-blue-600 font-mono">{def.type}</td>
                        <td className="py-1.5 pr-3 text-slate-500 font-mono">{def.default ?? "—"}</td>
                        <td className="py-1.5 text-slate-500">
                          {def.options ? def.options.join(" | ") : def.description ?? ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Live component preview */}
              <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Preview</span>
                  <button
                    onClick={() => setJsonInput(JSON.stringify(selectedSchema.example, null, 2))}
                    className="text-[10px] text-blue-500 hover:text-blue-700"
                  >
                    Load in editor
                  </button>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <A2UIRenderer spec={selectedSchema.example} />
                </div>
              </div>
            </div>
          )}

          {/* Presets bar */}
          <div className="border-b border-slate-200 bg-white px-4 py-2 flex items-center gap-2 overflow-x-auto flex-shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Presets:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => loadPreset(preset)}
                className="text-xs px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors whitespace-nowrap"
              >
                {preset.name}
              </button>
            ))}
          </div>

          {/* Editor + Preview split */}
          <div className="flex-1 flex overflow-hidden">
            {/* JSON Editor */}
            <div className="w-1/2 flex flex-col border-r border-slate-200">
              <div className="px-4 py-2 bg-slate-800 text-slate-300 text-xs flex items-center justify-between flex-shrink-0">
                <span className="font-mono">A2UI Spec (JSON)</span>
                {error && <span className="text-red-400 truncate ml-2">Error: {error}</span>}
                {!error && parsedSpec && (
                  <span className="text-emerald-400">
                    Valid — {parsedSpec.components?.length ?? 0} component{(parsedSpec.components?.length ?? 0) !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                spellCheck={false}
                className="flex-1 p-4 font-mono text-xs bg-slate-900 text-slate-200 resize-none focus:outline-none leading-relaxed"
                placeholder="Paste or type your A2UI spec JSON here..."
              />
            </div>

            {/* Live Preview */}
            <div className="w-1/2 flex flex-col">
              <div className="px-4 py-2 bg-slate-100 text-slate-600 text-xs flex items-center justify-between flex-shrink-0">
                <span className="font-medium">Live Preview</span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 bg-white">
                {error ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="text-3xl text-red-300 mb-2">!</div>
                      <p className="text-sm text-red-500 font-medium">Invalid JSON</p>
                      <p className="text-xs text-red-400 mt-1 max-w-xs">{error}</p>
                    </div>
                  </div>
                ) : parsedSpec ? (
                  <A2UIRenderer spec={parsedSpec} />
                ) : (
                  <div className="flex items-center justify-center h-full text-sm text-slate-400">
                    Enter a valid A2UI spec to see the preview
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
