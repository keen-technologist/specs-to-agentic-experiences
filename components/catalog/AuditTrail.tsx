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
    <div className="rounded-lg bg-surface-container-lowest p-5">
      <h3 className="font-semibold text-on-surface mb-3">{title}</h3>
      <div className="space-y-3">
        {entries.map((entry, i) => (
          <div key={i} className="flex gap-3 text-sm">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-on-surface-variant mt-1.5" />
              {i < entries.length - 1 && <div className="w-px flex-1 bg-surface-container-high mt-1" />}
            </div>
            <div className="pb-3">
              <div className="font-medium text-on-surface">{entry.action}</div>
              <div className="text-xs text-on-surface-variant">
                {entry.actor} &middot; {entry.timestamp}
              </div>
              {entry.detail && (
                <div className="text-xs text-on-surface-variant mt-0.5">{entry.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
