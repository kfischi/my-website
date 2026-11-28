import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Multibrawn — סטודיו דיגיטלי הנדסי",
    short_name: "Multibrawn",
    description:
      "פלטפורמות Next.js מהירות, דפי נחיתה שממירים ואוטומציות AI ווואטסאפ אוטונומיות.",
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
