import Link from "next/link";

const acts = [
  {
    number: 1,
    title: "It Starts with a Specification",
    takeaway:
      "The spec governs agents at every stage — from the dev-time agents that build your system to the runtime agents that operate it.",
    tiles: [
      {
        href: "/foundation",
        tag: "Foundation",
        tagColor: "bg-slate-100 text-slate-600",
        headline: "From Design Doc to Component Catalog",
        description:
          "design.md defines the system. Dev-time agents (Stitch, Claude) generate components. The catalog becomes the security boundary runtime agents operate within.",
        hoverColor: "hover:border-slate-400",
      },
    ],
  },
  {
    number: 2,
    title: "One Catalog, Four Ways to Render",
    takeaway:
      "You pick the right level of trust per use case — not everything needs to be generative.",
    tiles: [
      {
        href: "/static-ux",
        tag: "Pre-built",
        tagColor: "bg-violet-50 text-violet-600",
        headline: "Pre-built",
        description:
          "Agent surfaces a whole capability. No composition, no generation — just routing.",
        hoverColor: "hover:border-violet-300",
      },
      {
        href: "/dynamic-ux",
        tag: "Composed",
        tagColor: "bg-blue-50 text-blue-600",
        headline: "Composed",
        description:
          "Agent assembles the screen at runtime from trusted catalog components.",
        hoverColor: "hover:border-blue-300",
      },
      {
        href: "/generative-ux",
        tag: "Generated",
        tagColor: "bg-purple-50 text-purple-600",
        headline: "Generated",
        description:
          "Agent writes complete HTML at runtime, styled by the design system.",
        hoverColor: "hover:border-purple-300",
      },
      {
        href: "/existing-screens",
        tag: "Existing Screens",
        tagColor: "bg-amber-50 text-amber-600",
        headline: "Existing Screens",
        description:
          "Legacy dashboard stays as-is. Agent overlays via copilot + WebMCP.",
        hoverColor: "hover:border-amber-300",
      },
    ],
  },
  {
    number: 3,
    title: "Your Agent Becomes a Platform",
    takeaway:
      "Building to spec + open protocols means partners integrate without extra frontend work.",
    tiles: [
      {
        href: "/mcp-apps",
        tag: "Inbound",
        tagColor: "bg-teal-50 text-teal-600",
        headline: "Inbound: Consuming Capabilities",
        description:
          "Real MCP server with tools — the agent discovers and calls external services.",
        hoverColor: "hover:border-teal-300",
      },
      {
        href: "/third-party",
        tag: "Outbound",
        tagColor: "bg-emerald-50 text-emerald-600",
        headline: "Outbound: Exposing Capabilities",
        description:
          "Partners discover the bank's agent card via A2A and render the same specs.",
        hoverColor: "hover:border-emerald-300",
      },
    ],
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 p-8">
      <div className="max-w-5xl w-full mx-auto space-y-16">
        {/* Hero */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Adaptive Banking Platform
          </h1>
          <p className="text-lg text-slate-600">
            From specification to platform — a three-act story
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 max-w-2xl mx-auto">
            <p className="text-sm text-slate-500">
              Every demo uses the same scenario: a CFO needs to review $136K in
              flagged transactions before Thursday&apos;s board meeting. The question
              isn&apos;t what the agent does — it&apos;s how the UX gets built.
            </p>
          </div>
        </div>

        {/* Acts */}
        {acts.map((act, i) => (
          <div key={act.number} className={i > 0 ? "border-t border-slate-100 pt-12" : ""}>
            <div className="mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Act {act.number}
              </span>
              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                {act.title}
              </h2>
              <p className="text-sm text-slate-500 italic mt-1">
                {act.takeaway}
              </p>
            </div>

            <div
              className={`grid gap-4 ${
                act.tiles.length === 1
                  ? "grid-cols-1 max-w-lg"
                  : act.tiles.length === 2
                  ? "grid-cols-1 md:grid-cols-2 max-w-2xl"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {act.tiles.map((tile) => (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className={`group block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md ${tile.hoverColor}`}
                >
                  <div className="mb-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-medium uppercase tracking-wide ${tile.tagColor}`}
                    >
                      {tile.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mb-1">
                    {tile.headline}
                  </h3>
                  <p className="text-xs text-slate-600">{tile.description}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
