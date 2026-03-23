"use client";

interface TextProps {
  text: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body";
}

const variantStyles: Record<string, string> = {
  h1: "text-4xl font-black text-slate-900 tracking-tight",
  h2: "text-2xl font-bold text-slate-900",
  h3: "text-xl font-semibold text-slate-800",
  h4: "text-lg font-semibold text-slate-800",
  h5: "text-base font-medium text-slate-700",
  caption: "text-xs font-medium uppercase tracking-wide text-slate-500",
  body: "text-sm text-slate-600 leading-relaxed",
};

export default function Text({ text, variant = "body" }: TextProps) {
  const className = variantStyles[variant] || variantStyles.body;

  const Tag =
    variant === "h1"
      ? "h1"
      : variant === "h2"
        ? "h2"
        : variant === "h3"
          ? "h3"
          : variant === "h4"
            ? "h4"
            : variant === "h5"
              ? "h5"
              : variant === "caption"
                ? "span"
                : "p";

  return <Tag className={className}>{text}</Tag>;
}
