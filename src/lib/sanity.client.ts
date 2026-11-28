import { createClient, type SanityClient } from "next-sanity";

import { apiVersion, dataset, hasSanityConfig, projectId } from "../../sanity/env";

/** Base published client — also the one the draft-mode route configures a token onto. */
export const sanityClient: SanityClient = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

/**
 * Returns the client to read with. In preview (draft mode) with a configured
 * read token it returns a drafts-perspective, stega-encoded client for visual
 * editing; otherwise the published client — or `null` when Sanity is not set up
 * so callers fall back to seed data.
 */
export function getSanityClient(preview = false): SanityClient | null {
  if (!hasSanityConfig) {
    return null;
  }

  const token = process.env.SANITY_API_READ_TOKEN;
  if (preview && token) {
    return createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "drafts",
      token,
      stega: { studioUrl: "/studio" },
    });
  }

  return sanityClient;
}
