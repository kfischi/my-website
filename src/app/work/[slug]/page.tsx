import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BrowserFrame } from "@/components/BrowserFrame";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { UiPreview } from "@/components/UiPreview";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import { prettyHost } from "@/lib/utils";
import { CATEGORY_LABELS, type Project } from "@/types/project";

export const revalidate = 300;
export const dynamicParams = true;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio.multibrawn.co.il";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);
  if (!data) {
    return { title: "מקרה בוחן לא נמצא" };
  }
  const { project } = data;
  return {
    title: project.title,
    description: project.shortSummary,
    alternates: { canonical: `${siteUrl}/work/${project.slug}` },
    openGraph: {
      title: `${project.title} · Multi Studio`,
      description: project.shortSummary,
      url: `${siteUrl}/work/${project.slug}`,
      type: "article",
    },
  };
}

function SectionBlock({ title, body }: { readonly title: string; readonly body: string }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold tracking-[0.14em] text-accent">{title}</h2>
      <p className="text-lg leading-relaxed text-slatecool">{body}</p>
    </div>
  );
}

function SiblingLink({
  project,
  direction,
}: {
  readonly project: Project;
  readonly direction: "prev" | "next";
}) {
  const isPrev = direction === "prev";
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-1 flex-col gap-1 rounded-2xl border border-white/[0.08] bg-obsidian-800 p-5 transition-colors hover:border-accent/30"
    >
      <span className="text-xs text-slatecool">{isPrev ? "הקודם" : "הבא"}</span>
      <span className="font-serif text-lg font-bold text-ivory transition-colors group-hover:text-accent-soft">
        {project.title}
      </span>
    </Link>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);

  if (!data) {
    notFound();
  }

  const { project, prev, next } = data;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    about: project.sector,
    url: `${siteUrl}/work/${project.slug}`,
    creator: { "@type": "Organization", name: "Multi Studio", url: siteUrl },
    keywords: project.techStack.join(", "),
    abstract: project.shortSummary,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="content" className="px-4 pb-24 pt-32 sm:pt-40">
        <article className="mx-auto max-w-4xl">
          <Reveal>
            <nav className="mb-8 flex items-center gap-2 text-sm text-slatecool" aria-label="פירורי לחם">
              <Link href="/" className="transition-colors hover:text-ivory">
                בית
              </Link>
              <span aria-hidden>/</span>
              <Link href="/work" className="transition-colors hover:text-ivory">
                עבודות
              </Link>
              <span aria-hidden>/</span>
              <span className="text-ivory">{project.title}</span>
            </nav>

            <span className="section-eyebrow mb-4">{CATEGORY_LABELS[project.category]}</span>
            <h1 className="max-w-3xl text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slatecool">
              {project.shortSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-slatecool">
                {project.sector}
              </span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent-button px-4 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                {prettyHost(project.liveUrl)}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <BrowserFrame host={prettyHost(project.liveUrl)}>
              <UiPreview project={project} />
            </BrowserFrame>
          </Reveal>

          {project.gallery.length > 0 && (
            <Reveal className="mt-10">
              <h2 className="mb-4 text-sm font-semibold tracking-[0.14em] text-accent">
                גלריה
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <div
                    key={image.url}
                    className="overflow-hidden rounded-xl border border-white/[0.08] bg-obsidian-800"
                  >
                    <img
                      src={image.url}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <div className="mt-14 grid gap-12">
            <Reveal>
              <SectionBlock title="האתגר" body={project.challenge} />
            </Reveal>
            <Reveal>
              <SectionBlock title="הפתרון שלנו" body={project.solution} />
            </Reveal>

            <Reveal>
              <div>
                <h2 className="mb-4 text-sm font-semibold tracking-[0.14em] text-accent">
                  תוצאות ונקודות מפתח
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-obsidian-800 p-4"
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-sm leading-snug text-slatecool">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="mb-4 text-sm font-semibold tracking-[0.14em] text-accent">
                  טכנולוגיות
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-1.5 text-sm text-ivory"
                      dir="ltr"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16">
            <div className="flex flex-col gap-3 sm:flex-row">
              {prev ? <SiblingLink project={prev} direction="prev" /> : <div className="flex-1" />}
              {next ? <SiblingLink project={next} direction="next" /> : <div className="flex-1" />}
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/[0.08] bg-obsidian-800 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold">רוצים משהו כזה?</h2>
                <p className="mt-1 text-sm text-slatecool">נהנדס לכם את הצעד הבא.</p>
              </div>
              <Link
                href="/#contact"
                className="rounded-xl bg-accent-button px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                התחלת פרויקט
              </Link>
            </div>
          </Reveal>
        </article>
      </main>
      <Footer />
    </>
  );
}
