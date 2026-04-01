"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";
import { sectionReveal } from "./motionPresets";

type SectionRevealProps = {
  children: ReactNode;
  as?: "section" | "div";
} & Omit<
  HTMLMotionProps<"section">,
  | "children"
  | "initial"
  | "whileInView"
  | "variants"
  | "viewport"
  | "ref"
>;

/**
 * Full-width section scroll reveal: fade, rise, soft blur in; softens when leaving view.
 */
export function SectionReveal({
  children,
  className,
  id,
  as = "section",
  ...rest
}: SectionRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const El = as;
    const staticProps = rest as HTMLAttributes<HTMLElement>;
    return (
      <El id={id} className={className} {...staticProps}>
        {children}
      </El>
    );
  }

  if (as === "div") {
    return (
      <motion.div
        id={id}
        className={className}
        initial="hidden"
        whileInView="visible"
        variants={sectionReveal}
        viewport={{ once: false, amount: 0.08, margin: "0px 0px -8% 0px" }}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      variants={sectionReveal}
      viewport={{ once: false, amount: 0.08, margin: "0px 0px -8% 0px" }}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
