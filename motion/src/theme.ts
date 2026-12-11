import { loadFont as loadGeist } from "@remotion/google-fonts/Geist";
import { loadFont as loadGeistMono } from "@remotion/google-fonts/GeistMono";

export const { fontFamily: SANS } = loadGeist("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});
export const { fontFamily: MONO } = loadGeistMono("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

/** Palet Matra + warna status Workspace Preview (lihat spec bagian 5). */
export const C = {
  stage: "#FAFAFA",
  dot: "#E2E2E2",
  surface: "#FFFFFF",
  subtle: "#FAFAFA",
  muted: "#F5F5F5",
  line: "#EAEAEA",
  lineStrong: "#D4D4D4",
  ink: "#0A0A0A",
  body: "#525252",
  meta: "#737373",
  green: { bg: "#EDF3EC", fg: "#346538", dot: "#10B981" },
  amber: { bg: "#FBF3DB", fg: "#956400", dot: "#F59E0B" },
  blue: { bg: "#E1F3FE", fg: "#1F6C9F", dot: "#2563EB" },
  red: { bg: "#FDEBEC", fg: "#9F2F2D", dot: "#E5484D" },
  gray: { bg: "#F5F5F5", fg: "#525252", dot: "#737373" },
} as const;

export type Tone = "green" | "amber" | "blue" | "red" | "gray";

export const SHADOW = {
  card: "0 1px 2px rgba(10,10,10,0.04), 0 10px 28px -14px rgba(10,10,10,0.16)",
  float: "0 2px 4px rgba(10,10,10,0.05), 0 22px 48px -18px rgba(10,10,10,0.28)",
  window: "0 2px 6px rgba(10,10,10,0.04), 0 40px 90px -40px rgba(10,10,10,0.35)",
} as const;

/** Dunia (world) logis 1920×1080; kamera memotongnya sesuai ukuran video. */
export const WORLD = { w: 1920, h: 1080, cx: 960, cy: 540 } as const;

export const WIN = { x: 210, y: 110, w: 1500, h: 860, topbar: 52, sidebar: 240 } as const;

/** Area konten halaman (di kanan sidebar, di bawah bilah atas). */
export const CONTENT = {
  x: WIN.x + WIN.sidebar,
  y: WIN.y + WIN.topbar,
  w: WIN.w - WIN.sidebar,
  h: WIN.h - WIN.topbar,
  pad: 40,
} as const;

/** Konversi koordinat lokal area konten → koordinat dunia. */
export const toWorld = (x: number, y: number) => ({ x: CONTENT.x + x, y: CONTENT.y + y });

/** Timeline 30 fps, 600 frame (spec bagian 4). */
export const T = {
  total: 600,
  collapse: [110, 150] as const,
  logoIn: 130,
  morph: [168, 205] as const,
  pages: {
    dashboard: [210, 285] as const,
    inventory: [285, 360] as const,
    sales: [360, 435] as const,
    invoice: [435, 510] as const,
    approval: [510, 570] as const,
  },
  outro: [570, 600] as const,
} as const;

export type PageId = keyof typeof T.pages;
export const PAGE_ORDER: PageId[] = ["dashboard", "inventory", "sales", "invoice", "approval"];
