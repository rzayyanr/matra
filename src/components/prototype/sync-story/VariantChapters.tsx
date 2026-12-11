"use client";

/**
 * PROTOTIPE varian C "Bab bercerita": teks tiga bab di kiri bergulir biasa,
 * panggung di kanan menempel dan berganti adegan per bab. Transisi berbasis
 * waktu (bukan di-scrub), dipicu saat bab mencapai tengah layar.
 */

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import {
  ARTIFACT_LAYOUT,
  ArtifactView,
  Connectors,
  OrderWindow,
  PrototypeReadout,
  SheetArtifact,
  STORY_COPY,
  type ArtifactId,
} from "./artifacts";

const CHAPTERS = [
  {
    title: "Satu stok, banyak versi.",
    body: "Stok_Gudang_FINAL_v3.xlsx, lalu v4, lalu FINAL_revisi. Tidak ada yang yakin file mana yang terbaru.",
  },
  {
    title: "Konfirmasi tercecer di chat dan email.",
    body: "Tim gudang bertanya lewat chat, faktur tersimpan di folder, persetujuan PO menunggu balasan email.",
  },
  {
    title: STORY_COPY.after.title,
    body: "Pesanan penjualan memotong stok gudang yang tepat dan menyiapkan draf faktur. Perubahan di gudang langsung terlihat di keuangan.",
  },
];

const STEP_ARTIFACTS: ArtifactId[][] = [
  ["sheet", "note"],
  ["sheet", "note", "sticky", "chat", "email", "pdf", "folder"],
  [],
];

function Chapter({
  index,
  onActive,
}: {
  index: number;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const chapter = CHAPTERS[index];
  return (
    <div ref={ref} className="flex min-h-[80vh] items-center">
      <div className="max-w-md">
        <span className="font-mono text-xs text-[#737373] tabular-nums">
          {String(index + 1).padStart(2, "0")} / 03
        </span>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#0A0A0A] sm:text-3xl">
          {chapter.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[#525252]">{chapter.body}</p>
      </div>
    </div>
  );
}

export function VariantChapters() {
  const [step, setStep] = useState(0);
  const countValue = useMotionValue(37);
  const count = useTransform(countValue, (v) => Math.round(v));

  useEffect(() => {
    const controls = animate(countValue, step >= 1 ? 128 : 37, {
      duration: step >= 1 ? 2.4 : 0.4,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [step, countValue]);

  const visible = STEP_ARTIFACTS[step];

  return (
    <section className="border-b border-[#EAEAEA] bg-white">
      <div className="mx-auto grid w-full max-w-[1760px] grid-cols-1 px-4 sm:px-6 lg:w-[94%] lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="relative z-10 order-2 bg-white/90 lg:order-1 lg:col-span-5 lg:bg-transparent">
          <div className="pt-10 lg:pt-24">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance sm:text-4xl">
              {STORY_COPY.before.title}
            </h2>
          </div>
          {CHAPTERS.map((_, index) => (
            <Chapter key={index} index={index} onActive={setStep} />
          ))}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="sticky top-16 h-[55svh] overflow-hidden lg:h-[calc(100svh-4rem)] 2xl:top-[72px]">
            <div className="relative h-full w-full">
              <AnimatePresence>
                {step === 1 && (
                  <motion.div
                    key="connectors"
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Connectors />
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {ARTIFACT_LAYOUT.filter((a) => visible.includes(a.id)).map((a, i) => (
                  <motion.div
                    key={a.id}
                    className={`absolute ${a.desktopOnly ? "hidden md:block" : ""}`}
                    style={{ left: `${a.left}%`, top: `${a.top}%`, translateX: "-50%", translateY: "-50%" }}
                    initial={{ opacity: 0, scale: 0.9, rotate: a.rotate * 2 }}
                    animate={{ opacity: 1, scale: 1, rotate: a.rotate, x: 0, y: 0, filter: "blur(0px)" }}
                    exit={{
                      opacity: 0,
                      scale: 0.45,
                      rotate: 0,
                      x: `${(50 - a.left) * 0.6}vw`,
                      y: `${(50 - a.top) * 0.5}vh`,
                      filter: "blur(6px)",
                      transition: { duration: 0.6, ease: EASE_OUT_EXPO },
                    }}
                    transition={{ duration: 0.55, delay: i * 0.06, ease: EASE_OUT_EXPO }}
                  >
                    {a.id === "sheet" && (
                      <>
                        <motion.div
                          className="absolute inset-0"
                          style={{ zIndex: -2 }}
                          initial={{ opacity: 0, x: 0, y: 0 }}
                          animate={{ opacity: 1, x: 28, y: 28 }}
                          transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT_EXPO }}
                        >
                          <SheetArtifact name="Stok_Gudang_FINAL_revisi.xlsx" />
                        </motion.div>
                        <motion.div
                          className="absolute inset-0"
                          style={{ zIndex: -1 }}
                          initial={{ opacity: 0, x: 0, y: 0 }}
                          animate={{ opacity: 1, x: 14, y: 14 }}
                          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
                        >
                          <SheetArtifact name="Stok_Gudang_FINAL_v4.xlsx" />
                        </motion.div>
                      </>
                    )}
                    <ArtifactView id={a.id} count={count} />
                  </motion.div>
                ))}
              </AnimatePresence>

              <AnimatePresence>
                {step === 2 && (
                  <motion.div
                    key="order"
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <OrderWindow
                      coreMotion={{
                        initial: { scale: 0.4 },
                        animate: { scale: 1 },
                        transition: { duration: 0.5, delay: 0.5, ease: EASE_OUT_EXPO },
                      }}
                      panelMotion={(i) => ({
                        initial: { opacity: 0, y: 16 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.5, delay: 0.45 + i * 0.1, ease: EASE_OUT_EXPO },
                      })}
                      feedMotion={(i) => ({
                        initial: { opacity: 0, x: -8 },
                        animate: { opacity: 1, x: 0 },
                        transition: { duration: 0.4, delay: 1 + i * 0.25, ease: EASE_OUT_EXPO },
                      })}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <PrototypeReadout>{`bab ${step + 1} / 3`}</PrototypeReadout>
    </section>
  );
}
