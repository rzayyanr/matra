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

/** Urutan menu navbar mengikuti urutan array ini. */
export const navItems: NavItem[] = [
  {
    label: "Produk",
    items: [
      {
        label: "Matra LMS",
        description: "Kelas, tugas, dan ujian online untuk lembaga pendidikan",
        href: "/#produk-lms",
      },
      {
        label: "Matra ERP",
        description: "Pembelian, stok, dan keuangan dalam satu alur",
        href: "/#produk-erp",
      },
      {
        label: "Matra CRM",
        description: "Pelanggan, penawaran, dan tindak lanjut tim",
        href: "/#produk-crm",
      },
    ],
  },
  { label: "Layanan", href: "/#layanan" },
  {
    label: "Why Us?",
    items: [
      {
        label: "Tentang Matra",
        description: "Siapa kami dan apa yang kami lakukan",
        href: "/tentang",
      },
      {
        label: "Prinsip Kerja",
        description: "Cara kami membangun dan merawat sistem",
        href: "/prinsip-kerja",
      },
      {
        label: "Partner Kami",
        description: "Klien dan mitra yang membangun bersama kami",
        href: "/partner",
      },
    ],
  },
  { label: "FAQ", href: "/#faq" },
];
