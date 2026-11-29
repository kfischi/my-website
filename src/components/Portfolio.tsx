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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-accent/35 bg-obsidian-800 p-3 transition-colors hover:border-accent/30"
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
          <UiPreview project={project} preferImage />
          <span aria-hidden className="absolute end-3 top-3 rounded-full bg-obsidian/70 px-2.5 py-1 text-[10px] font-medium text-accent backdrop-blur">
            {CATEGORY_LABELS[project.category]}
          </span>
        </BrowserFrame>
      </button>

      <div className="relative flex flex-1 flex-col px-2 pb-1 pt-4">
        <div className="flex items-center gap-2 text-[11px] text-slatecool">
          <span className="rounded-full bg-black/[0.05] px-2 py-0.5">{project.sector}</span>
        </div>
        <h3 className="mt-2.5 font-serif text-lg font-extrabold leading-snug text-ivory">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors hover:text-accent-soft"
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
              className="rounded-md border border-accent/30 bg-black/[0.02] px-2 py-1 text-[11px] text-slatecool"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-accent/25 pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="flex-1 rounded-lg bg-black/[0.04] px-3 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-black/[0.08]"
          >
            מקרה בוחן
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`מעבר לאתר החי של ${project.title}`}
            className="grid h-10 w-10 place-items-center rounded-lg border border-black/[0.1] text-slatecool transition-colors hover:border-accent/40 hover:text-accent"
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

interface PortfolioProps {
  readonly projects: readonly Project[];
  /** Home teaser: no filter, first few projects, and a link to the full page. */
  readonly summary?: boolean;
}

export function Portfolio({ projects, summary = false }: PortfolioProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    if (summary) {
      return projects.slice(0, 3);
    }
    if (filter === "all") {
      return projects;
    }
    return projects.filter((project) => project.category === filter);
  }, [filter, projects, summary]);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">
            {summary ? "עבודות נבחרות" : "העבודות שלנו"}
          </span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-extrabold leading-tight sm:text-4xl">
            {summary ? "לא רק יפים — גם עובדים." : "הפרויקטים שבנינו."}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slatecool">
            {summary
              ? "הצצה לכמה מהעסקים שכבר בנינו להם נוכחות שמביאה תוצאות."
              : "כל העבודות שלנו במקום אחד — תמונות, גלריות וסרטונים. בחרו קטגוריה כדי למקד."}
          </p>
        </Reveal>

        <LayoutGroup>
          {!summary && (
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
                        active ? "text-white" : "text-slatecool hover:text-ivory"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 rounded-full bg-accent-button"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <ProjectCard key={project._id} project={project} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {summary && (
          <Reveal delay={0.15}>
            <div className="mt-12 flex justify-center">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.12] px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-accent/40 hover:bg-black/[0.04]"
              >
                לכל העבודות
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M20 12H4m6-6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
        )}
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
