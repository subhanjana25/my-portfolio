"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { AboutMeSection } from "./components/AboutMeSection";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { MainSectionsList } from "./components/mainSections";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { TemplatesWorkSamples } from "./components/TemplatesWorkSamples";
import { PageBackground } from "./components/PageBackground";
import { SectionReveal } from "./components/SectionReveal";
import { ScrollReveal } from "./components/ScrollReveal";
import { SiteNav } from "./components/SiteNav";
import { SwitchModeButton } from "./components/SwitchModeButton";
import type { PortfolioMode } from "./types/portfolio";

const modalBackdropVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const modalVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut" as const,
    },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.98,
    transition: {
      duration: 0.2,
      ease: "easeIn" as const,
    },
  },
};

export default function Home() {
  const [mode, setMode] = useState<PortfolioMode>(null);
  const [typedText, setTypedText] = useState("");
  const fullText =
    "Role-based portfolio for Data Privacy, Data Analytics, and Electronics Engineering.";

  useEffect(() => {
    const savedMode = localStorage.getItem("portfolio-mode");
    if (savedMode === "professional" || savedMode === "explore") {
      setMode(savedMode);
    }
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(timer);
      }
    }, 22);

    return () => clearInterval(timer);
  }, []);

  const handleModeSelect = (selectedMode: Exclude<PortfolioMode, null>) => {
    localStorage.setItem("portfolio-mode", selectedMode);
    setMode(selectedMode);
  };

  const handleSwitchMode = () => {
    localStorage.removeItem("portfolio-mode");
    setMode(null);
  };

  const isProfessional = mode === "professional";
  const isExplore = mode === "explore";

  const roleChips = useMemo(
    () => [
      {
        label: "Data Privacy",
        className:
          "border-cyan-500/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.12)]",
      },
      {
        label: "Data Analytics",
        className:
          "border-violet-500/40 bg-violet-500/10 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.12)]",
      },
      {
        label: "Electronics Engineering",
        className:
          "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.12)]",
      },
    ],
    [],
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050507] text-white">
      <PageBackground />

      <SiteNav />

      {mode !== null && (
        <SwitchModeButton onSwitchMode={handleSwitchMode} />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        {/* Hero — introduction; About Me lives in `AboutMeSection` below (id="about") */}
        <SectionReveal
          aria-label="Introduction"
          className="flex min-h-screen flex-col justify-center py-20"
        >
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-400">
              Portfolio
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
              <span className="inline-block">Subhanjana Ghosh</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg text-zinc-300 md:text-xl">
              {typedText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="ml-1 inline-block text-cyan-400"
              >
                |
              </motion.span>
            </p>

            {mode !== null && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 inline-flex rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide ${
                  isProfessional
                    ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-200"
                    : "border-violet-500/35 bg-violet-500/10 text-violet-200"
                }`}
              >
                {isProfessional
                  ? "Viewing: Professional — role-first narrative"
                  : "Viewing: Explore Me — personal lens"}
              </motion.p>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              {roleChips.map((chip, index) => (
                <motion.span
                  key={chip.label}
                  whileHover={{ y: -4, scale: 1.03 }}
                  animate={{
                    y: [0, -3, 0],
                  }}
                  transition={{
                    y: {
                      duration: 3 + index * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className={`rounded-full border px-4 py-2 text-sm ${chip.className}`}
                >
                  {chip.label}
                </motion.span>
              ))}
            </div>
          </div>
        </SectionReveal>

        <AboutMeSection
          ctx={{ mode, isProfessional, isExplore }}
        />

        <ExperienceTimeline ctx={{ mode, isProfessional, isExplore }} />

        <TemplatesWorkSamples ctx={{ mode, isProfessional, isExplore }} />

        <ProjectsSection ctx={{ mode, isProfessional, isExplore }} />

        <CertificationsSection ctx={{ mode, isProfessional, isExplore }} />

        <div className="mx-auto max-w-3xl space-y-24">
          <MainSectionsList
            ctx={{ mode, isProfessional, isExplore }}
          />
        </div>

        <ContactSection ctx={{ mode, isProfessional, isExplore }} />
      </div>

      <AnimatePresence>
        {mode === null && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6 backdrop-blur-sm"
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-zinc-950 p-8 shadow-2xl"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="text-sm uppercase tracking-[0.3em] text-cyan-400"
              >
                Welcome
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-3xl font-bold md:text-4xl"
              >
                How would you like to experience this portfolio?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-4 text-zinc-400"
              >
                Choose a focused professional view or a more personal
                exploration mode.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 grid gap-4 md:grid-cols-2"
              >
                <motion.button
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleModeSelect("professional")}
                  className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6 text-left transition hover:border-cyan-400 hover:bg-cyan-500/20"
                >
                  <div className="text-lg font-semibold text-cyan-300">
                    Professional
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">
                    Focus on experience, projects, certifications, and role-fit.
                  </p>
                </motion.button>

                <motion.button
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleModeSelect("explore")}
                  className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-6 text-left transition hover:border-violet-400 hover:bg-violet-500/20"
                >
                  <div className="text-lg font-semibold text-violet-300">
                    Explore Me
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">
                    Discover a more personal side, including interests and what
                    I am exploring now.
                  </p>
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
