import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE, pop, tween } from "../../anim";
import { PageHeader } from "../../components/ui";
import { SALES } from "../../data";
import { C, MONO, SANS, SHADOW, T } from "../../theme";

const [S] = T.pages.sales;

export const KAN = {
  colX: (i: number) => 40 + i * 300,
  colY: 110,
  colW: 280,
  head: 44,
  cardH: 112,
  slotY: (k: number) => 166 + k * 126,
  grab: S + 25,
  move: [S + 28, S + 52] as const,
} as const;

type SalesCard = (typeof SALES.cards)[number];

const CardBody: React.FC<{ card: SalesCard; dot: string; lifted?: number }> = ({ card, dot, lifted = 0 }) => (
  <div
    style={{
      width: KAN.colW,
      height: KAN.cardH,
      padding: "16px 18px",
      borderRadius: 14,
      background: C.surface,
      border: `1px solid ${lifted > 0.01 ? C.lineStrong : C.line}`,
      boxShadow: lifted > 0.01 ? SHADOW.float : "0 1px 2px rgba(10,10,10,0.04)",
      fontFamily: SANS,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <span style={{ width: 10, height: 10, borderRadius: 99, background: dot }} />
      <span style={{ fontSize: 17, fontWeight: 600, color: C.ink }}>{card.who}</span>
    </div>
    <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 15 }}>
      <span style={{ color: C.meta }}>{card.code}</span>
      <span style={{ color: C.ink }}>{card.value}</span>
    </div>
  </div>
);

export const SalesPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dropped = frame >= KAN.move[1];
  const counts = SALES.columns.map((_, i) => SALES.cards.filter((c) => c.col === i).length + (dropped ? (i === 2 ? -1 : i === 3 ? 1 : 0) : 0));

  // Kartu fokus: diangkat, diseret, lalu diletakkan di Closing slot kedua.
  const lift = Math.min(tween(frame, [KAN.grab, KAN.grab + 5], [0, 1]), tween(frame, [KAN.move[1], KAN.move[1] + 6], [1, 0]));
  const m = tween(frame, KAN.move, [0, 1], EASE.soft);
  const settle = dropped ? pop(frame, fps, KAN.move[1], { damping: 11, stiffness: 200 }) : 1;
  const fx = interpolate(m, [0, 1], [KAN.colX(2), KAN.colX(3)]);
  const fy = interpolate(m, [0, 1], [KAN.slotY(0), KAN.slotY(1)]) - 6 * lift;
  const toGreen = frame >= KAN.move[1] + 2;
  // Kartu sisa di Negosiasi naik mengisi slot kosong.
  const fill = pop(frame, fps, KAN.move[1] + 2, { damping: 16, stiffness: 160 });

  return (
    <>
      <PageHeader title={SALES.title} subtitle={SALES.subtitle} />
      {SALES.columns.map((col, i) => {
        const p = pop(frame, fps, S + 4 + i * 3, { damping: 20 });
        return (
          <div
            key={col}
            style={{
              position: "absolute",
              left: KAN.colX(i),
              top: KAN.colY,
              width: KAN.colW,
              height: 560,
              borderRadius: 16,
              background: C.subtle,
              border: `1px dashed ${i === 3 && m > 0.6 && !dropped ? C.green.dot : C.line}`,
              opacity: p,
              fontFamily: SANS,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: KAN.head, padding: "0 16px", fontSize: 16, color: C.body }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, color: C.ink }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: SALES.dots[i] }} />
                {col}
              </span>
              <span style={{ fontFamily: MONO, fontSize: 15, color: C.meta }}>{counts[i]}</span>
            </div>
          </div>
        );
      })}

      {SALES.cards.map((card, idx) => {
        if ("focus" in card) return null;
        const sameCol = SALES.cards.filter((c) => c.col === card.col);
        const slot = sameCol.indexOf(card);
        const isRest = card.col === 2;
        const y = isRest ? interpolate(fill, [0, 1], [KAN.slotY(slot), KAN.slotY(0)]) : KAN.slotY(slot);
        const p = pop(frame, fps, S + 8 + idx * 2, { damping: 20 });
        return (
          <div key={card.code} style={{ position: "absolute", left: KAN.colX(card.col), top: y, opacity: p }}>
            <CardBody card={card} dot={SALES.dots[card.col]} />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: fx,
          top: fy,
          rotate: `${2.5 * lift}deg`,
          scale: String((1 + 0.04 * lift) * (0.97 + 0.03 * settle)),
          zIndex: 5,
          opacity: pop(frame, fps, S + 12, { damping: 20 }),
        }}
      >
        <CardBody card={SALES.cards[3]} dot={toGreen ? SALES.dots[3] : SALES.dots[2]} lifted={lift} />
      </div>
    </>
  );
};
