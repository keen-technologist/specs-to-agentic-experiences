"use client";

interface InterruptPlanStep {
  action: string;
  detail: string;
}

interface InterruptPanelProps {
  title?: string;
  description?: string;
  steps: InterruptPlanStep[];
  onApprove: () => void;
  onReject: () => void;
}

export default function InterruptPanel({
  title = "Action Requires Approval",
  description,
  steps,
  onApprove,
  onReject,
}: InterruptPanelProps) {
  return (
    <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-amber-200 flex items-center justify-center text-amber-700 text-sm font-bold">
          !
        </div>
        <div>
          <h3 className="font-semibold text-amber-900">{title}</h3>
          {description && (
            <p className="text-xs text-amber-700">{description}</p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-amber-200 divide-y divide-amber-100">
        {steps.map((step, i) => (
          <div key={i} className="px-4 py-3 flex items-start gap-3">
            <span className="text-xs font-mono bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded mt-0.5">
              {i + 1}
            </span>
            <div>
              <div className="text-sm font-medium text-slate-800">
                {step.action}
              </div>
              <div className="text-xs text-slate-500">{step.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onApprove}
          className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition"
        >
          Approve & Execute
        </button>
        <button
          onClick={onReject}
          className="flex-1 px-4 py-2 bg-white text-red-600 text-sm font-medium rounded-lg border border-red-200 hover:bg-red-50 transition"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
