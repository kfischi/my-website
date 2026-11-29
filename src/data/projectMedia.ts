import type { Project } from "@/types/project";

interface ProjectMedia {
  readonly cover: string;
  readonly gallery: readonly string[];
  readonly video: string | null;
}

/**
 * Real media extracted from each client's own repo, served from /public.
 * Overlaid onto project data only where the CMS has no media yet — so anything
 * uploaded later in the Studio takes precedence.
 */
const PROJECT_MEDIA: Readonly<Record<string, ProjectMedia>> = {
  ellahagitart: {
    cover: "/projects/ellahagitart/cover.jpg",
    gallery: [
      "/projects/ellahagitart/g1.jpg",
      "/projects/ellahagitart/g2.jpg",
      "/projects/ellahagitart/g3.jpg",
      "/projects/ellahagitart/g4.jpg",
      "/projects/ellahagitart/g5.jpg",
      "/projects/ellahagitart/g6.jpg",
    ],
    video: "/projects/ellahagitart/preview.mp4",
  },
  "liorerez-adv": {
    cover: "/projects/liorerez-adv/cover.jpg",
    gallery: [
      "/projects/liorerez-adv/g1.jpg",
      "/projects/liorerez-adv/g2.jpg",
      "/projects/liorerez-adv/g3.jpg",
      "/projects/liorerez-adv/g4.jpg",
      "/projects/liorerez-adv/g5.jpg",
    ],
    video: "/projects/liorerez-adv/preview.mp4",
  },
  "meshek-shusterman": {
    cover: "/projects/meshek-shusterman/cover.jpg",
    gallery: [],
    video: "/projects/meshek-shusterman/preview.mp4",
  },
  multibrawn: {
    cover: "/projects/multibrawn/cover.jpg",
    gallery: [],
    video: null,
  },
  "multi-landing": {
    cover: "/projects/multi-landing/cover.jpg",
    gallery: [
      "/projects/multi-landing/g1.jpg",
      "/projects/multi-landing/g2.jpg",
      "/projects/multi-landing/g3.jpg",
      "/projects/multi-landing/g4.jpg",
      "/projects/multi-landing/g5.jpg",
    ],
    video: null,
  },
};

/** Fill a project's empty media fields from the local asset map (by slug). */
export function applyLocalMedia(project: Project): Project {
  const media = PROJECT_MEDIA[project.slug];
  if (!media) {
    return project;
  }

  const hasCover = project.coverImage.url.length > 0;
  const hasGallery = project.gallery.length > 0;
  const hasVideo = Boolean(project.cloudinaryPreviewUrl);

  return {
    ...project,
    coverImage: hasCover
      ? project.coverImage
      : { url: media.cover, alt: project.coverImage.alt || project.title },
    gallery: hasGallery
      ? project.gallery
      : media.gallery.map((url, index) => ({
          url,
          alt: `${project.title} — ${index + 1}`,
        })),
    cloudinaryPreviewUrl: hasVideo ? project.cloudinaryPreviewUrl : media.video,
  };
}
