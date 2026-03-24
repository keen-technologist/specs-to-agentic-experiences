"use client";

interface A2UIImageProps {
  url: string;
  alt?: string;
  fit?: "cover" | "contain" | "fill" | "none";
  variant?: "rounded" | "square" | "circle";
}

const fitMap: Record<string, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
  none: "object-none",
};

const shapeMap: Record<string, string> = {
  rounded: "rounded-lg",
  square: "rounded-none",
  circle: "rounded-full",
};

export default function A2UIImage({
  url,
  alt = "",
  fit = "cover",
  variant = "rounded",
}: A2UIImageProps) {
  return (
    <div className={`overflow-hidden ${shapeMap[variant] || "rounded-lg"} bg-surface-container`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        className={`w-full h-auto ${fitMap[fit] || "object-cover"}`}
      />
    </div>
  );
}
