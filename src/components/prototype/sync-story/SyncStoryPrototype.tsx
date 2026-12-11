"use client";

/**
 * PROTOTIPE: varian cerita "spreadsheet terpecah → satu sistem", dipilih lewat
 * ?variant=A|B|C|D. A-C digerakkan scroll, D berjalan sendiri sebagai loop di
 * hero. Reduced motion: A-C memakai versi statis, D berhenti di frame akhir.
 */

import React, { useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { PrototypeSwitcher } from "@/components/prototype/PrototypeSwitcher";
import { heroData } from "@/data/landing";
import { StaticBeforeAfter } from "./artifacts";
import { VariantScrub } from "./VariantScrub";
import { VariantWipe } from "./VariantWipe";
import { VariantChapters } from "./VariantChapters";
import { VariantLoop } from "./VariantLoop";

const VARIANTS = [
  { key: "A", name: "Scrub penuh" },
  { key: "B", name: "Tirai sebelum/sesudah" },
  { key: "C", name: "Bab bercerita" },
  { key: "D", name: "Loop otomatis" },
];

/** Hero ringkas di atas varian scroll A-C, supaya section mulai di bawah lipatan. */
function ScrollIntro() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center border-b border-[#EAEAEA] px-4 text-center">
      <p className="rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-1 font-mono text-[11px] text-[#737373]">
        Prototipe saran 1 · scroll ke bawah
      </p>
      <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.035em] leading-[1.06] text-balance sm:text-5xl lg:text-[60px]">
        {heroData.headline}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
        {heroData.subheadline}
      </p>
    </section>
  );
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Server selalu merender versi animasi; klien beralih setelah hidrasi tanpa mismatch. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}

export function SyncStoryPrototype() {
  const params = useSearchParams();
  const reduced = usePrefersReducedMotion();
  const variant = VARIANTS.some((v) => v.key === params.get("variant"))
    ? (params.get("variant") as string)
    : "A";

  if (variant === "D") {
    return (
      <>
        <VariantLoop staticFrame={reduced} />
        <PrototypeSwitcher variants={VARIANTS} current={variant} />
      </>
    );
  }

  return (
    <>
      <ScrollIntro />
      {reduced ? (
        <StaticBeforeAfter />
      ) : (
        <>
          {variant === "A" && <VariantScrub />}
          {variant === "B" && <VariantWipe />}
          {variant === "C" && <VariantChapters />}
        </>
      )}
      <PrototypeSwitcher variants={VARIANTS} current={variant} />
    </>
  );
}
