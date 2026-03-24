export type SpecItem = {
  label: string;
  layer: 1 | 2 | 3;
  primary: boolean;
};

export const SPEC_ITEMS: SpecItem[] = [
  // Layer 1: Design System
  { label: "design.md", layer: 1, primary: true },
  { label: "HTML / CSS", layer: 1, primary: true },
  { label: "Tokens", layer: 1, primary: true },
  { label: "Typography", layer: 1, primary: true },
  // Layer 2: Component Catalog
  { label: "A11y", layer: 2, primary: false },
  { label: "Compliance", layer: 2, primary: false },
  { label: "Security", layer: 2, primary: false },
  { label: "Component Catalog", layer: 2, primary: true },
  // Layer 3: Pre-built Views
  { label: "Pre-built Views", layer: 3, primary: true },
];

export type DemoMode = "pre-built" | "composed" | "generated" | "existing";

export const MODES: {
  id: DemoMode;
  label: string;
  href: string;
  activeLayers: number[];
  emphasisLayer: number | null;
  annotation: string;
}[] = [
  {
    id: "pre-built",
    label: "Pre-built",
    href: "/static-ux",
    activeLayers: [1, 2, 3],
    emphasisLayer: 3,
    annotation:
      "All 9 spec items consumed. Everything was decided at dev time — the agent only decides when to surface it.",
  },
  {
    id: "composed",
    label: "Composed",
    href: "/dynamic-ux",
    activeLayers: [1, 2],
    emphasisLayer: 2,
    annotation:
      "8 spec items consumed. The catalog defines what's available; the agent decides how to arrange it.",
  },
  {
    id: "generated",
    label: "Generated",
    href: "/generative-ux",
    activeLayers: [1],
    emphasisLayer: 1,
    annotation:
      "4 spec items consumed. Only the design system carries over — the agent decides what to build.",
  },
  {
    id: "existing",
    label: "Existing Screens",
    href: "/existing-screens",
    activeLayers: [],
    emphasisLayer: null,
    annotation:
      "Spec bypassed. The UI predates the spec — the agent reads live context via WebMCP.",
  },
];
