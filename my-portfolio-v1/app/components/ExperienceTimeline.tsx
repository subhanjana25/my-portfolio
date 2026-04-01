"use client";

import { motion } from "framer-motion";
import {
  getExperienceTimelineItems,
  type ExperienceTimelineItem,
} from "../data/experienceTimeline";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass, staggerContainer, staggerItem } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

function TimelineNode({ accent }: { accent: "cyan" | "violet" }) {
  const ring =
    accent === "cyan"
      ? "border-cyan-400/50 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
      : "border-violet-400/50 shadow-[0_0_18px_rgba(139,92,246,0.3)]";
  return (
    <div
      className={`absolute left-0 top-1 z-[1] flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-black md:top-1.5 md:h-3.5 md:w-3.5 ${ring}`}
      aria-hidden
    />
  );
}

function TimelineCard({
  item,
  accent,
}: {
  item: ExperienceTimelineItem;
  accent: "cyan" | "violet";
}) {
  const borderGlow =
    accent === "cyan"
      ? "hover:border-cyan-500/25 hover:shadow-[0_0_32px_rgba(34,211,238,0.08)]"
      : "hover:border-violet-500/25 hover:shadow-[0_0_32px_rgba(139,92,246,0.08)]";

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -3, scale: 1.005 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className={`relative pb-12 pl-10 md:pb-14 md:pl-12 ${borderGlow} transition-colors duration-300 last:pb-0`}
    >
      <TimelineNode accent={accent} />

      <div
        className={`rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md md:p-6 ${borderGlow} ${cardDepthClass}`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
              {item.role}
            </h3>
            <p className="mt-1 text-sm text-zinc-400 md:text-[15px]">
              {item.organization}
            </p>
          </div>
          <p
            className={`shrink-0 text-xs font-medium uppercase tracking-[0.2em] ${
              accent === "cyan" ? "text-cyan-400/90" : "text-violet-300/90"
            }`}
          >
            {item.dateRange}
          </p>
        </div>

        <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-zinc-400 md:text-base">
          {item.bullets.map((b, bi) => (
            <li key={`${item.id}-b-${bi}`} className="flex gap-2">
              <span
                className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                  accent === "cyan" ? "bg-cyan-400/70" : "bg-violet-400/70"
                }`}
                aria-hidden
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {item.tags.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export function ExperienceTimeline({ ctx }: { ctx: ModeContentContext }) {
  const items = getExperienceTimelineItems(ctx);
  const accent: "cyan" | "violet" = ctx.isProfessional ? "cyan" : "violet";
  const lineFrom = ctx.isProfessional
    ? "from-cyan-500/45"
    : "from-violet-500/45";
  const lineVia = "via-white/15";
  const lineTo = ctx.isProfessional
    ? "to-cyan-500/20"
    : "to-violet-500/25";

  return (
    <SectionReveal
      id="experience"
      className="scroll-mt-28 py-16 md:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            Career
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Experience timeline
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500 md:text-base">
            {ctx.mode === null
              ? "Placeholder roles below — replace with your history. Choosing Professional or Explore Me adjusts tone, not the layout."
              : ctx.isProfessional
                ? "Outcome-first snapshots: scope, partners, and evidence you can defend in an interview."
                : "Same path, more voice: what pulled you in, what stuck, and what you would revisit."}
          </p>
        </div>

      <div className="relative mx-auto mt-12 max-w-3xl">
        <div
          className={`pointer-events-none absolute bottom-4 left-[5px] top-2 w-px bg-gradient-to-b ${lineFrom} ${lineVia} ${lineTo} md:left-[7px]`}
          aria-hidden
        />

        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          variants={staggerContainer}
        >
          {items.map((item) => (
            <TimelineCard
              key={item.id}
              item={item}
              accent={ctx.mode === null ? "cyan" : accent}
            />
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
