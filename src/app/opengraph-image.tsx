import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Multi Studio — נוכחות דיגיטלית שעובדת בשבילך";

export default async function Image() {
  return buildOgImage({
    eyebrow: "Digital Studio",
    title: "A digital presence that works for you.",
    subtitle: "Websites, landing pages, smart automations & marketing that bring you more leads.",
    footer: "multibrawn.co.il",
  });
}
