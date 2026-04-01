"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { getTemplateWorkItems } from "../data/templatesCarousel";
import type { TemplateWorkItem } from "../data/templatesCarousel";
import type { ModeContentContext } from "../types/portfolio";
import { cardDepthClass, staggerContainer, staggerItem } from "./motionPresets";
import { SectionReveal } from "./SectionReveal";

const GAP_PX = 16;

function TemplateCard({
  item,
  accent,
}: {
  item: TemplateWorkItem;
  accent: "cyan" | "violet";
}) {
  const glow =
    accent === "cyan"
      ? "hover:border-cyan-500/30 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.25)]"
      : "hover:border-violet-500/30 hover:shadow-[0_20px_50px_-20px_rgba(139,92,246,0.22)]";

  return (
    <motion.article
      data-template-card
      whileHover={{ y: -5, scale: 1.012, rotateZ: -0.4 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={`group flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/45 backdrop-blur-md sm:min-h-[320px] ${glow} ${cardDepthClass}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
        {item.imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element -- optional user-provided asset URLs
          <img
            src={item.imageSrc}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${
              accent === "cyan"
                ? "from-cyan-950/60 via-zinc-950/90 to-black"
                : "from-violet-950/55 via-zinc-950/90 to-black"
            }`}
          >
            <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_25%_15%,rgba(34,211,238,0.35),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.25),transparent_40%)]" />
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>
        )}
        <div
          className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
            accent === "cyan"
              ? "border-cyan-500/35 bg-black/50 text-cyan-200/95"
              : "border-violet-500/35 bg-black/50 text-violet-200/95"
          }`}
        >
          {item.category}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400 sm:mt-3">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

function CarouselNav({
  direction,
  onPress,
  accent,
}: {
  direction: "prev" | "next";
  onPress: () => void;
  accent: "cyan" | "violet";
}) {
  const ring =
    accent === "cyan"
      ? "border-cyan-500/30 hover:border-cyan-400/50 hover:bg-cyan-500/10"
      : "border-violet-500/30 hover:border-violet-400/50 hover:bg-violet-500/10";

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      onClick={onPress}
      aria-label={
        direction === "prev"
          ? "Previous templates"
          : "Next templates"
      }
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-black/70 text-white shadow-[0_0_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition sm:h-11 sm:w-11 ${ring}`}
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        aria-hidden
      >
        {direction === "prev" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
        )}
      </svg>
    </motion.button>
  );
}

export function TemplatesWorkSamples({ ctx }: { ctx: ModeContentContext }) {
  const items = getTemplateWorkItems(ctx);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const accent: "cyan" | "violet" =
    ctx.mode === null ? "cyan" : ctx.isProfessional ? "cyan" : "violet";

  const scrollByCards = useCallback((direction: -1 | 1) => {
    const root = scrollerRef.current;
    if (!root) return;
    const card = root.querySelector<HTMLElement>("[data-template-card]");
    if (!card) return;
    const step = card.getBoundingClientRect().width + GAP_PX;
    root.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [ctx.mode, items.length]);

  return (
    <SectionReveal
      id="templates"
      className="scroll-mt-28 py-16 md:py-24"
      aria-labelledby="templates-heading"
    >
      <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/90">
            Reusable assets
          </p>
          <h2
            id="templates-heading"
            className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl"
          >
            Templates / Work Samples
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Arrow controls only — no autoplay. Thumbnails use premium gradients
            until you wire real images in the data module.
          </p>
        </div>

      <div className="mx-auto mt-10 flex max-w-6xl items-center gap-2 sm:gap-3">
        <CarouselNav
          direction="prev"
          accent={accent}
          onPress={() => scrollByCards(-1)}
        />

        <motion.div
          ref={scrollerRef}
          className="flex min-w-0 flex-1 snap-x snap-mandatory flex-nowrap gap-4 overflow-x-auto scroll-smooth scroll-pb-2 scroll-pt-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Templates and work samples"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.18 }}
          variants={staggerContainer}
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={staggerItem}
              className="shrink-0 snap-start basis-full sm:basis-[calc(50%-0.5rem)] lg:basis-[calc((100%-2rem)/3)]"
            >
              <TemplateCard item={item} accent={accent} />
            </motion.div>
          ))}
        </motion.div>

        <CarouselNav
          direction="next"
          accent={accent}
          onPress={() => scrollByCards(1)}
        />
      </div>
    </SectionReveal>
  );
}
