import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero — compact, scenario baked in */}
      <header className="px-8 md:px-20 pt-16 pb-20 bg-surface">
        <div className="max-w-6xl">
          <div className="inline-block bg-primary-container text-on-primary-container px-3 py-1 text-[0.6875rem] uppercase tracking-widest font-bold rounded-sm mb-6">
            A Three-Act Demo
          </div>
          <h1 className="text-[3rem] md:text-[4.5rem] font-extrabold leading-[1.1] tracking-tighter text-on-surface mb-6">
            Specs to Agentic
            <br />
            <span className="text-primary">Experiences</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant font-light max-w-3xl leading-relaxed mb-8">
            How a design specification becomes a living platform — from
            raw design system, through four rendering modes, to full
            agent-to-agent interoperability.
          </p>
          <div className="bg-surface-container-low rounded-lg px-6 py-4 max-w-2xl mb-10">
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-primary block mb-1">
              Scenario
            </span>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              A CFO needs to review $136K in flagged transactions before
              Thursday&apos;s board meeting. Every demo uses this scenario. The
              question isn&apos;t what the agent does — it&apos;s how the UX gets built.
            </p>
          </div>
          <Link
            href="/foundation"
            className="inline-block bg-gradient-to-b from-primary to-primary-dim text-on-primary px-8 py-4 rounded-md text-lg font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/10"
          >
            Start the Demo →
          </Link>
        </div>
      </header>

      {/* Act 1: The Spec */}
      <section id="act1" className="py-20 px-8 md:px-20 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/3">
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-3 block">
                Act 1
              </span>
              <h2 className="text-[2rem] font-bold leading-tight mb-4 text-on-surface">
                It Starts with a Specification
              </h2>
              <p className="text-on-surface-variant leading-relaxed">
                The spec governs agents at every stage — from the dev-time
                agents that build your system to the runtime agents that
                operate it.
              </p>
            </div>
            <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/foundation"
                className="group bg-surface-container-low p-8 rounded-lg hover:bg-surface-container transition-all"
              >
                <span className="material-symbols-outlined text-primary mb-4 text-2xl block">
                  menu_book
                </span>
                <h3 className="text-lg font-bold mb-3">Core Foundation</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  design.md defines the system. Dev-time agents generate
                  components. The catalog becomes the security boundary.
                </p>
                <span className="text-primary font-bold text-sm">
                  Explore Foundation →
                </span>
              </Link>
              <div className="bg-surface-container-low p-8 rounded-lg">
                <span className="material-symbols-outlined text-primary mb-4 text-2xl block">
                  layers
                </span>
                <h3 className="text-lg font-bold mb-3">
                  Enriched Spec Layers
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  Accessibility, compliance, content tone, security policy —
                  the spec accumulates constraints that govern what agents
                  can produce.
                </p>
                <span className="text-on-surface-variant/50 text-sm">
                  Explored within Foundation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 2: The UX Spectrum */}
      <section id="act2" className="py-20 px-8 md:px-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-3 block">
              Act 2
            </span>
            <h2 className="text-[2rem] font-bold leading-tight mb-4">
              One Catalog, Four Ways to Render
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              You pick the right level of trust per use case — not everything
              needs to be generative.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link
              href="/static-ux"
              className="bg-surface-container-lowest p-8 flex flex-col justify-between aspect-[3/4] hover:translate-y-[-8px] transition-transform duration-300"
            >
              <div>
                <span className="text-[0.6rem] font-bold tracking-widest text-on-surface-variant/50 uppercase block mb-4">
                  Mode 01
                </span>
                <h4 className="text-lg font-bold mb-3">Pre-built UX</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Agent surfaces a whole capability. No composition, no
                  generation — just routing.
                </p>
              </div>
              <span className="text-primary mt-4 font-bold text-sm">
                Explore →
              </span>
            </Link>
            <Link
              href="/dynamic-ux"
              className="bg-surface-container-lowest p-8 flex flex-col justify-between aspect-[3/4] hover:translate-y-[-8px] transition-transform duration-300"
            >
              <div>
                <span className="text-[0.6rem] font-bold tracking-widest text-on-surface-variant/50 uppercase block mb-4">
                  Mode 02
                </span>
                <h4 className="text-lg font-bold mb-3">Composed UX</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Agent assembles the screen at runtime from trusted catalog
                  components.
                </p>
              </div>
              <span className="text-primary mt-4 font-bold text-sm">
                Explore →
              </span>
            </Link>
            <Link
              href="/generative-ux"
              className="bg-primary text-on-primary p-8 flex flex-col justify-between aspect-[3/4] hover:translate-y-[-8px] transition-transform duration-300 shadow-2xl shadow-primary/20"
            >
              <div>
                <span className="text-[0.6rem] font-bold tracking-widest text-on-primary/50 uppercase block mb-4">
                  Mode 03
                </span>
                <h4 className="text-lg font-bold mb-3">Generated UX</h4>
                <p className="text-xs text-on-primary/80 leading-relaxed">
                  Agent writes complete HTML at runtime, styled by the design
                  system. Maximum flexibility.
                </p>
              </div>
              <span className="text-on-primary mt-4 font-bold text-sm">
                Live Demo ⚡
              </span>
            </Link>
            <Link
              href="/existing-screens"
              className="bg-surface-container-lowest p-8 flex flex-col justify-between aspect-[3/4] hover:translate-y-[-8px] transition-transform duration-300"
            >
              <div>
                <span className="text-[0.6rem] font-bold tracking-widest text-on-surface-variant/50 uppercase block mb-4">
                  Mode 04
                </span>
                <h4 className="text-lg font-bold mb-3">Existing Screens</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Legacy dashboard stays. Agent overlays via copilot + WebMCP.
                </p>
              </div>
              <span className="text-primary mt-4 font-bold text-sm">
                Explore →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Act 3: Interop */}
      <section id="act3" className="py-20 px-8 md:px-20 bg-surface">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-3 block">
              Act 3
            </span>
            <h2 className="text-[2rem] font-bold leading-tight mb-4">
              Your Agent Becomes a Platform
            </h2>
            <p className="text-on-surface-variant leading-relaxed max-w-2xl">
              Building to spec + open protocols means partners integrate
              without extra frontend work. The same catalog, the same
              components — consumed externally.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/mcp-apps"
              className="group bg-surface-container-low p-8 rounded-lg hover:bg-surface-container transition-all"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-surface-container-lowest rounded-lg flex items-center justify-center group-hover:bg-primary-container transition-colors shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    settings_ethernet
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Inbound — MCP</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
                    The agent discovers tools from external MCP servers and
                    renders interactive results inline in the chat.
                  </p>
                  <span className="text-primary font-bold text-sm">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
            <Link
              href="/third-party"
              className="group bg-surface-container-low p-8 rounded-lg hover:bg-surface-container transition-all"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-surface-container-lowest rounded-lg flex items-center justify-center group-hover:bg-primary-container transition-colors shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl">
                    output
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Outbound — A2A</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
                    Partners discover the bank&apos;s agent card and render the
                    same specs in their own UI.
                  </p>
                  <span className="text-primary font-bold text-sm">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
