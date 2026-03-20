"use client";

interface AuditEntry {
  timestamp: string;
  action: string;
  actor: string;
  detail?: string;
}

interface AuditTrailProps {
  title?: string;
  entries: AuditEntry[];
}

export default function AuditTrail({ title = "Audit Trail", entries = [] }: AuditTrailProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="font-semibold text-slate-800 mb-3">{title}</h3>
      <div className="space-y-3">
        {entries.map((entry, i) => (
          <div key={i} className="flex gap-3 text-sm">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-slate-400 mt-1.5" />
              {i < entries.length - 1 && <div className="w-px flex-1 bg-slate-200 mt-1" />}
            </div>
            <div className="pb-3">
              <div className="font-medium text-slate-800">{entry.action}</div>
              <div className="text-xs text-slate-500">
                {entry.actor} &middot; {entry.timestamp}
              </div>
              {entry.detail && (
                <div className="text-xs text-slate-500 mt-0.5">{entry.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
