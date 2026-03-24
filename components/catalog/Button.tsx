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
    "bg-primary text-on-primary hover:opacity-90 shadow-sm",
  secondary:
    "bg-surface-container text-on-surface hover:bg-surface-container-high",
  outline:
    "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
  ghost:
    "bg-transparent text-on-surface-variant hover:bg-surface-container",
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
