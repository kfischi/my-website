import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemas";

/**
 * Standalone Sanity Studio configuration.
 * Run locally with `npm run sanity:dev`, deploy with `npm run sanity:deploy`.
 * The Next.js site reads published content through `src/lib/sanity.client.ts`.
 */
export default defineConfig({
  name: "multibrawn-studio",
  title: "Multibrawn Studio",
  projectId: projectId || "placeholder",
  dataset,
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
  schema: { types: schemaTypes },
});
