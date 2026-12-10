import React from "react";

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
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.5"
          y="0.5"
          width="23"
          height="23"
          rx="5.5"
          fill="#0A0A0A"
          stroke="#0A0A0A"
        />
        <path d="M5.5 17.5V7L9.75 11.25V17.5H5.5Z" fill="#FFFFFF" />
        <path
          d="M9.75 11.25L12 8.75L14.25 11.25V17.5H9.75V11.25Z"
          fill="#FFFFFF"
          fillOpacity="0.68"
        />
        <path d="M14.25 17.5V11.25L18.5 7V17.5H14.25Z" fill="#FFFFFF" />
      </svg>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#0A0A0A]">
          Matra
        </span>
      )}
    </span>
  );
}
