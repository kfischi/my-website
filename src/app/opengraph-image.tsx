import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Multibrawn — סטודיו דיגיטלי הנדסי";

export default async function Image() {
  return buildOgImage({
    eyebrow: "Digital Studio",
    title: "Engineering digital presence that works.",
    subtitle: "High-speed Next.js platforms · landing pages that convert · AI & WhatsApp automation",
    footer: "multibrawn.co.il",
  });
}
