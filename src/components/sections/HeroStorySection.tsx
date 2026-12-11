"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { heroStoryData } from "@/data/landing";
import { Reveal } from "@/components/motion/MotionPrimitives";

/** Porsi video yang harus terlihat sebelum diputar. */
const VISIBLE_THRESHOLD = 0.25;

type PlaybackChoice = "play" | "pause" | null;

/**
 * Video Cerita Matra (render Remotion, lihat motion/). Ada dua render: 16:9 untuk
 * md ke atas dan 4:5 untuk mobile. Video yang tersembunyi lewat CSS tidak pernah
 * berpotongan dengan viewport, jadi IntersectionObserver tidak memutarnya dan
 * preload="none" menjaga file-nya tidak ikut terunduh.
 */
export function HeroStorySection() {
  const desktopRef = useRef<HTMLVideoElement>(null);
  const mobileRef = useRef<HTMLVideoElement>(null);
  const summaryId = useId();
  const [isPlaying, setIsPlaying] = useState(false);
  const [userChoice, setUserChoice] = useState<PlaybackChoice>(null);
  const shouldReduceMotion = useReducedMotion();

  // Pilihan pengguna menang; tanpa pilihan, autoplay kecuali reduced motion.
  const shouldPlay = userChoice ? userChoice === "play" : !shouldReduceMotion;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && shouldPlay) {
            // play() ditolak dengan AbortError bila pause() menyusul sebelum
            // pemutaran mulai; kondisi itu memang diinginkan.
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: VISIBLE_THRESHOLD },
    );

    for (const video of [desktopRef.current, mobileRef.current]) {
      if (video) observer.observe(video);
    }
    return () => observer.disconnect();
  }, [shouldPlay]);

  const { desktop, mobile } = heroStoryData.videos;
  const videoProps = {
    muted: true,
    loop: true,
    playsInline: true,
    preload: "none",
    disablePictureInPicture: true,
    "aria-label": heroStoryData.videoLabel,
    "aria-describedby": summaryId,
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
  } as const;

  return (
    <section
      id="cerita"
      aria-labelledby="cerita-title"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {heroStoryData.eyebrow}
          </p>
          <h2
            id="cerita-title"
            className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]"
          >
            {heroStoryData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {heroStoryData.description}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-12 overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAFAFA]">
            <video
              ref={desktopRef}
              {...videoProps}
              src={desktop.src}
              width={1920}
              height={1080}
              poster={desktop.poster}
              className="hidden aspect-video h-auto w-full md:block"
            />
            <video
              ref={mobileRef}
              {...videoProps}
              src={mobile.src}
              width={1080}
              height={1350}
              poster={mobile.poster}
              className="block aspect-[4/5] h-auto w-full md:hidden"
            />

            <button
              type="button"
              onClick={() => setUserChoice(isPlaying ? "pause" : "play")}
              aria-label={isPlaying ? "Jeda video" : "Putar video"}
              className="absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white/90 px-2.5 font-mono text-[11px] text-[#525252] backdrop-blur-sm transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:right-4 sm:bottom-4"
            >
              {isPlaying ? (
                <Pause className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{isPlaying ? "Jeda" : "Putar"}</span>
            </button>
          </div>
          <p id={summaryId} className="sr-only">
            {heroStoryData.summary}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
