"use client";

import { motion, type Variants } from "framer-motion";
import useReducedMotion from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  by?: "chars" | "words";
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

const unitVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Staggered character or word reveal that fires when it scrolls into view.
 */
export default function SplitText({
  text,
  by = "chars",
  className = "",
  delay = 0,
  stagger = 0.03,
  once = true,
}: SplitTextProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const units = by === "words" ? text.split(" ") : Array.from(text);

  return (
    <motion.span
      className={cn("inline-block", className)}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.4 }}
    >
      <span className="sr-only">{text}</span>
      {units.map((unit, index) => (
        <motion.span
          key={`${unit}-${index}`}
          variants={unitVariants}
          className="inline-block whitespace-pre"
          aria-hidden="true"
        >
          {unit === " " ? "\u00A0" : unit}
          {by === "words" && index < units.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
