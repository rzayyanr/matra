"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { closingCtaData } from "@/data/landing";
import { MatraLogo } from "@/components/brand/MatraLogo";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

const AGENDA_CYCLE_MS = 3200;

const DEMO_AGENDA_STEPS = [
  {
    number: "01",
    title: "Pemetaan Kebutuhan",
    duration: "10 mnt",
    detail:
      "Bahas proses kerja saat ini, kendala spreadsheet, atau target sistem yang ingin dibangun.",
  },
  {
    number: "02",
    title: "Eksplorasi Solusi & Demo",
    duration: "15 mnt",
    detail:
      "Lihat contoh arsitektur aplikasi custom, sistem operasional, atau portal yang relevan.",
  },
  {
    number: "03",
    title: "Estimasi & Roadmap",
    duration: "5 mnt",
    detail:
      "Rekomendasi tahap awal, timeline pengerjaan, dan skema biaya yang transparan.",
  },
] as const;

const DEMO_ASSURANCES = [
  "Sesi 30 menit",
  "Gratis tanpa komitmen",
  "Langsung dengan engineer",
] as const;

const DEMO_SLOTS = ["Sel 10.00", "Kam 14.00", "Jum 16.00"] as const;

const FALLING_BEAMS = [
  { left: "12%", duration: "5.8s", delay: "0s" },
  { left: "28%", duration: "7.2s", delay: "-2.4s" },
  { left: "52%", duration: "6.4s", delay: "-1.1s" },
  { left: "74%", duration: "8.4s", delay: "-3.8s" },
  { left: "88%", duration: "6.1s", delay: "-4.5s" },
] as const;

export function ClosingCta() {
  const { openDemoModal } = useDemoModal();
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);
  const canAutoAdvance = isAutoPlaying && !isHovered && !shouldReduceMotion;

  useEffect(() => {
    if (!canAutoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % DEMO_AGENDA_STEPS.length);
    }, AGENDA_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [canAutoAdvance]);

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-16 sm:px-6 sm:py-20 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16 xl:px-16 2xl:px-20 2xl:py-20">
            {/* Attio-style vertical hairline grid + falling monochrome beams */}
            <div
              aria-hidden="true"
              className="cta-vertical-grid mask-fade-y pointer-events-none absolute inset-0"
            >
              {FALLING_BEAMS.map((beam) => (
                <span
                  key={beam.left}
                  style={
                    {
                      left: beam.left,
                      "--beam-duration": beam.duration,
                      "--beam-delay": beam.delay,
                      background:
                        "linear-gradient(to bottom, transparent, rgba(10, 10, 10, 0.25) 50%, transparent)",
                    } as React.CSSProperties
                  }
                  className="animate-matra-beam absolute top-0 h-[110px] w-px"
                />
              ))}
            </div>

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Editorial Copy & Dual CTAs */}
              <div className="text-left lg:col-span-7">
                <p className="font-mono text-xs text-[#737373]">
                  Mulai Bersama Matra
                </p>
                <h2 className="mt-2.5 max-w-xl text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] sm:text-4xl">
                  {closingCtaData.title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#525252] sm:text-base">
                  {closingCtaData.description}
                </p>

                <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => openDemoModal()}
                    className="inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
                  >
                    {closingCtaData.primaryCta}
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-5 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-white"
                  >
                    {closingCtaData.secondaryCta}
                    <ArrowUpRight
                      className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>

                <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#EAEAEA] pt-5 text-xs text-[#525252]">
                  {DEMO_ASSURANCES.map((item) => (
                    <li key={item} className="inline-flex items-center gap-1.5">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Interactive Live Demo Agenda Card */}
              <div className="lg:col-span-5">
                <div
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_12px_28px_-10px_rgba(0,0,0,0.05)]"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#EAEAEA] pb-3.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <MatraLogo size={18} showWordmark={false} />
                      <span className="whitespace-nowrap text-xs font-semibold text-[#0A0A0A]">
                        Alur Sesi Demo
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] text-[#525252]">
                      <motion.span
                        animate={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: [0.35, 1, 0.35] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 1.8,
                          ease: "easeInOut",
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]"
                        aria-hidden="true"
                      />
                      30 mnt · Online
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2">
                    {DEMO_AGENDA_STEPS.map((step, index) => {
                      const isActive = activeStep === index;
                      return (
                        <button
                          key={step.number}
                          type="button"
                          onClick={() => {
                            setActiveStep(index);
                            setIsAutoPlaying(false);
                          }}
                          className={`relative w-full overflow-hidden rounded-lg border p-3 text-left transition-colors duration-200 ${
                            isActive
                              ? "border-[#0A0A0A] bg-[#FAFAFA]"
                              : "border-[#EAEAEA] bg-white hover:border-[#D4D4D4]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono text-[11px] font-medium ${
                                  isActive ? "text-[#0A0A0A]" : "text-[#737373]"
                                }`}
                              >
                                {step.number}
                              </span>
                              <span className="text-xs font-medium text-[#0A0A0A]">
                                {step.title}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-[#737373]">
                              {step.duration}
                            </span>
                          </div>
                          <p className="mt-1 pl-6 text-[11px] leading-relaxed text-[#525252]">
                            {step.detail}
                          </p>

                          {isActive && (
                            <motion.span
                              key={`agenda-${activeStep}-${String(canAutoAdvance)}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: canAutoAdvance ? 1 : 0 }}
                              transition={
                                canAutoAdvance
                                  ? {
                                      duration: AGENDA_CYCLE_MS / 1000,
                                      ease: "linear",
                                    }
                                  : { duration: 0.15, ease: EASE_OUT_EXPO }
                              }
                              style={{ transformOrigin: "left" }}
                              className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#0A0A0A]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAEAEA] pt-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#737373]">
                      <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Slot pekan ini
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {DEMO_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => openDemoModal()}
                          className="rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-1 font-mono text-[10px] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-white"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
