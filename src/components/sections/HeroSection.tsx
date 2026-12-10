"use client";

import React, { useRef } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { heroData } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { WorkspacePreview } from "@/components/preview/WorkspacePreview";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { HeroAuroraBackground } from "./HeroAuroraBackground";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);
  const previewWrapperRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: previewWrapperRef,
    offset: ["start end", "center center"],
  });
  const previewScrollY = useTransform(scrollYProgress, [0, 1], [12, 0]);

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

        {/* Quiet scroll cue to preview below the fold */}
        <motion.a
          href="#preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white/90 px-3.5 py-1.5 text-xs text-[#525252] backdrop-blur-xs transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A] sm:inline-flex"
        >
          <span>Lihat simulasi sistem</span>
          <motion.span
            animate={shouldReduceMotion ? { y: 0 } : { y: [0, 3, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              ease: "easeInOut",
            }}
            className="inline-flex"
            aria-hidden="true"
          >
            <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </motion.span>
        </motion.a>
      </section>

      {/* Band 2: Interactive Workspace Preview below the fold inside widescreen rails */}
      <section
        id="preview"
        className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-16 sm:px-6 sm:py-20 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
          <motion.div
            ref={previewWrapperRef}
            style={{ y: previewScrollY }}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <WorkspacePreview />
          </motion.div>
        </div>
      </section>
    </>
  );
}
