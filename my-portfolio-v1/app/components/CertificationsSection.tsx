"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getCertifications } from "../data/certifications";
import type { Certification } from "../data/certifications";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass, staggerContainer, staggerItem } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

function statusStyles(
  status: NonNullable<Certification["status"]>,
  accent: "cyan" | "violet",
) {
  switch (status) {
    case "active":
      return "border-emerald-500/35 bg-emerald-500/10 text-emerald-200";
    case "expired":
      return "border-white/15 bg-white/[0.06] text-zinc-400";
    case "in_progress":
      return accent === "cyan"
        ? "border-amber-500/35 bg-amber-500/10 text-amber-200"
        : "border-violet-400/35 bg-violet-500/10 text-violet-200";
    default:
      return "border-white/15 bg-white/[0.06] text-zinc-400";
  }
}

function statusLabel(status: NonNullable<Certification["status"]>) {
  switch (status) {
    case "active":
      return "Active";
    case "expired":
      return "Expired";
    case "in_progress":
      return "In progress";
    default:
      return "";
  }
}

function CredentialCta({
  cert,
  accent,
}: {
  cert: Certification;
  accent: "cyan" | "violet";
}) {
  const label = cert.credentialLabel ?? "View Credential";
  const href = cert.credentialLink;
  if (!href) return null;

  const className = `inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition ${
    accent === "cyan"
      ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/55 hover:bg-cyan-500/15"
      : "border-violet-500/35 bg-violet-500/10 text-violet-200 hover:border-violet-400/55 hover:bg-violet-500/15"
  }`;

  const isExternal =
    href.startsWith("http://") || href.startsWith("https://");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

function CertificationCard({
  cert,
  accent,
}: {
  cert: Certification;
  accent: "cyan" | "violet";
}) {
  const glow =
    accent === "cyan"
      ? "hover:border-cyan-500/25 hover:shadow-[0_24px_60px_-28px_rgba(34,211,238,0.2)]"
      : "hover:border-violet-500/25 hover:shadow-[0_24px_60px_-28px_rgba(139,92,246,0.2)]";

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -4, scale: 1.008, rotateZ: -0.25 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={`group flex flex-col gap-5 overflow-hidden rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-md transition-colors duration-300 sm:p-5 md:flex-row md:items-stretch md:gap-6 ${glow} ${cardDepthClass}`}
    >
      <div
        className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-950/90 md:aspect-auto md:h-auto md:w-[min(44%,280px)] md:min-w-[200px]`}
      >
        <Image
          src={cert.imagePath}
          alt={`${cert.title} — badge preview`}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 320px"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 md:opacity-0"
          aria-hidden
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-white md:text-xl">
              {cert.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400 md:text-[15px]">
              {cert.issuer}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            {cert.status ? (
              <span
                className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${statusStyles(cert.status, accent)}`}
              >
                {statusLabel(cert.status)}
              </span>
            ) : null}
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
              Issued {cert.issuedDate}
            </p>
          </div>
        </div>

        {cert.description ? (
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
            {cert.description}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {cert.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CredentialCta cert={cert} accent={accent} />
        </div>
      </div>
    </motion.article>
  );
}

export function CertificationsSection({ ctx }: { ctx: ModeContentContext }) {
  const list = getCertifications(ctx);
  const accent: "cyan" | "violet" =
    ctx.mode === null ? "cyan" : ctx.isProfessional ? "cyan" : "violet";

  return (
    <SectionReveal
      id="certifications"
      className="scroll-mt-28 py-16 md:py-24"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            Credentials
          </p>
          <h2
            id="certifications-heading"
            className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Certifications
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Badge art lives under the public certifications folder; the list is driven
            by the shared certifications data module. Preview links only — no raw
            certificate downloads here.
          </p>
        </div>

      <motion.div
        className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={staggerContainer}
      >
        {list.map((cert) => (
          <CertificationCard
            key={cert.id}
            cert={cert}
            accent={accent}
          />
        ))}
      </motion.div>
    </SectionReveal>
  );
}
