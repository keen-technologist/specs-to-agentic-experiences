"use client";

import Link from "next/link";
import { MODES, type DemoMode } from "./spec-data";

interface ModeNavProps {
  active: DemoMode;
}

export default function ModeNav({ active }: ModeNavProps) {
  return (
    <div className="flex items-center gap-1.5">
      {MODES.map((mode, i) => {
        const isActive = mode.id === active;
        return (
          <div key={mode.id} className="flex items-center gap-1.5">
            {i > 0 && (
              <div className="w-4 h-px bg-on-surface-variant/15" />
            )}
            <Link
              href={mode.href}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all ${
                isActive
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {mode.label}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
