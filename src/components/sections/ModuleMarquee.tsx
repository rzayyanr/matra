import React from "react";
import { marqueeModules } from "@/data/landing";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-3 pr-3"
      aria-hidden={hidden || undefined}
    >
      {marqueeModules.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#EAEAEA] bg-[#FAFAFA] px-3.5 py-1.5 text-xs text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
        >
          <span
            className="h-1 w-1 shrink-0 rounded-[1px] bg-[#0A0A0A]/40"
            aria-hidden="true"
          />
          {item}
        </span>
      ))}
    </div>
  );
}

export function ModuleMarquee() {
  return (
    <section
      aria-label="Kapabilitas dan modul Matra"
      className="border-b border-[#EAEAEA] bg-white"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent lg:w-[94%] lg:border-[#EAEAEA]">
        <div className="marquee-wrapper mask-fade-x overflow-hidden py-5">
          <div className="animate-matra-marquee flex w-max items-center">
            <MarqueeTrack />
            <MarqueeTrack hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
