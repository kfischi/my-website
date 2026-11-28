// Public Sanity config. The project ID and dataset are NOT secrets — they are
// exposed in every client that reads published content. The Multibrawn
// portfolio project is wired in as the default so the site is Sanity-powered
// out of the box; override via env vars for a different project/dataset.

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-10-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "hhoubc7p";

export const hasSanityConfig = projectId.length > 0 && dataset.length > 0;
