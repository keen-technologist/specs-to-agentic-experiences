"use client";

interface DividerProps {
  axis?: "horizontal" | "vertical";
}

export default function Divider({ axis = "horizontal" }: DividerProps) {
  if (axis === "vertical") {
    return <div className="w-px self-stretch bg-slate-200/60" />;
  }
  return <hr className="border-0 h-px bg-slate-200/60 w-full" />;
}
