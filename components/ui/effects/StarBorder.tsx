import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StarBorderProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  radius?: string;
}

/**
 * Wraps content in a rounded frame with a gradient light orbiting the border.
 */
export default function StarBorder({
  children,
  className = "",
  speed = 5,
  radius = "9999px",
}: StarBorderProps) {
  return (
    <span
      className={cn("star-border", className)}
      style={{ "--star-duration": `${speed}s`, "--star-radius": radius } as CSSProperties}
    >
      <span className="star-border__glow" aria-hidden="true" />
      <span className="star-border__inner">{children}</span>
    </span>
  );
}
