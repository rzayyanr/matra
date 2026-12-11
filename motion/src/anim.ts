import { createContext, useContext } from "react";
import { Easing, interpolate, spring } from "remotion";

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  soft: Easing.bezier(0.45, 0, 0.2, 1),
};

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** interpolate() dua titik yang selalu di-clamp. */
export function tween(
  frame: number,
  range: readonly [number, number],
  out: readonly [number, number],
  easing = EASE.out,
) {
  return interpolate(frame, [range[0], range[1]], [out[0], out[1]], { ...CLAMP, easing });
}

/** interpolate() banyak keyframe, satu easing per segmen. */
export function keys(frame: number, frames: number[], values: number[], easing = EASE.inOut) {
  return interpolate(frame, frames, values, { ...CLAMP, easing });
}

/** Pegas mulai di frame `start`; 0 sebelum mulai. */
export function pop(
  frame: number,
  fps: number,
  start: number,
  config: { damping?: number; stiffness?: number; mass?: number } = { damping: 200 },
) {
  return spring({ frame: frame - start, fps, config });
}

/** Teks yang "diketik" mulai frame `start`. */
export function typed(text: string, frame: number, start: number, perFrame = 1.4) {
  const n = Math.max(0, Math.floor((frame - start) * perFrame));
  return text.slice(0, n);
}

export const idr = (n: number) => n.toLocaleString("id-ID");

export type Layout = "desktop" | "mobile";
export const LayoutContext = createContext<Layout>("desktop");
export const useLayout = () => useContext(LayoutContext);
