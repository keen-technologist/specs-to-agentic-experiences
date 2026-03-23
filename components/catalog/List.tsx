"use client";

interface ListItem {
  label: string;
  detail?: string;
  status?: "completed" | "in-progress" | "queued" | "default";
}

interface ListProps {
  title?: string;
  items: ListItem[];
  direction?: "vertical" | "horizontal";
}

const statusStyles: Record<string, { dot: string; text: string }> = {
  completed: { dot: "bg-green-500", text: "text-green-700" },
  "in-progress": { dot: "bg-blue-500", text: "text-blue-700" },
  queued: { dot: "bg-slate-400", text: "text-slate-500" },
  default: { dot: "bg-slate-300", text: "text-slate-600" },
};

export default function List({
  title,
  items = [],
  direction = "vertical",
}: ListProps) {
  return (
    <div className="rounded-xl bg-white p-5">
      {title && (
        <h3 className="font-semibold text-slate-800 mb-3">{title}</h3>
      )}
      <div
        className={
          direction === "horizontal"
            ? "flex flex-row gap-3 overflow-x-auto"
            : "flex flex-col"
        }
      >
        {items.map((item, i) => {
          const s = statusStyles[item.status || "default"] || statusStyles.default;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 px-3 py-2.5 ${
                direction === "vertical" && i % 2 === 0 ? "bg-slate-50/60" : ""
              } rounded-lg`}
            >
              {item.status && (
                <span className={`w-2 h-2 rounded-full ${s.dot} shrink-0`} />
              )}
              <div className="flex-1 min-w-0">
                <span className={`text-sm ${s.text}`}>{item.label}</span>
                {item.detail && (
                  <span className="text-xs text-slate-400 ml-2">{item.detail}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
