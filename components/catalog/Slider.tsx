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
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">
            {label}
          </span>
          <span className="text-sm font-semibold text-on-surface">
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
        className="w-full h-1.5 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary"
      />
    </div>
  );
}
