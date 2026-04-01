"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { contactLinks } from "../data/contact";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass, staggerContainer, staggerItem } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

function invitationForMode(ctx: ModeContentContext): string {
  if (ctx.mode === null) return contactLinks.invitation;
  if (ctx.isProfessional) {
    return "If this portfolio resonates, I’d welcome a focused conversation on scope, impact, and fit.";
  }
  return "Curious about a side project, talk, or something slightly unconventional? I’m easy to find below.";
}

export function ContactSection({ ctx }: { ctx: ModeContentContext }) {
  const accent = ctx.mode === null ? "cyan" : ctx.isProfessional ? "cyan" : "violet";
  const ring =
    accent === "cyan"
      ? "border-cyan-500/30 hover:border-cyan-400/45 hover:bg-cyan-500/[0.08]"
      : "border-violet-500/30 hover:border-violet-400/45 hover:bg-violet-500/[0.08]";

  const showResume =
    contactLinks.resumeHref != null && contactLinks.resumeHref.length > 0;

  return (
    <SectionReveal
      id="contact"
      className="scroll-mt-28 py-16 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div
        className={`mx-auto max-w-3xl rounded-2xl border border-white/10 bg-black/45 p-6 backdrop-blur-md sm:p-8 md:p-10 ${cardDepthClass}`}
      >
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            {contactLinks.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 md:text-base">
            {invitationForMode(ctx)}
          </p>

          <motion.ul
            className="mt-8 flex flex-col gap-3 sm:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={staggerContainer}
          >
            <ContactRow
              href={`mailto:${contactLinks.email}`}
              label="Email"
              value={contactLinks.email}
              accent={accent}
            />
            <ContactRow
              href={contactLinks.linkedinUrl}
              label="LinkedIn"
              value={contactLinks.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "")}
              external
              accent={accent}
            />
            <ContactRow
              href={contactLinks.githubUrl}
              label="GitHub"
              value={contactLinks.githubUrl.replace(/^https?:\/\/(www\.)?/, "")}
              external
              accent={accent}
            />
          </motion.ul>

          {showResume ? (
            <motion.div
              className="mt-8 border-t border-white/10 pt-8"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={contactLinks.resumeHref!}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-semibold tracking-wide transition ${ring}`}
              >
                {contactLinks.resumeLabel ?? "View resume"}
              </Link>
            </motion.div>
          ) : null}
        </div>
    </SectionReveal>
  );
}

function ContactRow({
  href,
  label,
  value,
  external,
  accent,
}: {
  href: string;
  label: string;
  value: string;
  external?: boolean;
  accent: "cyan" | "violet";
}) {
  const glow =
    accent === "cyan"
      ? "hover:border-cyan-500/25 hover:shadow-[0_0_24px_rgba(34,211,238,0.15)]"
      : "hover:border-violet-500/25 hover:shadow-[0_0_24px_rgba(139,92,246,0.14)]";

  const inner = (
    <>
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
        {label}
      </span>
      <span className="mt-1 block text-sm font-medium text-zinc-200 transition group-hover:text-white md:text-base">
        {value}
      </span>
    </>
  );

  const className = `group block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors duration-200 ${glow}`;

  if (external) {
    return (
      <motion.li variants={staggerItem}>
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className={className}
        >
          {inner}
        </motion.a>
      </motion.li>
    );
  }

  return (
    <motion.li variants={staggerItem}>
      <motion.a
        href={href}
        whileHover={{ x: 4, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={className}
      >
        {inner}
      </motion.a>
    </motion.li>
  );
}
