import React from "react";
import Link from "next/link";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { navItems, type NavLinkItem } from "@/config/navigation";
import { MatraLogo } from "@/components/brand/MatraLogo";

/** Urutan sama dengan navbar; item dropdown (mis. "Why Us?") ditampilkan sebagai link biasa. */
const footerNavLinks = navItems.flatMap<NavLinkItem>((item) =>
  "items" in item ? item.items : [item]
);

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  return (
    <footer className="border-t border-[#EAEAEA] bg-white">
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-12 sm:px-6 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-16 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <MatraLogo size={22} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#525252]">
              Studio sistem dan transformasi digital untuk bisnis dan institusi
              Indonesia. Aplikasi web custom, sistem operasional terpadu, serta
              website bisnis.
            </p>
            <p className="mt-4 font-mono text-xs text-[#737373]">
              {siteConfig.location}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-medium text-[#0A0A0A]">Solusi</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#525252]">
                <li>
                  <Link
                    href="/#layanan"
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Aplikasi Web & Sistem Custom
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#platform"
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Sistem Operasional (ERP/CRM)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#layanan"
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Website & Landing Page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#layanan"
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    Integrasi & Migrasi Data
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#0A0A0A]">Navigasi</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#525252]">
                {footerNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#0A0A0A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-medium text-[#0A0A0A]">Kontak</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#525252]">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#0A0A0A]"
                  >
                    WhatsApp Tim Matra
                  </a>
                </li>
                <li className="font-mono text-xs text-[#737373]">
                  {siteConfig.whatsappDisplay}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EAEAEA] pt-6 text-xs text-[#737373] sm:flex-row sm:items-center">
          <p>&copy; 2026 {siteConfig.name}. Seluruh hak cipta dilindungi.</p>
          <p className="font-mono">Dibangun untuk operasional yang presisi.</p>
        </div>
      </div>
    </footer>
  );
}
