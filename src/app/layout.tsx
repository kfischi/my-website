import type { Metadata, Viewport } from "next";
import { Frank_Ruhl_Libre, Heebo } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";

import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heebo",
  display: "swap",
});

const frankRuhl = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-frank-ruhl",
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
  themeColor: "#07090E",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { isEnabled: isDraft } = await draftMode();

  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${frankRuhl.variable}`}>
      <body>
        <ScrollProgress />
        <CursorGlow />
        {children}
        {isDraft && <VisualEditing />}
      </body>
    </html>
  );
}
