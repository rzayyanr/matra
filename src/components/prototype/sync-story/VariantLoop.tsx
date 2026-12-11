"use client";

/**
 * PROTOTIPE varian D "Loop otomatis": cerita kacau → rapi diputar sendiri
 * (16 detik, berulang) di bawah CTA hero, seperti video hero Ramp tetapi
 * dibangun dengan kode. Berhenti saat tidak terlihat atau saat dijeda.
 */

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { heroData } from "@/data/landing";
import { useDemoModal } from "@/components/modal/DemoModalProvider";
import { MatraLogo } from "@/components/brand/MatraLogo";
import {
  ARTIFACT_LAYOUT,
  ArtifactView,
  Connectors,
  OrderWindow,
  PrototypeReadout,
  SheetArtifact,
} from "./artifacts";

const LOOP_SECONDS = 16;

function LoopArtifact({
  spec,
  index,
  t,
  count,
}: {
  spec: (typeof ARTIFACT_LAYOUT)[number];
  index: number;
  t: MotionValue<number>;
  count: MotionValue<number>;
}) {
  const start = 0.02 + index * 0.03;
  const drift = (index % 2 === 0 ? -1 : 1) * 6;
  // Jarak ke titik tengah panggung dalam persen lebar/tinggi panggung.
  const dx = 50 - spec.left;
  const dy = 50 - spec.top;

  const opacity = useTransform(t, [start, start + 0.04, 0.42, 0.5], [0, 1, 1, 0]);
  const scale = useTransform(t, [start, start + 0.04, 0.4, 0.5], [0.9, 1, 1, 0.4]);
  const x = useTransform(t, [0.4, 0.5], ["0%", `${dx * 4}%`]);
  const y = useTransform(t, [start, 0.4, 0.5], [0, drift, dy * 5]);
  const rotate = useTransform(t, [start, start + 0.04, 0.4, 0.5], [spec.rotate * 2, spec.rotate, spec.rotate, 0]);
  const filter = useTransform(t, [0.42, 0.5], ["blur(0px)", "blur(6px)"]);

  const ghostOpacity = useTransform(t, [0.18, 0.26, 0.4, 0.46], [0, 1, 1, 0]);
  const ghost1 = useTransform(t, [0.18, 0.26], [0, 14]);
  const ghost2 = useTransform(t, [0.24, 0.32], [0, 28]);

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
      <div className="origin-center max-md:scale-[0.78]">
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
      </div>
    </motion.div>
  );
}

/** Label bergaya kotak seleksi: titik di keempat sudut, teks kapital kecil. */
function SelectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-flex items-center gap-1.5 border border-[#0A0A0A]/25 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#0A0A0A]">
      {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-left-[3px] -bottom-[3px]", "-right-[3px] -bottom-[3px]"].map(
        (pos) => (
          <span key={pos} aria-hidden="true" className={`absolute h-[5px] w-[5px] bg-[#0A0A0A] ${pos}`} />
        )
      )}
      {children}
    </span>
  );
}

export function VariantLoop({ staticFrame = false }: { staticFrame?: boolean }) {
  const { openDemoModal } = useDemoModal();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.defaultWhatsAppMessage);

  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });
  const [paused, setPaused] = useState(false);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);

  const t = useMotionValue(0);

  useEffect(() => {
    // Reduced motion: tampilkan frame akhir (kondisi rapi) tanpa animasi.
    if (staticFrame) {
      t.set(0.9);
      return;
    }
    const controls = animate(t, [0, 1], {
      duration: LOOP_SECONDS,
      ease: "linear",
      repeat: Infinity,
    });
    controlsRef.current = controls;
    return () => {
      controls.stop();
      controlsRef.current = null;
    };
  }, [t, staticFrame]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (paused || !inView) controls.pause();
    else controls.play();
  }, [paused, inView]);

  const rawCount = useTransform(t, [0.12, 0.38], [37, 128]);
  const count = useTransform(rawCount, (v) => Math.round(v));
  const connectorOpacity = useTransform(t, [0.06, 0.14, 0.36, 0.42], [0, 1, 1, 0]);

  const coreOpacity = useTransform(t, [0.44, 0.48, 0.54, 0.58], [0, 1, 1, 0]);
  const coreScale = useTransform(t, [0.44, 0.5, 0.56], [0.5, 1.15, 1]);

  const windowOpacity = useTransform(t, [0.52, 0.58, 0.92, 0.98], [0, 1, 1, 0]);
  const windowScale = useTransform(t, [0.52, 0.6], [0.96, 1]);
  const windowCore = useTransform(t, [0.54, 0.6], [0.4, 1]);
  const panelOpacity = [
    useTransform(t, [0.56, 0.6], [0, 1]),
    useTransform(t, [0.59, 0.63], [0, 1]),
    useTransform(t, [0.62, 0.66], [0, 1]),
    useTransform(t, [0.65, 0.69], [0, 1]),
  ];
  const panelY = [
    useTransform(t, [0.56, 0.6], [14, 0]),
    useTransform(t, [0.59, 0.63], [14, 0]),
    useTransform(t, [0.62, 0.66], [14, 0]),
    useTransform(t, [0.65, 0.69], [14, 0]),
  ];
  const feedOpacity = [
    useTransform(t, [0.72, 0.75], [0, 1]),
    useTransform(t, [0.77, 0.8], [0, 1]),
    useTransform(t, [0.82, 0.85], [0, 1]),
  ];
  const feedX = [
    useTransform(t, [0.72, 0.75], [-8, 0]),
    useTransform(t, [0.77, 0.8], [-8, 0]),
    useTransform(t, [0.82, 0.85], [-8, 0]),
  ];
  const labelOpacity = useTransform(t, [0.62, 0.66, 0.8, 0.84], [0, 1, 1, 0]);

  const beforeCaption = useTransform(t, [0.02, 0.06, 0.42, 0.46], [0, 1, 1, 0]);
  const afterCaption = useTransform(t, [0.56, 0.6, 0.92, 0.97], [0, 1, 1, 0]);
  const seconds = useTransform(t, (v) => `loop ${(v * LOOP_SECONDS).toFixed(1)}s / ${LOOP_SECONDS}s`);

  return (
    <section className="border-b border-[#EAEAEA] bg-white">
      <div className="mx-auto w-full max-w-[1760px] px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:w-[94%] lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mx-auto w-fit rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-1 font-mono text-[11px] text-[#737373]">
            Prototipe varian D · loop otomatis di hero
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] leading-[1.06] text-balance sm:text-5xl lg:text-[60px]">
            {heroData.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#525252] sm:text-lg">
            {heroData.subheadline}
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => openDemoModal()}
              className="inline-flex items-center justify-center rounded-md bg-[#0A0A0A] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#262626] active:scale-[0.98]"
            >
              {heroData.primaryCta}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-6 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#D4D4D4] hover:bg-[#FAFAFA]"
            >
              {heroData.secondaryCta}
              <ArrowUpRight className="h-4 w-4 text-[#737373]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative mx-auto mt-14 h-[460px] w-full max-w-[1160px] overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] sm:h-[520px] lg:h-[560px]"
        >
          <div aria-hidden="true" className="hero-architectural-grid absolute inset-0 opacity-60" />

          <motion.div className="absolute inset-0" style={{ opacity: connectorOpacity }}>
            <Connectors />
          </motion.div>

          {ARTIFACT_LAYOUT.map((spec, index) => (
            <LoopArtifact key={spec.id} spec={spec} index={index} t={t} count={count} />
          ))}

          <motion.span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#0A0A0A] text-white"
            style={{ opacity: coreOpacity, scale: coreScale }}
          >
            <MatraLogo size={18} showWordmark={false} />
          </motion.span>

          <motion.div
            className="absolute inset-0 flex items-center justify-center px-4"
            style={{ opacity: windowOpacity, scale: windowScale }}
          >
            <div className="relative w-full max-w-[760px]">
              <motion.div className="absolute -top-11 left-0 z-10" style={{ opacity: labelOpacity }}>
                <SelectionLabel>Mencocokkan stok &amp; faktur…</SelectionLabel>
              </motion.div>
              <OrderWindow
                coreMotion={{ style: { scale: windowCore } }}
                panelMotion={(i) => ({ style: { opacity: panelOpacity[i], y: panelY[i] } })}
                feedMotion={(i) => ({ style: { opacity: feedOpacity[i], x: feedX[i] } })}
              />
            </div>
          </motion.div>

          <div className="absolute bottom-3 left-3 h-7">
            <motion.span
              className="absolute left-0 top-0 whitespace-nowrap rounded border border-[#EAEAEA] bg-white px-2 py-1 font-mono text-[11px] text-[#525252]"
              style={{ opacity: beforeCaption }}
            >
              Sebelum: data di lima tempat
            </motion.span>
            <motion.span
              className="absolute left-0 top-0 whitespace-nowrap rounded bg-[#0A0A0A] px-2 py-1 font-mono text-[11px] text-white"
              style={{ opacity: afterCaption }}
            >
              Dengan Matra: satu sumber data
            </motion.span>
          </div>

          {!staticFrame && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? "Putar animasi" : "Jeda animasi"}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded border border-[#EAEAEA] bg-white px-2 py-1 font-mono text-[10px] text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
          >
            {paused ? (
              <>
                <Play className="h-2.5 w-2.5" strokeWidth={1.5} />
                Putar
              </>
            ) : (
              <>
                <Pause className="h-2.5 w-2.5" strokeWidth={1.5} />
                Jeda
              </>
            )}
          </button>
          )}
        </div>
      </div>

      <PrototypeReadout>
        <motion.span>{seconds}</motion.span>
      </PrototypeReadout>
    </section>
  );
}
