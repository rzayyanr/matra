import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { MATRA_MARK_PATH, MATRA_MARK_VIEWBOX } from "../../../src/components/brand/matraMark";
import { EASE, keys, pop, tween, typed } from "../anim";
import { C, MONO, SANS, type Tone } from "../theme";

/** Mark Matra; lebar mengikuti tinggi sesuai rasio asli. */
export const LogoMark: React.FC<{ height: number; color?: string }> = ({ height, color = "#fff" }) => (
  <svg
    width={(height * MATRA_MARK_VIEWBOX.width) / MATRA_MARK_VIEWBOX.height}
    height={height}
    viewBox={`0 0 ${MATRA_MARK_VIEWBOX.width} ${MATRA_MARK_VIEWBOX.height}`}
  >
    <path d={MATRA_MARK_PATH} fill={color} />
  </svg>
);

export const StatusPill: React.FC<{ tone: Tone; children: React.ReactNode; size?: number }> = ({
  tone,
  children,
  size = 15,
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      padding: `${size * 0.3}px ${size * 0.7}px`,
      borderRadius: 999,
      background: C[tone].bg,
      color: C[tone].fg,
      fontFamily: SANS,
      fontWeight: 500,
      fontSize: size,
      whiteSpace: "nowrap",
    }}
  >
    <span style={{ width: size * 0.45, height: size * 0.45, borderRadius: 99, background: C[tone].dot }} />
    {children}
  </span>
);

/** Pill yang berganti status di frame `at` dengan pop kecil. */
export const StatusSwap: React.FC<{
  from: { tone: Tone; label: string };
  to: { tone: Tone; label: string };
  at: number;
  size?: number;
}> = ({ from, to, at, size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const after = frame >= at;
  const s = after ? 0.86 + 0.14 * pop(frame, fps, at, { damping: 10, stiffness: 180 }) : 1;
  const cur = after ? to : from;
  return (
    <span style={{ display: "inline-block", scale: String(s) }}>
      <StatusPill tone={cur.tone} size={size}>
        {cur.label}
      </StatusPill>
    </span>
  );
};

/**
 * Label melayang gaya Ramp: garis tipis, titik persegi di 4 sudut, teks kapital
 * mono yang diketik. Koordinat dalam ruang dunia (kiri-atas label).
 */
export const SelectionLabel: React.FC<{
  x: number;
  y: number;
  start: number;
  end: number;
  text: string;
  next?: { at: number; text: string };
}> = ({ x, y, start, end, text, next }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < start - 1 || frame > end + 10) return null;
  const inP = pop(frame, fps, start, { damping: 16, stiffness: 160 });
  const out = tween(frame, [end, end + 8], [1, 0], EASE.in);
  const showNext = next && frame >= next.at;
  const label = showNext ? typed(next.text, frame, next.at, 1.6) : typed(text, frame, start + 3, 1.6);
  const corner: React.CSSProperties = { position: "absolute", width: 8, height: 8, background: C.ink };
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: Math.min(inP, out),
        scale: String(0.9 + 0.1 * inP),
        translate: `0px ${(1 - inP) * 10}px`,
        transformOrigin: "left bottom",
        zIndex: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "9px 16px",
          border: `1.5px solid rgba(10,10,10,0.22)`,
          background: "rgba(255,255,255,0.96)",
          fontFamily: MONO,
          fontSize: 17,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: C.ink,
          whiteSpace: "nowrap",
          minWidth: 40,
          minHeight: 22,
        }}
      >
        <span style={{ ...corner, left: -5, top: -5 }} />
        <span style={{ ...corner, right: -5, top: -5 }} />
        <span style={{ ...corner, left: -5, bottom: -5 }} />
        <span style={{ ...corner, right: -5, bottom: -5 }} />
        {label}
        <span
          style={{
            display: "inline-block",
            width: 9,
            height: 18,
            marginLeft: 4,
            verticalAlign: "-3px",
            background: C.ink,
            opacity: Math.floor(frame / 8) % 2 ? 0 : 1,
          }}
        />
      </div>
    </div>
  );
};

type CursorKey = { f: number; x: number; y: number };

/** Kursor dengan lintasan berkeyframe; klik ditandai riak dan sedikit mengecil. */
export const Cursor: React.FC<{
  path: CursorKey[];
  clicks?: number[];
  visible: readonly [number, number];
  grabbing?: readonly [number, number];
}> = ({ path, clicks = [], visible, grabbing }) => {
  const frame = useCurrentFrame();
  if (frame < visible[0] || frame > visible[1] + 8) return null;
  const fs = path.map((k) => k.f);
  const x = keys(frame, fs, path.map((k) => k.x), EASE.soft);
  const y = keys(frame, fs, path.map((k) => k.y), EASE.soft);
  const opacity = Math.min(
    tween(frame, [visible[0], visible[0] + 8], [0, 1]),
    tween(frame, [visible[1], visible[1] + 8], [1, 0]),
  );
  const isGrab = grabbing && frame >= grabbing[0] && frame <= grabbing[1];
  const pressed = clicks.some((c) => frame >= c && frame < c + 5) || isGrab;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity, zIndex: 60 }}>
      {clicks.map((c) => {
        if (frame < c || frame > c + 18) return null;
        const p = tween(frame, [c, c + 18], [0, 1]);
        return (
          <span
            key={c}
            style={{
              position: "absolute",
              left: -28 * p,
              top: -28 * p,
              width: 56 * p,
              height: 56 * p,
              borderRadius: 99,
              border: `2px solid rgba(10,10,10,${0.45 * (1 - p)})`,
            }}
          />
        );
      })}
      <svg
        width={30}
        height={34}
        viewBox="0 0 30 34"
        style={{ scale: pressed ? "0.88" : "1", filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.25))" }}
      >
        <path d="M2 2 L2 27 L9 20.5 L14 32 L19 29.8 L14 18.5 L23.5 18.5 Z" fill={C.ink} stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Kartu putih standar. */
export const Card: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div
    style={{
      position: "absolute",
      background: C.surface,
      border: `1px solid ${C.line}`,
      borderRadius: 16,
      boxShadow: SHADOW_CARD,
      fontFamily: SANS,
      ...style,
    }}
  >
    {children}
  </div>
);
const SHADOW_CARD = "0 1px 2px rgba(10,10,10,0.03), 0 8px 24px -16px rgba(10,10,10,0.14)";

/** Judul halaman di area konten. */
export const PageHeader: React.FC<{ title: string; subtitle: string; right?: React.ReactNode }> = ({
  title,
  subtitle,
  right,
}) => (
  <div style={{ position: "absolute", left: 40, top: 30, right: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
    <div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, letterSpacing: "-0.025em", color: C.ink }}>{title}</div>
      <div style={{ fontFamily: SANS, fontSize: 17, color: C.meta, marginTop: 4 }}>{subtitle}</div>
    </div>
    {right}
  </div>
);
