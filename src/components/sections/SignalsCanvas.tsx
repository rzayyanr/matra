"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { SignalMode } from "@/data/landing";
import {
  MATRA_MARK_PATH,
  MATRA_MARK_VIEWBOX,
} from "@/components/brand/matraMark";

interface SignalsCanvasProps {
  mode: SignalMode;
  caption: string;
}

interface SyncParticle {
  lane: number;
  progress: number;
  speed: number;
  size: number;
}

interface RadarTarget {
  angle: number;
  radiusRatio: number;
  pulseStrength: number;
}

interface OrbitalNode {
  orbitIndex: number;
  angle: number;
  speed: number;
  size: number;
}

const CORE_HALF = 15;
// Lebar mark 75% dari tile, proporsi yang sama dengan favicon (24 di tile 32).
const CORE_MARK_SCALE = (CORE_HALF * 2 * 0.75) / MATRA_MARK_VIEWBOX.width;

// Path2D hanya ada di browser, jadi dibuat saat frame pertama digambar.
let matraMarkPath: Path2D | null = null;

function drawMatraCore(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number
) {
  matraMarkPath ??= new Path2D(MATRA_MARK_PATH);

  ctx.save();
  ctx.translate(cx, cy);

  // Crisp rounded square #0A0A0A
  ctx.beginPath();
  ctx.roundRect(-CORE_HALF, -CORE_HALF, CORE_HALF * 2, CORE_HALF * 2, 7);
  ctx.fillStyle = "#0A0A0A";
  ctx.fill();

  // White Matra mark, centered in the tile
  ctx.scale(CORE_MARK_SCALE, CORE_MARK_SCALE);
  ctx.translate(-MATRA_MARK_VIEWBOX.width / 2, -MATRA_MARK_VIEWBOX.height / 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill(matraMarkPath);

  ctx.restore();
}

export function SignalsCanvas({ mode, caption }: SignalsCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<SignalMode>(mode);
  const isVisibleRef = useRef(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 380;

    const resizeCanvas = () => {
      if (!container || !canvas) return;
      width = container.clientWidth || 640;
      height = container.clientHeight || 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resizeCanvas);
    });
    resizeObserver.observe(container);

    const lanes = 8;
    const syncParticles: SyncParticle[] = Array.from({ length: 42 }, (_, i) => ({
      lane: i % lanes,
      progress: (i / 42 + (i % 5) * 0.07) % 1,
      speed: 0.0022 + (i % 4) * 0.00055,
      size: 1.5 + (i % 3) * 0.65,
    }));

    const radarTargets: RadarTarget[] = [
      { angle: 0.4, radiusRatio: 0.34, pulseStrength: 0 },
      { angle: 1.15, radiusRatio: 0.58, pulseStrength: 0 },
      { angle: 1.95, radiusRatio: 0.78, pulseStrength: 0 },
      { angle: 2.7, radiusRatio: 0.44, pulseStrength: 0 },
      { angle: 3.55, radiusRatio: 0.66, pulseStrength: 0 },
      { angle: 4.35, radiusRatio: 0.86, pulseStrength: 0 },
      { angle: 5.1, radiusRatio: 0.48, pulseStrength: 0 },
      { angle: 5.8, radiusRatio: 0.72, pulseStrength: 0 },
    ];

    const orbitalNodes: OrbitalNode[] = Array.from({ length: 36 }, (_, i) => ({
      orbitIndex: i % 3,
      angle: (i / 12) * Math.PI * 2,
      speed: 0.0045 + (i % 3) * 0.0018,
      size: 1.6 + (i % 3) * 0.5,
    }));

    let sweepAngle = 0;
    let time = 0;
    let rafId = 0;

    const drawGridBackground = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FAFAFA";
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "#EFEFEF";
      ctx.lineWidth = 1;
      const step = 40;
      const offsetX = (width % step) / 2;
      const offsetY = (height % step) / 2;

      ctx.beginPath();
      for (let x = offsetX; x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const renderFrame = (animateStep: boolean) => {
      drawGridBackground();
      const cx = width / 2;
      const cy = height / 2;
      const maxRadius = Math.min(width, height) * 0.44;
      const currentMode = modeRef.current;

      if (animateStep) {
        time += 1;
      }

      if (currentMode === "sync") {
        // Gentle expanding ripples from core
        for (let r = 0; r < 2; r++) {
          const phase = (time * 0.008 + r * 0.5) % 1;
          const radius = 22 + phase * (maxRadius * 0.65);
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(10, 10, 10, ${(1 - phase) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Radial curved lanes converging to center
        for (let l = 0; l < lanes; l++) {
          const baseAngle = (l / lanes) * Math.PI * 2 + 0.25;
          const sx = cx + Math.cos(baseAngle) * (maxRadius * 1.18);
          const sy = cy + Math.sin(baseAngle) * (maxRadius * 1.18);
          const perpAngle = baseAngle + Math.PI / 2;
          const ctrlX =
            cx +
            Math.cos(baseAngle) * (maxRadius * 0.58) +
            Math.cos(perpAngle) * 26 * (l % 2 === 0 ? 1 : -1);
          const ctrlY =
            cy +
            Math.sin(baseAngle) * (maxRadius * 0.58) +
            Math.sin(perpAngle) * 26 * (l % 2 === 0 ? 1 : -1);

          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(ctrlX, ctrlY, cx, cy);
          ctx.strokeStyle = "#E4E4E4";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Streaming particles along curved paths
        for (const p of syncParticles) {
          if (animateStep) {
            p.progress += p.speed;
            if (p.progress >= 1) {
              p.progress = 0;
            }
          }

          const baseAngle = (p.lane / lanes) * Math.PI * 2 + 0.25;
          const sx = cx + Math.cos(baseAngle) * (maxRadius * 1.18);
          const sy = cy + Math.sin(baseAngle) * (maxRadius * 1.18);
          const perpAngle = baseAngle + Math.PI / 2;
          const ctrlX =
            cx +
            Math.cos(baseAngle) * (maxRadius * 0.58) +
            Math.cos(perpAngle) * 26 * (p.lane % 2 === 0 ? 1 : -1);
          const ctrlY =
            cy +
            Math.sin(baseAngle) * (maxRadius * 0.58) +
            Math.sin(perpAngle) * 26 * (p.lane % 2 === 0 ? 1 : -1);

          const t = p.progress;
          const inv = 1 - t;
          const px = inv * inv * sx + 2 * inv * t * ctrlX + t * t * cx;
          const py = inv * inv * sy + 2 * inv * t * ctrlY + t * t * cy;

          const alpha = Math.sin(t * Math.PI) * 0.85;

          const tailT = Math.max(0, t - 0.045);
          const tailInv = 1 - tailT;
          const tx =
            tailInv * tailInv * sx +
            2 * tailInv * tailT * ctrlX +
            tailT * tailT * cx;
          const ty =
            tailInv * tailInv * sy +
            2 * tailInv * tailT * ctrlY +
            tailT * tailT * cy;

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(10, 10, 10, ${alpha * 0.45})`;
          ctx.lineWidth = p.size * 0.85;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(10, 10, 10, ${alpha})`;
          ctx.fill();
        }
      } else if (currentMode === "automation") {
        if (animateStep) {
          sweepAngle = (sweepAngle + 0.022) % (Math.PI * 2);
        }

        // Crosshairs
        ctx.strokeStyle = "#EAEAEA";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - maxRadius * 1.05, cy);
        ctx.lineTo(cx + maxRadius * 1.05, cy);
        ctx.moveTo(cx, cy - maxRadius * 1.05);
        ctx.lineTo(cx, cy + maxRadius * 1.05);
        ctx.stroke();

        // Concentric radar rings
        const ringRatios = [0.28, 0.52, 0.76, 1.0];
        ringRatios.forEach((ratio, idx) => {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, maxRadius * ratio, 0, Math.PI * 2);
          if (idx % 2 === 1) {
            ctx.setLineDash([4, 5]);
          }
          ctx.strokeStyle = idx % 2 === 1 ? "#D4D4D4" : "#E5E5E5";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        });

        // Trailing monochrome sweep sector
        const sectorSpan = 0.75;
        const steps = 12;
        for (let s = 0; s < steps; s++) {
          const a0 = sweepAngle - ((s + 1) / steps) * sectorSpan;
          const a1 = sweepAngle - (s / steps) * sectorSpan;
          const alpha = ((steps - s) / steps) * 0.08;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, maxRadius, a0, a1);
          ctx.closePath();
          ctx.fillStyle = `rgba(10, 10, 10, ${alpha})`;
          ctx.fill();
        }

        // Crisp leading ray
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(sweepAngle) * maxRadius,
          cy + Math.sin(sweepAngle) * maxRadius
        );
        ctx.strokeStyle = "rgba(10, 10, 10, 0.55)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Target coordinate nodes
        for (const target of radarTargets) {
          let diff = sweepAngle - target.angle;
          while (diff < 0) diff += Math.PI * 2;
          if (diff < 0.08 && animateStep) {
            target.pulseStrength = 1;
          } else if (animateStep) {
            target.pulseStrength *= 0.965;
          }

          const nx = cx + Math.cos(target.angle) * (maxRadius * target.radiusRatio);
          const ny = cy + Math.sin(target.angle) * (maxRadius * target.radiusRatio);

          if (target.pulseStrength > 0.05) {
            ctx.beginPath();
            ctx.arc(
              nx,
              ny,
              4 + (1 - target.pulseStrength) * 14,
              0,
              Math.PI * 2
            );
            ctx.strokeStyle = `rgba(10, 10, 10, ${target.pulseStrength * 0.4})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(nx, ny, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(10, 10, 10, ${0.28 + target.pulseStrength * 0.72})`;
          ctx.fill();
        }
      } else {
        // Control: 3 tilted perspective orbital ellipses with depth-sorted nodes
        const orbits = [
          { rx: maxRadius * 1.02, ry: maxRadius * 0.36, tilt: -0.32 },
          { rx: maxRadius * 0.96, ry: maxRadius * 0.42, tilt: 0.48 },
          { rx: maxRadius * 0.78, ry: maxRadius * 0.34, tilt: 1.24 },
        ];

        for (const orbit of orbits) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(orbit.tilt);
          ctx.beginPath();
          ctx.ellipse(0, 0, orbit.rx, orbit.ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "#E4E4E4";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }

        const projectedNodes: {
          x: number;
          y: number;
          depth: number;
        }[] = [];

        for (const node of orbitalNodes) {
          if (animateStep) {
            node.angle += node.speed;
          }
          const orbit = orbits[node.orbitIndex];
          const lx = Math.cos(node.angle) * orbit.rx;
          const ly = Math.sin(node.angle) * orbit.ry;
          const cosT = Math.cos(orbit.tilt);
          const sinT = Math.sin(orbit.tilt);
          const wx = cx + lx * cosT - ly * sinT;
          const wy = cy + lx * sinT + ly * cosT;
          const depth = (Math.sin(node.angle) + 1) * 0.5;
          projectedNodes.push({ x: wx, y: wy, depth });
        }

        // Hairline links from active foreground nodes to central Matra core
        for (let i = 0; i < projectedNodes.length; i++) {
          const item = projectedNodes[i];
          if (item.depth > 0.78 && i % 3 === 0) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(item.x, item.y);
            ctx.strokeStyle = `rgba(10, 10, 10, ${(item.depth - 0.72) * 0.55})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Draw back-to-front
        projectedNodes.sort((a, b) => a.depth - b.depth);
        for (const item of projectedNodes) {
          const r = 1.5 + item.depth * 1.8;
          const alpha = 0.18 + item.depth * 0.74;
          ctx.beginPath();
          ctx.arc(item.x, item.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(10, 10, 10, ${alpha})`;
          ctx.fill();
        }
      }

      drawMatraCore(ctx, cx, cy);
    };

    const tick = () => {
      if (isVisibleRef.current) {
        renderFrame(true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    if (shouldReduceMotion) {
      renderFrame(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className="relative h-[300px] w-full overflow-hidden bg-[#FAFAFA] sm:h-[360px] lg:h-full lg:min-h-[400px] 2xl:min-h-[480px]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />

      <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-md border border-[#EAEAEA] bg-white/90 px-2.5 py-1 font-mono text-[10px] text-[#525252] backdrop-blur-xs">
        <motion.span
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]"
          aria-hidden="true"
        />
        <span>{caption}</span>
      </div>
    </div>
  );
}
