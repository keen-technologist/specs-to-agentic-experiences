"use client";

import { ReactNode } from "react";

interface ColumnProps {
  children?: ReactNode;
  justify?: "start" | "center" | "end" | "between" | "around";
  align?: "start" | "center" | "end" | "stretch";
  gap?: number;
}

const justifyMap: Record<string, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
};

const alignMap: Record<string, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

export default function Column({
  children,
  justify = "start",
  align = "stretch",
  gap = 4,
}: ColumnProps) {
  return (
    <div
      className={`flex flex-col ${justifyMap[justify] || ""} ${alignMap[align] || ""}`}
      style={{ gap: `${gap * 0.25}rem` }}
    >
      {children}
    </div>
  );
}
