"use client";

import { ReactNode } from "react";

interface CardProps {
  children?: ReactNode;
  title?: string;
  variant?: "elevated" | "outlined" | "filled";
}

const variantStyles: Record<string, string> = {
  elevated: "bg-surface-container-lowest shadow-sm",
  outlined: "bg-surface-container-lowest",
  filled: "bg-surface-container-low/60",
};

export default function Card({
  children,
  title,
  variant = "elevated",
}: CardProps) {
  return (
    <div className={`rounded-lg p-5 ${variantStyles[variant] || variantStyles.elevated}`}>
      {title && (
        <h3 className="font-semibold text-on-surface mb-3">{title}</h3>
      )}
      {children}
    </div>
  );
}
