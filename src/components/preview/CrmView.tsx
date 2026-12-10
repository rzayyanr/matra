"use client";

import React from "react";
import { motion } from "motion/react";
import { crmPreviewData } from "@/data/landing";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const STAGE_DOT_COLORS = {
  Prospek: "bg-[#737373]",
  Proposal: "bg-[#2563EB]",
  Negosiasi: "bg-[#F59E0B]",
  Closing: "bg-[#10B981]",
} as const;

export function CrmView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {crmPreviewData.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-3.5"
          >
            <p className="text-[11px] text-[#737373]">{kpi.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[#737373]">{kpi.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {crmPreviewData.columns.map((column, colIndex) => (
          <motion.div
            key={column.stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: colIndex * 0.05,
              ease: EASE_OUT_EXPO,
            }}
            className="flex flex-col rounded-lg border border-[#EAEAEA] bg-[#FAFAFA] p-3"
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-[#EAEAEA] pb-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${STAGE_DOT_COLORS[column.stage]}`}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#0A0A0A]">
                  {column.stage}
                </span>
                <span className="rounded border border-[#EAEAEA] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#737373]">
                  {column.count}
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#525252] tabular-nums">
                {column.totalLabel}
              </span>
            </div>

            <div className="space-y-2">
              {column.deals.map((deal) => (
                <div
                  key={deal.id}
                  className="rounded-md border border-[#EAEAEA] bg-white p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4D4D4]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium leading-snug text-[#0A0A0A]">
                      {deal.company}
                    </p>
                    <span className="shrink-0 font-mono text-[10px] text-[#737373]">
                      {deal.id}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#737373]">
                    {deal.contact}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#F5F5F5] pt-2">
                    <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-[#0A0A0A] tabular-nums">
                      {deal.valueLabel}
                    </span>
                    <span className="truncate text-[10px] text-[#737373]">
                      {deal.nextAction}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
