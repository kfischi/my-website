import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Multi Studio — נוכחות דיגיטלית שעובדת בשבילך",
    short_name: "Multi Studio",
    description:
      "אתרים, דפי נחיתה, אוטומציות חכמות ושיווק שמביאים לעסק שלך יותר פניות.",
    start_url: "/",
    display: "standalone",
    background_color: "#07070F",
    theme_color: "#07070F",
    lang: "he",
    dir: "rtl",
    categories: ["business", "productivity", "design"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
