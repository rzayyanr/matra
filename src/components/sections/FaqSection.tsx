"use client";

import React, { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { faqData } from "@/data/landing";
import { EASE_OUT_EXPO, Reveal } from "@/components/motion/MotionPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    faqData.items[0]?.id ?? null
  );
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs text-[#737373]">
              {faqData.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] 2xl:text-[42px]">
              {faqData.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525252]">
              {faqData.description}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-4 transition-colors hover:decoration-[#0A0A0A]"
            >
              Tanya langsung lewat WhatsApp
              <ArrowUpRight
                className="h-4 w-4 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border-t border-[#EAEAEA]">
              {faqData.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id} className="border-b border-[#EAEAEA]">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#525252]"
                      >
                        <span className="text-sm font-medium text-[#0A0A0A] sm:text-base">
                          {item.question}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                          className="shrink-0 text-[#525252]"
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" strokeWidth={1.5} />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-8 text-sm leading-relaxed text-[#525252]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
