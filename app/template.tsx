"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";

let hasMounted = false;

/**
 * Re-mounts on every navigation, giving each route a short entrance transition.
 * The first render is left static so server HTML is visible before hydration.
 */
export default function Template({ children }: { children: ReactNode }) {
  const animate = hasMounted;

  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
