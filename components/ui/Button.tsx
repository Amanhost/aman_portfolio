"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn, scrollToAnchor } from "@/lib/utils";

const MotionLink = motion.create(Link);

const variants = {
  primary:
    "bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-[length:200%_100%] bg-left hover:bg-right text-ink-950 font-semibold shadow-[0_10px_30px_-10px_rgba(16,185,129,0.65)] hover:shadow-[0_14px_40px_-10px_rgba(34,211,238,0.6)]",
  secondary:
    "surface text-fg hover:border-emerald-400/40 hover:text-white hover:bg-white/[0.04]",
  outline:
    "border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-400",
  ghost: "text-fg-muted hover:text-white hover:bg-white/5",
} as const;

const sizes = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-2xl",
} as const;

const isInternal = (href: string) => href.startsWith("/") && !href.startsWith("//");
const isSameTab = (href: string) =>
  isInternal(href) || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:");

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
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

const hover = { y: -2 };
const tap = { scale: 0.97 };

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  onClick,
  target,
  rel,
  download,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group/button relative inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap",
    "transition-[background-position,box-shadow,border-color,color,background-color] duration-500 ease-out",
    "disabled:pointer-events-none disabled:opacity-60",
    sizes[size],
    variants[variant],
    className,
  );

  if (href && isInternal(href) && !download) {
    return (
      <MotionLink href={href} className={classes} whileHover={hover} whileTap={tap} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </MotionLink>
    );
  }

  if (href) {
    const external = !isSameTab(href);
    const handleClick = (event: MouseEvent<HTMLElement>) => {
      if (href.startsWith("#") && scrollToAnchor(href)) event.preventDefault();
      onClick?.(event);
    };
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={hover}
        whileTap={tap}
        onClick={handleClick}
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
      type={type}
      className={classes}
      whileHover={disabled ? undefined : hover}
      whileTap={disabled ? undefined : tap}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
