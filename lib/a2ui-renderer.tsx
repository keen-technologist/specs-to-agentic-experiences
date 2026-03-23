"use client";

import { CATALOG } from "./a2ui-catalog";

export interface A2UIComponent {
  type: string;
  props: Record<string, any>;
  children?: A2UIComponent[];
}

export interface A2UISpec {
  components: A2UIComponent[];
}

function RenderComponent({ component }: { component: A2UIComponent }) {
  const Component = CATALOG[component.type];

  if (!Component) {
    console.warn(`A2UI: Unknown component type "${component.type}" — dropped.`);
    return null;
  }

  // If the component has nested children, render them recursively
  if (component.children?.length) {
    return (
      <Component {...component.props}>
        {component.children.map((child, i) => (
          <RenderComponent key={`${child.type}-${i}`} component={child} />
        ))}
      </Component>
    );
  }

  return <Component {...component.props} />;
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
      {spec.components.map((component, index) => (
        <RenderComponent
          key={`${component.type}-${index}`}
          component={component}
        />
      ))}
    </div>
  );
}
