"use client";

interface DividerProps {
  axis?: "horizontal" | "vertical";
}

export default function Divider({ axis = "horizontal" }: DividerProps) {
  if (axis === "vertical") {
    return <div className="w-px self-stretch bg-outline-variant/40" />;
  }
  return <div className="h-px bg-outline-variant/40 w-full" />;
}
