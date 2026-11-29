"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import useMediaQuery from "@/hooks/useMediaQuery";
import useReducedMotion from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagnetProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Pulls its child toward the cursor while hovered, then springs back.
 * Skipped on coarse pointers so touch users aren't affected.
 */
export default function Magnet({ children, strength = 0.35, className = "" }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });

  const enabled = !reduced && isFinePointer;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={enabled ? { x, y } : undefined}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
