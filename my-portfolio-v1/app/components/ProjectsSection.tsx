"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getProjectCards } from "../data/projectsGrid";
import type { ProjectCardData } from "../data/projectsGrid";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass, staggerContainer, staggerItem } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

function ProjectCard({
  project,
  accent,
}: {
  project: ProjectCardData;
  accent: "cyan" | "violet";
}) {
  const glow =
    accent === "cyan"
      ? "hover:border-cyan-500/25 hover:shadow-[0_24px_60px_-28px_rgba(34,211,238,0.28)]"
      : "hover:border-violet-500/25 hover:shadow-[0_24px_60px_-28px_rgba(139,92,246,0.26)]";

  const label = project.detailLabel ?? "View Details";

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -5, scale: 1.012, rotateZ: 0.35 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={`flex h-full flex-col rounded-2xl border border-white/10 bg-black/45 p-6 backdrop-blur-md transition-colors duration-300 ${glow} ${cardDepthClass}`}
    >
      <h3 className="text-lg font-semibold leading-snug tracking-tight text-white md:text-xl">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
        {project.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.skills.map((s) => (
          <span
            key={s}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400"
          >
            {s}
          </span>
        ))}
      </div>

      <div
        className={`mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 ${
          accent === "cyan"
            ? "shadow-[inset_0_1px_0_rgba(34,211,238,0.12)]"
            : "shadow-[inset_0_1px_0_rgba(139,92,246,0.12)]"
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Outcome / impact
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{project.outcome}</p>
      </div>

      {project.detailHref ? (
        <div className="mt-6">
          <Link
            href={project.detailHref}
            className={`inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition ${
              accent === "cyan"
                ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/55 hover:bg-cyan-500/15"
                : "border-violet-500/35 bg-violet-500/10 text-violet-200 hover:border-violet-400/55 hover:bg-violet-500/15"
            }`}
          >
            {label}
          </Link>
        </div>
      ) : null}
    </motion.article>
  );
}

export function ProjectsSection({ ctx }: { ctx: ModeContentContext }) {
  const projects = getProjectCards(ctx);
  const accent: "cyan" | "violet" =
    ctx.mode === null ? "cyan" : ctx.isProfessional ? "cyan" : "violet";

  return (
    <SectionReveal
      id="projects"
      className="scroll-mt-28 py-16 md:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            Selected work
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Projects
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500 md:text-base">
            {ctx.mode === null
              ? "Sample cards below — replace with your case studies. Professional and Explore Me swap tone, not layout."
              : ctx.isProfessional
                ? "Outcome-first snapshots: tools, scope, and impact you can defend in a screen share."
                : "Same grid, more voice: what you tried, what broke, and what you kept."}
          </p>
        </div>

      <motion.div
        className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
        variants={staggerContainer}
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            accent={accent}
          />
        ))}
      </motion.div>
    </SectionReveal>
  );
}
