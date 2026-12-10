export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavGroupLinkItem {
  label: string;
  description: string;
  href: string;
  newTab?: boolean;
}

export interface NavGroupItem {
  label: string;
  items: NavGroupLinkItem[];
}

export type NavItem = NavLinkItem | NavGroupItem;

/** Urutan menu navbar mengikuti urutan array ini. */
export const navItems: NavItem[] = [
  { label: "Platform", href: "/#platform" },
  { label: "Arsitektur", href: "/#arsitektur" },
  { label: "Layanan Custom", href: "/#layanan" },
  {
    label: "Why Us?",
    items: [
      {
        label: "Tentang Matra",
        description: "Siapa kami dan apa yang kami lakukan",
        href: "/tentang",
        newTab: true,
      },
      {
        label: "Prinsip Kerja",
        description: "Cara kami membangun dan merawat sistem",
        href: "/prinsip-kerja",
        newTab: true,
      },
      {
        label: "Partner Kami",
        description: "Klien dan mitra yang membangun bersama kami",
        href: "/partner",
        newTab: true,
      },
    ],
  },
  { label: "FAQ", href: "/#faq" },
];
