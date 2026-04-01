import type { ReactNode } from "react";
import type { ModeContentContext } from "../types/portfolio";
import { SectionReveal } from "./SectionReveal";
import { SectionShell } from "./SectionShell";

type MainSectionDef = {
  id: string;
  title: string;
  eyebrow?: string;
  content: (ctx: ModeContentContext) => ReactNode;
};

/**
 * Currently Exploring only — `ContactSection` (id="contact") follows in `page.tsx`.
 * Certifications and other feature sections live above.
 * Each id matches `navConfig` / navbar `scrollIntoView` targets.
 */
export const MAIN_SECTIONS: MainSectionDef[] = [
  {
    id: "exploring",
    eyebrow: "Now",
    title: "Currently Exploring",
    content: ({ isProfessional }) =>
      isProfessional ? (
        <p>
          What you are building skills in right now (courses, standards, tools)
          — credible and curious without diluting the main CV narrative.
        </p>
      ) : (
        <>
          <p>
            Books, synths, hikes, open-source rabbit holes — whatever feeds your
            craft. This replaces a separate “Hobbies” area so the page stays single-track.
          </p>
          <p>
            Tie each item to a skill or perspective you bring back to work when
            it makes sense.
          </p>
        </>
      ),
  },
];

export function MainSectionsList({ ctx }: { ctx: ModeContentContext }) {
  return (
    <>
      {MAIN_SECTIONS.map((section) => (
        <SectionReveal
          key={section.id}
          id={section.id}
          className="scroll-mt-28"
        >
          <SectionShell
            title={section.title}
            eyebrow={section.eyebrow}
          >
            {section.content(ctx)}
          </SectionShell>
        </SectionReveal>
      ))}
    </>
  );
}
