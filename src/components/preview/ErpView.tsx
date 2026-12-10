"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { erpPreviewData, type WarehouseFilter } from "@/data/landing";
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";

const STATUS_STYLES = {
  Aman: "bg-[#EDF3EC] text-[#346538]",
  Menipis: "bg-[#FBF3DB] text-[#956400]",
  Dipesan: "bg-[#E1F3FE] text-[#1F6C9F]",
} as const;

export function ErpView() {
  const [selectedWarehouse, setSelectedWarehouse] =
    useState<WarehouseFilter>("Semua Gudang");

  const filteredRows = useMemo(() => {
    if (selectedWarehouse === "Semua Gudang") {
      return erpPreviewData.rows;
    }
    return erpPreviewData.rows.filter(
      (row) => row.warehouse === selectedWarehouse
    );
  }, [selectedWarehouse]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {erpPreviewData.kpis.map((kpi) => (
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

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xs font-medium text-[#0A0A0A]">
            Monitoring Stok Lintas Gudang
          </h3>
          <p className="text-[11px] text-[#737373]">
            Menampilkan {filteredRows.length} SKU aktif
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter gudang"
          className="flex flex-wrap gap-1.5"
        >
          {erpPreviewData.warehouses.map((warehouse) => {
            const active = selectedWarehouse === warehouse;
            return (
              <button
                key={warehouse}
                type="button"
                onClick={() => setSelectedWarehouse(warehouse)}
                aria-pressed={active}
                className={`relative rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[#0A0A0A] text-white"
                    : "border-[#EAEAEA] bg-white text-[#525252] hover:border-[#D4D4D4] hover:text-[#0A0A0A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="erp-warehouse-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[5px] bg-[#0A0A0A]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{warehouse}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#EAEAEA]">
        <table className="w-full min-w-[560px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#EAEAEA] bg-[#FAFAFA] text-[11px] font-medium text-[#737373]">
              <th className="px-3.5 py-2.5 font-medium">SKU</th>
              <th className="px-3.5 py-2.5 font-medium">Nama Item</th>
              <th className="px-3.5 py-2.5 font-medium">Gudang</th>
              <th className="px-3.5 py-2.5 text-right font-medium">Stok</th>
              <th className="px-3.5 py-2.5 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAEAEA] bg-white">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredRows.map((row) => (
                <motion.tr
                  key={row.sku}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="transition-colors hover:bg-[#FAFAFA]"
                >
                  <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-[11px] text-[#525252]">
                    {row.sku}
                  </td>
                  <td className="px-3.5 py-2.5">
                    <div className="font-medium text-[#0A0A0A]">{row.name}</div>
                    <div className="text-[11px] text-[#737373]">
                      {row.category}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-2.5 text-[#525252]">
                    {row.warehouse}
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-2.5 text-right font-mono text-[#0A0A0A] tabular-nums">
                    {row.stock}{" "}
                    <span className="font-sans text-[11px] text-[#737373]">
                      {row.unit}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-2.5 text-right">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${STATUS_STYLES[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
