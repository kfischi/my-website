import { ClientsStrip } from "@/components/ClientsStrip";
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
          "סטודיו דיגיטלי הנדסי — פלטפורמות Next.js, דפי נחיתה ואוטומציות AI ווואטסאפ.",
        slogan: "מהנדסים נוכחות דיגיטלית שעובדת בשבילך",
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
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        {heroProject && <Hero project={heroProject} />}
        <ProofStrip />
        <ClientsStrip clients={clients} />
        <Portfolio projects={projects} />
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
