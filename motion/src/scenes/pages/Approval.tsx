import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Bell, Check } from "lucide-react";
import { pop } from "../../anim";
import { Card, PageHeader, StatusSwap } from "../../components/ui";
import { APPROVAL } from "../../data";
import { C, MONO, SANS, SHADOW, T } from "../../theme";

const [S] = T.pages.approval;

export const APR = {
  card: { x: 240, y: 110, w: 700, h: 420 },
  approve: { x: 730, y: 434, w: 170, h: 56 },
  click: S + 28,
  toast: { x: 240, y: 560, w: 700 },
} as const;

export const ApprovalPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = pop(frame, fps, S + 4, { damping: 18, stiffness: 130 });
  const done = frame >= APR.click + 2;
  const btn = done ? pop(frame, fps, APR.click + 2, { damping: 10, stiffness: 190 }) : 1;
  const toast = pop(frame, fps, APR.click + 8, { damping: 15, stiffness: 150 });

  return (
    <>
      <PageHeader title={APPROVAL.title} subtitle={APPROVAL.subtitle} />
      <Card style={{ left: APR.card.x, top: APR.card.y, width: APR.card.w, height: APR.card.h, padding: "30px 36px", opacity: cardIn, translate: `0px ${(1 - cardIn) * 24}px` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 16, color: C.meta }}>{APPROVAL.heading}</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 500, color: C.ink }}>{APPROVAL.code}</div>
          </div>
          <StatusSwap from={{ tone: "amber", label: "Menunggu" }} to={{ tone: "green", label: "Disetujui" }} at={APR.click + 2} size={16} />
        </div>
        <div style={{ marginTop: 24, fontSize: 22, fontWeight: 600, color: C.ink }}>{APPROVAL.item}</div>
        <div style={{ marginTop: 6, fontFamily: MONO, fontSize: 26, color: C.ink }}>{APPROVAL.amount}</div>
        <div style={{ marginTop: 6, fontSize: 16, color: C.meta }}>{APPROVAL.from}</div>
        <div style={{ marginTop: 20, display: "inline-block", padding: "8px 14px", borderRadius: 9, background: C.blue.bg, color: C.blue.fg, fontSize: 15, fontFamily: SANS }}>
          {APPROVAL.rule}
        </div>

        <div
          style={{
            position: "absolute",
            left: APR.approve.x - APR.card.x - 185,
            top: APR.approve.y - APR.card.y,
            width: APR.approve.w,
            height: APR.approve.h,
            borderRadius: 12,
            border: `1px solid ${C.line}`,
            display: "grid",
            placeItems: "center",
            fontSize: 17,
            color: C.body,
            opacity: done ? 0.4 : 1,
          }}
        >
          Tolak
        </div>
        <div
          style={{
            position: "absolute",
            left: APR.approve.x - APR.card.x,
            top: APR.approve.y - APR.card.y,
            width: APR.approve.w,
            height: APR.approve.h,
            borderRadius: 12,
            background: done ? C.green.dot : C.ink,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontSize: 17,
            fontWeight: 600,
            scale: String(done ? 0.92 + 0.08 * btn : frame >= APR.click ? 0.95 : 1),
          }}
        >
          {done && <Check size={20} strokeWidth={2.4} />}
          {done ? "Disetujui" : "Setujui"}
        </div>
      </Card>

      {toast > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: APR.toast.x,
            top: APR.toast.y,
            width: APR.toast.w,
            padding: "16px 20px",
            borderRadius: 14,
            background: C.ink,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: SANS,
            fontSize: 17,
            boxShadow: SHADOW.float,
            opacity: toast,
            translate: `0px ${(1 - toast) * 24}px`,
          }}
        >
          <Bell size={20} strokeWidth={1.8} />
          {APPROVAL.toast}
        </div>
      )}
    </>
  );
};
