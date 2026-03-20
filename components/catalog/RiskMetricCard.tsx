"use client";

interface RiskMetricCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "danger" | "warning" | "success";
}

const variantStyles: Record<string, { bg: string; text: string; accent: string }> = {
  default: { bg: "bg-white", text: "text-slate-900", accent: "text-slate-500" },
  danger: { bg: "bg-red-50", text: "text-red-700", accent: "text-red-500" },
  warning: { bg: "bg-amber-50", text: "text-amber-700", accent: "text-amber-500" },
  success: { bg: "bg-green-50", text: "text-green-700", accent: "text-green-500" },
};

const trendArrow: Record<string, string> = {
  up: "^",
  down: "v",
  neutral: "-",
};

export default function RiskMetricCard({
  title,
  value,
  subtitle,
  trend = "neutral",
  variant = "default",
}: RiskMetricCardProps) {
  const style = variantStyles[variant] || variantStyles.default;

  return (
    <div className={`rounded-xl border border-slate-200 ${style.bg} p-5`}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {title}
        </span>
        <span className={`text-xs font-bold ${style.accent}`}>
          {trendArrow[trend]}
        </span>
      </div>
      <div className={`text-3xl font-bold ${style.text}`}>{value}</div>
      {subtitle && (
        <div className="text-xs text-slate-500 mt-1">{subtitle}</div>
      )}
    </div>
  );
}
