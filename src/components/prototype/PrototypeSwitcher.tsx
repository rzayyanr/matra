"use client";

/** PROTOTIPE: bar pemilih varian (?variant=). Tidak dirender di build production. */

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PrototypeVariant {
  key: string;
  name: string;
}

export function PrototypeSwitcher({
  variants,
  current,
}: {
  variants: PrototypeVariant[];
  current: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const index = Math.max(
    0,
    variants.findIndex((v) => v.key === current)
  );

  useEffect(() => {
    const go = (step: number) => {
      const next = variants[(index + step + variants.length) % variants.length];
      router.replace(`${pathname}?variant=${next.key}`, { scroll: false });
    };
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable]")) return;
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, pathname, router, variants]);

  if (process.env.NODE_ENV === "production") return null;

  const go = (step: number) => {
    const next = variants[(index + step + variants.length) % variants.length];
    router.replace(`${pathname}?variant=${next.key}`, { scroll: false });
  };

  const active = variants[index];
  return (
    <div className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#0A0A0A] p-1 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]">
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Varian sebelumnya"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
      </button>
      <span className="min-w-[200px] px-2 text-center font-mono text-xs">
        {active.key} ({active.name})
      </span>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Varian berikutnya"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
      >
        <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
