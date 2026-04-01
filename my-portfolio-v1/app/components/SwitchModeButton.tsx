"use client";

import { motion } from "framer-motion";

type SwitchModeButtonProps = {
  onSwitchMode: () => void;
};

/**
 * Compact control to return to the Professional / Explore Me entry modal.
 * Parent should render only when a mode is active.
 */
export function SwitchModeButton({ onSwitchMode }: SwitchModeButtonProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={onSwitchMode}
      aria-label="Switch portfolio mode — return to Professional or Explore Me"
      className="fixed right-14 top-3.5 z-[45] rounded-lg border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-200 shadow-[0_0_20px_rgba(34,211,238,0.08)] backdrop-blur-md transition hover:border-cyan-500/40 hover:bg-white/10 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.15)] sm:right-6 sm:top-4 sm:px-3 sm:text-xs lg:right-8"
    >
      Switch Mode
    </motion.button>
  );
}
