import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  name: string;
  Icon?: IconType;
  size?: "sm" | "md";
  className?: string;
}

/** Technology pill with an optional brand icon; glows softly on hover. */
export default function TechBadge({ name, Icon, size = "sm", className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] font-medium text-emerald-200/90",
        "transition-[border-color,background-color,box-shadow] duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:shadow-[0_0_18px_-4px_rgba(16,185,129,0.55)]",
        size === "sm" ? "px-2.5 py-1 text-[0.72rem]" : "px-3.5 py-1.5 text-sm",
        className,
      )}
    >
      {Icon && <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />}
      {name}
    </span>
  );
}
