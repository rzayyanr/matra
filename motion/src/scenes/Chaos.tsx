import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FileText, Folder, Mail, PhoneMissed } from "lucide-react";
import { EASE, pop, tween, useLayout, type Layout } from "../anim";
import { CHAOS } from "../data";
import { C, MONO, SANS, SHADOW, T, WORLD } from "../theme";

type ArtifactId = "sheet" | "sticky" | "chat" | "email" | "call" | "note" | "folder";

type Spot = { id: ArtifactId; x: number; y: number; r: number };

/** Posisi pusat artefak di ruang dunia, per layout. */
const SPOTS: Record<Layout, Spot[]> = {
  desktop: [
    { id: "sheet", x: 540, y: 380, r: -4 },
    { id: "sticky", x: 900, y: 210, r: -6 },
    { id: "chat", x: 1400, y: 300, r: 3 },
    { id: "email", x: 1010, y: 590, r: -2 },
    { id: "call", x: 1530, y: 600, r: 5 },
    { id: "note", x: 440, y: 780, r: 6 },
    { id: "folder", x: 1360, y: 850, r: -4 },
  ],
  mobile: [
    { id: "sheet", x: 800, y: 250, r: -4 },
    { id: "chat", x: 1150, y: 470, r: 3 },
    { id: "email", x: 860, y: 700, r: -2 },
    { id: "sticky", x: 1130, y: 900, r: 5 },
  ],
};

const LINKS: Record<Layout, [ArtifactId, ArtifactId][]> = {
  desktop: [
    ["sheet", "sticky"],
    ["sticky", "chat"],
    ["chat", "email"],
    ["sheet", "email"],
    ["email", "call"],
    ["note", "email"],
    ["email", "folder"],
  ],
  mobile: [
    ["sheet", "chat"],
    ["chat", "email"],
    ["sheet", "email"],
    ["email", "sticky"],
  ],
};

const frame3: React.CSSProperties = {
  background: C.surface,
  border: `1px solid ${C.line}`,
  borderRadius: 14,
  boxShadow: SHADOW.float,
  fontFamily: SANS,
};

const Sheet: React.FC<{ name: string }> = ({ name }) => (
  <div style={{ ...frame3, width: 400, overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "#F1F5F1", borderBottom: `1px solid ${C.line}` }}>
      <span style={{ width: 16, height: 16, borderRadius: 4, background: "#2E7D4F" }} />
      <span style={{ fontFamily: MONO, fontSize: 16, color: C.body }}>{name}</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 80px", fontFamily: MONO, fontSize: 15, color: C.body }}>
      {CHAOS.sheetRows.map((row, r) =>
        row.map((cell, c) => (
          <span
            key={`${r}-${c}`}
            style={{
              padding: "7px 10px",
              borderRight: `1px solid ${C.line}`,
              borderBottom: `1px solid ${C.line}`,
              background: r === 0 ? C.subtle : "transparent",
              color: r === 0 ? C.meta : c === 2 && cell.endsWith("?") ? C.red.fg : C.body,
              fontWeight: c === 2 && cell.endsWith("?") ? 600 : 400,
            }}
          >
            {cell}
          </span>
        )),
      )}
    </div>
  </div>
);

const Chat: React.FC<{ count: number }> = ({ count }) => (
  <div style={{ ...frame3, width: 400, padding: 18, position: "relative" }}>
    <div style={{ display: "flex", gap: 12 }}>
      <span style={{ width: 40, height: 40, borderRadius: 99, background: "#DCF5E4", color: "#1E7A44", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 16 }}>TS</span>
      <div>
        <div style={{ fontSize: 15, color: C.meta }}>{CHAOS.chat.from}</div>
        <div style={{ marginTop: 6, background: "#EAF7EE", borderRadius: "4px 14px 14px 14px", padding: "10px 14px", fontSize: 18, color: C.ink, lineHeight: 1.35 }}>
          {CHAOS.chat.text}
        </div>
      </div>
    </div>
    <span
      style={{
        position: "absolute",
        right: -12,
        top: -12,
        minWidth: 38,
        height: 38,
        padding: "0 9px",
        borderRadius: 99,
        background: C.red.dot,
        color: "#fff",
        fontFamily: MONO,
        fontWeight: 500,
        fontSize: 16,
        display: "grid",
        placeItems: "center",
        boxShadow: "0 4px 10px rgba(229,72,77,0.35)",
      }}
    >
      {count >= 99 ? "99+" : count}
    </span>
  </div>
);

const Email: React.FC = () => (
  <div style={{ ...frame3, width: 440, padding: "16px 18px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: C.meta }}>
      <Mail size={18} strokeWidth={1.75} color={C.red.dot} />
      {CHAOS.email.from}
    </div>
    <div style={{ marginTop: 8, fontSize: 19, fontWeight: 600, color: C.ink }}>{CHAOS.email.subject}</div>
    <div style={{ marginTop: 4, fontSize: 16, color: C.meta }}>{CHAOS.email.preview}</div>
  </div>
);

const Sticky: React.FC = () => (
  <div style={{ width: 270, padding: "18px 20px", background: "#FFF4B8", boxShadow: SHADOW.float, fontFamily: SANS, fontSize: 19, lineHeight: 1.35, color: "#4A3B00" }}>
    {CHAOS.sticky}
  </div>
);

const Call: React.FC = () => (
  <div style={{ ...frame3, width: 320, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}>
    <span style={{ width: 42, height: 42, borderRadius: 12, background: C.red.bg, display: "grid", placeItems: "center" }}>
      <PhoneMissed size={20} color={C.red.fg} strokeWidth={1.75} />
    </span>
    <div>
      <div style={{ fontSize: 18, fontWeight: 600, color: C.ink }}>{CHAOS.call.title}</div>
      <div style={{ fontSize: 15, color: C.meta }}>{CHAOS.call.from}</div>
    </div>
  </div>
);

const Note: React.FC = () => (
  <div
    style={{
      width: 230,
      padding: "18px 20px 30px",
      background: "#fff",
      boxShadow: SHADOW.float,
      fontFamily: MONO,
      clipPath:
        "polygon(0 0,100% 0,100% 94%,92% 100%,84% 94%,76% 100%,68% 94%,60% 100%,52% 94%,44% 100%,36% 94%,28% 100%,20% 94%,12% 100%,4% 94%,0 100%)",
    }}
  >
    <div style={{ textAlign: "center", fontWeight: 500, letterSpacing: "0.14em", fontSize: 17, color: C.ink }}>NOTA</div>
    {[86, 64, 78, 52].map((w) => (
      <div key={w} style={{ height: 5, width: `${w}%`, background: "#E5E5E5", borderRadius: 3, marginTop: 10 }} />
    ))}
    <div style={{ marginTop: 14, paddingTop: 8, borderTop: "1.5px dashed #D4D4D4", fontSize: 16, color: C.ink }}>{CHAOS.note}</div>
  </div>
);

const FolderArt: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, fontFamily: MONO }}>
    <Folder size={72} strokeWidth={1.25} color="#C08A1E" fill="#FCE7A8" />
    <span style={{ fontSize: 16, color: C.body, background: "rgba(255,255,255,0.8)", padding: "2px 6px" }}>{CHAOS.folder}</span>
  </div>
);

const ArtifactBody: React.FC<{ id: ArtifactId; count: number }> = ({ id, count }) => {
  switch (id) {
    case "sheet":
      return <Sheet name={CHAOS.sheetNames[0]} />;
    case "chat":
      return <Chat count={count} />;
    case "email":
      return <Email />;
    case "sticky":
      return <Sticky />;
    case "call":
      return <Call />;
    case "note":
      return <Note />;
    case "folder":
      return <FolderArt />;
  }
};

const Artifact: React.FC<{ spot: Spot; index: number; count: number }> = ({ spot, index, count }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = 6 + index * 7;
  const p = pop(frame, fps, start, { damping: 13, stiffness: 150 });
  // Tersedot ke tengah: berurutan, mempercepat (ease-in).
  const c0 = T.collapse[0] + index * 3;
  const c = tween(frame, [c0, c0 + 26], [0, 1], EASE.in);
  const idle = Math.sin((frame + index * 23) / 22) * 5;
  const x = interpolate(c, [0, 1], [spot.x, WORLD.cx]);
  const y = interpolate(c, [0, 1], [spot.y + idle * (1 - c), WORLD.cy]);
  if (p <= 0.001 || c >= 1) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${spot.r * (1 + (1 - p) * 1.5) * (1 - c)}deg`,
        scale: String((0.82 + 0.18 * p) * (1 - 0.75 * c)),
        opacity: Math.min(1, p * 1.4) * (1 - c * 0.9),
        filter: `blur(${c * 10}px)`,
        zIndex: 10 + index,
      }}
    >
      {spot.id === "sheet" && <SheetGhosts />}
      <ArtifactBody id={spot.id} count={count} />
    </div>
  );
};

/** Dua salinan spreadsheet yang muncul di belakang: v4 dan FINAL_revisi. */
const SheetGhosts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      {[2, 1].map((n) => {
        const p = pop(frame, fps, 34 + n * 12, { damping: 14, stiffness: 140 });
        return (
          <div key={n} style={{ position: "absolute", left: 0, top: 0, zIndex: -n, opacity: p, translate: `${22 * n * p}px ${22 * n * p}px` }}>
            <Sheet name={CHAOS.sheetNames[n]} />
          </div>
        );
      })}
    </>
  );
};

const Connectors: React.FC<{ spots: Spot[]; links: [ArtifactId, ArtifactId][] }> = ({ spots, links }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(tween(frame, [24, 54], [0, 1]), tween(frame, [T.collapse[0] - 6, T.collapse[0] + 10], [1, 0]));
  if (opacity <= 0) return null;
  return (
    <svg width={WORLD.w} height={WORLD.h} style={{ position: "absolute", left: 0, top: 0, opacity, zIndex: 5 }}>
      {links.map(([a, b], i) => {
        const p = spots.find((s) => s.id === a)!;
        const q = spots.find((s) => s.id === b)!;
        const mx = (p.x + q.x) / 2 + (i % 2 ? 60 : -60);
        const my = (p.y + q.y) / 2 + (i % 2 ? -50 : 50);
        const draw = tween(frame, [20 + i * 6, 50 + i * 6], [0, 1]);
        return (
          <path
            key={`${a}-${b}`}
            d={`M ${p.x} ${p.y} Q ${mx} ${my} ${q.x} ${q.y}`}
            fill="none"
            stroke="#A3A3A3"
            strokeWidth={2}
            strokeDasharray="7 9"
            strokeDashoffset={-frame * 1.2}
            opacity={draw}
          />
        );
      })}
    </svg>
  );
};

export const Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const layout = useLayout();
  if (frame > T.collapse[1] + 30) return null;
  const spots = SPOTS[layout];
  const count = Math.round(tween(frame, [20, 105], [12, 99], EASE.inOut));
  return (
    <>
      <Connectors spots={spots} links={LINKS[layout]} />
      {spots.map((spot, i) => (
        <Artifact key={spot.id} spot={spot} index={i} count={count} />
      ))}
      <FileHint />
    </>
  );
};

/** Ikon PDF kecil yang ikut berserakan (hanya dekorasi). */
const FileHint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useLayout();
  if (layout === "mobile") return null;
  const p = pop(frame, fps, 52, { damping: 14 });
  const c = tween(frame, [T.collapse[0] + 10, T.collapse[0] + 34], [0, 1], EASE.in);
  if (p <= 0.001 || c >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: interpolate(c, [0, 1], [760, WORLD.cx]),
        top: interpolate(c, [0, 1], [880, WORLD.cy]),
        translate: "-50% -50%",
        rotate: `${-3 * (1 - c)}deg`,
        scale: String((0.85 + 0.15 * p) * (1 - 0.75 * c)),
        opacity: p * (1 - c),
        filter: `blur(${c * 10}px)`,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 16px",
        ...frame3,
        zIndex: 9,
      }}
    >
      <FileText size={22} color={C.red.fg} strokeWidth={1.75} />
      <span style={{ fontFamily: MONO, fontSize: 17, color: C.ink }}>{CHAOS.pdf}</span>
    </div>
  );
};
