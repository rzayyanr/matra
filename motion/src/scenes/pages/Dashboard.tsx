import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, idr, pop, tween } from "../../anim";
import { Card, PageHeader, StatusPill } from "../../components/ui";
import { DASHBOARD } from "../../data";
import { C, MONO, SANS, T } from "../../theme";

const [S] = T.pages.dashboard;
/** Kerangka dashboard mulai muncul saat jendela terbuka (babak 2), sebelum halaman aktif. */
const IN = T.morph[0] + 14;

/** Tata letak lokal area konten (dipakai juga untuk target kursor/label). */
export const DASH = {
  kpiY: 120,
  kpiH: 150,
  kpiW: 380,
  kpiX: (i: number) => 40 + i * 400,
  chart: { x: 40, y: 294, w: 780, h: 400 },
  activity: { x: 840, y: 294, w: 380, h: 400 },
} as const;

export const DashboardPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chartIn = pop(frame, fps, IN + 10, { damping: 18, stiffness: 140 });
  const activityIn = pop(frame, fps, IN + 14, { damping: 18, stiffness: 140 });
  return (
    <>
      <PageHeader title={DASHBOARD.title} subtitle={DASHBOARD.subtitle} />
      {DASHBOARD.kpis.map((k, i) => {
        const p = pop(frame, fps, IN + i * 4, { damping: 18, stiffness: 140 });
        const v = Math.round(tween(frame, [S - 14 + i * 4, S + 22 + i * 4], [0, k.value], EASE.out));
        return (
          <Card
            key={k.label}
            style={{
              left: DASH.kpiX(i),
              top: DASH.kpiY,
              width: DASH.kpiW,
              height: DASH.kpiH,
              padding: "22px 24px",
              opacity: p,
              translate: `0px ${(1 - p) * 20}px`,
            }}
          >
            <div style={{ fontSize: 17, color: C.meta }}>{k.label}</div>
            <div style={{ marginTop: 10, fontFamily: MONO, fontWeight: 500, fontSize: 42, letterSpacing: "-0.02em", color: C.ink, fontVariantNumeric: "tabular-nums" }}>
              {k.prefix}
              {idr(v)}
              {k.suffix}
            </div>
            <div style={{ marginTop: 6, fontSize: 15, color: C.green.fg }}>{k.delta}</div>
          </Card>
        );
      })}

      <Card style={{ left: DASH.chart.x, top: DASH.chart.y, width: DASH.chart.w, height: DASH.chart.h, padding: "22px 26px", opacity: chartIn, translate: `0px ${(1 - chartIn) * 20}px` }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: C.ink }}>{DASHBOARD.chartTitle}</div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 54, top: 80, display: "flex", alignItems: "flex-end", gap: 26 }}>
          {DASHBOARD.bars.map((b, i) => {
            const g = tween(frame, [S - 8 + i * 4, S + 20 + i * 4], [0, b], EASE.out);
            const last = i === DASHBOARD.bars.length - 1;
            return (
              <div key={i} style={{ flex: 1, height: `${g * 100}%`, borderRadius: 10, background: last ? C.ink : "#E4E4E4" }} />
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 20, display: "flex", gap: 26, fontFamily: MONO, fontSize: 15, color: C.meta }}>
          {DASHBOARD.months.map((m) => (
            <span key={m} style={{ flex: 1, textAlign: "center" }}>
              {m}
            </span>
          ))}
        </div>
      </Card>

      <Card style={{ left: DASH.activity.x, top: DASH.activity.y, width: DASH.activity.w, height: DASH.activity.h, padding: "22px 24px", opacity: activityIn, translate: `0px ${(1 - activityIn) * 20}px` }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: C.ink }}>{DASHBOARD.activityTitle}</div>
        {DASHBOARD.activity.map((a, i) => {
          const p = pop(frame, fps, S + 8 + i * 9, { damping: 18 });
          return (
            <div
              key={a.text}
              style={{
                marginTop: i === 0 ? 22 : 14,
                padding: "14px 16px",
                borderRadius: 12,
                border: `1px solid ${C.line}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: p,
                translate: `${(1 - p) * -16}px 0px`,
                fontFamily: SANS,
              }}
            >
              <span style={{ fontSize: 17, color: C.ink }}>{a.text}</span>
              <StatusPill tone={a.tone} size={14}>
                {a.who}
              </StatusPill>
            </div>
          );
        })}
      </Card>
    </>
  );
};
