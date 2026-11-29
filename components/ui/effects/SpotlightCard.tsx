"use client";

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Card that casts a soft spotlight following the cursor.
 * Position is written straight to CSS custom properties to avoid re-renders.
 */
export default function SpotlightCard({
  children,
  className = "",
  color = "rgba(16, 185, 129, 0.18)",
  size = 320,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className={cn("relative overflow-hidden", className)}
      style={{ "--spot-size": `${size}px`, "--spot-color": color } as CSSProperties}
    >
      <span
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          "bg-[radial-gradient(var(--spot-size)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_70%)]",
          active ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
