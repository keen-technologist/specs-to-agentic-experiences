"use client";

import { useState, useRef, useEffect, useId } from "react";
import { assembleDocument } from "@/lib/assemble-document";

interface WidgetRendererProps {
  html: string;
  title?: string;
  type?: "chart" | "diagram" | "dashboard" | "timeline" | "heatmap";
  pinned?: boolean;
  onPin?: () => void;
  onUnpin?: () => void;
}

export default function WidgetRenderer({ html, title, type, pinned, onPin, onUnpin }: WidgetRendererProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(400);
  const [loaded, setLoaded] = useState(false);
  const widgetId = useId();

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (
        e.data?.type === "widget-resize" &&
        e.data.widgetId === widgetId &&
        typeof e.data.height === "number"
      ) {
        setHeight(Math.min(Math.max(e.data.height + 16, 200), 2000));
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [widgetId]);

  const fullDocument = assembleDocument(html, widgetId);

  const typeLabel: Record<string, string> = {
    chart: "CHART",
    diagram: "DIAGRAM",
    dashboard: "DASHBOARD",
    timeline: "TIMELINE",
    heatmap: "HEATMAP",
  };

  return (
    <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff" }}>
      {title && (
        <div
          className="px-4 py-2 flex items-center justify-between"
          style={{ background: "#f3f3f7" }}
        >
          <span className="text-sm font-medium" style={{ color: "#1a1c1f" }}>
            {title}
          </span>
          <div className="flex items-center gap-2">
            {type && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ background: "#dde1ff", color: "#003ec7" }}
              >
                {typeLabel[type] || type.toUpperCase()}
              </span>
            )}
            <span
              className="text-[10px] px-1.5 py-0.5 rounded font-medium"
              style={{ background: "#e8e8ec", color: "#434656" }}
            >
              GENERATIVE UI
            </span>
            {(onPin || onUnpin) && (
              <button
                onClick={pinned ? onUnpin : onPin}
                className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-medium transition-colors"
                style={{
                  background: pinned ? "#003ec7" : "transparent",
                  color: pinned ? "#ffffff" : "#434656",
                }}
                title={pinned ? "Unpin from gallery" : "Pin to gallery"}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill={pinned ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {pinned ? "PINNED" : "PIN"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Skeleton loading */}
      {!loaded && (
        <div
          className="animate-pulse flex flex-col gap-3 p-6"
          style={{ background: "#f9f9fd", height: 200 }}
        >
          <div className="h-4 rounded" style={{ background: "#eeedf2", width: "60%" }} />
          <div className="h-4 rounded" style={{ background: "#eeedf2", width: "80%" }} />
          <div className="h-32 rounded" style={{ background: "#eeedf2" }} />
        </div>
      )}

      <iframe
        ref={iframeRef}
        srcDoc={fullDocument}
        sandbox="allow-scripts"
        onLoad={() => setLoaded(true)}
        style={{
          width: "100%",
          height: loaded ? height : 0,
          border: "none",
          display: loaded ? "block" : "none",
          transition: "height 0.2s ease",
        }}
        title={title || "Generative UI"}
      />
    </div>
  );
}
