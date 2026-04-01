import type { ModeContentContext } from "../types/portfolio";

export type ProjectCardData = {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  outcome: string;
  /** If set, card shows a primary link button */
  detailHref?: string;
  detailLabel?: string;
};

function neutralProjects(): ProjectCardData[] {
  return [
    {
      id: "np-1",
      title: "Governed analytics dashboard (sample)",
      summary:
        "Executive-facing metrics with definitions locked down and refresh cadence that teams can trust.",
      skills: ["SQL", "Power BI", "Lineage notes"],
      outcome:
        "Placeholder outcome — swap for verified lift (time saved, error rate, adoption).",
    },
    {
      id: "np-2",
      title: "Privacy review packet (sample)",
      summary:
        "A structured packet for product launches: purposes, data categories, and residual risks.",
      skills: ["DPIA", "Stakeholder comms", "Checklists"],
      outcome:
        "Placeholder — describe review cycle time or issues caught pre-release.",
    },
  ];
}

function professionalProjects(): ProjectCardData[] {
  return [
    {
      id: "pp-1",
      title: "Metric catalog & executive scorecards",
      summary:
        "Standardized definitions across domains; reduced conflicting KPIs in steering reviews.",
      skills: ["SQL", "dbt", "Power BI", "Stakeholder workshops"],
      outcome:
        "Cut rework on ad-hoc pulls; leadership aligned on three north-star measures for two quarters.",
      detailHref: "#contact",
      detailLabel: "View Work",
    },
    {
      id: "pp-2",
      title: "Privacy impact workflow for releases",
      summary:
        "Lightweight gate integrated with product milestones — evidence captured once, reused often.",
      skills: ["Governance", "Jira", "Policy mapping"],
      outcome:
        "Fewer late surprises in legal review; clearer ownership for DPIA inputs across squads.",
    },
    {
      id: "pp-3",
      title: "Reliability pass on nightly pipelines",
      summary:
        "Observability + backfills that made on-call quieter without hiding failures.",
      skills: ["Python", "Airflow", "Monitoring"],
      outcome:
        "Reduced incident noise and mean time to detect for two critical pipelines.",
      detailHref: "#contact",
      detailLabel: "View Details",
    },
  ];
}

function exploreProjects(): ProjectCardData[] {
  return [
    {
      id: "ep-1",
      title: "Notebook: the graph that lied politely",
      summary:
        "A weekend debug where the chart looked fine and the joins were not — documented for future me.",
      skills: ["SQL", "Jupyter", "Skepticism"],
      outcome:
        "Learned to snapshot assumptions first; saved hours on the next messy dataset.",
      detailHref: "#contact",
      detailLabel: "View Work",
    },
    {
      id: "ep-2",
      title: "Tiny PCB: power path, big feelings",
      summary:
        "Bring-up notes from a board that taught me to respect regulators and thermal reality.",
      skills: ["KiCad", "Bench tools", "Revision control"],
      outcome:
        "Fewer magic-smoke incidents; cleaner handoff notes for the next revision.",
    },
    {
      id: "ep-3",
      title: "Side quest: public README that admits uncertainty",
      summary:
        "Shipping a small tool with honest constraints — and the one test that mattered.",
      skills: ["TypeScript", "Testing", "Writing"],
      outcome:
        "Maintainers could reproduce results; issues became conversations, not fights.",
      detailHref: "#contact",
      detailLabel: "View Details",
    },
  ];
}

export function getProjectCards(ctx: ModeContentContext): ProjectCardData[] {
  if (ctx.mode === null) return neutralProjects();
  if (ctx.isProfessional) return professionalProjects();
  return exploreProjects();
}
