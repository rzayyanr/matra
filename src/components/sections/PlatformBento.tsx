"use client";

import React, { useEffect, useState } from "react";
import { Check, GitBranch, Layers, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";
import { crmSignalFeed, platformSectionData } from "@/data/landing";
import {
  EASE_OUT_EXPO,
  Reveal,
  VIEWPORT_ONCE,
} from "@/components/motion/MotionPrimitives";

const ERP_FLOW_NODES = [
  {
    step: "01 / Input",
    title: "Permintaan & Order",
    meta: "REQ-2026-114",
  },
  {
    step: "02 / Proses",
    title: "Eksekusi & Validasi",
    meta: "Terverifikasi tim",
  },
  {
    step: "03 / Pencatatan",
    title: "Laporan & Arsip",
    meta: "Tercatat otomatis",
  },
] as const;

const AUTOMATION_RULES = [
  {
    id: "rule-1",
    label: "Pengajuan",
    value: "> Rp 25 Jt",
    status: "Terdeteksi",
  },
  {
    id: "rule-2",
    label: "Approval",
    value: "Kepala Divisi",
    status: "Disetujui",
  },
  {
    id: "rule-3",
    label: "Notifikasi",
    value: "WhatsApp & Log",
    status: "Terkirim",
  },
] as const;

function SignalRollerTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex flex-col" aria-hidden={hidden || undefined}>
      {crmSignalFeed.map((item) => (
        <div
          key={item.id}
          className="mb-2 flex items-center justify-between gap-3 rounded-md border border-[#EAEAEA] bg-white px-3 py-2.5"
        >
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[#0A0A0A]">
              {item.entity}
            </p>
            <p className="truncate text-[11px] text-[#737373]">{item.event}</p>
          </div>
          <span className="shrink-0 rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] text-[#525252]">
            {item.meta}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PlatformBento() {
  const [activeErpStage, setActiveErpStage] = useState(0);
  const [activeRuleStep, setActiveRuleStep] = useState(0);
  const [ruleAutoplay, setRuleAutoplay] = useState(true);

  useEffect(() => {
    const erpTimer = window.setInterval(() => {
      setActiveErpStage((prev) => (prev + 1) % ERP_FLOW_NODES.length);
    }, 2400);

    return () => window.clearInterval(erpTimer);
  }, []);

  useEffect(() => {
    if (!ruleAutoplay) {
      return;
    }

    const ruleTimer = window.setInterval(() => {
      setActiveRuleStep((prev) => (prev + 1) % AUTOMATION_RULES.length);
    }, 2200);

    return () => window.clearInterval(ruleTimer);
  }, [ruleAutoplay]);

  return (
    <section
      id="platform"
      className="border-b border-[#EAEAEA] bg-white scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] border-x border-transparent px-4 py-20 sm:px-6 sm:py-24 lg:w-[94%] lg:border-[#EAEAEA] lg:px-10 lg:py-28 xl:px-14 2xl:px-16">
        <Reveal className="max-w-2xl xl:max-w-3xl">
          <p className="font-mono text-xs text-[#737373]">
            {platformSectionData.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[#0A0A0A] sm:text-4xl 2xl:text-[42px]">
            {platformSectionData.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525252]">
            {platformSectionData.description}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 2xl:gap-6">
          {/* Card 1: ERP Terintegrasi (wide) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-6 transition-colors duration-200 hover:border-[#D4D4D4] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] text-[#0A0A0A]">
                <Layers className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Alur Kerja & Sistem Operasional
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#525252]">
                Hubungkan proses inti organisasi dalam satu alur data, mulai
                dari pengajuan, operasional harian, hingga pencatatan dan
                pelaporan otomatis.
              </p>
            </div>

            {/* Living monochrome schematic flow with animated dashed SVG connectors */}
            <div className="mt-8 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-4">
              <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                {ERP_FLOW_NODES.map((node, index) => {
                  const isActive = activeErpStage === index;
                  return (
                    <React.Fragment key={node.step}>
                      <motion.div
                        animate={{
                          borderColor: isActive ? "#0A0A0A" : "#EAEAEA",
                          y: isActive ? -1 : 0,
                        }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        className="rounded-md border bg-white p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-[#737373]">
                            {node.step}
                          </span>
                          <motion.span
                            animate={{
                              opacity: isActive ? 1 : 0.2,
                              scale: isActive ? 1 : 0.75,
                            }}
                            transition={{ duration: 0.25 }}
                            className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#0A0A0A]">
                          {node.title}
                        </p>
                        <p
                          className={`mt-0.5 font-mono text-[11px] transition-colors duration-200 ${
                            isActive ? "text-[#0A0A0A]" : "text-[#525252]"
                          }`}
                        >
                          {node.meta}
                        </p>
                      </motion.div>

                      {index < ERP_FLOW_NODES.length - 1 && (
                        <div
                          className="mx-auto hidden sm:flex sm:items-center"
                          aria-hidden="true"
                        >
                          <svg
                            width="28"
                            height="16"
                            viewBox="0 0 28 16"
                            fill="none"
                          >
                            <line
                              x1="2"
                              y1="8"
                              x2="26"
                              y2="8"
                              stroke="#A3A3A3"
                              strokeWidth="1.25"
                              strokeDasharray="4 4"
                              className="animate-matra-dash"
                            />
                            {activeErpStage === index && (
                              <motion.circle
                                key={`pulse-${activeErpStage}`}
                                cy="8"
                                r="2.5"
                                fill="#0A0A0A"
                                initial={{ cx: 2, opacity: 0 }}
                                animate={{
                                  cx: [2, 24],
                                  opacity: [0, 1, 1, 0],
                                }}
                                transition={{
                                  duration: 1.4,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                              />
                            )}
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 2: CRM & Manajemen Klien - Attio-style Vertical Signal Roller */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-6 transition-colors duration-200 hover:border-[#D4D4D4] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] text-[#0A0A0A]">
                <Users className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Portal, CRM & Aktivitas Pengguna
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                Kelola interaksi klien, mitra, maupun tim internal dalam satu
                tempat agar setiap progres dan tindak lanjut tercatat rapi.
              </p>
            </div>

            <div className="mt-8 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-3">
              <div className="signal-roller-wrapper mask-fade-y h-[168px] overflow-hidden">
                <div className="animate-matra-signal-roll flex flex-col">
                  <SignalRollerTrack />
                  <SignalRollerTrack hidden />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Automasi & Approval - Looping Rule Execution */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-6 transition-colors duration-200 hover:border-[#D4D4D4] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] text-[#0A0A0A]">
                <GitBranch className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Automasi & Persetujuan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                Atur alur persetujuan berjenjang, pengingat jadwal, hingga
                notifikasi otomatis ke WhatsApp dan email sesuai aturan
                organisasi Anda.
              </p>
            </div>

            <div className="mt-8 space-y-2 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-4">
              {AUTOMATION_RULES.map((rule, index) => {
                const isActive = activeRuleStep === index;
                return (
                  <motion.div
                    key={rule.id}
                    animate={{
                      borderColor: isActive ? "#0A0A0A" : "#EAEAEA",
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-between gap-2 rounded-md border bg-white px-3 py-2 text-[11px]"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="shrink-0 text-[#525252]">
                        {rule.label}
                      </span>
                      <span className="font-mono font-medium text-[#0A0A0A]">
                        {rule.value}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRuleStep(index);
                        setRuleAutoplay(false);
                      }}
                      aria-pressed={isActive}
                      aria-label={`${rule.label} ${rule.value}: ${rule.status}`}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                        isActive
                          ? "bg-[#0A0A0A] text-white"
                          : "border border-[#EAEAEA] bg-[#FAFAFA] text-[#737373] hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
                      }`}
                    >
                      {isActive && (
                        <Check className="h-2.5 w-2.5" strokeWidth={2} />
                      )}
                      {rule.status}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Card 4: Dashboard Real-Time (wide) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between rounded-xl border border-[#EAEAEA] bg-white p-6 transition-colors duration-200 hover:border-[#D4D4D4] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] text-[#0A0A0A]">
                <TrendingUp className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                Dashboard & Laporan Real-Time
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#525252]">
                Pantau metrik utama, progres operasional, dan ringkasan
                transaksi dari satu layar tanpa menunggu rekap manual di akhir
                bulan.
              </p>
            </div>

            <div className="mt-8 rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-[#EAEAEA] bg-white p-3">
                  <span className="text-[11px] text-[#737373]">Omzet Harian</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    Rp 18.450.000
                  </p>
                </div>
                <div className="rounded-md border border-[#EAEAEA] bg-white p-3">
                  <span className="text-[11px] text-[#737373]">Margin Kotor</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    32,4%
                  </p>
                </div>
                <div className="rounded-md border border-[#EAEAEA] bg-white p-3">
                  <span className="text-[11px] text-[#737373]">Pesanan Selesai</span>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    94,8%
                  </p>
                </div>
              </div>

              {/* Animated monochrome SVG trend line + quiet live pulse */}
              <div className="mt-3 rounded-md border border-[#EAEAEA] bg-white px-3 pt-3 pb-2">
                <svg
                  viewBox="0 0 400 56"
                  className="h-12 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="48"
                    x2="400"
                    y2="48"
                    stroke="#EAEAEA"
                    strokeWidth="1"
                  />
                  <motion.path
                    d="M4 42 L60 36 L116 38 L172 26 L228 29 L284 18 L340 14 L396 8"
                    stroke="#0A0A0A"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
                  />
                  <motion.circle
                    cx="396"
                    cy="8"
                    r="3"
                    stroke="#0A0A0A"
                    strokeWidth="1"
                    fill="none"
                    animate={{ r: [3, 9], opacity: [0.45, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeOut",
                    }}
                  />
                  <motion.circle
                    cx="396"
                    cy="8"
                    r="3"
                    fill="#0A0A0A"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      delay: 0.95,
                      duration: 0.25,
                      ease: EASE_OUT_EXPO,
                    }}
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
