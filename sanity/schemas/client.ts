import { defineField, defineType } from "sanity";

/** `client` — a brand shown in the "trusted by" strip (logo optional). */
export const client = defineType({
  name: "client",
  title: "לקוח",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "שם הלקוח",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "קישור לאתר",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "logo",
      title: "לוגו",
      type: "image",
      options: { hotspot: true },
      description: "אופציונלי — ללא לוגו, השם יוצג כ-wordmark.",
      fields: [
        defineField({
          name: "alt",
          title: "טקסט חלופי (Alt)",
          type: "string",
        }),
      ],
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
    select: { title: "name", media: "logo" },
  },
});
