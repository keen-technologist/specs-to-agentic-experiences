"use client";

import { useState } from "react";

interface CopyablePromptProps {
  text: string;
  className?: string;
}

export default function CopyablePrompt({ text, className = "" }: CopyablePromptProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <span className={`inline-flex items-center gap-1.5 group ${className}`}>
      <span>&quot;{text}&quot;</span>
      <button
        onClick={handleCopy}
        className="inline-flex items-center justify-center w-5 h-5 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/5 shrink-0"
        title="Copy to clipboard"
      >
        <span className="material-symbols-outlined text-[14px]">
          {copied ? "check" : "content_copy"}
        </span>
      </button>
    </span>
  );
}
