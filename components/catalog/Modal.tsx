"use client";

import { useState, ReactNode } from "react";

interface ModalProps {
  triggerLabel?: string;
  title?: string;
  children?: ReactNode;
  entryPointChild?: ReactNode;
  contentChild?: ReactNode;
}

export default function Modal({
  triggerLabel = "Open",
  title,
  children,
  entryPointChild,
  contentChild,
}: ModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div onClick={() => setOpen(true)} className="inline-block cursor-pointer">
        {entryPointChild || (
          <button className="px-5 py-2.5 rounded-lg text-sm font-medium bg-primary text-on-primary hover:opacity-90 transition shadow-sm">
            {triggerLabel}
          </button>
        )}
      </div>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-surface-container-lowest/80 backdrop-blur-xl" />
          <div
            className="relative bg-surface-container-lowest rounded-lg shadow-[0_12px_32px_rgba(26,28,31,0.06)] p-6 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              {title && (
                <h3 className="font-semibold text-on-surface">{title}</h3>
              )}
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition"
              >
                {"\u2717"}
              </button>
            </div>
            {contentChild || children}
          </div>
        </div>
      )}
    </>
  );
}
