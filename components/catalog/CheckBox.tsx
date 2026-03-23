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
            ? "bg-[#0052FF] border-[#0052FF]"
            : "bg-white border border-slate-300 group-hover:border-slate-400"
        }`}
        onClick={() => setChecked(!checked)}
      >
        {checked && (
          <span className="text-white text-xs font-bold">{"\u2713"}</span>
        )}
      </div>
      <span className="text-sm text-slate-700">{label}</span>
    </label>
  );
}
