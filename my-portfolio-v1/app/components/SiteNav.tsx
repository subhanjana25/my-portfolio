"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";

export const NAV_ITEMS = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "templates", label: "Templates" },
  { id: "exploring", label: "Currently Exploring" },
  { id: "contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = useCallback((id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/55 backdrop-blur-xl supports-[backdrop-filter]:bg-black/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent" />
      <nav
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="group shrink-0 text-left text-sm font-semibold tracking-tight text-white transition hover:text-cyan-200"
        >
          <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent transition group-hover:from-cyan-200 group-hover:to-violet-200">
            SG
          </span>
          <span className="ml-2 hidden text-zinc-400 sm:inline">Portfolio</span>
        </button>

        <ul className="hidden flex-wrap items-center justify-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="group relative px-2.5 py-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  aria-hidden
                  className="absolute inset-x-1 -bottom-px h-px origin-center scale-x-0 bg-gradient-to-r from-cyan-400/90 via-violet-400/80 to-cyan-400/90 opacity-0 shadow-[0_0_12px_rgba(34,211,238,0.35)] transition duration-300 ease-out group-hover:scale-x-100 group-hover:opacity-100"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 transition hover:border-cyan-500/35 hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/[0.06] bg-black/80 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-0.5 px-4 py-3 sm:px-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.2 }}
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="flex w-full rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white active:bg-white/10"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
