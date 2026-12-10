"use client";

import React, { useEffect, useState } from "react";
import { Boxes, FileSpreadsheet, Pause, Play, Users } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  heroData,
  workspaceTabs,
  type WorkspaceTabId,
} from "@/data/landing";
import { MatraLogo } from "@/components/brand/MatraLogo";
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";
import { ErpView } from "./ErpView";
import { CrmView } from "./CrmView";
import { FinanceView } from "./FinanceView";

const AUTO_CYCLE_MS = 6500;

const TAB_ICONS: Record<WorkspaceTabId, React.ReactNode> = {
  erp: <Boxes className="h-3.5 w-3.5" strokeWidth={1.5} />,
  crm: <Users className="h-3.5 w-3.5" strokeWidth={1.5} />,
  finance: <FileSpreadsheet className="h-3.5 w-3.5" strokeWidth={1.5} />,
};

export function WorkspacePreview() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("erp");
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const canAutoAdvance = isAutoPlaying && !isHovered && !shouldReduceMotion;

  useEffect(() => {
    if (!canAutoAdvance) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const currentIndex = workspaceTabs.findIndex((t) => t.id === prev);
        const nextIndex = (currentIndex + 1) % workspaceTabs.length;
        return workspaceTabs[nextIndex].id;
      });
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [canAutoAdvance]);

  const handleManualTabSelect = (tabId: WorkspaceTabId) => {
    setActiveTab(tabId);
    setIsAutoPlaying(false);
  };

  const currentTabMeta =
    workspaceTabs.find((tab) => tab.id === activeTab) ?? workspaceTabs[0];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="workspace-frame-shadow overflow-hidden rounded-xl border border-[#EAEAEA] bg-white text-left"
    >
      {/* Minimalist macOS Window Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
        </div>

        <div className="rounded-md border border-[#EAEAEA] bg-white px-3 py-1 font-mono text-[11px] text-[#737373]">
          {heroData.workspaceMeta.urlLabel}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium text-[#525252]">
              {heroData.workspaceMeta.tenantName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={
              isAutoPlaying
                ? "Jeda pergantian tab otomatis"
                : "Putar pergantian tab otomatis"
            }
            className="inline-flex items-center gap-1 rounded border border-[#EAEAEA] bg-white px-2 py-0.5 font-mono text-[10px] text-[#525252] transition-colors hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="h-2.5 w-2.5" strokeWidth={1.5} />
                <span>Auto</span>
              </>
            ) : (
              <>
                <Play className="h-2.5 w-2.5" strokeWidth={1.5} />
                <span>Jeda</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Interactive Module Switcher */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#EAEAEA] bg-white px-4 py-3 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Modul Workspace Matra"
          className="flex flex-wrap gap-1.5"
        >
          {workspaceTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleManualTabSelect(tab.id)}
                className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#0A0A0A] text-white"
                    : "border-[#EAEAEA] bg-white text-[#525252] hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workspace-tab-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[5px] bg-[#0A0A0A]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {TAB_ICONS[tab.id]}
                  <span>{tab.label}</span>
                </span>
                {active && (
                  <motion.span
                    key={`${activeTab}-${String(canAutoAdvance)}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: canAutoAdvance ? 1 : 0 }}
                    transition={
                      canAutoAdvance
                        ? { duration: AUTO_CYCLE_MS / 1000, ease: "linear" }
                        : { duration: 0.15 }
                    }
                    style={{ transformOrigin: "left" }}
                    className="absolute right-1 bottom-0 left-1 z-20 h-[1.5px] rounded-full bg-white/55"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={currentTabMeta.id}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="text-[11px] text-[#737373]"
          >
            {currentTabMeta.description}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* App Shell: Subtle Desktop Sidebar + Active Module Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <aside className="hidden border-r border-[#EAEAEA] bg-[#FAFAFA] p-4 lg:col-span-3 lg:flex lg:flex-col lg:justify-between 2xl:p-5">
          <div>
            <div className="mb-5 flex items-center justify-between border-b border-[#EAEAEA] pb-3.5">
              <MatraLogo size={18} />
              <span className="rounded border border-[#EAEAEA] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#737373]">
                Live
              </span>
            </div>

            <p className="mb-2 px-2 text-[11px] font-medium text-[#737373]">
              Modul Utama
            </p>
            <div className="space-y-1">
              {workspaceTabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleManualTabSelect(tab.id)}
                    className={`relative flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? "font-medium text-[#0A0A0A]"
                        : "text-[#525252] hover:bg-white/70 hover:text-[#0A0A0A]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workspace-sidebar-active"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-md border border-[#EAEAEA] bg-white"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      {TAB_ICONS[tab.id]}
                      {tab.label}
                    </span>
                    <span className="relative z-10 font-mono text-[10px] text-[#737373]">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-[#EAEAEA] bg-white p-3">
            <p className="text-[11px] font-medium text-[#0A0A0A]">
              {heroData.workspaceMeta.tenantName}
            </p>
            <p className="mt-0.5 text-[11px] text-[#737373]">
              {heroData.workspaceMeta.tenantRole}
            </p>
            <p className="mt-2 border-t border-[#F5F5F5] pt-2 font-mono text-[10px] text-[#737373]">
              Contoh data simulasi Matra
            </p>
          </div>
        </aside>

        <div className="p-4 sm:p-5 lg:col-span-9 2xl:p-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              {activeTab === "erp" && <ErpView />}
              {activeTab === "crm" && <CrmView />}
              {activeTab === "finance" && <FinanceView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
