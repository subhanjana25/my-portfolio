/**
 * Shared Framer Motion presets — subtle, recruiter-friendly depth and scroll reveals.
 */

export const sectionReveal = {
  hidden: { opacity: 0.4, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

/** Parent for staggered card / row children */
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.065, delayChildren: 0.04 },
  },
} as const;

export const staggerItem = {
  hidden: { opacity: 0.38, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

/** Layered shadow for glass cards — static depth */
export const cardDepthClass =
  "shadow-[0_14px_44px_-14px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06),inset_0_1px_0_rgba(255,255,255,0.04)]";
