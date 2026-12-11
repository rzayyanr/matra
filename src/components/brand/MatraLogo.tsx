import React from "react";

interface MatraLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/** Tinggi mark 65.395 pada viewBox 104 x 65.395; lebar mengikuti rasio aslinya. */
const LOGO_VIEWBOX = { width: 104, height: 65.395 } as const;

export function MatraLogo({
  size = 24,
  showWordmark = true,
  className = "",
}: MatraLogoProps) {
  const width =
    Math.round((size * (LOGO_VIEWBOX.width / LOGO_VIEWBOX.height)) * 100) / 100;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={width}
        height={size}
        viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M0 27L0 32.698L0 51.625C0 59.23 6.165 65.395 13.771 65.395L13.771 65.395C21.376 65.395 27.542 59.23 27.542 51.625L27.542 41.028C27.542 34.635 36.08 32.478 39.117 38.103L41.398 42.33C46.329 51.464 59.684 50.678 63.51 41.028L64.187 39.32C66.183 34.285 73.65 35.613 73.787 41.028L74.029 50.602C74.237 58.832 80.969 65.395 89.202 65.395L89.202 65.395C97.375 65.395 104 58.77 104 50.597L104 33.083L104 28.077C104 15.306 90.783 6.819 79.17 12.134L65.89 18.21C61.756 20.102 57.441 15.953 59.17 11.748L59.17 11.748C61.473 6.147 57.354 0 51.298 0L27.542 0L27 0C12.088 0 0 12.088 0 27Z"
          fill="currentColor"
        />
      </svg>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#0A0A0A]">
          Matra
        </span>
      )}
    </span>
  );
}
