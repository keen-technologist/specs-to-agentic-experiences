"use client";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
}

export default function StatCard({ label, value, description }: StatCardProps) {
  return (
    <div className="rounded-lg bg-surface-container-lowest p-7">
      <div className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-on-surface-variant mb-2">
        {label}
      </div>
      <div className="text-2xl font-bold tracking-tight text-on-surface">{value}</div>
      {description && (
        <div className="text-xs text-on-surface-variant mt-2">{description}</div>
      )}
    </div>
  );
}
