"use client";

import { useState } from "react";

interface CheckBoxProps {
  label: string;
  value?: boolean;
}

export default function CheckBox({ label, value = false }: CheckBoxProps) {
  const [checked, setChecked] = useState(value);

  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
      <div
        className={`w-5 h-5 rounded flex items-center justify-center transition ${
          checked
            ? "bg-primary border-primary"
            : "bg-surface-container-lowest border border-outline-variant group-hover:border-on-surface-variant"
        }`}
        onClick={() => setChecked(!checked)}
      >
        {checked && (
          <span className="text-on-primary text-xs font-bold">{"\u2713"}</span>
        )}
      </div>
      <span className="text-sm text-on-surface">{label}</span>
    </label>
  );
}
