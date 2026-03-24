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
  completed: { dot: "bg-primary", text: "text-primary" },
  "in-progress": { dot: "bg-primary", text: "text-primary" },
  queued: { dot: "bg-on-surface-variant", text: "text-on-surface-variant" },
  default: { dot: "bg-outline-variant", text: "text-on-surface-variant" },
};

export default function List({
  title,
  items = [],
  direction = "vertical",
}: ListProps) {
  return (
    <div className="rounded-lg bg-surface-container-lowest p-5">
      {title && (
        <h3 className="font-semibold text-on-surface mb-3">{title}</h3>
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
                direction === "vertical" && i % 2 === 0 ? "bg-surface-container-low/60" : ""
              } rounded-lg`}
            >
              {item.status && (
                <span className={`w-2 h-2 rounded-full ${s.dot} shrink-0`} />
              )}
              <div className="flex-1 min-w-0">
                <span className={`text-sm ${s.text}`}>{item.label}</span>
                {item.detail && (
                  <span className="text-xs text-on-surface-variant ml-2">{item.detail}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
