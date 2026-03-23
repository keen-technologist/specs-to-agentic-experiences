"use client";

import { ReactNode } from "react";

interface ButtonProps {
  label?: string;
  children?: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  action?: string;
  disabled?: boolean;
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-gradient-to-br from-[#0052FF] to-[#3378FF] text-white hover:from-[#0047E0] hover:to-[#2A6AE0] shadow-sm",
  secondary:
    "bg-slate-100 text-slate-800 hover:bg-slate-200",
  outline:
    "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
  ghost:
    "bg-transparent text-slate-600 hover:bg-slate-100",
};

export default function Button({
  label,
  children,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  const style = variantStyles[variant] || variantStyles.primary;

  return (
    <button
      className={`px-5 py-2.5 rounded-lg text-sm font-medium transition ${style} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
      disabled={disabled}
    >
      {children || label}
    </button>
  );
}
