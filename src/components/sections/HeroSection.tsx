"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { heroData } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { HeroAuroraBackground } from "./HeroAuroraBackground";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  return (
    <>
      {/* Band 1: Full-Viewport Edge-to-Edge Opening Hero Banner */}
      <section className="relative flex min-h-[calc(100svh-64px)] w-full flex-col items-center justify-center overflow-hidden border-b border-[#EAEAEA] bg-white px-4 py-16 sm:px-6 lg:px-12 2xl:min-h-[calc(100svh-72px)]">
        <HeroAuroraBackground />

        <div
          aria-hidden="true"
          className="hero-architectural-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center xl:max-w-4xl 2xl:max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="text-4xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#0A0A0A] sm:text-5xl lg:text-[60px] xl:text-[68px] 2xl:text-[76px]"
          >
            {heroData.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg xl:max-w-3xl 2xl:text-xl"
          >
            {heroData.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => openDemoModal()}
              className="inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
            >
              {heroData.primaryCta}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-6 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA]"
            >
              {heroData.secondaryCta}
              <ArrowUpRight
                className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
          </motion.div>
        </div>

      </section>
    </>
  );
}
