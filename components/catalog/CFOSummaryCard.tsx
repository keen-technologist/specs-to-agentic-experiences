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
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 text-sm font-bold">
          C
        </div>
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{summary}</p>
      {highlights.length > 0 && (
        <ul className="space-y-1">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      )}
      {totalExposure !== undefined && (
        <div className="bg-red-50 rounded-lg px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-medium text-red-600 uppercase tracking-wide">
            Total Exposure
          </span>
          <span className="text-lg font-bold text-red-700">
            ${totalExposure.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>
      )}
      {recommendation && (
        <div className="bg-blue-50 rounded-lg px-4 py-3">
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wide block mb-1">
            Recommendation
          </span>
          <p className="text-sm text-blue-800">{recommendation}</p>
        </div>
      )}
    </div>
  );
}
