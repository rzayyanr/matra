import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { keys, LayoutContext, type Layout } from "./anim";
import { Chaos } from "./scenes/Chaos";
import { LogoTransition } from "./scenes/Transition";
import { AppWindow } from "./scenes/AppWindow";
import { PageChip, WorldOverlays } from "./scenes/Overlays";
import { C, WORLD } from "./theme";

type CamKey = { f: number; x: number; y: number; z: number };

/**
 * Keyframe kamera: titik dunia yang dipusatkan (x, y) dan skala dunia→video (z).
 * Frame 599 sama dengan frame 0 supaya loop menyambung.
 */
const CAMERA: Record<Layout, CamKey[]> = {
  desktop: [
    { f: 0, x: 960, y: 540, z: 1 },
    { f: 118, x: 960, y: 540, z: 1.07 },
    { f: 150, x: 960, y: 540, z: 1.04 },
    { f: 172, x: 960, y: 540, z: 1 },
    { f: 212, x: 960, y: 540, z: 1 },
    { f: 228, x: 1000, y: 450, z: 1.1 },
    { f: 280, x: 1000, y: 450, z: 1.1 },
    { f: 294, x: 930, y: 470, z: 1.14 },
    { f: 356, x: 930, y: 470, z: 1.14 },
    { f: 368, x: 1200, y: 470, z: 1.1 },
    { f: 430, x: 1200, y: 470, z: 1.1 },
    { f: 444, x: 1080, y: 480, z: 1.1 },
    { f: 505, x: 1080, y: 480, z: 1.1 },
    { f: 518, x: 1080, y: 520, z: 1.12 },
    { f: 566, x: 1080, y: 520, z: 1.12 },
    { f: 586, x: 960, y: 540, z: 1 },
    { f: 599, x: 960, y: 540, z: 1 },
  ],
  mobile: [
    { f: 0, x: 960, y: 560, z: 1.15 },
    { f: 118, x: 960, y: 570, z: 1.22 },
    { f: 150, x: 960, y: 540, z: 1.3 },
    { f: 172, x: 960, y: 540, z: 1.1 },
    { f: 200, x: 960, y: 540, z: 0.68 },
    { f: 214, x: 960, y: 540, z: 0.68 },
    { f: 230, x: 900, y: 430, z: 1.42 },
    { f: 280, x: 900, y: 430, z: 1.42 },
    { f: 294, x: 930, y: 470, z: 1.48 },
    { f: 356, x: 930, y: 470, z: 1.48 },
    { f: 368, x: 1390, y: 470, z: 1.42 },
    { f: 430, x: 1390, y: 470, z: 1.42 },
    { f: 444, x: 820, y: 500, z: 1.42 },
    { f: 482, x: 820, y: 500, z: 1.42 },
    { f: 494, x: 1420, y: 500, z: 1.38 },
    { f: 505, x: 1420, y: 500, z: 1.38 },
    { f: 518, x: 1040, y: 560, z: 1.38 },
    { f: 566, x: 1040, y: 560, z: 1.38 },
    { f: 584, x: 960, y: 560, z: 0.9 },
    { f: 599, x: 960, y: 560, z: 1.15 },
  ],
};

const Camera: React.FC<{ layout: Layout; children: React.ReactNode }> = ({ layout, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const k = CAMERA[layout];
  const fs = k.map((c) => c.f);
  const x = keys(frame, fs, k.map((c) => c.x));
  const y = keys(frame, fs, k.map((c) => c.y));
  const z = keys(frame, fs, k.map((c) => c.z));
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: WORLD.w,
        height: WORLD.h,
        transformOrigin: "0 0",
        transform: `translate(${width / 2 - x * z}px, ${height / 2 - y * z}px) scale(${z})`,
      }}
    >
      {children}
    </div>
  );
};

/** Grid titik di ruang dunia, dibuat jauh lebih lebar dari dunia agar kamera tidak menemukan tepinya. */
const DotGrid: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: -1600,
      top: -1600,
      width: WORLD.w + 3200,
      height: WORLD.h + 3200,
      backgroundImage: `radial-gradient(${C.dot} 1.6px, transparent 1.8px)`,
      backgroundSize: "28px 28px",
    }}
  />
);

export type HeroStoryProps = { layout: Layout };

export const HeroStory: React.FC<HeroStoryProps> = ({ layout }) => (
  <LayoutContext.Provider value={layout}>
    <AbsoluteFill style={{ background: C.stage, overflow: "hidden" }}>
      <Camera layout={layout}>
        <DotGrid />
        <Chaos />
        <AppWindow />
        <LogoTransition />
        <WorldOverlays />
      </Camera>
      {layout === "mobile" && <PageChip />}
    </AbsoluteFill>
  </LayoutContext.Provider>
);
