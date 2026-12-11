import React from "react";

interface PartnerLogoProps {
  emblemSrc: string;
  wordmarkSrc: string;
  name: string;
  size?: "tile" | "detail";
  colorClass?: string;
  className?: string;
}

export function PartnerLogo({
  emblemSrc,
  wordmarkSrc,
  name,
  size = "tile",
  colorClass = "text-[#0A0A0A]",
  className = "",
}: PartnerLogoProps) {
  const isDetail = size === "detail";

  return (
    <div
      role="img"
      aria-label={name}
      className={`inline-flex items-center gap-3 ${colorClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`block bg-current transition-colors duration-300 ${
          isDetail ? "h-[32px] w-[37px]" : "h-[30px] w-[35px]"
        }`}
        style={{
          WebkitMaskImage: `url('${emblemSrc}')`,
          maskImage: `url('${emblemSrc}')`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
      <span
        aria-hidden="true"
        className={`block bg-current transition-colors duration-300 ${
          isDetail ? "h-[32px] w-[102px]" : "h-[30px] w-[96px]"
        }`}
        style={{
          WebkitMaskImage: `url('${wordmarkSrc}')`,
          maskImage: `url('${wordmarkSrc}')`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    </div>
  );
}
