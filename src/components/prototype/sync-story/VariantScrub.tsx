"use client";

/**
 * PROTOTIPE varian A "Scrub penuh" (paling mirip Ramp): panggung sticky, semua
 * gerak terikat posisi scroll. Kacau (0-45%) → transisi (45-60%) → rapi (60-90%).
 */

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ARTIFACT_LAYOUT,
  ArtifactView,
  Connectors,
  OrderWindow,
  PrototypeReadout,
  STORY_COPY,
  SheetArtifact,
} from "./artifacts";

function ScrubArtifact({
  spec,
  index,
  progress,
  count,
}: {
  spec: (typeof ARTIFACT_LAYOUT)[number];
  index: number;
  progress: MotionValue<number>;
  count: MotionValue<number>;
}) {
  const appearStart = 0.02 + index * 0.025;
  const drift = (index % 2 === 0 ? -1 : 1) * 1.5;
  // Jarak menuju titik tengah panggung, dalam vw/vh supaya ikut ukuran layar.
  const dx = (50 - spec.left) * 0.85;
  const dy = (50 - spec.top) * 0.7;

  const opacity = useTransform(
    progress,
    [appearStart, appearStart + 0.06, 0.47, 0.58],
    [0, 1, 1, 0]
  );
  const scale = useTransform(
    progress,
    [appearStart, appearStart + 0.06, 0.45, 0.6],
    [0.92, 1, 1, 0.45]
  );
  const x = useTransform(progress, [0.45, 0.6], ["0vw", `${dx}vw`]);
  const y = useTransform(
    progress,
    [0.1, 0.45, 0.6],
    ["0vh", `${drift}vh`, `${dy}vh`]
  );
  const rotate = useTransform(progress, [0.45, 0.6], [spec.rotate, 0]);
  const filter = useTransform(progress, [0.47, 0.6], ["blur(0px)", "blur(6px)"]);

  // Spreadsheet berlipat: dua salinan muncul di belakang saat kekacauan memuncak.
  const ghostOpacity = useTransform(progress, [0.14, 0.26, 0.47, 0.55], [0, 1, 1, 0]);
  const ghost1 = useTransform(progress, [0.14, 0.26], [0, 14]);
  const ghost2 = useTransform(progress, [0.2, 0.34], [0, 28]);

  return (
    <motion.div
      className={`absolute ${spec.desktopOnly ? "hidden md:block" : ""}`}
      style={{
        left: `${spec.left}%`,
        top: `${spec.top}%`,
        translateX: "-50%",
        translateY: "-50%",
        x,
        y,
        rotate,
        scale,
        opacity,
        filter,
      }}
    >
      {spec.id === "sheet" && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{ opacity: ghostOpacity, x: ghost2, y: ghost2, zIndex: -2 }}
          >
            <SheetArtifact name="Stok_Gudang_FINAL_revisi.xlsx" />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            style={{ opacity: ghostOpacity, x: ghost1, y: ghost1, zIndex: -1 }}
          >
            <SheetArtifact name="Stok_Gudang_FINAL_v4.xlsx" />
          </motion.div>
        </>
      )}
      <ArtifactView id={spec.id} count={count} />
    </motion.div>
  );
}

export function VariantScrub() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const rawCount = useTransform(p, [0.1, 0.45], [37, 128]);
  const count = useTransform(rawCount, (v) => Math.round(v));

  const beforeOpacity = useTransform(p, [0.44, 0.52], [1, 0]);
  const beforeY = useTransform(p, [0.44, 0.52], [0, -12]);
  const afterOpacity = useTransform(p, [0.52, 0.6], [0, 1]);
  const afterY = useTransform(p, [0.52, 0.6], [12, 0]);
  const connectorOpacity = useTransform(p, [0.08, 0.2, 0.44, 0.5], [0, 1, 1, 0]);

  const windowOpacity = useTransform(p, [0.56, 0.66], [0, 1]);
  const windowScale = useTransform(p, [0.56, 0.68], [0.96, 1]);
  const coreScale = useTransform(p, [0.6, 0.68], [0.4, 1]);
  const percent = useTransform(p, (v) => `progress ${Math.round(v * 100)}%`);

  // Hook dibuat di level komponen, bukan di dalam callback, agar aturan hooks terpenuhi.
  const panelOpacity = [
    useTransform(p, [0.6, 0.66], [0, 1]),
    useTransform(p, [0.63, 0.69], [0, 1]),
    useTransform(p, [0.66, 0.72], [0, 1]),
    useTransform(p, [0.69, 0.75], [0, 1]),
  ];
  const panelY = [
    useTransform(p, [0.6, 0.66], [16, 0]),
    useTransform(p, [0.63, 0.69], [16, 0]),
    useTransform(p, [0.66, 0.72], [16, 0]),
    useTransform(p, [0.69, 0.75], [16, 0]),
  ];
  const feedOpacity = [
    useTransform(p, [0.76, 0.8], [0, 1]),
    useTransform(p, [0.8, 0.84], [0, 1]),
    useTransform(p, [0.84, 0.88], [0, 1]),
  ];
  const feedX = [
    useTransform(p, [0.76, 0.8], [-8, 0]),
    useTransform(p, [0.8, 0.84], [-8, 0]),
    useTransform(p, [0.84, 0.88], [-8, 0]),
  ];

  return (
    <section ref={ref} className="relative h-[320vh] border-b border-[#EAEAEA] bg-white">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden 2xl:top-[72px] 2xl:h-[calc(100svh-72px)]">
        <div className="relative mx-auto mt-10 h-[112px] w-full max-w-3xl px-4 text-center sm:mt-14">
          <motion.div className="absolute inset-x-4" style={{ opacity: beforeOpacity, y: beforeY }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance sm:text-4xl 2xl:text-[42px]">
              {STORY_COPY.before.title}
            </h2>
            <p className="mt-3 text-base text-[#525252]">{STORY_COPY.before.description}</p>
          </motion.div>
          <motion.div className="absolute inset-x-4" style={{ opacity: afterOpacity, y: afterY }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance sm:text-4xl 2xl:text-[42px]">
              {STORY_COPY.after.title}
            </h2>
            <p className="mt-3 text-base text-[#525252]">{STORY_COPY.after.description}</p>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] flex-1">
          <motion.div className="absolute inset-0" style={{ opacity: connectorOpacity }}>
            <Connectors />
          </motion.div>

          {ARTIFACT_LAYOUT.map((spec, index) => (
            <ScrubArtifact key={spec.id} spec={spec} index={index} progress={p} count={count} />
          ))}

          <motion.div
            className="absolute inset-0 flex items-center justify-center px-4"
            style={{ opacity: windowOpacity, scale: windowScale }}
          >
            <OrderWindow
              coreMotion={{ style: { scale: coreScale } }}
              panelMotion={(i) => ({ style: { opacity: panelOpacity[i], y: panelY[i] } })}
              feedMotion={(i) => ({ style: { opacity: feedOpacity[i], x: feedX[i] } })}
            />
          </motion.div>
        </div>
      </div>

      <PrototypeReadout>
        <motion.span>{percent}</motion.span>
      </PrototypeReadout>
    </section>
  );
}
