import type { ModeContentContext } from "../types/portfolio";

export type ExperienceTimelineItem = {
  id: string;
  role: string;
  organization: string;
  dateRange: string;
  bullets: string[];
  tags: string[];
};

/**
 * Replace placeholder entries with your real roles. Mode selects tone, not duplicate sections.
 */
export function getExperienceTimelineItems(
  ctx: ModeContentContext,
): ExperienceTimelineItem[] {
  const { mode, isProfessional } = ctx;

  if (mode === null) {
    return [
      {
        id: "placeholder-1",
        role: "Your current or target title",
        organization: "Company · Team or practice",
        dateRange: "Year — Present",
        bullets: [
          "Swap this block for a metric-backed outcome (scope, tool, % or $).",
          "Second bullet: governance, delivery, or cross-functional win.",
          "Optional third: recognition, certification, or scale.",
        ],
        tags: ["Privacy", "Analytics", "Stakeholders"],
      },
      {
        id: "placeholder-2",
        role: "Earlier role or program",
        organization: "Organization · Context",
        dateRange: "Year — Year",
        bullets: [
          "Describe the problem space and your ownership clearly.",
          "Add evidence: latency, accuracy, adoption, audit result.",
        ],
        tags: ["SQL", "Reporting", "Documentation"],
      },
    ];
  }

  if (isProfessional) {
    return [
      {
        id: "pro-1",
        role: "Data & Privacy Analyst (example)",
        organization: "Enterprise analytics org · regulated industry",
        dateRange: "2023 — Present",
        bullets: [
          "Shipped governed datasets with documented lineage; cut ad-hoc request cycle time for partner teams.",
          "Partnered with legal on DPIA inputs; standardized retention and access reviews for two product lines.",
          "Built reproducible validation checks (SQL + dashboards) adopted by ops for quarterly compliance reporting.",
        ],
        tags: ["Governance", "SQL", "Power BI"],
      },
      {
        id: "pro-2",
        role: "Analytics / engineering contributor (example)",
        organization: "Cross-functional program · data platform",
        dateRange: "2021 — 2023",
        bullets: [
          "Owned ETL for high-volume pipelines; improved job reliability and observability for on-call rotations.",
          "Delivered executive scorecards with clear definitions — reduced metric confusion in steering forums.",
        ],
        tags: ["Python", "Airflow", "Metrics"],
      },
      {
        id: "pro-3",
        role: "Electronics / systems focus (example)",
        organization: "R&D or hardware-adjacent project",
        dateRange: "2019 — 2021",
        bullets: [
          "Translated requirements into testable subsystems; documented interfaces for handoff to firmware and QA.",
          "Reduced rework by tightening BOM and revision control for prototype builds.",
        ],
        tags: ["PCB", "Testing", "Documentation"],
      },
    ];
  }

  return [
    {
      id: "exp-1",
      role: "Same chapter, different lens (example)",
      organization: "Enterprise analytics org · regulated industry",
      dateRange: "2023 — Present",
      bullets: [
        "I stayed curious about why certain reports scared stakeholders — and redesigned them for clarity, not just accuracy.",
        "Learned to speak “legal time” and “engineering time” in the same room without losing nuance.",
        "Found joy in turning messy questions into something a new teammate could run without me.",
      ],
      tags: ["Storytelling", "Trust", "Mentoring"],
    },
    {
      id: "exp-2",
      role: "Building in public, quietly (example)",
      organization: "Cross-functional program · data platform",
      dateRange: "2021 — 2023",
      bullets: [
        "Chased reliability because sleep matters — and because on-call empathy is a feature.",
        "Favorite failure: a dashboard everyone praised and nobody used; rewrote the narrative, not just the SQL.",
      ],
      tags: ["Craft", "Ops", "Reflection"],
    },
    {
      id: "exp-3",
      role: "Hands-on systems roots (example)",
      organization: "R&D or hardware-adjacent project",
      dateRange: "2019 — 2021",
      bullets: [
        "Loved the moment a schematic became something you could poke with a probe.",
        "Still carry that discipline: interfaces, assumptions, and what happens when the world disagrees.",
      ],
      tags: ["Hardware", "Prototypes", "Curiosity"],
    },
  ];
}
