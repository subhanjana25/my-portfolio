import type { ModeContentContext } from "../types/portfolio";

/**
 * Public asset paths (files live under `public/certifications/`).
 * Swap filenames for your real badge PNG/SVG/JPG exports.
 */
export type CertificationStatus = "active" | "expired" | "in_progress";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  /** Path from site root, e.g. `/certifications/badge.png` */
  imagePath: string;
  tags: string[];
  /** Issuer badge page, Credly, etc. — preview links only */
  credentialLink?: string;
  credentialLabel?: string;
  status?: CertificationStatus;
  /** Optional short blurb under the title */
  description?: string;
  /**
   * Which modes list this row. Omit = visible in every mode.
   */
  modes?: Array<"neutral" | "professional" | "explore">;
};

/**
 * Single catalog — the Certifications section maps over `getCertifications(ctx)`.
 */
export const certifications: Certification[] = [
  {
    id: "neutral-1",
    title: "Sample certification title",
    issuer: "Issuer · Program",
    issuedDate: "Year",
    imagePath: "/certifications/placeholder-neutral.svg",
    tags: ["Privacy", "Governance"],
    status: "active",
    description:
      "Replace this row — add your badge file to `public/certifications/` and point `imagePath` at it.",
    modes: ["neutral"],
  },
  {
    id: "neutral-2",
    title: "Another credential (placeholder)",
    issuer: "Organization",
    issuedDate: "Year — Year",
    imagePath: "/certifications/placeholder-neutral.svg",
    tags: ["Analytics", "Cloud"],
    status: "expired",
    description:
      "Expired or legacy items still deserve a clear status chip for scanning.",
    modes: ["neutral"],
  },
  {
    id: "pro-cipp",
    title: "Certified Information Privacy Professional (example)",
    issuer: "IAPP",
    issuedDate: "2024",
    imagePath: "/certifications/placeholder-privacy.svg",
    tags: ["Privacy", "Risk", "Policy"],
    status: "active",
    description:
      "Privacy program operations and cross-border considerations relevant to product analytics.",
    credentialLink: "https://iapp.org",
    credentialLabel: "View Credential",
    modes: ["professional", "explore"],
  },
  {
    id: "pro-cloud",
    title: "Cloud data fundamentals (example)",
    issuer: "Major cloud provider · Associate track",
    issuedDate: "2023",
    imagePath: "/certifications/placeholder-cloud.svg",
    tags: ["Cloud", "IAM", "Data"],
    status: "active",
    description:
      "Hands-on services for storage, identity, and observability in governed pipelines.",
    credentialLink: "#contact",
    credentialLabel: "View Preview",
    modes: ["professional"],
  },
  {
    id: "pro-legacy",
    title: "Legacy analytics specialist (example)",
    issuer: "Vendor certification program",
    issuedDate: "2019 — 2022",
    imagePath: "/certifications/placeholder-analytics.svg",
    tags: ["SQL", "Reporting"],
    status: "expired",
    description:
      "Earlier-era stack certification; kept for historical context and migration stories.",
    modes: ["professional"],
  },
  {
    id: "exp-course",
    title: "Something in motion (example)",
    issuer: "Self-paced program",
    issuedDate: "In progress",
    imagePath: "/certifications/placeholder-cloud.svg",
    tags: ["Statistics", "Writing"],
    status: "in_progress",
    description:
      "A slower course on measurement theory — certificate pending; link can point to syllabus preview.",
    credentialLink: "#contact",
    credentialLabel: "View Preview",
    modes: ["explore"],
  },
  {
    id: "exp-lab",
    title: "Weekend electronics safety reflex (example)",
    issuer: "Community lab / workshop",
    issuedDate: "2018",
    imagePath: "/certifications/placeholder-analytics.svg",
    tags: ["Hardware", "Safety"],
    status: "expired",
    description:
      "Less a credential, more a story — still documented with a badge scan for consistency.",
    modes: ["explore"],
  },
];

function modeKey(
  ctx: ModeContentContext,
): "neutral" | "professional" | "explore" {
  if (ctx.mode === null) return "neutral";
  return ctx.isProfessional ? "professional" : "explore";
}

export function getCertifications(ctx: ModeContentContext): Certification[] {
  const key = modeKey(ctx);
  return certifications.filter((c) => {
    if (!c.modes?.length) return true;
    return c.modes.includes(key);
  });
}
