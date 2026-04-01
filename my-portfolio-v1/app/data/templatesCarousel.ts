import type { ModeContentContext } from "../types/portfolio";

export type TemplateWorkItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  /** Optional future image URL; thumbnails fall back to gradient placeholders */
  imageSrc?: string;
};

function neutralSamples(): TemplateWorkItem[] {
  return [
    {
      id: "n-1",
      title: "Privacy checklist one-pager",
      description:
        "A compact pre-release checklist for DPIA inputs and data minimization notes.",
      category: "Governance",
    },
    {
      id: "n-2",
      title: "SQL validation snippets",
      description:
        "Reusable patterns for row-level checks and anomaly flags on staging data.",
      category: "Analytics",
    },
    {
      id: "n-3",
      title: "Executive metrics deck (shell)",
      description:
        "Slide scaffolding with definition blocks so metrics cannot drift quietly.",
      category: "Storytelling",
    },
    {
      id: "n-4",
      title: "PCB bring-up notes",
      description:
        "Template for test points, revision history, and failure modes worth logging.",
      category: "Hardware",
    },
  ];
}

function professionalSamples(): TemplateWorkItem[] {
  return [
    {
      id: "p-1",
      title: "DPIA appendix — data map",
      description:
        "Structured tables for sources, purposes, and lawful basis — ready for review cycles.",
      category: "Privacy",
    },
    {
      id: "p-2",
      title: "Model validation log",
      description:
        "Versioned assumptions, drift checks, and sign-off fields for governance forums.",
      category: "ML / Analytics",
    },
    {
      id: "p-3",
      title: "Stakeholder one-pager",
      description:
        "Problem, decision, and evidence in one screen — built for steering meetings.",
      category: "Communication",
    },
    {
      id: "p-4",
      title: "Incident response excerpt",
      description:
        "Roles, timelines, and notification paths aligned to common enterprise playbooks.",
      category: "Risk",
    },
    {
      id: "p-5",
      title: "Reproducible notebook header",
      description:
        "Environment pins, data snapshots, and acceptance criteria for handoff-ready work.",
      category: "Engineering",
    },
  ];
}

function exploreSamples(): TemplateWorkItem[] {
  return [
    {
      id: "e-1",
      title: "Learning sprint board",
      description:
        "A playful weekly grid for experiments — what you tried, what surprised you.",
      category: "Personal",
    },
    {
      id: "e-2",
      title: "Notebook: messy first draft",
      description:
        "Permission to be wrong in public — questions, dead ends, and the one graph that survived.",
      category: "Story",
    },
    {
      id: "e-3",
      title: "Tiny hardware build log",
      description:
        "Photos + measurements + “why I picked this regulator” for future you.",
      category: "Making",
    },
    {
      id: "e-4",
      title: "Side project README kit",
      description:
        "README blocks for intent, constraints, and what you would do with another weekend.",
      category: "Open",
    },
  ];
}

export function getTemplateWorkItems(
  ctx: ModeContentContext,
): TemplateWorkItem[] {
  if (ctx.mode === null) return neutralSamples();
  if (ctx.isProfessional) return professionalSamples();
  return exploreSamples();
}
