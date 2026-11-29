import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TooltipProps {
  label: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom";
  className?: string;
}

/**
 * CSS-only tooltip shown on hover and keyboard focus. The label is decorative;
 * the trigger must carry its own accessible name.
 */
export default function Tooltip({ label, children, side = "top", className }: TooltipProps) {
  return (
    <span className={cn("group/tooltip relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 z-30 w-max max-w-56 -translate-x-1/2 rounded-lg border border-white/10 bg-ink-800/95 px-3 py-1.5 text-xs text-fg shadow-xl backdrop-blur-md",
          "opacity-0 transition-[opacity,translate] duration-200 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
          side === "top"
            ? "bottom-full mb-2 translate-y-1 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:translate-y-0"
            : "top-full mt-2 -translate-y-1 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:translate-y-0",
        )}
      >
        {label}
      </span>
    </span>
  );
}
