export type NeedOption = "ERP" | "CRM" | "Sistem Custom" | "Landing Page";

export interface DemoRequestPayload {
  name: string;
  company: string;
  contact: string;
  needs: NeedOption[];
  notes?: string;
}

export const siteConfig = {
  name: "Matra",
  tagline: "Platform ERP, CRM & Transformasi Digital untuk Bisnis Indonesia",
  description:
    "Matra membantu bisnis berkembang di Indonesia beralih dari spreadsheet terpecah ke platform ERP, CRM, sistem operasional custom, dan landing page yang rapi dan terukur.",
  /**
   * Ganti nomor WhatsApp berikut dengan nomor WhatsApp bisnis Matra Anda
   * (format internasional tanpa tanda + atau spasi, contoh: 6281234567890).
   */
  whatsappNumber: "6281200000000",
  whatsappDisplay: "+62 812-0000-0000",
  email: "halo@matra.id",
  location: "Jakarta, Indonesia",
  defaultWhatsAppMessage:
    "Halo tim Matra, saya ingin berdiskusi mengenai sistem digital (ERP / CRM / Custom) untuk bisnis kami.",
  navLinks: [
    { label: "Platform", href: "#platform" },
    { label: "Arsitektur", href: "#arsitektur" },
    { label: "Layanan Custom", href: "#layanan" },
    { label: "FAQ", href: "#faq" },
  ] as const,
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
