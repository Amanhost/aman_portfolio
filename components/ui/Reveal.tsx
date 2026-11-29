"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const tags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section,
  span: motion.span,
} as const;

type Tag = keyof typeof tags;

interface RevealProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
}

/** Fades and lifts its content in the first time it scrolls into view. */
export default function Reveal({ children, as = "div", className, delay = 0, y = 24, id }: RevealProps) {
  const Component = tags[as];
  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Component>
  );
}

const groupVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

interface StaggerProps {
  children: ReactNode;
  as?: "div" | "ul" | "ol";
  className?: string;
  stagger?: number;
}

const groupTags = { div: motion.div, ul: motion.ul, ol: motion.ol } as const;

/** Reveals its `StaggerItem` children one after another. */
export function Stagger({ children, as = "div", className, stagger = 0.08 }: StaggerProps) {
  const Component = groupTags[as];
  return (
    <Component
      className={className}
      variants={groupVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className,
}: {
  children: ReactNode;
  as?: "div" | "li" | "article";
  className?: string;
}) {
  const Component = tags[as];
  return (
    <Component className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}
