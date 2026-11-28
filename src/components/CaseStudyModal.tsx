"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

import { prettyHost } from "@/lib/utils";
import { CATEGORY_LABELS, type Project } from "@/types/project";

import { BrowserFrame } from "./BrowserFrame";
import { UiPreview } from "./UiPreview";

interface CaseStudyModalProps {
  readonly project: Project | null;
  readonly onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!project) {
      return;
    }
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      window.cancelAnimationFrame(frame);
      previouslyFocused.current?.focus();
    };
  }, [project, handleKeyDown]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <div
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            className="glass-surface relative my-6 w-full max-w-3xl rounded-2xl border border-white/[0.1] p-6 shadow-card sm:p-8"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="section-eyebrow mb-2">
                  {CATEGORY_LABELS[project.category]}
                </span>
                <h2
                  id="case-study-title"
                  className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-slatecool">{project.sector}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="סגירה"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/[0.1] text-slatecool transition-colors hover:bg-white/[0.05] hover:text-ivory"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="mt-6">
              <BrowserFrame host={prettyHost(project.liveUrl)}>
                <UiPreview project={project} />
              </BrowserFrame>
            </div>

            <div className="mt-8 space-y-7">
              <section>
                <h3 className="mb-2 text-sm font-semibold tracking-wide text-champagne">
                  האתגר
                </h3>
                <p className="text-sm leading-relaxed text-slatecool">{project.challenge}</p>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold tracking-wide text-champagne">
                  הפתרון ההנדסי והעיצובי
                </h3>
                <p className="text-sm leading-relaxed text-slatecool">{project.solution}</p>
              </section>

              <section>
                <h3 className="mb-3 text-sm font-semibold tracking-wide text-champagne">
                  תוצאות ונקודות מפתח
                </h3>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-ivory">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-champagne/15 text-champagne">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="leading-snug text-slatecool">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-3 text-sm font-semibold tracking-wide text-champagne">
                  טכנולוגיות
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs text-ivory"
                      dir="ltr"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-champagne px-5 py-3 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
              >
                לאתר החי
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center rounded-xl border border-white/[0.1] px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-white/[0.04]"
              >
                אני רוצה משהו כזה
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
