"use client";

/**
 * PROTOTIPE varian B "Tirai sebelum/sesudah": dua lapisan bertumpuk, garis
 * pembatas bergeser dari kanan ke kiri mengikuti scroll dan membuka lapisan
 * "dengan Matra". Kedua kondisi terlihat bersamaan saat tirai di tengah.
 */

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronsLeftRight } from "lucide-react";
import {
  ARTIFACT_LAYOUT,
  ArtifactView,
  Connectors,
  OrderWindow,
  PrototypeReadout,
} from "./artifacts";

export function VariantWipe() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const reveal = useTransform(p, [0.15, 0.85], [100, 0]);
  const clipPath = useTransform(reveal, (v) => `inset(0 0 0 ${v}%)`);
  const dividerX = useTransform(reveal, (v) => `${v}%`);
  const dividerOpacity = useTransform(p, [0.1, 0.16, 0.84, 0.9], [0, 1, 1, 0]);
  const rawCount = useTransform(p, [0, 0.5], [37, 128]);
  const count = useTransform(rawCount, (v) => Math.round(v));
  const percent = useTransform(p, (v) => `progress ${Math.round(v * 100)}%`);

  return (
    <section ref={ref} className="relative h-[240vh] border-b border-[#EAEAEA] bg-white">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col px-4 pb-8 sm:px-6 lg:px-10 2xl:top-[72px] 2xl:h-[calc(100svh-72px)]">
        <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-14">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance sm:text-4xl 2xl:text-[42px]">
            Dari lima tempat, ke satu sumber data.
          </h2>
          <p className="mt-3 text-base text-[#525252]">
            Geser halaman untuk melihat operasional yang sama, sebelum dan sesudah memakai Matra.
          </p>
        </div>

        <div className="relative mx-auto mt-8 w-full max-w-[1400px] flex-1 overflow-hidden rounded-xl border border-[#EAEAEA]">
          {/* Lapisan sebelum */}
          <div className="absolute inset-0 bg-[#FAFAFA]">
            <Connectors />
            {ARTIFACT_LAYOUT.map((a) => (
              <div
                key={a.id}
                className={`absolute ${a.desktopOnly ? "hidden md:block" : ""}`}
                style={{
                  left: `${a.left}%`,
                  top: `${a.top}%`,
                  transform: `translate(-50%, -50%) rotate(${a.rotate}deg)`,
                }}
              >
                <ArtifactView id={a.id} count={count} />
              </div>
            ))}
            <span className="absolute left-4 top-4 rounded border border-[#EAEAEA] bg-white px-2 py-1 font-mono text-[11px] text-[#525252]">
              Sebelum
            </span>
          </div>

          {/* Lapisan sesudah, dibuka oleh tirai */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-white px-4"
            style={{ clipPath }}
          >
            <OrderWindow />
            <span className="absolute right-4 top-4 rounded bg-[#0A0A0A] px-2 py-1 font-mono text-[11px] text-white">
              Dengan Matra
            </span>
          </motion.div>

          {/* Garis tirai + pegangan */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-[#0A0A0A]"
            style={{ left: dividerX, opacity: dividerOpacity }}
          >
            <span className="absolute left-1/2 top-1/2 inline-flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0A0A0A] bg-white text-[#0A0A0A]">
              <ChevronsLeftRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </motion.div>
        </div>
      </div>

      <PrototypeReadout>
        <motion.span>{percent}</motion.span>
      </PrototypeReadout>
    </section>
  );
}
