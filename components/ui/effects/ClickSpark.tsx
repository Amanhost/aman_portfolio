"use client";

import { useEffect, useRef } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";

interface ClickSparkProps {
  color?: string;
  count?: number;
  distance?: number;
  duration?: number;
}

interface Spark {
  x: number;
  y: number;
  angles: number[];
  start: number;
}

/**
 * Emits a short spark burst wherever the user clicks.
 * One shared canvas, and the rAF loop only runs while sparks are alive.
 */
export default function ClickSpark({
  color = "#10b981",
  count = 10,
  distance = 42,
  duration = 480,
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;

    let sparks: Spark[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const loop = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      sparks = sparks.filter((spark) => now - spark.start < duration);

      sparks.forEach((spark) => {
        const progress = (now - spark.start) / duration;
        const eased = easeOut(progress);
        const reach = distance * eased;

        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";

        spark.angles.forEach((angle) => {
          const x1 = spark.x + Math.cos(angle) * reach;
          const y1 = spark.y + Math.sin(angle) * reach;
          const x2 = spark.x + Math.cos(angle) * (reach + 8 * (1 - progress));
          const y2 = spark.y + Math.sin(angle) * (reach + 8 * (1 - progress));
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      });

      ctx.globalAlpha = 1;

      raf = sparks.length ? window.requestAnimationFrame(loop) : 0;
    };

    const onClick = (event: MouseEvent) => {
      const angles = Array.from(
        { length: count },
        (_, i) => (i / count) * Math.PI * 2 + Math.random() * 0.2,
      );
      sparks.push({ x: event.clientX, y: event.clientY, angles, start: performance.now() });
      if (!raf) raf = window.requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", onClick);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [color, count, distance, duration, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[95]"
      aria-hidden="true"
    />
  );
}
