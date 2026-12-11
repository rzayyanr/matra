import React from "react";
import { useCurrentFrame } from "remotion";
import { EASE, tween, useLayout, type Layout } from "../anim";
import { Cursor, SelectionLabel } from "../components/ui";
import { APP, LABELS } from "../data";
import { C, PAGE_ORDER, SANS, SHADOW, T } from "../theme";
import { INVC } from "./pages/Invoice";
import { INV } from "./pages/Inventory";
import { KAN } from "./pages/Sales";
import { APR } from "./pages/Approval";

/**
 * Lintasan kursor di ruang dunia. Segmen seret (KAN.move) memakai easing yang
 * sama dengan kartu sehingga kursor dan kartu bergerak serempak.
 */
const CURSOR_PATH = [
  { f: 232, x: 1560, y: 920 },
  { f: 258, x: 680, y: 357 },
  { f: 282, x: 700, y: 380 },
  { f: INV.hit - 3, x: 630, y: 471 },
  { f: 345, x: 650, y: 480 },
  { f: KAN.grab - 2, x: 1230, y: 384 },
  { f: KAN.move[0], x: 1230, y: 384 },
  { f: KAN.move[1], x: 1530, y: 510 },
  { f: 440, x: 1530, y: 512 },
  { f: INVC.paid - 8, x: 1060, y: 318 },
  { f: 510, x: 1080, y: 330 },
  { f: APR.click - 4, x: 1265, y: 624 },
  { f: 562, x: 1265, y: 624 },
];

type LabelSpot = { x: number; y: number };

const LABEL_SPOTS: Record<Layout, Record<"dashboard" | "inventory" | "sales" | "invoice" | "approval", LabelSpot>> = {
  desktop: {
    dashboard: { x: 1180, y: 200 },
    inventory: { x: 1180, y: 200 },
    sales: { x: 1390, y: 212 },
    invoice: { x: 1180, y: 200 },
    approval: { x: 1180, y: 200 },
  },
  mobile: {
    dashboard: { x: 760, y: 200 },
    inventory: { x: 800, y: 200 },
    sales: { x: 1110, y: 212 },
    invoice: { x: 880, y: 200 },
    approval: { x: 960, y: 200 },
  },
};

export const WorldOverlays: React.FC = () => {
  const layout = useLayout();
  const L = LABEL_SPOTS[layout];
  return (
    <>
      <SelectionLabel {...L.dashboard} start={222} end={272} text={LABELS.dashboard} />
      <SelectionLabel {...L.inventory} start={INV.hit} end={352} text={LABELS.inventory} />
      <SelectionLabel {...L.sales} start={KAN.move[1] + 2} end={430} text={LABELS.sales} />
      <SelectionLabel {...L.invoice} start={INVC.sent} end={505} text={LABELS.invoiceA} next={{ at: INVC.paid, text: LABELS.invoiceB }} />
      <SelectionLabel {...L.approval} start={514} end={566} text={LABELS.approvalA} next={{ at: APR.click + 2, text: LABELS.approvalB }} />
      <Cursor path={CURSOR_PATH} clicks={[KAN.grab, APR.click]} grabbing={[KAN.grab, KAN.move[1]]} visible={[232, 562]} />
    </>
  );
};

/** Mobile: chip nama halaman di ruang layar, karena sidebar berada di luar bingkai. */
export const PageChip: React.FC = () => {
  const frame = useCurrentFrame();
  const visible = Math.min(tween(frame, [T.pages.dashboard[0], T.pages.dashboard[0] + 10], [0, 1]), tween(frame, [T.outro[0] + 4, T.outro[0] + 14], [1, 0], EASE.in));
  if (visible <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center", opacity: visible }}>
      <div style={{ position: "relative", height: 64, width: 520 }}>
        {PAGE_ORDER.map((id, i) => {
          const [s, e] = T.pages[id];
          const o = Math.min(tween(frame, [s - 2, s + 8], [0, 1]), i === PAGE_ORDER.length - 1 ? 1 : tween(frame, [e - 2, e + 4], [1, 0]));
          if (o <= 0) return null;
          return (
            <div
              key={id}
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                translate: `-50% ${(1 - o) * 10}px`,
                opacity: o,
                padding: "14px 28px",
                borderRadius: 999,
                background: C.ink,
                color: "#fff",
                fontFamily: SANS,
                fontSize: 30,
                fontWeight: 600,
                whiteSpace: "nowrap",
                boxShadow: SHADOW.float,
              }}
            >
              {APP.nav[i].label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
