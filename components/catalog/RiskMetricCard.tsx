"use client";

interface RiskMetricCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "danger" | "warning" | "success";
}

const variantStyles: Record<string, { bg: string; value: string; accent: string }> = {
  default: { bg: "bg-surface-container-lowest", value: "text-on-surface", accent: "text-on-surface-variant" },
  danger: { bg: "bg-error-container", value: "text-on-error-container", accent: "text-error" },
  warning: { bg: "bg-tertiary-container", value: "text-on-tertiary-container", accent: "text-tertiary" },
  success: { bg: "bg-primary-container", value: "text-on-primary-container", accent: "text-primary" },
};

const trendArrow: Record<string, string> = {
  up: "↑",
  down: "↓",
  neutral: "–",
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
    <div className={`rounded-lg ${style.bg} p-7`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-on-surface-variant">
          {title}
        </span>
        <span className={`text-xs font-bold ${style.accent}`}>
          {trendArrow[trend]}
        </span>
      </div>
      <div className={`text-3xl font-bold tracking-tight ${style.value}`}>{value}</div>
      {subtitle && (
        <div className="text-xs text-on-surface-variant mt-2">{subtitle}</div>
      )}
    </div>
  );
}
