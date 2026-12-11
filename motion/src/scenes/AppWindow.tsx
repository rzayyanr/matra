import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Boxes, CheckCircle2, FileSpreadsheet, LayoutDashboard, Users } from "lucide-react";
import { EASE, keys, pop, tween } from "../anim";
import { LogoMark } from "../components/ui";
import { APP } from "../data";
import { C, CONTENT, MONO, PAGE_ORDER, SANS, SHADOW, T, WIN, type PageId } from "../theme";
import { SIDEBAR_LOGO } from "./Transition";
import { DashboardPage } from "./pages/Dashboard";
import { InventoryPage } from "./pages/Inventory";
import { SalesPage } from "./pages/Sales";
import { InvoicePage } from "./pages/Invoice";
import { ApprovalPage } from "./pages/Approval";

const ICONS: Record<PageId, React.FC<{ size?: number; strokeWidth?: number; color?: string }>> = {
  dashboard: LayoutDashboard,
  inventory: Boxes,
  sales: Users,
  invoice: FileSpreadsheet,
  approval: CheckCircle2,
};

const PAGES: Record<PageId, React.FC> = {
  dashboard: DashboardPage,
  inventory: InventoryPage,
  sales: SalesPage,
  invoice: InvoicePage,
  approval: ApprovalPage,
};

const NAV_TOP = WIN.y + WIN.topbar + 150;
const NAV_ROW = 54;

const Sidebar: React.FC = () => {
  const frame = useCurrentFrame();
  const starts = PAGE_ORDER.map((id) => T.pages[id][0]);
  // Pill aktif berpindah dengan pegas-lembut di setiap batas halaman.
  const frames = starts.flatMap((s, i) => (i === 0 ? [s] : [s - 6, s + 6]));
  const values = starts.flatMap((_, i) => (i === 0 ? [0] : [i - 1, i]));
  const active = keys(frame, frames, values, EASE.inOut);
  // Isi sidebar tumbuh bersamaan dengan jendela yang terbuka, bukan sesudahnya.
  const reveal = tween(frame, [T.morph[0] + 8, T.morph[0] + 26], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: WIN.topbar,
        width: WIN.sidebar,
        bottom: 0,
        background: C.subtle,
        borderRight: `1px solid ${C.line}`,
        fontFamily: SANS,
      }}
    >
      {/* Tile logo statis menggantikan tile yang terbang di babak 2. */}
      <div
        style={{
          position: "absolute",
          left: SIDEBAR_LOGO.x - WIN.x,
          top: SIDEBAR_LOGO.y - WIN.y - WIN.topbar,
          width: SIDEBAR_LOGO.size,
          height: SIDEBAR_LOGO.size,
          borderRadius: 11,
          background: C.ink,
          display: "grid",
          placeItems: "center",
          opacity: frame >= T.morph[1] ? 1 : 0,
        }}
      >
        <LogoMark height={SIDEBAR_LOGO.size * 0.36} />
      </div>
      {/* Wordmark baru muncul setelah tile logo yang terbang mendarat di sebelahnya. */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 30,
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: "-0.03em",
          color: C.ink,
          opacity: tween(frame, [T.morph[1] - 2, T.morph[1] + 10], [0, 1]),
          translate: `${tween(frame, [T.morph[1] - 2, T.morph[1] + 12], [-8, 0])}px 0px`,
        }}
      >
        Matra
      </div>
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          top: 92,
          padding: "10px 14px",
          borderRadius: 10,
          border: `1px solid ${C.line}`,
          background: C.surface,
          fontSize: 16,
          color: C.body,
          opacity: reveal,
        }}
      >
        {APP.tenant}
      </div>

      <div
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          top: NAV_TOP - WIN.y - WIN.topbar + active * NAV_ROW,
          height: NAV_ROW - 8,
          borderRadius: 10,
          background: C.surface,
          border: `1px solid ${C.line}`,
          boxShadow: "0 1px 2px rgba(10,10,10,0.05)",
          opacity: reveal,
        }}
      />
      {APP.nav.map((item, i) => {
        const Icon = ICONS[item.id];
        const isActive = Math.abs(active - i) < 0.5;
        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: 28,
              top: NAV_TOP - WIN.y - WIN.topbar + i * NAV_ROW + 12,
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 17,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? C.ink : C.body,
              opacity: reveal * tween(frame, [T.morph[0] + 12 + i * 3, T.morph[0] + 24 + i * 3], [0, 1]),
            }}
          >
            <Icon size={20} strokeWidth={1.6} color={isActive ? C.ink : C.meta} />
            {item.label}
          </div>
        );
      })}
    </div>
  );
};

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const current = [...PAGE_ORDER].reverse().find((id) => frame >= T.pages[id][0]) ?? "dashboard";
  const label = APP.nav.find((n) => n.id === current)!.label;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        height: WIN.topbar,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "0 20px",
        borderBottom: `1px solid ${C.line}`,
        background: C.subtle,
      }}
    >
      <div style={{ display: "flex", gap: 8 }}>
        {[0, 1, 2].map((d) => (
          <span key={d} style={{ width: 13, height: 13, borderRadius: 99, background: "#E2E2E2" }} />
        ))}
      </div>
      <div
        style={{
          marginLeft: 180,
          padding: "6px 14px",
          borderRadius: 8,
          border: `1px solid ${C.line}`,
          background: C.surface,
          fontFamily: MONO,
          fontSize: 15,
          color: C.meta,
        }}
      >
        {APP.url} / {label.toLowerCase()}
      </div>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, fontFamily: SANS, fontSize: 15, color: C.body }}>
        <span style={{ width: 9, height: 9, borderRadius: 99, background: C.green.dot }} />
        Tersinkron
      </div>
    </div>
  );
};

const PageHost: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: CONTENT.x - WIN.x, top: CONTENT.y - WIN.y, width: CONTENT.w, height: CONTENT.h, overflow: "hidden" }}>
      {PAGE_ORDER.map((id, i) => {
        const [s, e] = T.pages[id];
        const inStart = i === 0 ? T.morph[0] + 8 : s - 2;
        if (frame < inStart || frame > e + 8) return null;
        const inP = tween(frame, [inStart, inStart + 14], [0, 1]);
        const outP = i === PAGE_ORDER.length - 1 ? 1 : tween(frame, [e - 2, e + 8], [1, 0], EASE.in);
        const Page = PAGES[id];
        return (
          <div
            key={id}
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.min(inP, outP),
              translate: `0px ${(1 - inP) * 18 - (1 - outP) * 10}px`,
            }}
          >
            <Page />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: 16,
          padding: "5px 12px",
          borderRadius: 8,
          border: `1px solid ${C.line}`,
          background: C.surface,
          fontFamily: MONO,
          fontSize: 13,
          color: C.meta,
        }}
      >
        {APP.simulation}
      </div>
    </div>
  );
};

/** Jendela aplikasi Matra: terbuka di babak 2, memudar di penutup. */
export const AppWindow: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < T.morph[0]) return null;
  const open = pop(frame, fps, T.morph[0], { damping: 22, stiffness: 120 });
  const close = tween(frame, [T.outro[0] + 14, T.outro[1] - 1], [1, 0], EASE.in);
  return (
    <div
      style={{
        position: "absolute",
        left: WIN.x,
        top: WIN.y,
        width: WIN.w,
        height: WIN.h,
        borderRadius: 18,
        overflow: "hidden",
        background: C.surface,
        border: `1px solid ${C.line}`,
        boxShadow: SHADOW.window,
        opacity: Math.min(open * 1.3, 1) * close,
        scale: String((0.86 + 0.14 * open) * (0.97 + 0.03 * close)),
        zIndex: 20,
      }}
    >
      <TopBar />
      <Sidebar />
      <PageHost />
      {children}
    </div>
  );
};
