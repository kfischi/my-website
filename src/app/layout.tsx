import type { Metadata, Viewport } from "next";
import { Rubik, Space_Grotesk } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";

import "./globals.css";

const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://multibrawn.co.il";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Multibrawn — סטודיו דיגיטלי הנדסי",
    template: "%s · Multibrawn",
  },
  description:
    "Multibrawn בונה פלטפורמות Next.js מהירות, דפי נחיתה שממירים ואוטומציות AI ווואטסאפ אוטונומיות. סטודיו דיגיטלי שמהנדס נוכחות, לידים וחיבורים עסקיים.",
  keywords: [
    "Multibrawn",
    "בניית אתרים",
    "דפי נחיתה",
    "אוטומציות AI",
    "וואטסאפ",
    "Next.js",
    "פרסום אורגני",
    "לידים",
  ],
  authors: [{ name: "Multibrawn" }],
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: siteUrl,
    siteName: "Multibrawn",
    title: "Multibrawn — סטודיו דיגיטלי הנדסי",
    description:
      "פלטפורמות Next.js מהירות, דפי נחיתה שממירים ואוטומציות AI ווואטסאפ אוטונומיות.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07070F",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { isEnabled: isDraft } = await draftMode();

  return (
    <html lang="he" dir="rtl" className={`${rubik.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-button focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          דילוג לתוכן
        </a>
        <ScrollProgress />
        <CursorGlow />
        {children}
        {isDraft && <VisualEditing />}
      </body>
    </html>
  );
}
