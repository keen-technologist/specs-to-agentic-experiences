"use client";

import { useState, ReactNode } from "react";

interface TabItem {
  title: string;
  content?: string;
  child?: ReactNode;
}

interface TabsProps {
  tabItems: TabItem[];
}

export default function Tabs({ tabItems = [] }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!tabItems.length) return null;

  return (
    <div>
      <div className="flex border-b border-slate-200/60">
        {tabItems.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`px-4 py-2.5 text-sm font-medium transition ${
              i === activeIndex
                ? "text-[#0052FF] border-b-2 border-[#0052FF]"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="pt-4">
        {tabItems[activeIndex]?.child || (
          <p className="text-sm text-slate-600">
            {tabItems[activeIndex]?.content || ""}
          </p>
        )}
      </div>
    </div>
  );
}
