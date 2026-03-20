"use client";

import { CATALOG } from "./a2ui-catalog";

export interface A2UIComponent {
  type: string;
  props: Record<string, any>;
}

export interface A2UISpec {
  components: A2UIComponent[];
}

export default function A2UIRenderer({ spec }: { spec: A2UISpec }) {
  if (!spec?.components?.length) {
    return (
      <div className="text-sm text-slate-500 italic p-4">
        No components to render.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {spec.components.map((component, index) => {
        const Component = CATALOG[component.type];

        if (!Component) {
          // Silently drop unknown component types — security boundary
          console.warn(`A2UI: Unknown component type "${component.type}" — dropped.`);
          return null;
        }

        return <Component key={`${component.type}-${index}`} {...component.props} />;
      })}
    </div>
  );
}
