"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";

import { prettyHost } from "@/lib/utils";
import {
  CATEGORY_FILTERS,
  CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from "@/types/project";

import { BrowserFrame } from "./BrowserFrame";
import { CaseStudyModal } from "./CaseStudyModal";
import { Reveal } from "./Reveal";
import { UiPreview } from "./UiPreview";

type FilterValue = ProjectCategory | "all";

interface ProjectCardProps {
  readonly project: Project;
  readonly onOpen: (project: Project) => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-800 p-3 transition-colors hover:border-champagne/30"
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-glow transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block w-full text-start"
        aria-label={`פתיחת מקרה בוחן: ${project.title}`}
      >
        <BrowserFrame host={prettyHost(project.liveUrl)}>
          <UiPreview project={project} />
          <span className="absolute end-3 top-3 rounded-full bg-obsidian/70 px-2.5 py-1 text-[10px] font-medium text-champagne backdrop-blur">
            {CATEGORY_LABELS[project.category]}
          </span>
        </BrowserFrame>
      </button>

      <div className="relative flex flex-1 flex-col px-2 pb-1 pt-4">
        <div className="flex items-center gap-2 text-[11px] text-slatecool">
          <span className="rounded-full bg-white/[0.05] px-2 py-0.5">{project.sector}</span>
        </div>
        <h3 className="mt-2.5 font-serif text-lg font-bold leading-snug text-ivory">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors hover:text-champagne-soft"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slatecool">
          {project.shortSummary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.highlights.slice(0, 2).map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 text-[11px] text-slatecool"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="flex-1 rounded-lg bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-white/[0.08]"
          >
            מקרה בוחן
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`מעבר לאתר החי של ${project.title}`}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/[0.1] text-slatecool transition-colors hover:border-champagne/40 hover:text-champagne"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Portfolio({ projects }: { readonly projects: readonly Project[] }) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    if (filter === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === filter);
  }, [filter, projects]);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">מקרי בוחן</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            עבודות שנבנו להמיר, לא רק להרשים.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slatecool">
            כל פרויקט כאן הוא מערכת חיה — מהירה, מדידה ועצמאית לניהול. בחרו קטגוריה
            כדי למקד.
          </p>
        </Reveal>

        <LayoutGroup>
          <Reveal delay={0.1}>
            <div
              className="mt-10 flex flex-wrap gap-2"
              role="tablist"
              aria-label="סינון פרויקטים לפי קטגוריה"
            >
              {CATEGORY_FILTERS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option.value)}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? "text-obsidian" : "text-slatecool hover:text-ivory"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-champagne"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project._id} project={project} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
