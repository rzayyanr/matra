"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { navItems } from "@/config/navigation";
import { MatraLogo } from "@/components/brand/MatraLogo";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

function menuId(label: string) {
  return `nav-menu-${label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;
}

export function Navbar() {
  const { openDemoModal } = useDemoModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  useEffect(() => {
    if (!openMenu) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest("[data-nav-menu]")) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [openMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAEAEA] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1760px] items-center justify-between px-4 sm:px-6 lg:w-[94%] lg:px-10 xl:px-14 2xl:h-[72px] 2xl:px-16">
        <Link
          href="/"
          aria-label="Matra beranda"
          onClick={(event) => {
            if (window.location.pathname !== "/") {
              return;
            }
            event.preventDefault();
            window.history.replaceState(null, "", "/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center focus:outline-none"
        >
          <MatraLogo size={24} />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) =>
            "items" in item ? (
              <div
                key={item.label}
                data-nav-menu
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() =>
                  setOpenMenu((prev) => (prev === item.label ? null : prev))
                }
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setOpenMenu((prev) => (prev === item.label ? null : prev));
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  aria-controls={menuId(item.label)}
                  onClick={() => setOpenMenu(item.label)}
                  className="inline-flex items-center gap-1 rounded-sm text-sm text-[#525252] transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === item.label && (
                    <motion.div
                      id={menuId(item.label)}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      style={{ width: 360 }}
                      className="absolute left-1/2 top-full z-50 w-[360px] min-w-[360px] -translate-x-1/2 pt-3"
                    >
                      <div className="w-full rounded-xl border border-[#EAEAEA] bg-white p-2.5 shadow-[0_18px_40px_-28px_rgba(10,10,10,0.35)]">
                        {item.items.map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-lg px-3.5 py-3 transition-colors hover:bg-[#FAFAFA] focus-visible:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A]"
                          >
                            <span className="block text-sm font-medium text-[#0A0A0A]">
                              {link.label}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-[#737373]">
                              {link.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#525252] transition-colors hover:text-[#0A0A0A]"
              >
                {item.label}
              </Link>
            )
          )}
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
          onClick={() => {
            setMobileOpen((prev) => !prev);
            setMobileMenu(null);
          }}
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
                {navItems.map((item) =>
                  "items" in item ? (
                    <div key={item.label}>
                      <button
                        type="button"
                        aria-expanded={mobileMenu === item.label}
                        aria-controls={`mobile-${menuId(item.label)}`}
                        onClick={() =>
                          setMobileMenu((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-[#525252] transition-colors hover:bg-[#FAFAFA] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            mobileMenu === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileMenu === item.label && (
                          <motion.div
                            id={`mobile-${menuId(item.label)}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pb-1 pl-3">
                              {item.items.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={() => {
                                    setMobileOpen(false);
                                    setMobileMenu(null);
                                  }}
                                  className="rounded-md px-3 py-2 transition-colors hover:bg-[#FAFAFA]"
                                >
                                  <span className="block text-sm text-[#0A0A0A]">
                                    {link.label}
                                  </span>
                                  <span className="block text-xs text-[#737373]">
                                    {link.description}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-2 text-sm text-[#525252] transition-colors hover:bg-[#FAFAFA] hover:text-[#0A0A0A]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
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
