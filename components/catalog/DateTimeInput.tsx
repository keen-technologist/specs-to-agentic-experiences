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
        <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </label>
      )}
      <input
        type={inputType}
        defaultValue={value}
        className="w-full bg-white border border-slate-200/60 rounded-lg px-4 py-2.5 text-sm text-slate-800 transition outline-none focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF]/20"
      />
    </div>
  );
}
