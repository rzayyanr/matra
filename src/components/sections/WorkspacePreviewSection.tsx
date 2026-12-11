"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { WorkspacePreview } from "@/components/preview/WorkspacePreview";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

/** Workspace Preview interaktif dalam rail lebar, dengan paralaks kecil saat di-scroll. */
export function WorkspacePreviewSection() {
  const previewWrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: previewWrapperRef,
    offset: ["start end", "center center"],
  });
  const previewScrollY = useTransform(scrollYProgress, [0, 1], [12, 0]);

  return (
    <section
      id="preview"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-16 sm:px-6 sm:py-20 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-24 xl:px-14 2xl:px-16">
        <motion.div
          ref={previewWrapperRef}
          style={{ y: previewScrollY }}
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        >
          <WorkspacePreview />
        </motion.div>
      </div>
    </section>
  );
}
