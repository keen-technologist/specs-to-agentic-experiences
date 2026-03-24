"use client";

interface IconProps {
  name: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

const sizeMap: Record<string, { container: string; text: string }> = {
  sm: { container: "w-6 h-6", text: "text-sm" },
  md: { container: "w-8 h-8", text: "text-base" },
  lg: { container: "w-10 h-10", text: "text-lg" },
};

const iconSymbols: Record<string, string> = {
  check: "\u2713",
  close: "\u2717",
  warning: "\u26A0",
  info: "\u2139",
  error: "\u2716",
  add: "+",
  remove: "\u2212",
  search: "\u2315",
  settings: "\u2699",
  person: "\u263A",
  security: "\u26BF",
  finance: "$",
  chart: "\u2261",
  arrow_up: "\u2191",
  arrow_down: "\u2193",
  arrow_right: "\u2192",
  arrow_left: "\u2190",
  star: "\u2605",
  heart: "\u2665",
  flag: "\u2691",
  clock: "\u23F0",
  mail: "\u2709",
  link: "\u26D3",
  code: "</>",
  database: "\u26C1",
  cloud: "\u2601",
  terminal: ">_",
  layers: "\u25A3",
};

export default function Icon({ name, size = "md", color }: IconProps) {
  const s = sizeMap[size] || sizeMap.md;
  const symbol = iconSymbols[name] || name.charAt(0).toUpperCase();

  return (
    <span
      className={`inline-flex items-center justify-center ${s.container} ${s.text} font-bold text-on-surface-variant`}
      style={color ? { color } : undefined}
      aria-label={name}
    >
      {symbol}
    </span>
  );
}
