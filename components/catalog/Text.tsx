"use client";

interface TextProps {
  text: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body";
}

const variantStyles: Record<string, string> = {
  h1: "text-4xl font-black text-on-surface tracking-tight",
  h2: "text-2xl font-bold text-on-surface",
  h3: "text-xl font-semibold text-on-surface",
  h4: "text-lg font-semibold text-on-surface",
  h5: "text-base font-medium text-on-surface",
  caption: "text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant",
  body: "text-sm text-on-surface-variant leading-relaxed",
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
