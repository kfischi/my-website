import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { getProjects } from "@/lib/projects";

export const revalidate = 300;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio.multibrawn.co.il";

export const metadata: Metadata = {
  title: "העבודות שלנו",
  description:
    "הפרויקטים שבנינו — אתרים, דפי נחיתה ואוטומציות לעסקים אמיתיים. תמונות, גלריות וסרטונים.",
  alternates: { canonical: `${siteUrl}/work` },
  openGraph: {
    title: "העבודות שלנו · Multi Studio",
    description: "הפרויקטים שבנינו לעסקים אמיתיים.",
    url: `${siteUrl}/work`,
    type: "website",
  },
};

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <>
      <Navbar />
      <main id="content" className="pt-24 sm:pt-28">
        <Portfolio projects={projects} />
      </main>
      <Footer />
    </>
  );
}
