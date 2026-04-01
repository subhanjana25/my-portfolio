"use client";

import { motion } from "framer-motion";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

type Highlight = {
  title: string;
  description: string;
};

function getAboutContent(ctx: ModeContentContext): {
  intro: string;
  whatIDo: string;
  whatIEnjoy: string;
  highlights: Highlight[];
} {
  const { mode, isProfessional } = ctx;

  if (mode === null) {
    return {
      intro:
        "Welcome. I’m Subhanjana — I work at the intersection of responsible data use, analytics, and electronics-minded systems. This page is structured for quick scanning; choose Professional or Explore Me when you’re ready to tune how the story reads.",
      whatIDo:
        "I design and implement solutions where privacy, measurement, and hardware constraints matter — from governance-aware analytics to engineering trade-offs you can explain to a team or a stakeholder.",
      whatIEnjoy:
        "Work that balances rigor with clarity: crisp metrics, defensible decisions, and interfaces — human or technical — that don’t hide the hard parts.",
      highlights: [
        {
          title: "Privacy & trust",
          description:
            "Grounding analytics in consent, minimization, and explainable choices.",
        },
        {
          title: "Analytics & insight",
          description:
            "Turning messy signals into decisions that survive scrutiny.",
        },
        {
          title: "Systems thinking",
          description:
            "From sensors to software — how pieces fit and where risk lives.",
        },
      ],
    };
  }

  if (isProfessional) {
    return {
      intro:
        "I build privacy-aware analytics and hardware-aware systems with a focus on clarity, governance, and measurable impact. This site is tuned for recruiters: outcomes first, evidence second, personality where it supports fit.",
      whatIDo:
        "I lead and contribute across the data lifecycle — requirements, modeling, validation, and communication — with privacy and compliance as design inputs, not afterthoughts.",
      whatIEnjoy:
        "Roles where I can own outcomes: reducing risk, improving decision quality, and shipping work that is documented, testable, and easy to hand off.",
      highlights: [
        {
          title: "Governance & rigor",
          description:
            "Controls, documentation, and reproducibility that teams can audit.",
        },
        {
          title: "Impact metrics",
          description:
            "Latency, accuracy, coverage, cost — tied to business or user value.",
        },
        {
          title: "Cross-functional clarity",
          description:
            "Translating technical depth for legal, product, and engineering partners.",
        },
      ],
    };
  }

  return {
    intro:
      "Outside the role titles, I care about how data feels in human hands, how circuits behave in the real world, and what I’m tinkering with next — still one story, told with a bit more room for curiosity.",
    whatIDo:
      "I build and experiment with the same core skills — privacy-minded analytics and electronics-flavored problem solving — but I leave space for side quests, creative constraints, and how I learn in public.",
    whatIEnjoy:
      "Projects with a narrative: prototypes that fail loudly, notebooks that get messy, and ideas that are better when shared — especially when they connect craft to purpose.",
    highlights: [
      {
        title: "Curiosity & craft",
        description:
          "Deep dives into tools, standards, and weird edge cases worth sharing.",
      },
      {
        title: "Making & tinkering",
        description:
          "Hardware, scripts, and small builds that teach faster than slides.",
      },
      {
        title: "Story & reflection",
        description:
          "Writing what I learned so the next version of me moves faster.",
      },
    ],
  };
}

export function AboutMeSection({ ctx }: { ctx: ModeContentContext }) {
  const { intro, whatIDo, whatIEnjoy, highlights } = getAboutContent(ctx);

  return (
    <SectionReveal id="about" className="scroll-mt-28 py-16 md:py-24">
      <div
        className={`mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8 md:p-10 ${cardDepthClass}`}
      >
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            About Me
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            A little context
          </h2>

          <p className="mt-6 text-[15px] leading-relaxed text-zinc-300 md:text-base">
            {intro}
          </p>

          <div className="mt-10 space-y-10">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                What I do
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400 md:text-base">
                {whatIDo}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                What I enjoy
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400 md:text-base">
                {whatIEnjoy}
              </p>
            </div>
          </div>

          <motion.div
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
            }}
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0.4, y: 14, filter: "blur(5px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className={`rounded-xl border border-white/10 bg-black/35 p-4 backdrop-blur-sm ${cardDepthClass}`}
              >
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
    </SectionReveal>
  );
}
