import { defineField, defineType } from "sanity";

/**
 * `project` — a single case study in the Multibrawn portfolio.
 * The field shape mirrors `src/types/project.ts` so the Next.js app
 * and the Studio stay in lockstep.
 */
export const project = defineType({
  name: "project",
  title: "פרויקט",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "שם הפרויקט",
      type: "string",
      validation: (rule) => rule.required().min(2).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "מודגש בראש הפורטפוליו",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "סדר תצוגה",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
      initialValue: 0,
    }),
    defineField({
      name: "category",
      title: "קטגוריה",
      type: "string",
      options: {
        list: [
          { title: "תדמית ומותג", value: "brand-portfolio" },
          { title: "קטלוג ומסחר", value: "catalog-commerce" },
          { title: "דפי נחיתה ו-SaaS", value: "landing-saas" },
          { title: "AI ואוטומציות", value: "ai-automation" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sector",
      title: "תחום / סקטור",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "liveUrl",
      title: "כתובת האתר החי",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "shortSummary",
      title: "תקציר",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "challenge",
      title: "האתגר",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "solution",
      title: "הפתרון ההנדסי והעיצובי",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "highlights",
      title: "תוצאות ונקודות מפתח",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "techStack",
      title: "טכנולוגיות",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "coverImage",
      title: "תמונת שער",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "טקסט חלופי (Alt)",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cloudinaryPreviewUrl",
      title: "קישור וידאו תצוגה (Cloudinary)",
      type: "url",
      description: "קובץ mp4 מ-Cloudinary לתצוגה מקדימה בהירו ובכרטיס.",
    }),
    defineField({
      name: "gallery",
      title: "גלריה",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "טקסט חלופי (Alt)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "סדר תצוגה",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "sector", media: "coverImage" },
  },
});
