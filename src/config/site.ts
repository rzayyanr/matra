export type NeedOption = "ERP" | "CRM" | "Sistem Custom" | "Landing Page";

export interface DemoRequestPayload {
  name: string;
  company: string;
  contact: string;
  needs: NeedOption[];
  notes?: string;
}

/**
 * Nomor WhatsApp bisnis Matra, format internasional tanpa tanda + atau spasi.
 * Ubah lewat NEXT_PUBLIC_WHATSAPP_NUMBER di environment deploy (lihat
 * .env.example); fallback ini dipakai bila variabel tidak diisi atau tidak valid.
 * Nilai di-inline ke bundle browser saat build.
 */
const DEFAULT_WHATSAPP_NUMBER = "62811878525";

function normalizeWhatsAppNumber(value: string | undefined): string {
  const digits = (value ?? "").replace(/\D/g, "");
  return digits.length >= 9 ? digits : DEFAULT_WHATSAPP_NUMBER;
}

function formatWhatsAppDisplay(digits: string): string {
  if (!digits.startsWith("62")) {
    return `+${digits}`;
  }

  const local = digits.slice(2);
  const groups =
    local.length === 9
      ? [local.slice(0, 3), local.slice(3, 6), local.slice(6)]
      : local.length === 10 || local.length === 11
        ? [local.slice(0, 3), local.slice(3, 7), local.slice(7)]
        : null;

  return groups ? `+62 ${groups.join("-")}` : `+62 ${local}`;
}

const whatsappNumber = normalizeWhatsAppNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
);

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavGroupLinkItem {
  label: string;
  description: string;
  href: string;
}

export interface NavGroupItem {
  label: string;
  items: NavGroupLinkItem[];
}

export type NavItem = NavLinkItem | NavGroupItem;

export const siteConfig = {
  name: "Matra",
  tagline: "Platform ERP, CRM & Transformasi Digital untuk Bisnis Indonesia",
  description:
    "Matra membantu bisnis berkembang di Indonesia beralih dari spreadsheet terpecah ke platform ERP, CRM, sistem operasional custom, dan landing page yang rapi dan terukur.",
  /**
   * Nomor WhatsApp bisnis Matra
   * (format internasional tanpa tanda + atau spasi, contoh: 6281234567890).
   */
  whatsappNumber,
  whatsappDisplay: formatWhatsAppDisplay(whatsappNumber),
  email: "halo@matra.id",
  location: "Jakarta, Indonesia",
  defaultWhatsAppMessage:
    "Halo tim Matra, saya ingin berdiskusi mengenai sistem digital (ERP / CRM / Custom) untuk bisnis kami.",
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/** Urutan menu navbar mengikuti urutan array ini. */
export const navItems: NavItem[] = [
  { label: "Platform", href: "#platform" },
  { label: "Arsitektur", href: "#arsitektur" },
  { label: "Layanan Custom", href: "#layanan" },
  {
    label: "Why Us?",
    items: [
      {
        label: "Tentang Matra",
        description: "Siapa kami dan apa yang kami lakukan",
        href: "#tentang",
      },
      {
        label: "Prinsip Kerja",
        description: "Cara kami membangun dan merawat sistem",
        href: "#layanan",
      },
      {
        label: "Partner Kami",
        description: "Klien dan mitra yang membangun bersama kami",
        href: "#partner",
      },
    ],
  },
  { label: "FAQ", href: "#faq" },
];

export function buildDemoWhatsAppMessage(payload: DemoRequestPayload): string {
  const needsText =
    payload.needs.length > 0 ? payload.needs.join(", ") : "Konsultasi Umum";
  const lines = [
    "Halo tim Matra, saya ingin menjadwalkan demo & konsultasi.",
    "",
    `Nama: ${payload.name.trim()}`,
    `Perusahaan / Bisnis: ${payload.company.trim()}`,
    `Kontak: ${payload.contact.trim()}`,
    `Kebutuhan: ${needsText}`,
  ];

  if (payload.notes && payload.notes.trim().length > 0) {
    lines.push(`Catatan: ${payload.notes.trim()}`);
  }

  return lines.join("\n");
}
