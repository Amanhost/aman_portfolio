"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Id of the heading that names this section, for assistive tech. */
  labelledBy?: string;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
  labelledBy,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-24 bg-brand-bg overflow-hidden", className)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">{children}</div>
    </motion.section>
  );
}
