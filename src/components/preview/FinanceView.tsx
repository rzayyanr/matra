"use client";

import React from "react";
import { motion } from "motion/react";
import { financePreviewData } from "@/data/landing";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const INVOICE_STATUS_STYLES = {
  Lunas: "bg-[#EDF3EC] text-[#346538]",
  Menunggu: "bg-[#FBF3DB] text-[#956400]",
  "Jatuh Tempo": "bg-[#FDEBEC] text-[#9F2F2D]",
} as const;

export function FinanceView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {financePreviewData.kpis.map((kpi) => (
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-medium text-[#0A0A0A]">
                Arus Kas 6 Bulan
              </h3>
              <p className="text-[11px] text-[#737373]">
                Perbandingan pemasukan & beban
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-[#737373]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-[#0A0A0A]" />
                Masuk
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-[#D4D4D4]" />
                Keluar
              </span>
            </div>
          </div>

          <div className="mt-5 flex h-36 items-end justify-between gap-2 border-b border-[#EAEAEA] pb-2">
            {financePreviewData.cashflow.map((item, index) => (
              <div
                key={item.month}
                className="flex flex-1 flex-col items-center gap-1.5"
                title={`${item.month}: Masuk ${item.incomeLabel}, Keluar ${item.expenseLabel}`}
              >
                <div className="flex h-28 w-full items-end justify-center gap-1">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="w-2.5 rounded-t-[2px] bg-[#0A0A0A] sm:w-3"
                    style={{
                      height: `${item.incomeRatio}%`,
                      transformOrigin: "bottom",
                    }}
                  />
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05 + 0.04,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="w-2.5 rounded-t-[2px] bg-[#D4D4D4] sm:w-3"
                    style={{
                      height: `${item.expenseRatio}%`,
                      transformOrigin: "bottom",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-center">
            {financePreviewData.cashflow.map((item) => (
              <span
                key={item.month}
                className="flex-1 font-mono text-[10px] text-[#737373]"
              >
                {item.month}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#EAEAEA] bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#EAEAEA] bg-[#FAFAFA] px-3.5 py-2.5">
            <h3 className="text-xs font-medium text-[#0A0A0A]">
              Faktur Penjualan Terbaru
            </h3>
            <span className="font-mono text-[10px] text-[#737373]">
              Sinkronisasi Otomatis
            </span>
          </div>
          <table className="w-full min-w-[380px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-[11px] text-[#737373]">
                <th className="px-3 py-2 font-medium">No. Faktur</th>
                <th className="px-3 py-2 font-medium">Klien</th>
                <th className="px-3 py-2 text-right font-medium">Nominal</th>
                <th className="px-3 py-2 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {financePreviewData.invoices.map((inv, index) => (
                <motion.tr
                  key={inv.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.04,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="transition-colors hover:bg-[#FAFAFA]"
                >
                  <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-[#525252]">
                    {inv.id}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="font-medium text-[#0A0A0A]">
                      {inv.client}
                    </div>
                    <div className="text-[10px] text-[#737373]">
                      {inv.issuedDate}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-right font-mono text-[11px] text-[#0A0A0A] tabular-nums">
                    {inv.amount}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-right">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${INVOICE_STATUS_STYLES[inv.status]}`}
                    >
                      {inv.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
