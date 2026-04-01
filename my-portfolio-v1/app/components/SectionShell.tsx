"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionShellProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Shared glass panel for main sections — hover lift only; scroll motion lives in ScrollReveal.
 */
export function SectionShell({
  title,
  eyebrow,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_30px_rgba(255,255,255,0.03)] backdrop-blur-md md:p-8 ${className}`}
    >
      {eyebrow ? (
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-2xl font-semibold tracking-tight ${eyebrow ? "mt-3" : ""}`}>
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-zinc-400 md:text-base">
        {children}
      </div>
    </motion.div>
  );
}
