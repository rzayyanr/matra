import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, pop, tween, typed } from "../../anim";
import { Card, PageHeader, StatusSwap } from "../../components/ui";
import { INVOICE } from "../../data";
import { C, MONO, SANS, T } from "../../theme";

const [S] = T.pages.invoice;

export const INVC = {
  doc: { x: 40, y: 104, w: 640, h: 590 },
  cash: { x: 700, y: 104, w: 520, h: 590 },
  sent: S + 12,
  paid: S + 43,
} as const;

export const InvoicePage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const docIn = pop(frame, fps, S + 4, { damping: 18, stiffness: 130 });
  const cashIn = pop(frame, fps, S + 10, { damping: 18, stiffness: 130 });
  const cash = Math.round(tween(frame, [INVC.paid + 2, INVC.paid + 20], [INVOICE.cashFrom, INVOICE.cashTo], EASE.out));
  const grow = tween(frame, [INVC.paid + 2, INVC.paid + 20], [INVOICE.bars[5], INVOICE.barTo], EASE.out);
  const stamp = pop(frame, fps, INVC.paid, { damping: 9, stiffness: 160 });

  return (
    <>
      <PageHeader title={INVOICE.title} subtitle={INVOICE.subtitle} />

      <Card style={{ left: INVC.doc.x, top: INVC.doc.y, width: INVC.doc.w, height: INVC.doc.h, padding: "28px 32px", opacity: docIn, translate: `0px ${(1 - docIn) * 22}px` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 15, color: C.meta }}>Faktur</div>
            <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 500, color: C.ink }}>{INVOICE.code}</div>
          </div>
          <StatusSwap from={{ tone: "amber", label: "Menunggu" }} to={{ tone: "green", label: "Lunas" }} at={INVC.paid} size={17} />
        </div>
        <div style={{ marginTop: 22, display: "flex", gap: 40, fontSize: 16 }}>
          <div>
            <div style={{ color: C.meta }}>Kepada</div>
            <div style={{ marginTop: 4, color: C.ink, fontWeight: 500 }}>{INVOICE.to}</div>
          </div>
          <div>
            <div style={{ color: C.meta }}>Pesanan</div>
            <div style={{ marginTop: 4, fontFamily: MONO, color: C.ink }}>{INVOICE.order}</div>
          </div>
        </div>
        <div style={{ marginTop: 26, borderTop: `1px solid ${C.line}` }}>
          {INVOICE.items.map((it, i) => (
            <div key={it.name} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `1px solid ${C.line}`, fontSize: 17 }}>
              <span style={{ color: C.ink, width: 200 }}>{typed(it.name, frame, S + 12 + i * 8, 1.2)}</span>
              <span style={{ color: C.meta, fontFamily: MONO, width: 110 }}>{typed(it.qty, frame, S + 15 + i * 8, 1.2)}</span>
              <span style={{ color: C.ink, fontFamily: MONO, width: 180, textAlign: "right" }}>{typed(it.total, frame, S + 18 + i * 8, 1.6)}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 17, color: C.meta }}>Total</span>
          <span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 500, color: C.ink }}>{typed(INVOICE.total, frame, S + 32, 1.8)}</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 32,
            right: 32,
            bottom: 28,
            padding: "14px 18px",
            borderRadius: 12,
            background: frame >= INVC.paid ? C.green.bg : C.subtle,
            border: `1px solid ${frame >= INVC.paid ? "#CFE3CC" : C.line}`,
            fontSize: 16,
            color: frame >= INVC.paid ? C.green.fg : C.body,
            scale: String(frame >= INVC.paid ? 0.96 + 0.04 * stamp : 1),
            fontFamily: SANS,
          }}
        >
          {frame >= INVC.paid ? "Pembayaran diterima, jurnal tercatat otomatis" : frame >= INVC.sent ? "Terkirim ke pelanggan, menunggu pembayaran" : "Draf dibuat dari pesanan"}
        </div>
      </Card>

      <Card style={{ left: INVC.cash.x, top: INVC.cash.y, width: INVC.cash.w, height: INVC.cash.h, padding: "28px 30px", opacity: cashIn, translate: `0px ${(1 - cashIn) * 22}px` }}>
        <div style={{ fontSize: 17, color: C.meta }}>{INVOICE.cashTitle}</div>
        <div style={{ marginTop: 8, fontFamily: MONO, fontSize: 42, fontWeight: 500, color: C.ink, fontVariantNumeric: "tabular-nums" }}>Rp {cash} Jt</div>
        <div style={{ marginTop: 4, fontSize: 15, color: frame >= INVC.paid ? C.green.fg : C.meta }}>
          {frame >= INVC.paid ? "+Rp 48 Jt dari INV-1024" : "Diperbarui otomatis"}
        </div>
        <div style={{ position: "absolute", left: 30, right: 30, top: 190, bottom: 62, display: "flex", alignItems: "flex-end", gap: 20 }}>
          {INVOICE.bars.map((b, i) => {
            const last = i === INVOICE.bars.length - 1;
            const h = last ? grow : tween(frame, [S + 14 + i * 3, S + 36 + i * 3], [0, b]);
            return <div key={i} style={{ flex: 1, height: `${h * 100}%`, borderRadius: 10, background: last ? (frame >= INVC.paid ? C.green.dot : C.ink) : "#E4E4E4" }} />;
          })}
        </div>
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 26, display: "flex", gap: 20, fontFamily: MONO, fontSize: 15, color: C.meta }}>
          {INVOICE.months.map((m) => (
            <span key={m} style={{ flex: 1, textAlign: "center" }}>
              {m}
            </span>
          ))}
        </div>
      </Card>
    </>
  );
};
