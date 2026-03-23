"use client";

import { useState } from "react";

interface SliderProps {
  label?: string;
  value?: number;
  minValue?: number;
  maxValue?: number;
}

export default function Slider({
  label,
  value = 50,
  minValue = 0,
  maxValue = 100,
}: SliderProps) {
  const [current, setCurrent] = useState(value);

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {label}
          </span>
          <span className="text-sm font-semibold text-slate-800">
            {current}
          </span>
        </div>
      )}
      <input
        type="range"
        min={minValue}
        max={maxValue}
        value={current}
        onChange={(e) => setCurrent(Number(e.target.value))}
        className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-[#0052FF]"
      />
    </div>
  );
}
