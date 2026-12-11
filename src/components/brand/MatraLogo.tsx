import React from "react";
import { MATRA_MARK_PATH, MATRA_MARK_VIEWBOX } from "./matraMark";

interface MatraLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function MatraLogo({
  size = 24,
  showWordmark = true,
  className = "",
}: MatraLogoProps) {
  // Tinggi mengikuti `size`; lebar mengikuti rasio asli viewBox mark.
  const width =
    Math.round(
      size * (MATRA_MARK_VIEWBOX.width / MATRA_MARK_VIEWBOX.height) * 100
    ) / 100;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={width}
        height={size}
        viewBox={`0 0 ${MATRA_MARK_VIEWBOX.width} ${MATRA_MARK_VIEWBOX.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d={MATRA_MARK_PATH} fill="currentColor" />
      </svg>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#0A0A0A]">
          Matra
        </span>
      )}
    </span>
  );
}
