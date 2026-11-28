/**
 * Project domain types — the single source of truth for a case study,
 * shared by the Sanity client, the seed data, and every UI component.
 */

export type ProjectCategory =
  | "brand-portfolio"
  | "catalog-commerce"
  | "landing-saas"
  | "ai-automation";

export interface ProjectImage {
  readonly url: string;
  readonly alt: string;
}

export interface Project {
  readonly _id: string;
  readonly title: string;
  readonly slug: string;
  readonly featured: boolean;
  readonly order: number;
  readonly category: ProjectCategory;
  readonly sector: string;
  readonly liveUrl: string;
  readonly shortSummary: string;
  readonly challenge: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly techStack: readonly string[];
  readonly coverImage: ProjectImage;
  readonly cloudinaryPreviewUrl: string | null;
  readonly gallery: readonly ProjectImage[];
}

export interface CategoryFilter {
  readonly value: ProjectCategory | "all";
  readonly label: string;
}

export const CATEGORY_LABELS: Readonly<Record<ProjectCategory, string>> = {
  "brand-portfolio": "תדמית ומותג",
  "catalog-commerce": "קטלוג ומסחר",
  "landing-saas": "דפי נחיתה ו-SaaS",
  "ai-automation": "AI ואוטומציות",
};

export const CATEGORY_FILTERS: readonly CategoryFilter[] = [
  { value: "all", label: "הכול" },
  { value: "brand-portfolio", label: CATEGORY_LABELS["brand-portfolio"] },
  { value: "catalog-commerce", label: CATEGORY_LABELS["catalog-commerce"] },
  { value: "landing-saas", label: CATEGORY_LABELS["landing-saas"] },
  { value: "ai-automation", label: CATEGORY_LABELS["ai-automation"] },
];
