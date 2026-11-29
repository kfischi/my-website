import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
import { getProjectBySlug } from "@/lib/projects";
import { prettyHost } from "@/lib/utils";
import type { ProjectCategory } from "@/types/project";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Multi Studio — Case Study";

const CATEGORY_EN: Readonly<Record<ProjectCategory, string>> = {
  "brand-portfolio": "Brand & Portfolio",
  "catalog-commerce": "Catalog & Commerce",
  "landing-saas": "Landing & SaaS",
  "ai-automation": "AI & Automation",
};

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);

  if (!data) {
    return buildOgImage({ eyebrow: "Case Study", title: "Multi Studio" });
  }

  const { project } = data;
  return buildOgImage({
    eyebrow: CATEGORY_EN[project.category],
    title: prettyHost(project.liveUrl),
    subtitle: project.techStack.join("  ·  "),
    footer: "Case Study",
  });
}
