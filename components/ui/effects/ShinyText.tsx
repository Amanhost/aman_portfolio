import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  disabled?: boolean;
}

/**
 * Metallic sheen that sweeps across the text via a masked gradient.
 */
export default function ShinyText({
  children,
  className = "",
  speed = 4,
  disabled = false,
}: ShinyTextProps) {
  return (
    <span
      className={cn("shiny-text", disabled && "shiny-text--off", className)}
      style={{ "--shiny-duration": `${speed}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}
