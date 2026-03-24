"use client";

import { useState, ReactNode, isValidElement } from "react";

interface TabItem {
  title: string;
  content?: string | ReactNode;
  child?: ReactNode;
  children?: ReactNode;
}

interface TabsProps {
  tabItems: TabItem[];
}

export default function Tabs({ tabItems = [] }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!tabItems.length) return null;

  const activeTab = tabItems[activeIndex];
  // Support multiple patterns: child, children, or content (string or ReactNode)
  const tabContent = activeTab?.child || activeTab?.children || activeTab?.content;

  return (
    <div>
      <div className="flex bg-surface-container-low/60 rounded-lg">
        {tabItems.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`px-4 py-2.5 text-sm font-medium transition ${
              i === activeIndex
                ? "text-primary border-b-2 border-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="pt-4">
        {isValidElement(tabContent) ? (
          tabContent
        ) : (
          <p className="text-sm text-on-surface-variant">
            {typeof tabContent === "string" ? tabContent : ""}
          </p>
        )}
      </div>
    </div>
  );
}
