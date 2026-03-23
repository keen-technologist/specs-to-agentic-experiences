"use client";

interface TextFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  textFieldType?: "shortText" | "longText" | "number" | "obscured" | "date";
  error?: string;
  disabled?: boolean;
}

const typeMap: Record<string, string> = {
  shortText: "text",
  longText: "text",
  number: "number",
  obscured: "password",
  date: "date",
};

export default function TextField({
  label,
  value,
  placeholder,
  textFieldType = "shortText",
  error,
  disabled = false,
}: TextFieldProps) {
  const inputType = typeMap[textFieldType] || "text";
  const isLong = textFieldType === "longText";

  const baseClasses =
    "w-full bg-white border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition outline-none";
  const stateClasses = error
    ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-200"
    : "border-slate-200/60 focus:border-[#0052FF] focus:ring-1 focus:ring-[#0052FF]/20";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </label>
      )}
      {isLong ? (
        <textarea
          className={`${baseClasses} ${stateClasses} min-h-[80px] resize-y`}
          defaultValue={value}
          placeholder={placeholder}
          disabled={disabled}
          rows={3}
        />
      ) : (
        <input
          type={inputType}
          className={`${baseClasses} ${stateClasses}`}
          defaultValue={value}
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
