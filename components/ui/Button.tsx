"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn, scrollToAnchor } from "@/lib/utils";

const variants = {
  primary:
    "bg-linear-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40",
  outline:
    "border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-400",
  ghost: "text-neutral-300 hover:text-white hover:bg-white/5",
} as const;

const isSameTab = (href: string) =>
  href.startsWith("#") ||
  href.startsWith("/") ||
  href.startsWith("mailto:") ||
  href.startsWith("tel:");

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  href?: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  target?: string;
  rel?: string;
  download?: string | boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
  onClick,
  target,
  rel,
  download,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const baseClass = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300",
    variants[variant],
    className,
  );

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (href?.startsWith("#") && scrollToAnchor(href)) {
      event.preventDefault();
    }
    onClick?.(event);
  };

  if (href) {
    // Only external destinations open a new tab unless the caller says otherwise.
    const external = !isSameTab(href);
    return (
      <motion.a
        className={baseClass}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleClick}
        href={href}
        target={target ?? (external ? "_blank" : undefined)}
        rel={rel ?? (external ? "noopener noreferrer" : undefined)}
        download={download}
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={baseClass}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
