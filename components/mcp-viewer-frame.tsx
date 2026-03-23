"use client";

import { useEffect, useRef, useState } from "react";

interface McpViewerFrameProps {
  resourceUri: string;
  toolResult: string;
  toolInput?: Record<string, unknown>;
}

export function McpViewerFrame({
  resourceUri,
  toolResult,
  toolInput,
}: McpViewerFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/mcp-resource?uri=${encodeURIComponent(resourceUri)}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to load viewer (${r.status})`);
        return r.text();
      })
      .then(setHtml)
      .catch((e) => setError(e.message));
  }, [resourceUri]);

  useEffect(() => {
    if (!html || !iframeRef.current) return;

    const iframe = iframeRef.current;
    const sendData = () => {
      if (toolInput) {
        iframe.contentWindow?.postMessage(
          {
            jsonrpc: "2.0",
            method: "ui/notifications/tool-input",
            params: { arguments: toolInput },
          },
          "*"
        );
      }
      iframe.contentWindow?.postMessage(
        {
          jsonrpc: "2.0",
          method: "ui/notifications/tool-result",
          params: { content: [{ type: "text", text: toolResult }] },
        },
        "*"
      );
    };

    iframe.addEventListener("load", sendData);
    return () => iframe.removeEventListener("load", sendData);
  }, [html, toolResult, toolInput]);

  if (error) {
    return (
      <div className="text-xs text-red-500 p-2 rounded bg-red-50">
        {error}
      </div>
    );
  }

  if (!html) {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-500 p-3">
        <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        Loading viewer...
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      srcDoc={html}
      sandbox="allow-scripts"
      style={{
        width: "100%",
        height: 300,
        border: "none",
        borderRadius: 12,
        background: "#f9f9fd",
      }}
    />
  );
}
