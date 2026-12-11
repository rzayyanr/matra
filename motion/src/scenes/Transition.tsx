import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, pop, tween } from "../anim";
import { LogoMark } from "../components/ui";
import { C, T, WIN, WORLD } from "../theme";

/** Posisi dan ukuran tile logo di sidebar jendela aplikasi (tujuan morph). */
export const SIDEBAR_LOGO = { x: WIN.x + 24, y: WIN.y + WIN.topbar + 22, size: 44 } as const;

const TILE = 132;

/**
 * Babak 2: tile hitam logo Matra muncul di tengah dengan overshoot, memancarkan
 * cincin, lalu terbang mengecil ke posisi logo di sidebar saat jendela terbuka.
 */
export const LogoTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < T.logoIn || frame > T.morph[1] + 1) return null;

  const appear = pop(frame, fps, T.logoIn, { damping: 9, stiffness: 140, mass: 0.9 });
  const m = tween(frame, T.morph, [0, 1], EASE.inOut);
  const size = interpolate(m, [0, 1], [TILE, SIDEBAR_LOGO.size]);
  const cx = interpolate(m, [0, 1], [WORLD.cx, SIDEBAR_LOGO.x + SIDEBAR_LOGO.size / 2]);
  const cy = interpolate(m, [0, 1], [WORLD.cy, SIDEBAR_LOGO.y + SIDEBAR_LOGO.size / 2]);
  const ring = tween(frame, [T.logoIn + 8, T.logoIn + 40], [0, 1]);

  return (
    <>
      {ring > 0 && ring < 1 && (
        <div
          style={{
            position: "absolute",
            left: WORLD.cx,
            top: WORLD.cy,
            width: TILE * (1 + ring * 1.6),
            height: TILE * (1 + ring * 1.6),
            translate: "-50% -50%",
            borderRadius: 40 + ring * 40,
            border: `2px solid rgba(10,10,10,${0.25 * (1 - ring)})`,
            zIndex: 29,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          width: size,
          height: size,
          translate: "-50% -50%",
          scale: String(appear),
          borderRadius: interpolate(m, [0, 1], [32, 11]),
          background: C.ink,
          display: "grid",
          placeItems: "center",
          boxShadow: `0 ${20 * (1 - m)}px ${50 * (1 - m)}px -12px rgba(10,10,10,0.45)`,
          zIndex: 70,
        }}
      >
        <LogoMark height={size * 0.36} />
      </div>
    </>
  );
};
