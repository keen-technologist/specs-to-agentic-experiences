"use client";

interface DateTimeInputProps {
  label?: string;
  value?: string;
  enableDate?: boolean;
  enableTime?: boolean;
}

export default function DateTimeInput({
  label,
  value,
  enableDate = true,
  enableTime = false,
}: DateTimeInputProps) {
  const inputType = enableDate && enableTime
    ? "datetime-local"
    : enableTime
      ? "time"
      : "date";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">
          {label}
        </label>
      )}
      <input
        type={inputType}
        defaultValue={value}
        className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-lg px-4 py-2.5 text-sm text-on-surface transition outline-none focus:border-primary focus:ring-1 focus:ring-primary/30"
      />
    </div>
  );
}
