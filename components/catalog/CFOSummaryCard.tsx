"use client";

interface CFOSummaryCardProps {
  title?: string;
  summary: string;
  highlights?: string[];
  totalExposure?: number;
  recommendation?: string;
}

export default function CFOSummaryCard({
  title = "CFO Summary",
  summary,
  highlights = [],
  totalExposure,
  recommendation,
}: CFOSummaryCardProps) {
  return (
    <div className="rounded-lg bg-surface-container-lowest p-7 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container text-sm font-bold">
          C
        </div>
        <h3 className="font-semibold text-on-surface">{title}</h3>
      </div>
      <p className="text-[0.875rem] text-on-surface-variant leading-[1.6]">{summary}</p>
      {highlights.length > 0 && (
        <ul className="space-y-2">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[0.875rem] text-on-surface-variant leading-[1.6]">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      )}
      {totalExposure !== undefined && (
        <div className="bg-error-container rounded-lg px-5 py-4 flex items-center justify-between">
          <span className="text-[0.6875rem] font-bold text-on-error-container uppercase tracking-[0.1em]">
            Total Exposure
          </span>
          <span className="text-xl font-bold text-on-error-container tracking-tight">
            ${totalExposure.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>
      )}
      {recommendation && (
        <div className="bg-primary-container rounded-lg px-5 py-4">
          <span className="text-[0.6875rem] font-bold text-on-primary-container uppercase tracking-[0.1em] block mb-1.5">
            Recommendation
          </span>
          <p className="text-[0.875rem] text-on-primary-container leading-[1.6]">{recommendation}</p>
        </div>
      )}
    </div>
  );
}
