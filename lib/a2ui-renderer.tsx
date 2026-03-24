"use client";

import React from "react";
import { CATALOG } from "./a2ui-catalog";

export interface A2UIComponent {
  type: string;
  props: Record<string, any>;
  children?: A2UIComponent[];
}

export interface A2UISpec {
  components: A2UIComponent[];
}

// Check if a value looks like an A2UI component spec (has type + props)
function isA2UIComponent(val: unknown): val is A2UIComponent {
  return typeof val === "object" && val !== null && "type" in val && "props" in val;
}

// Check if a value is an array of A2UI components
function isA2UIArray(val: unknown): val is A2UIComponent[] {
  return Array.isArray(val) && val.length > 0 && val.every(isA2UIComponent);
}

// Render an array of A2UI components into a React fragment
function renderA2UIArray(components: A2UIComponent[]) {
  return (
    <>
      {components.map((child, i) => (
        <RenderComponent key={`${child.type}-${i}`} component={child} />
      ))}
    </>
  );
}

// Recursively resolve any A2UI component objects buried in props (e.g. tabItems[].child, tabItems[].children)
function resolveProps(props: Record<string, any>): Record<string, any> {
  const resolved: Record<string, any> = {};
  for (const [key, value] of Object.entries(props)) {
    if (isA2UIComponent(value)) {
      // Single component object → render it
      resolved[key] = <RenderComponent component={value} />;
    } else if (isA2UIArray(value)) {
      // Array of components (e.g. children array passed as a prop) → render as fragment
      resolved[key] = renderA2UIArray(value);
    } else if (Array.isArray(value)) {
      // Array of mixed objects (e.g. tabItems) — resolve component values inside each item
      resolved[key] = value.map((item, i) => {
        if (typeof item === "object" && item !== null && !Array.isArray(item)) {
          const resolvedItem: Record<string, any> = {};
          for (const [k, v] of Object.entries(item)) {
            if (isA2UIComponent(v)) {
              resolvedItem[k] = <RenderComponent key={`${(v as A2UIComponent).type}-${i}`} component={v as A2UIComponent} />;
            } else if (isA2UIArray(v)) {
              resolvedItem[k] = renderA2UIArray(v as A2UIComponent[]);
            } else {
              resolvedItem[k] = v;
            }
          }
          return resolvedItem;
        }
        return item;
      });
    } else {
      resolved[key] = value;
    }
  }
  return resolved;
}

function RenderComponent({ component }: { component: A2UIComponent }) {
  const Component = CATALOG[component.type];

  if (!Component) {
    console.warn(`A2UI: Unknown component type "${component.type}" — dropped.`);
    return null;
  }

  const resolvedProps = resolveProps(component.props || {});

  // If the component has nested children, render them recursively
  if (component.children?.length) {
    return (
      <Component {...resolvedProps}>
        {component.children.map((child, i) => (
          <RenderComponent key={`${child.type}-${i}`} component={child} />
        ))}
      </Component>
    );
  }

  return <Component {...resolvedProps} />;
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
