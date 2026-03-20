"use client";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
}

export default function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
        {label}
      </div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {description && (
        <div className="text-xs text-slate-500 mt-1">{description}</div>
      )}
    </div>
  );
}
