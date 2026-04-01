"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const hiddenState = {
  opacity: 0.36,
  y: 28,
  filter: "blur(8px)",
};

const visibleState = {
  opacity: 1,
  y: 0,
  filter: "blur(0px)",
};

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger when mapping multiple siblings */
  delay?: number;
  /** Lower = triggers earlier while scrolling */
  viewportAmount?: number | "some" | "all";
};

/**
 * Scroll-driven reveal: fade in, move up, de-blur on enter; softens when leaving view.
 * `viewport.once: false` so leaving the viewport animates back toward `hiddenState`.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  viewportAmount = 0.18,
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{
        once: false,
        amount: viewportAmount,
        margin: "0px 0px -8% 0px",
      }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
