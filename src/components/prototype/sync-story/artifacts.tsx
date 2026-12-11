"use client";

/**
 * PROTOTIPE (buang setelah diputuskan): blok visual bersama untuk prototipe
 * section scroll "spreadsheet terpecah → satu sistem" di /prototype/sync-story.
 * Data diambil dari demo data yang sudah ada di landing (PT Sinar Niaga).
 */

import React from "react";
import { motion, type MotionProps, type MotionValue } from "motion/react";
import { FileText, Folder, Mail } from "lucide-react";
import { heroData } from "@/data/landing";
import { MatraLogo } from "@/components/brand/MatraLogo";

export const STORY_COPY = {
  before: {
    title: "Data yang tidak pernah saling bicara.",
    description: "Begini rasanya mengecek satu stok di lima tempat berbeda.",
  },
  after: {
    title: "Sekarang dalam satu sumber data.",
    description:
      "Stok, penjualan, faktur, dan persetujuan membaca data yang sama, tanpa menyalin antar file.",
  },
};

export type ArtifactId =
  | "sheet"
  | "chat"
  | "note"
  | "pdf"
  | "folder"
  | "email"
  | "sticky";

/** Posisi sebaran (persen dari panggung, titik tengah artefak) dan kemiringan. */
export const ARTIFACT_LAYOUT: {
  id: ArtifactId;
  left: number;
  top: number;
  rotate: number;
  desktopOnly?: boolean;
}[] = [
  { id: "sheet", left: 20, top: 34, rotate: -4 },
  { id: "sticky", left: 40, top: 16, rotate: -6, desktopOnly: true },
  { id: "chat", left: 74, top: 24, rotate: 3 },
  { id: "email", left: 55, top: 50, rotate: -2 },
  { id: "note", left: 15, top: 74, rotate: 5, desktopOnly: true },
  { id: "pdf", left: 42, top: 82, rotate: -3 },
  { id: "folder", left: 84, top: 70, rotate: 4, desktopOnly: true },
];

/** Garis putus-putus antarartefak (koordinat persen panggung). */
export const CONNECTORS = [
  "M20 34 C 30 20, 34 18, 40 16",
  "M40 16 C 55 12, 64 16, 74 24",
  "M74 24 C 72 38, 62 42, 55 50",
  "M20 34 C 26 50, 40 54, 55 50",
  "M15 74 C 24 84, 34 86, 42 82",
  "M55 50 C 66 58, 76 64, 84 70",
  "M42 82 C 48 70, 52 60, 55 50",
];

export const ORDER_PANELS = [
  {
    title: "Stok",
    rows: [
      ["SKU-1088 Kemasan Pouch", "85 dus"],
      ["Gudang", "Bandung"],
    ],
    status: "Menipis",
  },
  {
    title: "Penjualan",
    rows: [
      ["PT Nusantara Logistik", "Rp 175 Jt"],
      ["Tahap", "Negosiasi"],
    ],
    status: "Aktif",
  },
  {
    title: "Faktur",
    rows: [
      ["INV-2026-0894", "Rp 64,5 Jt"],
      ["Pembayaran", "Diterima"],
    ],
    status: "Lunas",
  },
  {
    title: "Persetujuan",
    rows: [
      ["PO-2026-114", "Direktur Ops"],
      ["Aturan", "Nilai PO > Rp 25 Jt"],
    ],
    status: "Disetujui",
  },
];

export const ORDER_FEED = [
  "Stok Kemasan Pouch di Bandung menipis: 85 dus",
  "PO-2026-114 dibuat dan disetujui Direktur Operasional",
  "INV-2026-0894 lunas, arus kas diperbarui",
];

const FRAME =
  "rounded-lg border border-[#EAEAEA] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)]";

export function SheetArtifact({ name = "Stok_Gudang_FINAL_v3.xlsx" }: { name?: string }) {
  return (
    <div className={`${FRAME} w-[220px] overflow-hidden`}>
      <div className="flex items-center gap-2 border-b border-[#EAEAEA] bg-[#F5F5F5] px-2.5 py-1.5">
        <span className="h-2 w-2 rounded-[2px] bg-[#525252]" aria-hidden="true" />
        <span className="truncate font-mono text-[10px] text-[#525252]">{name}</span>
      </div>
      <div className="grid grid-cols-[52px_1fr_40px] font-mono text-[9px] text-[#525252]">
        {[
          ["SKU", "Nama", "Stok"],
          ["1042", "Kopi Gayo 1kg", "420"],
          ["1088", "Pouch 500g", "85?"],
          ["2041", "Karton M", "48"],
          ["2015", "Thermal 80mm", "310"],
        ].map((row, r) =>
          row.map((cell, c) => (
            <span
              key={`${r}-${c}`}
              className={`border-b border-r border-[#EAEAEA] px-1.5 py-1 ${
                r === 0 ? "bg-[#FAFAFA] text-[#737373]" : ""
              } ${r === 2 && c === 2 ? "font-semibold text-[#0A0A0A]" : ""}`}
            >
              {cell}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

export function ChatArtifact({ count }: { count?: MotionValue<number> | number }) {
  return (
    <div className={`${FRAME} relative w-[230px] p-3`}>
      <div className="flex items-start gap-2">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E5E5E5] text-[10px] font-medium text-[#525252]">
          R
        </span>
        <div>
          <p className="text-[10px] text-[#737373]">Rina · Gudang Bandung</p>
          <p className="mt-1 rounded-lg rounded-tl-sm bg-[#F5F5F5] px-2.5 py-1.5 text-[11px] leading-snug text-[#0A0A0A]">
            Kemasan pouch masih ada? Customer sudah nunggu.
          </p>
        </div>
      </div>
      {count !== undefined && (
        <span className="absolute -right-2 -top-2 inline-flex min-w-6 items-center justify-center rounded-full bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] text-white tabular-nums">
          <motion.span>{count}</motion.span>
        </span>
      )}
    </div>
  );
}

export function NoteArtifact() {
  return (
    <div
      className="w-[150px] bg-white px-3 pb-5 pt-3 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.14)]"
      style={{
        clipPath:
          "polygon(0 0,100% 0,100% 92%,90% 100%,80% 92%,70% 100%,60% 92%,50% 100%,40% 92%,30% 100%,20% 92%,10% 100%,0 92%)",
      }}
    >
      <p className="text-center font-mono text-[10px] font-semibold tracking-[0.12em] text-[#0A0A0A]">
        NOTA
      </p>
      <div className="mt-2 space-y-1.5" aria-hidden="true">
        {[80, 64, 72, 56].map((w) => (
          <span key={w} className="block h-[3px] rounded bg-[#E5E5E5]" style={{ width: `${w}%` }} />
        ))}
      </div>
      <p className="mt-3 border-t border-dashed border-[#D4D4D4] pt-1.5 font-mono text-[10px] text-[#0A0A0A]">
        Total Rp 4.250.000
      </p>
    </div>
  );
}

export function PdfArtifact() {
  return (
    <div className={`${FRAME} flex items-center gap-2 px-3 py-2`}>
      <FileText className="h-4 w-4 text-[#0A0A0A]" strokeWidth={1.5} />
      <span className="font-mono text-[11px] text-[#0A0A0A]">INV-2026-0894.pdf</span>
    </div>
  );
}

export function FolderArtifact() {
  return (
    <div className="flex flex-col items-center gap-1">
      <Folder className="h-10 w-10 fill-[#E5E5E5] text-[#737373]" strokeWidth={1.25} />
      <span className="font-mono text-[10px] text-[#525252]">[BELUM LUNAS] Faktur</span>
    </div>
  );
}

export function EmailArtifact() {
  return (
    <div className={`${FRAME} w-[250px] px-3 py-2.5`}>
      <div className="flex items-center gap-2">
        <Mail className="h-3.5 w-3.5 text-[#737373]" strokeWidth={1.5} />
        <span className="text-[10px] text-[#737373]">Keuangan · 3 balasan</span>
      </div>
      <p className="mt-1 truncate text-[11px] font-medium text-[#0A0A0A]">
        Re: Re: Fwd: rekap penjualan Oktober (revisi)
      </p>
      <p className="mt-0.5 truncate text-[10px] text-[#737373]">
        Angkanya beda dengan file gudang, yang benar yang mana?
      </p>
    </div>
  );
}

export function StickyArtifact() {
  return (
    <div className="w-[150px] bg-[#F5F5F5] px-3 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_20px_-12px_rgba(0,0,0,0.16)]">
      <p className="text-[11px] leading-snug text-[#0A0A0A]">
        PO-2026-114 masih nunggu ACC Direktur. Follow up lagi!
      </p>
    </div>
  );
}

export function ArtifactView({
  id,
  count,
}: {
  id: ArtifactId;
  count?: MotionValue<number> | number;
}) {
  switch (id) {
    case "sheet":
      return <SheetArtifact />;
    case "chat":
      return <ChatArtifact count={count} />;
    case "note":
      return <NoteArtifact />;
    case "pdf":
      return <PdfArtifact />;
    case "folder":
      return <FolderArtifact />;
    case "email":
      return <EmailArtifact />;
    case "sticky":
      return <StickyArtifact />;
  }
}

export function Connectors({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {CONNECTORS.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="#A3A3A3"
          strokeWidth={1}
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          className="animate-matra-dash"
        />
      ))}
    </svg>
  );
}

type ItemMotion = (index: number) => MotionProps;

/** Jendela "satu sistem": chrome workspace + 4 panel modul + feed aktivitas. */
export function OrderWindow({
  panelMotion,
  feedMotion,
  coreMotion,
  className = "",
}: {
  panelMotion?: ItemMotion;
  feedMotion?: ItemMotion;
  coreMotion?: MotionProps;
  className?: string;
}) {
  return (
    <div
      className={`workspace-frame-shadow w-full max-w-[760px] overflow-hidden rounded-xl border border-[#EAEAEA] bg-white ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
        </div>
        <span className="font-mono text-[11px] text-[#737373]">
          {heroData.workspaceMeta.urlLabel}
        </span>
        <span className="ml-auto text-[11px] font-medium text-[#525252]">
          {heroData.workspaceMeta.tenantName}
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-2 p-3 sm:gap-3 sm:p-5">
        {ORDER_PANELS.map((panel, index) => (
          <motion.div
            key={panel.title}
            {...panelMotion?.(index)}
            className="rounded-lg border border-[#EAEAEA] bg-white p-2.5 sm:p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0A0A0A]">{panel.title}</span>
              <span className="rounded border border-[#EAEAEA] bg-[#FAFAFA] px-1.5 py-0.5 font-mono text-[10px] text-[#525252]">
                {panel.status}
              </span>
            </div>
            <dl className="mt-2.5 space-y-1">
              {panel.rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 text-[10px] sm:text-[11px]">
                  <dt className="hidden text-[#737373] sm:block">{label}</dt>
                  <dd className="font-mono text-[#0A0A0A] tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        ))}

        <motion.span
          {...coreMotion}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg bg-[#0A0A0A] text-white ring-4 ring-white sm:inline-flex"
        >
          <MatraLogo size={12} showWordmark={false} />
        </motion.span>
      </div>

      <ul className="hidden space-y-1.5 border-t border-[#EAEAEA] px-4 py-3 sm:block sm:px-5">
        {ORDER_FEED.map((line, index) => (
          <motion.li
            key={line}
            {...feedMotion?.(index)}
            className="flex items-center gap-2 text-[11px] text-[#525252]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
            {line}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Versi reduced motion: sebelum dan sesudah berdampingan, tanpa animasi. */
export function StaticBeforeAfter() {
  return (
    <section className="border-b border-[#EAEAEA] bg-white">
      <div className="mx-auto w-full max-w-[1760px] px-4 py-20 sm:px-6 lg:w-[94%] lg:px-10">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
          {STORY_COPY.before.title} {STORY_COPY.after.title}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAFAFA]">
            <Connectors />
            {ARTIFACT_LAYOUT.map((a) => (
              <div
                key={a.id}
                className="absolute"
                style={{
                  left: `${a.left}%`,
                  top: `${a.top}%`,
                  transform: `translate(-50%, -50%) rotate(${a.rotate}deg) scale(0.8)`,
                }}
              >
                <ArtifactView id={a.id} count={128} />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center">
            <OrderWindow />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Indikator progres scroll untuk menyetel timing, hanya di development. */
export function PrototypeReadout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="fixed bottom-20 right-4 z-50 rounded-md bg-[#0A0A0A] px-2.5 py-1.5 font-mono text-[11px] text-white tabular-nums">
      {children}
    </div>
  );
}
