"use client";

import React, { useEffect, useState } from "react";
import { Check, Database, FileSpreadsheet } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MatraLogo } from "@/components/brand/MatraLogo";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const INTEGRATION_NODES = [
  {
    id: "wa",
    label: "WhatsApp",
    posClass: "top-3 left-3",
    target: { x: 52, y: 26 },
  },
  {
    id: "pay",
    label: "Payment",
    posClass: "top-3 right-3",
    target: { x: 228, y: 26 },
  },
  {
    id: "kurir",
    label: "Kurir",
    posClass: "bottom-7 left-3",
    target: { x: 48, y: 132 },
  },
  {
    id: "akuntansi",
    label: "Akuntansi",
    posClass: "bottom-7 right-3",
    target: { x: 224, y: 132 },
  },
] as const;

const MIGRATION_ROWS = [
  { sku: "SKU-1042", label: "Kopi Arabika" },
  { sku: "SKU-1088", label: "Pouch 500 g" },
  { sku: "SKU-2015", label: "Thermal Roll" },
] as const;

function StageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mb-6 h-44 w-full overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] xl:h-48 2xl:h-52">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#D4D4D4_0.85px,transparent_0.85px)] [background-size:14px_14px] opacity-65"
      />
      {children}
    </div>
  );
}

function CustomSystemVisual() {
  const [activeNode, setActiveNode] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % INTEGRATION_NODES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeTarget = INTEGRATION_NODES[activeNode].target;

  return (
    <StageWrapper>
      {/* Underlying dashed SVG connector network */}
      <svg
        viewBox="0 0 280 176"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {INTEGRATION_NODES.map((node, index) => {
          const isActive = activeNode === index;
          return (
            <line
              key={node.id}
              x1="140"
              y1="82"
              x2={node.target.x}
              y2={node.target.y}
              stroke={isActive ? "#0A0A0A" : "#D4D4D4"}
              strokeWidth={isActive ? "1.25" : "1"}
              strokeDasharray="3 3"
              className="animate-matra-dash transition-colors duration-300"
            />
          );
        })}

        {!shouldReduceMotion && (
          <motion.circle
            key={`node-pulse-${activeNode}`}
            r="2.75"
            fill="#0A0A0A"
            initial={{ cx: 140, cy: 82, opacity: 0 }}
            animate={{
              cx: [140, activeTarget.x],
              cy: [82, activeTarget.y],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </svg>

      {/* Center Matra Hub */}
      <div className="pointer-events-none absolute top-[46.5%] left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <MatraLogo size={20} showWordmark={false} />
        </div>
      </div>

      {/* 4 Corner Integration Chips */}
      {INTEGRATION_NODES.map((node, index) => {
        const isActive = activeNode === index;
        return (
          <motion.div
            key={node.id}
            animate={{
              borderColor: isActive ? "#0A0A0A" : "#EAEAEA",
              y: isActive ? -1 : 0,
            }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className={`absolute ${node.posClass} inline-flex items-center gap-1.5 rounded-md border bg-white px-2.5 py-1 text-[10px] font-medium text-[#0A0A0A]`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                isActive ? "bg-[#0A0A0A] opacity-100" : "bg-[#A3A3A3] opacity-60"
              }`}
              aria-hidden="true"
            />
            <span>{node.label}</span>
          </motion.div>
        );
      })}

      {/* Bottom Micro HUD */}
      <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded border border-[#EAEAEA] bg-white/95 px-2 py-0.5 font-mono text-[9px] text-[#737373]">
        API &amp; Webhook · Aktif
      </div>
    </StageWrapper>
  );
}

function LandingPageVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <StageWrapper>
      <div className="relative flex h-full w-full items-start justify-center px-4 pt-4">
        {/* Miniature Browser Window */}
        <div className="w-[228px] max-w-[90%] overflow-hidden rounded-lg border border-[#EAEAEA] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.03)] xl:w-[256px]">
          {/* Chrome Header */}
          <div className="flex items-center justify-between border-b border-[#EAEAEA] bg-[#FAFAFA] px-2.5 py-1.5">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D4]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D4]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D4]" />
            </div>
            <span className="font-mono text-[9px] text-[#737373]">
              bisnisanda.co.id
            </span>
            <span className="w-4" aria-hidden="true" />
          </div>

          {/* Scrolling Mini Wireframe Viewport */}
          <div className="h-[106px] overflow-hidden bg-white px-3 pt-2.5">
            <motion.div
              animate={
                shouldReduceMotion
                  ? { y: 0 }
                  : { y: [0, 0, -36, -36, 0] }
              }
              transition={{
                duration: 7,
                times: [0, 0.2, 0.5, 0.78, 1],
                repeat: Infinity,
                ease: EASE_OUT_EXPO,
              }}
              className="space-y-3"
            >
              {/* Mini Navbar */}
              <div className="flex items-center justify-between">
                <div className="h-2 w-8 rounded-xs bg-[#0A0A0A]" />
                <div className="flex items-center gap-1.5">
                  <div className="h-1.5 w-5 rounded-xs bg-[#E5E5E5]" />
                  <div className="h-1.5 w-5 rounded-xs bg-[#E5E5E5]" />
                  <div className="h-2.5 w-7 rounded-xs bg-[#0A0A0A]" />
                </div>
              </div>

              {/* Mini Hero Wireframe */}
              <div className="space-y-1.5 pt-1 text-center">
                <div className="mx-auto h-2.5 w-36 rounded-xs bg-[#0A0A0A]" />
                <div className="mx-auto h-2 w-24 rounded-xs bg-[#D4D4D4]" />
                <div className="mx-auto mt-2 flex w-fit items-center gap-1.5 pt-0.5">
                  <div className="h-3.5 w-12 rounded-xs bg-[#0A0A0A]" />
                  <div className="h-3.5 w-10 rounded-xs border border-[#EAEAEA] bg-[#FAFAFA]" />
                </div>
              </div>

              {/* Mini 3-Card Bento Grid */}
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <div className="h-10 rounded border border-[#EAEAEA] bg-[#FAFAFA] p-1.5">
                  <div className="h-1.5 w-5 rounded-xs bg-[#0A0A0A]" />
                  <div className="mt-1.5 h-1 w-full rounded-xs bg-[#E5E5E5]" />
                </div>
                <div className="h-10 rounded border border-[#EAEAEA] bg-[#FAFAFA] p-1.5">
                  <div className="h-1.5 w-5 rounded-xs bg-[#0A0A0A]" />
                  <div className="mt-1.5 h-1 w-full rounded-xs bg-[#E5E5E5]" />
                </div>
                <div className="h-10 rounded border border-[#EAEAEA] bg-[#FAFAFA] p-1.5">
                  <div className="h-1.5 w-5 rounded-xs bg-[#0A0A0A]" />
                  <div className="mt-1.5 h-1 w-full rounded-xs bg-[#E5E5E5]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Monochrome Performance Pill */}
        <div className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-2 py-1 font-mono text-[9.5px] font-medium text-[#0A0A0A] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <motion.span
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: [0.35, 1, 0.35] }
            }
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]"
            aria-hidden="true"
          />
          <span>99/100 · 0.4s LCP</span>
        </div>
      </div>
    </StageWrapper>
  );
}

function DataMigrationVisual() {
  const [activeRow, setActiveRow] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % MIGRATION_ROWS.length);
    }, 1600);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <StageWrapper>
      <div className="relative flex h-full w-full items-center justify-center gap-2 px-3">
        {/* Left: Legacy Spreadsheets */}
        <div className="flex shrink-0 flex-col gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-2 py-1.5 text-[10px] text-[#525252]">
            <FileSpreadsheet
              className="h-3 w-3 shrink-0 text-[#737373]"
              strokeWidth={1.5}
            />
            <span className="font-mono">stok.xlsx</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-white px-2 py-1.5 text-[10px] text-[#525252]">
            <FileSpreadsheet
              className="h-3 w-3 shrink-0 text-[#737373]"
              strokeWidth={1.5}
            />
            <span className="font-mono">rekap.csv</span>
          </div>
        </div>

        {/* Center: Dashed Pipe + Sync Core */}
        <div className="relative flex shrink-0 items-center" aria-hidden="true">
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none">
            <line
              x1="0"
              y1="12"
              x2="28"
              y2="12"
              stroke="#D4D4D4"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              className="animate-matra-dash"
            />
            {!shouldReduceMotion && (
              <motion.circle
                cy="12"
                r="2.25"
                fill="#0A0A0A"
                animate={{ cx: [2, 26], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </svg>
          <div className="absolute left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#0A0A0A] text-white">
            <Database className="h-2.5 w-2.5" strokeWidth={1.75} />
          </div>
        </div>

        {/* Right: Structured Matra Records */}
        <div className="min-w-0 flex-1 max-w-[162px] rounded-md border border-[#EAEAEA] bg-white p-2 shadow-[0_2px_8px_rgba(0,0,0,0.03)] xl:max-w-[186px]">
          <div className="space-y-1.5">
            {MIGRATION_ROWS.map((row, index) => {
              const isActive = activeRow === index;
              return (
                <motion.div
                  key={row.sku}
                  animate={{
                    borderColor: isActive ? "#0A0A0A" : "#EAEAEA",
                    backgroundColor: isActive ? "#FAFAFA" : "#FFFFFF",
                  }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-1.5 rounded border px-2 py-1"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[9px] font-medium text-[#0A0A0A]">
                      {row.sku}
                    </p>
                    <p className="truncate text-[9px] text-[#737373]">
                      {row.label}
                    </p>
                  </div>
                  <span
                    className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isActive
                        ? "bg-[#0A0A0A] text-white"
                        : "bg-[#F5F5F5] text-[#737373]"
                    }`}
                  >
                    <Check className="h-2 w-2" strokeWidth={2.2} />
                  </span>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[#F5F5F5] pt-1 font-mono text-[8.5px] text-[#737373]">
            <span className="truncate">Tervalidasi</span>
            <span className="shrink-0 whitespace-nowrap text-[#0A0A0A]">
              1.284 SKU
            </span>
          </div>
        </div>
      </div>
    </StageWrapper>
  );
}

export function ServiceVisual({ serviceId }: { serviceId: string }) {
  if (serviceId === "custom-system") {
    return <CustomSystemVisual />;
  }
  if (serviceId === "landing-page") {
    return <LandingPageVisual />;
  }
  return <DataMigrationVisual />;
}
