import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { ProofStrip } from "@/components/ProofStrip";
import { Services } from "@/components/Services";
import { getProjects } from "@/lib/projects";

export const revalidate = 300;

export default async function HomePage() {
  const projects = await getProjects();
  const heroProject = projects.find((project) => project.featured) ?? projects[0];

  return (
    <>
      <Navbar />
      <main>
        {heroProject && <Hero project={heroProject} />}
        <ProofStrip />
        <Portfolio projects={projects} />
        <Services />
        <Process />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
