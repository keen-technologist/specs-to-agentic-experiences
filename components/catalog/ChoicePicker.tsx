"use client";

import { useState } from "react";

interface ChoicePickerProps {
  label?: string;
  options: string[];
  selections?: string[];
  maxAllowedSelections?: number;
}

export default function ChoicePicker({
  label,
  options = [],
  selections = [],
  maxAllowedSelections = 1,
}: ChoicePickerProps) {
  const [selected, setSelected] = useState<string[]>(selections);
  const isMulti = maxAllowedSelections > 1;

  const toggle = (option: string) => {
    setSelected((prev) => {
      if (prev.includes(option)) {
        return prev.filter((o) => o !== option);
      }
      if (isMulti) {
        if (prev.length >= maxAllowedSelections) return prev;
        return [...prev, option];
      }
      return [option];
    });
  };

  return (
    <div className="space-y-2">
      {label && (
        <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = selected.includes(option);
          return (
            <button
              key={option}
              onClick={() => toggle(option)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                isActive
                  ? "bg-[#0052FF] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
