import type { Project, ProjectCategory } from "@/types/project";

const ACCENT_BY_CATEGORY: Readonly<Record<ProjectCategory, string>> = {
  "brand-portfolio": "from-[#7C5CFF]/25 via-transparent",
  "catalog-commerce": "from-[#38E8D8]/18 via-transparent",
  "landing-saas": "from-[#5B8CFF]/20 via-transparent",
  "ai-automation": "from-[#A594FF]/22 via-transparent",
};

function MockBrandPortfolio() {
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="h-2 w-20 rounded-full bg-accent/70" />
      <div className="h-6 w-3/4 rounded-md bg-black/[0.12]" />
      <div className="h-6 w-2/3 rounded-md bg-black/[0.08]" />
      <div className="mt-auto flex items-center gap-3">
        <div className="h-9 w-28 rounded-lg bg-accent/80" />
        <div className="h-9 w-24 rounded-lg border border-black/15" />
      </div>
    </div>
  );
}

function MockCatalog() {
  return (
    <div className="grid h-full grid-cols-3 gap-2.5 p-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-1.5 rounded-lg border border-black/[0.06] bg-black/[0.03] p-2"
        >
          <div className="aspect-square w-full rounded-md bg-black/[0.07]" />
          <div className="h-1.5 w-3/4 rounded-full bg-black/[0.12]" />
          <div className="h-1.5 w-1/2 rounded-full bg-accent/50" />
        </div>
      ))}
    </div>
  );
}

function MockLanding() {
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="mx-auto h-2 w-16 rounded-full bg-accent/70" />
      <div className="mx-auto h-5 w-2/3 rounded-md bg-black/[0.12]" />
      <div className="mx-auto h-9 w-32 rounded-lg bg-accent/80" />
      <div className="mt-auto grid grid-cols-3 gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-12 rounded-lg border border-black/[0.06] bg-black/[0.03]"
          />
        ))}
      </div>
    </div>
  );
}

function MockAutomation() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 p-5">
      {[
        { me: false, w: "w-3/5" },
        { me: true, w: "w-2/5" },
        { me: false, w: "w-1/2" },
        { me: true, w: "w-3/5" },
      ].map((bubble, index) => (
        <div
          key={index}
          className={`flex ${bubble.me ? "justify-start" : "justify-end"}`}
        >
          <div
            className={`${bubble.w} rounded-2xl px-3 py-2 ${
              bubble.me
                ? "bg-accent/20 ring-1 ring-accent/30"
                : "bg-black/[0.06]"
            }`}
          >
            <div className="h-1.5 w-full rounded-full bg-black/20" />
          </div>
        </div>
      ))}
    </div>
  );
}

const MOCK_BY_CATEGORY: Readonly<Record<ProjectCategory, () => React.ReactElement>> = {
  "brand-portfolio": MockBrandPortfolio,
  "catalog-commerce": MockCatalog,
  "landing-saas": MockLanding,
  "ai-automation": MockAutomation,
};

/**
 * Renders the best available preview for a project. On cards we prefer a still
 * image (many autoplaying videos hurt performance); detail views play the video.
 * video → cover image → a refined category-specific UI mock.
 */
export function UiPreview({
  project,
  preferImage = false,
}: {
  readonly project: Project;
  readonly preferImage?: boolean;
}) {
  const hasImage = project.coverImage.url.length > 0;

  if (preferImage && hasImage) {
    return (
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src={project.coverImage.url}
        alt={project.coverImage.alt}
        loading="lazy"
      />
    );
  }

  if (project.cloudinaryPreviewUrl) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={project.cloudinaryPreviewUrl}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        poster={hasImage ? project.coverImage.url : undefined}
        aria-label={project.coverImage.alt}
      />
    );
  }

  if (hasImage) {
    return (
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src={project.coverImage.url}
        alt={project.coverImage.alt}
        loading="lazy"
      />
    );
  }

  const Mock = MOCK_BY_CATEGORY[project.category];
  const accent = ACCENT_BY_CATEGORY[project.category];

  return (
    <div className="absolute inset-0 bg-obsidian-700">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} to-transparent`} />
      <div className="absolute inset-0 bg-grid-faint [background-size:22px_22px] opacity-40" />
      <div className="relative h-full">
        <Mock />
      </div>
    </div>
  );
}
