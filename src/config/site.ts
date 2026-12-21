export type NeedOption =
  | "Matra LMS"
  | "Matra ERP"
  | "Matra CRM"
  | "Aplikasi Web & Sistem Custom"
  | "Sistem Operasional (ERP/CRM)"
  | "Website & Landing Page"
  | "Integrasi & Migrasi Data";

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
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
);

/**
 * URL publik situs, dipakai untuk link absolut (Open Graph, sitemap, robots).
 * Ubah lewat NEXT_PUBLIC_SITE_URL saat domain sendiri sudah aktif.
 */
const DEFAULT_SITE_URL = "https://matra-sigma.vercel.app";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(
  /\/+$/,
  "",
);

export const siteConfig = {
  name: "Matra",
  url: siteUrl,
  tagline: "Ekosistem Software untuk Bisnis dan Lembaga di Indonesia",
  description:
    "Ekosistem software untuk mendukung pertumbuhan bisnis dan lembaga di Indonesia: produk Matra LMS, ERP, dan CRM yang saling terhubung, serta pengembangan aplikasi web dan sistem custom.",
  /**
   * Nomor WhatsApp bisnis Matra
   * (format internasional tanpa tanda + atau spasi, contoh: 6281234567890).
   */
  whatsappNumber,
  whatsappDisplay: formatWhatsAppDisplay(whatsappNumber),
  email: "halo@matra.id",
  location: "Jakarta, Indonesia",
  defaultWhatsAppMessage:
    "Halo tim Matra, saya ingin berdiskusi mengenai produk Matra atau pembuatan sistem custom untuk bisnis/lembaga kami.",
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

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
