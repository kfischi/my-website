import { ClientsStrip } from "@/components/ClientsStrip";
import { Explainer } from "@/components/Explainer";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { ProofStrip } from "@/components/ProofStrip";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { FAQ_ITEMS } from "@/data/faq";
import { getClients, getTestimonials } from "@/lib/content";
import { getProjects } from "@/lib/projects";

export const revalidate = 300;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://multibrawn.co.il";

export default async function HomePage() {
  const [projects, testimonials, clients] = await Promise.all([
    getProjects(),
    getTestimonials(),
    getClients(),
  ]);
  const heroProject = projects.find((project) => project.featured) ?? projects[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Multibrawn",
        url: siteUrl,
        description:
          "בונים לעסקים נוכחות דיגיטלית שמביאה תוצאות — אתרים, דפי נחיתה, אוטומציות חכמות ושיווק.",
        slogan: "נוכחות דיגיטלית שעובדת בשבילך",
      },
      {
        "@type": "ItemList",
        name: "פרויקטים נבחרים",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${siteUrl}/work/${project.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="content">
        {heroProject && <Hero />}
        <ProofStrip />
        <ClientsStrip clients={clients} />
        <Explainer />
        <Portfolio projects={projects} summary />
        <Services />
        <Process />
        <Testimonials items={testimonials} />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
