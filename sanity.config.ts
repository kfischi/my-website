import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { defineLocations, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemas";

/**
 * Embedded Sanity Studio configuration (mounted at /studio in the Next.js app).
 * The Presentation tool gives live, click-to-edit preview of the site.
 */
export default defineConfig({
  name: "multibrawn-studio",
  title: "Multibrawn Studio",
  projectId: projectId || "placeholder",
  dataset,
  plugins: [
    presentationTool({
      previewUrl: {
        previewMode: { enable: "/api/draft-mode/enable" },
      },
      resolve: {
        locations: {
          project: defineLocations({
            select: { title: "title", slug: "slug.current" },
            resolve: (doc) => ({
              locations: [
                { title: doc?.title ?? "פרויקט", href: `/work/${doc?.slug}` },
                { title: "דף הבית", href: "/" },
              ],
            }),
          }),
          testimonial: defineLocations({
            select: { title: "author" },
            resolve: (doc) => ({
              locations: [{ title: doc?.title ?? "המלצה", href: "/#testimonials" }],
            }),
          }),
          client: defineLocations({
            select: { title: "name" },
            resolve: () => ({ locations: [{ title: "דף הבית", href: "/" }] }),
          }),
        },
      },
    }),
    structureTool(),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: { types: schemaTypes },
});
