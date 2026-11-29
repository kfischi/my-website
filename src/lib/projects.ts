import { applyLocalMedia } from "@/data/projectMedia";
import { seedProjects } from "@/data/seedProjects";
import type { Project, ProjectCategory, ProjectImage } from "@/types/project";

import { isPreviewEnabled } from "./preview";
import { getSanityClient } from "./sanity.client";

const PROJECTS_QUERY = `*[_type == "project"] | order(order asc) {
  "_id": _id,
  title,
  "slug": slug.current,
  "featured": coalesce(featured, false),
  "order": coalesce(order, 0),
  category,
  sector,
  liveUrl,
  shortSummary,
  challenge,
  solution,
  "highlights": coalesce(highlights, []),
  "techStack": coalesce(techStack, []),
  "coverImage": {
    "url": coverImage.asset->url,
    "alt": coverImage.alt
  },
  "cloudinaryPreviewUrl": cloudinaryPreviewUrl,
  "gallery": coalesce(gallery[]{ "url": asset->url, "alt": alt }, [])
}`;

const VALID_CATEGORIES: readonly ProjectCategory[] = [
  "brand-portfolio",
  "catalog-commerce",
  "landing-saas",
  "ai-automation",
];

interface RawImage {
  url?: string | null;
  alt?: string | null;
}

interface RawProject {
  _id?: string;
  title?: string;
  slug?: string;
  featured?: boolean;
  order?: number;
  category?: string;
  sector?: string;
  liveUrl?: string;
  shortSummary?: string;
  challenge?: string;
  solution?: string;
  highlights?: string[];
  techStack?: string[];
  coverImage?: RawImage | null;
  cloudinaryPreviewUrl?: string | null;
  gallery?: RawImage[];
}

function normalizeImage(raw: RawImage | null | undefined, alt: string): ProjectImage {
  return {
    url: typeof raw?.url === "string" ? raw.url : "",
    alt: typeof raw?.alt === "string" && raw.alt.length > 0 ? raw.alt : alt,
  };
}

function normalizeCategory(value: string | undefined): ProjectCategory {
  if (value && (VALID_CATEGORIES as readonly string[]).includes(value)) {
    return value as ProjectCategory;
  }
  return "brand-portfolio";
}

function normalizeProject(raw: RawProject): Project | null {
  if (!raw._id || !raw.title || !raw.slug) {
    return null;
  }

  const title = raw.title;

  return {
    _id: raw._id,
    title,
    slug: raw.slug,
    featured: raw.featured === true,
    order: typeof raw.order === "number" ? raw.order : 0,
    category: normalizeCategory(raw.category),
    sector: raw.sector ?? "",
    liveUrl: raw.liveUrl ?? "",
    shortSummary: raw.shortSummary ?? "",
    challenge: raw.challenge ?? "",
    solution: raw.solution ?? "",
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    techStack: Array.isArray(raw.techStack) ? raw.techStack : [],
    coverImage: normalizeImage(raw.coverImage, title),
    cloudinaryPreviewUrl:
      typeof raw.cloudinaryPreviewUrl === "string" ? raw.cloudinaryPreviewUrl : null,
    gallery: Array.isArray(raw.gallery)
      ? raw.gallery.map((item, index) => normalizeImage(item, `${title} — ${index + 1}`))
      : [],
  };
}

/**
 * Fetch projects from Sanity when configured; otherwise (or on any failure)
 * return the rich seed data so the site is always fully populated.
 */
export async function getProjects(): Promise<readonly Project[]> {
  const client = getSanityClient(await isPreviewEnabled());

  if (!client) {
    return seedProjects.map(applyLocalMedia);
  }

  try {
    const raw = await client.fetch<RawProject[]>(PROJECTS_QUERY);
    const projects = raw
      .map(normalizeProject)
      .filter((project): project is Project => project !== null);

    const base = projects.length > 0 ? projects : seedProjects;
    return base.map(applyLocalMedia);
  } catch {
    return seedProjects.map(applyLocalMedia);
  }
}

/** All project slugs — used by generateStaticParams and the sitemap. */
export async function getProjectSlugs(): Promise<readonly string[]> {
  const projects = await getProjects();
  return projects.map((project) => project.slug);
}

/** A single project by slug, with its previous/next siblings for case-study nav. */
export async function getProjectBySlug(slug: string): Promise<{
  project: Project;
  prev: Project | null;
  next: Project | null;
} | null> {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return null;
  }
  const project = projects[index];
  if (!project) {
    return null;
  }
  return {
    project,
    prev: index > 0 ? (projects[index - 1] ?? null) : null,
    next: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  };
}
