"use client";

import { ReactNode } from "react";

interface RowProps {
  children?: ReactNode;
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  align?: "start" | "center" | "end" | "stretch";
  gap?: number;
}

const justifyMap: Record<string, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

const alignMap: Record<string, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

export default function Row({
  children,
  justify = "start",
  align = "center",
  gap = 4,
}: RowProps) {
  return (
    <div
      className={`flex flex-row ${justifyMap[justify] || ""} ${alignMap[align] || ""}`}
      style={{ gap: `${gap * 0.25}rem` }}
    >
      {children}
    </div>
  );
}
