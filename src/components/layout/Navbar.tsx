"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { MatraLogo } from "@/components/brand/MatraLogo";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export function Navbar() {
  const { openDemoModal } = useDemoModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAEAEA] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1760px] items-center justify-between px-4 sm:px-6 lg:w-[94%] lg:px-10 xl:px-14 2xl:h-[72px] 2xl:px-16">
        <a
          href="#"
          aria-label="Matra beranda"
          className="inline-flex items-center focus:outline-none"
        >
          <MatraLogo size={24} />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#525252] transition-colors hover:text-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-[#EAEAEA] bg-white px-3.5 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA]"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => openDemoModal()}
            className="inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-3.5 py-2 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
          >
            Jadwalkan Demo
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#EAEAEA] text-[#0A0A0A] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-[#EAEAEA] bg-white md:hidden"
          >
            <div className="px-4 py-4">
              <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2 text-sm text-[#525252] transition-colors hover:bg-[#FAFAFA] hover:text-[#0A0A0A]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2 border-t border-[#EAEAEA] pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-md border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-medium text-[#0A0A0A]"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDemoModal();
                  }}
                  className="inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-white"
                >
                  Jadwalkan Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
