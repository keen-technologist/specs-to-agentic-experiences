"use client";

interface MCPAppFrameProps {
  url?: string;
  srcdoc?: string;
  title?: string;
  height?: number;
}

export default function MCPAppFrame({ url, srcdoc, title, height = 320 }: MCPAppFrameProps) {
  const isLivePreview = !!srcdoc;
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {title && (
        <div className="px-4 py-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700">{title}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
            isLivePreview
              ? "bg-indigo-100 text-indigo-700"
              : "bg-amber-100 text-amber-700"
          }`}>
            {isLivePreview ? "LIVE PREVIEW" : "SANDBOXED"}
          </span>
        </div>
      )}
      <iframe
        {...(srcdoc ? { srcDoc: srcdoc } : { src: url })}
        sandbox="allow-scripts"
        style={{ width: "100%", height, border: "none" }}
        title={title || "MCP App"}
      />
    </div>
  );
}
