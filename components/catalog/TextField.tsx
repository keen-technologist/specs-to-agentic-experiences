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
    "w-full bg-surface-container-lowest border rounded-lg px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant transition outline-none";
  const stateClasses = error
    ? "border-error focus:border-error focus:ring-1 focus:ring-primary/30"
    : "border-outline-variant/60 focus:border-primary focus:ring-1 focus:ring-primary/30";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-on-surface-variant">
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
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}
