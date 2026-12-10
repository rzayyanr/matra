import React from "react";

const LIGHT_SILVER = "rgba(218, 218, 218, 0.58)";
const MID_GRAPHITE = "rgba(163, 163, 163, 0.44)";
const DEEP_CHARCOAL = "rgba(64, 64, 64, 0.24)";

const PERMUTATIONS: readonly [string, string, string][] = [
  [LIGHT_SILVER, MID_GRAPHITE, DEEP_CHARCOAL],
  [LIGHT_SILVER, DEEP_CHARCOAL, MID_GRAPHITE],
  [DEEP_CHARCOAL, LIGHT_SILVER, MID_GRAPHITE],
  [DEEP_CHARCOAL, MID_GRAPHITE, LIGHT_SILVER],
  [MID_GRAPHITE, DEEP_CHARCOAL, LIGHT_SILVER],
  [MID_GRAPHITE, LIGHT_SILVER, DEEP_CHARCOAL],
];

const RIBBON_COUNT = 18;
const BASE_DURATION_SECONDS = 45;

const RIBBONS = Array.from({ length: RIBBON_COUNT }, (_, index) => {
  const step = index + 1;
  const permutationIndex = (index * 5 + 1) % PERMUTATIONS.length;
  const [c1, c2, c3] = PERMUTATIONS[permutationIndex];
  const duration =
    BASE_DURATION_SECONDS -
    (BASE_DURATION_SECONDS / RIBBON_COUNT / 2) * step;
  const delay = -((step / RIBBON_COUNT) * BASE_DURATION_SECONDS);
  const staticX = `${Math.round(10 + (index / RIBBON_COUNT) * 80)}cqw`;

  return {
    id: `ribbon-${step}`,
    duration: `${duration.toFixed(2)}s`,
    delay: `${delay.toFixed(2)}s`,
    staticX,
    boxShadow: `-120px 0 75px 38px #ffffff, -48px 0 48px 24px ${c1}, 0 0 48px 24px ${c2}, 48px 0 48px 24px ${c3}, 120px 0 75px 38px #ffffff`,
  };
});

export function HeroAuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="hero-aurora-container pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_96%_86%_at_50%_45%,black_45%,transparent_98%)]"
    >
      {RIBBONS.map((ribbon) => (
        <span
          key={ribbon.id}
          style={
            {
              boxShadow: ribbon.boxShadow,
              "--ribbon-duration": ribbon.duration,
              "--ribbon-delay": ribbon.delay,
              "--ribbon-static-x": ribbon.staticX,
            } as React.CSSProperties
          }
          className="matra-hero-ribbon"
        />
      ))}

      {/* Soft horizontal edge veils */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, #ffffff 0%, rgba(255, 255, 255, 0.55) 5%, transparent 16%, transparent 84%, rgba(255, 255, 255, 0.55) 95%, #ffffff 100%)",
        }}
      />

      {/* Subtle bottom fade into divider border */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%]"
        style={{
          background:
            "linear-gradient(to top, #ffffff 8%, rgba(255, 255, 255, 0.72) 48%, transparent 100%)",
        }}
      />
    </div>
  );
}
