import { defineField, defineType } from "sanity";

/** `testimonial` — a client quote shown on the site. */
export const testimonial = defineType({
  name: "testimonial",
  title: "המלצה",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "ציטוט",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(10).max(500),
    }),
    defineField({
      name: "author",
      title: "שם הממליץ/ה",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "תפקיד / עסק",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "project",
      title: "פרויקט מקושר",
      type: "reference",
      to: [{ type: "project" }],
      description: "אופציונלי — קישור למקרה הבוחן הרלוונטי.",
    }),
    defineField({
      name: "order",
      title: "סדר תצוגה",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: "סדר תצוגה", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "author", subtitle: "role" },
  },
});
