"use client";

import { Fragment } from "react";
import { SPEC_ITEMS, MODES, type DemoMode } from "./spec-data";

interface SpecConsumptionProps {
  mode: DemoMode;
}

export default function SpecConsumption({ mode }: SpecConsumptionProps) {
  const modeConfig = MODES.find((m) => m.id === mode)!;

  return (
    <div className="bg-surface-container rounded-lg px-8 py-6">
      <div className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-primary mb-4">
        Spec Consumption
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {[1, 2, 3].map((layer) => (
          <Fragment key={layer}>
            {layer > 1 && (
              <span className="text-on-surface-variant/20 mx-1 text-xs select-none">
                |
              </span>
            )}
            <span className="text-[0.55rem] font-bold uppercase tracking-widest text-on-surface-variant/40 mr-0.5">
              L{layer}
            </span>
            {SPEC_ITEMS.filter((i) => i.layer === layer).map((item) => {
              const isEmphasis = item.layer === modeConfig.emphasisLayer;
              const isActive = modeConfig.activeLayers.includes(item.layer);

              const classes = isEmphasis
                ? "bg-primary text-on-primary"
                : isActive
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container-high text-on-surface-variant/40";

              return (
                <span
                  key={item.label}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${classes}`}
                >
                  {item.label}
                </span>
              );
            })}
          </Fragment>
        ))}
      </div>
      <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">
        {modeConfig.annotation}
      </p>
    </div>
  );
}
