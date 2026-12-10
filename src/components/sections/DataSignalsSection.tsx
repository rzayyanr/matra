"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { signalsArchitectureData, type SignalMode } from "@/data/landing";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";
import { SignalsCanvas } from "./SignalsCanvas";

const SIGNAL_AUTO_MS = 6000;

export function DataSignalsSection() {
  const [activeId, setActiveId] = useState<SignalMode>("sync");
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const canAutoAdvance = !isHovered && !shouldReduceMotion;

  useEffect(() => {
    if (!canAutoAdvance) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const tabs = signalsArchitectureData.tabs;
        const idx = tabs.findIndex((t) => t.id === prev);
        const nextIdx = (idx + 1) % tabs.length;
        return tabs[nextIdx].id;
      });
    }, SIGNAL_AUTO_MS);

    return () => window.clearInterval(timer);
  }, [canAutoAdvance, activeId]);

  const activeTab =
    signalsArchitectureData.tabs.find((tab) => tab.id === activeId) ??
    signalsArchitectureData.tabs[0];

  return (
    <section
      id="arsitektur"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {signalsArchitectureData.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            {signalsArchitectureData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {signalsArchitectureData.description}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-[#EAEAEA] bg-white lg:grid-cols-12"
          >
            <div
              role="tablist"
              aria-label="Mode visualisasi arsitektur data"
              className="flex flex-col divide-y divide-[#EAEAEA] border-b border-[#EAEAEA] lg:col-span-5 lg:border-r lg:border-b-0"
            >
              {signalsArchitectureData.tabs.map((tab, index) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`relative flex flex-1 flex-col justify-center p-6 text-left transition-colors sm:p-7 ${
                      isActive ? "bg-white" : "bg-[#FAFAFA]/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? "text-[#0A0A0A]" : "text-[#737373]"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <h3
                          className={`text-base font-semibold tracking-[-0.015em] ${
                            isActive ? "text-[#0A0A0A]" : "text-[#525252]"
                          }`}
                        >
                          {tab.title}
                        </h3>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                          isActive ? "bg-[#0A0A0A] opacity-100" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pl-6 text-sm leading-relaxed text-[#525252]">
                            {tab.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {isActive && (
                      <motion.span
                        key={`${activeId}-${String(canAutoAdvance)}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: canAutoAdvance ? 1 : 0 }}
                        transition={
                          canAutoAdvance
                            ? { duration: SIGNAL_AUTO_MS / 1000, ease: "linear" }
                            : { duration: 0.15 }
                        }
                        style={{ transformOrigin: "left" }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#0A0A0A]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <SignalsCanvas mode={activeTab.id} caption={activeTab.caption} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
