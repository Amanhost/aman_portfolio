"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/** Framer Motion honours the visitor's reduced-motion preference everywhere. */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
