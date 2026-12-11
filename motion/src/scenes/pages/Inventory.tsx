import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, pop, tween, typed } from "../../anim";
import { Card, PageHeader, StatusPill } from "../../components/ui";
import { INVENTORY } from "../../data";
import { C, MONO, SANS, T } from "../../theme";

const [S] = T.pages.inventory;

export const INV = {
  table: { x: 40, y: 160, w: 1180 },
  head: 50,
  row: 66,
  cols: [280, 240, 170, 190, 300],
  /** Frame saat stok Produk B mulai berkurang. */
  hit: S + 30,
} as const;

export const InventoryPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const focus = INVENTORY.rows[1];
  const stock = Math.round(tween(frame, [INV.hit, INV.hit + 14], [focus.stock, INVENTORY.focusAfter], EASE.inOut));
  const highlight = tween(frame, [INV.hit - 4, INV.hit + 6], [0, 1]);
  const tag = pop(frame, fps, INV.hit + 2, { damping: 12, stiffness: 170 });

  return (
    <>
      <PageHeader title={INVENTORY.title} subtitle={INVENTORY.subtitle} />
      <div style={{ position: "absolute", left: 40, top: 104, display: "flex", gap: 10, fontFamily: SANS }}>
        {INVENTORY.filters.map((f, i) => (
          <span
            key={f}
            style={{
              padding: "7px 14px",
              borderRadius: 9,
              fontSize: 15,
              border: `1px solid ${i === 0 ? C.ink : C.line}`,
              background: i === 0 ? C.ink : C.surface,
              color: i === 0 ? "#fff" : C.body,
            }}
          >
            {f}
          </span>
        ))}
      </div>

      <Card style={{ left: INV.table.x, top: INV.table.y, width: INV.table.w, height: INV.head + INV.row * INVENTORY.rows.length, overflow: "hidden" }}>
        <div style={{ display: "flex", height: INV.head, alignItems: "center", background: C.subtle, borderBottom: `1px solid ${C.line}`, fontSize: 15, color: C.meta }}>
          {INVENTORY.columns.map((c, i) => (
            <span key={c} style={{ width: INV.cols[i], paddingLeft: 24 }}>
              {c}
            </span>
          ))}
        </div>
        {INVENTORY.rows.map((r, i) => {
          const isFocus = i === 1;
          const p = pop(frame, fps, S + 6 + i * 3, { damping: 20 });
          return (
            <div
              key={r.name}
              style={{
                display: "flex",
                alignItems: "center",
                height: INV.row,
                borderBottom: i < INVENTORY.rows.length - 1 ? `1px solid ${C.line}` : "none",
                background: isFocus ? `rgba(251,243,219,${0.9 * highlight})` : "transparent",
                opacity: p,
                fontSize: 17,
                color: C.ink,
              }}
            >
              <span style={{ width: INV.cols[0], paddingLeft: 24, fontWeight: 500 }}>{r.name}</span>
              <span style={{ width: INV.cols[1], paddingLeft: 24, color: C.body }}>{r.wh}</span>
              <span style={{ width: INV.cols[2], paddingLeft: 24, fontFamily: MONO, fontVariantNumeric: "tabular-nums", fontWeight: isFocus ? 500 : 400 }}>
                {isFocus ? stock : r.stock}
              </span>
              <span style={{ width: INV.cols[3], paddingLeft: 24 }}>
                <StatusPill tone={r.tone} size={14}>
                  {r.status}
                </StatusPill>
              </span>
              <span style={{ width: INV.cols[4], paddingLeft: 24, fontFamily: MONO, fontSize: 15, color: C.meta, whiteSpace: "nowrap" }}>
                {isFocus ? (
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 10px",
                      borderRadius: 7,
                      background: C.surface,
                      border: `1px solid ${C.amber.dot}`,
                      color: C.amber.fg,
                      opacity: tag,
                      scale: String(0.85 + 0.15 * tag),
                    }}
                  >
                    {typed(INVENTORY.focusMove, frame, INV.hit + 2, 1.6)}
                  </span>
                ) : (
                  r.move
                )}
              </span>
            </div>
          );
        })}
      </Card>
    </>
  );
};
