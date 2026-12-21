"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { PartnerItem, partnersData } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";
import { PartnerLogo } from "./PartnerLogo";

function PartnerLogoTile({
  partner,
  minHeightClass,
  onNavigate,
}: {
  partner: PartnerItem;
  minHeightClass: string;
  onNavigate?: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const rawOffsetX = useMotionValue(0);
  const rawOffsetY = useMotionValue(0);
  const magneticX = useSpring(rawOffsetX, {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });
  const magneticY = useSpring(rawOffsetY, {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    rawOffsetX.set(Math.max(-5, Math.min(5, normX * 5)));
    rawOffsetY.set(Math.max(-5, Math.min(5, normY * 5)));
  };

  const resetMagnetic = () => {
    rawOffsetX.set(0);
    rawOffsetY.set(0);
  };

  if (!partner.logo) {
    return null;
  }

  return (
    <Link
      href={`/partner/${partner.slug}`}
      onClick={onNavigate}
      aria-label={`Buka halaman ${partner.name || partner.role}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMagnetic}
      className={`group relative flex ${minHeightClass} items-center justify-center overflow-hidden border-b border-r border-[#EAEAEA] bg-white px-4 py-8 transition-colors duration-300 hover:bg-[#0A0A0A] focus-visible:bg-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]`}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { x: magneticX, y: magneticY }}
      >
        <PartnerLogo
          emblemSrc={partner.logo.emblemSrc}
          wordmarkSrc={partner.logo.wordmarkSrc}
          name={partner.name || partner.role}
          size="tile"
          colorClass="text-[#0A0A0A]/75 group-hover:text-white group-focus-visible:text-white"
          className="transition-transform duration-300 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
        />
      </motion.div>
    </Link>
  );
}

export function PartnersSection() {
  const [moreOpen, setMoreOpen] = useState(false);
  const visiblePartners = partnersData.partners.slice(
    0,
    partnersData.visibleCount,
  );
  const hiddenPartners = partnersData.partners.slice(partnersData.visibleCount);
  const { openDemoModal } = useDemoModal();
  // Kolom mengikuti jumlah tile (partner + tile terakhir) agar grid tidak bolong.
  const tileCount = Math.min(visiblePartners.length + 1, 4);
  const gridColsClass =
    tileCount >= 4
      ? "md:grid-cols-4"
      : tileCount === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2";

  useEffect(() => {
    if (!moreOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [moreOpen]);

  return (
    <section
      id="partner"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {partnersData.eyebrow}
          </p>
          <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            {partnersData.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {partnersData.description}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div
            className={`grid grid-cols-2 border-l border-t border-[#EAEAEA] ${gridColsClass}`}
          >
            {visiblePartners.map((partner) =>
              partner.logo ? (
                <PartnerLogoTile
                  key={partner.id}
                  partner={partner}
                  minHeightClass="min-h-[148px]"
                />
              ) : (
                <Link
                  key={partner.id}
                  href={`/partner/${partner.slug}`}
                  aria-label={`Buka halaman ${partner.name || partner.role}`}
                  className="group flex min-h-[148px] flex-col items-center justify-center gap-2 border-b border-r border-[#EAEAEA] px-4 py-8 transition-colors hover:bg-[#FAFAFA] focus-visible:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]"
                >
                  {partner.name && (
                    <span className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                      {partner.name}
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-[#737373]">
                    {partner.role}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#737373] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    Lihat
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                  </span>
                </Link>
              ),
            )}

            {hiddenPartners.length > 0 ? (
              <button
                type="button"
                onClick={() => setMoreOpen(true)}
                aria-expanded={moreOpen}
                aria-controls="partners-more-dialog"
                aria-label={`Lihat ${hiddenPartners.length} partner lainnya`}
                className="flex min-h-[148px] items-center justify-center border-b border-r border-[#EAEAEA] px-4 py-8 transition-colors hover:bg-[#FAFAFA] focus-visible:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]"
              >
                <span className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  {hiddenPartners.length}+
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openDemoModal()}
                className="group flex min-h-[148px] flex-col items-center justify-center gap-2 border-b border-r border-[#EAEAEA] px-4 py-8 text-center transition-colors hover:bg-[#FAFAFA] focus-visible:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]"
              >
                <span className="text-base font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                  Bangun bersama kami
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#737373]">
                  Jadwalkan demo
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {moreOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/40 p-4 backdrop-blur-[2px]"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setMoreOpen(false);
              }
            }}
          >
            <motion.div
              id="partners-more-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="partners-more-title"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="w-full max-w-3xl rounded-xl border border-[#EAEAEA] bg-white p-6 sm:p-11"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#EAEAEA] pb-6">
                <div>
                  <h2
                    id="partners-more-title"
                    className="text-2xl font-semibold tracking-[-0.025em] text-[#0A0A0A]"
                  >
                    +{hiddenPartners.length} partner lainnya
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    Bisnis dan komunitas lain yang juga membangun bersama Matra.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Tutup dialog"
                  autoFocus
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#EAEAEA] text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 border-l border-t border-[#EAEAEA] sm:grid-cols-3">
                {hiddenPartners.map((partner) =>
                  partner.logo ? (
                    <PartnerLogoTile
                      key={partner.id}
                      partner={partner}
                      minHeightClass="min-h-[128px]"
                      onNavigate={() => setMoreOpen(false)}
                    />
                  ) : (
                    <Link
                      key={partner.id}
                      href={`/partner/${partner.slug}`}
                      onClick={() => setMoreOpen(false)}
                      aria-label={`Buka halaman ${partner.name || partner.role}`}
                      className="group flex min-h-[128px] flex-col items-center justify-center gap-2 border-b border-r border-[#EAEAEA] px-4 py-8 transition-colors hover:bg-[#FAFAFA] focus-visible:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]"
                    >
                      {partner.name && (
                        <span className="text-sm font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                          {partner.name}
                        </span>
                      )}
                      <span className="font-mono text-xs text-[#737373]">
                        {partner.role}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#737373] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        Lihat
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                      </span>
                    </Link>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
