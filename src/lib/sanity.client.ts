import { createClient, type SanityClient } from "@sanity/client";

import { apiVersion, dataset, hasSanityConfig, projectId } from "../../sanity/env";

/**
 * Returns a configured Sanity client, or `null` when the project is not
 * configured (local dev without credentials). Callers fall back to seed data.
 */
export function getSanityClient(): SanityClient | null {
  if (!hasSanityConfig) {
    return null;
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
    perspective: "published",
  });
}
