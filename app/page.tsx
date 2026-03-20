import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            Adaptive Banking Platform
          </h1>
          <p className="text-lg text-slate-600">
            Agentic UX Demo — Three paradigms, one banking scenario
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/act1"
            className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-blue-300"
          >
            <div className="text-sm font-medium text-blue-600 mb-2">Act 1</div>
            <h2 className="text-xl font-semibold mb-2">Agent is the App</h2>
            <p className="text-sm text-slate-600">
              Agent assembles the exact UI at runtime from a trusted component
              catalog. No navigation. No predefined screens.
            </p>
          </Link>

          <Link
            href="/act2"
            className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-emerald-300"
          >
            <div className="text-sm font-medium text-emerald-600 mb-2">
              Act 2
            </div>
            <h2 className="text-xl font-semibold mb-2">Agent as Platform</h2>
            <p className="text-sm text-slate-600">
              Internal capabilities become an externalisable platform for
              partner agents with zero frontend changes.
            </p>
          </Link>

          <Link
            href="/act3"
            className="group block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-amber-300"
          >
            <div className="text-sm font-medium text-amber-600 mb-2">
              Act 3
            </div>
            <h2 className="text-xl font-semibold mb-2">Agent as Copilot</h2>
            <p className="text-sm text-slate-600">
              Traditional dashboard stays as-is. Agent reads screen context and
              compresses multi-step workflows.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
