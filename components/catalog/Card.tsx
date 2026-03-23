"use client";

import { ReactNode } from "react";

interface CardProps {
  children?: ReactNode;
  title?: string;
  variant?: "elevated" | "outlined" | "filled";
}

const variantStyles: Record<string, string> = {
  elevated: "bg-white shadow-sm",
  outlined: "bg-white border border-slate-200/60",
  filled: "bg-slate-50/60",
};

export default function Card({
  children,
  title,
  variant = "elevated",
}: CardProps) {
  return (
    <div className={`rounded-xl p-5 ${variantStyles[variant] || variantStyles.elevated}`}>
      {title && (
        <h3 className="font-semibold text-slate-800 mb-3">{title}</h3>
      )}
      {children}
    </div>
  );
}
