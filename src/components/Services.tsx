import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const ICON = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true,
} as const;

/** Visual-only props per service, in the same order as SERVICES. */
const SERVICE_UI: readonly { span: string; icon: React.ReactElement }[] = [
  {
    span: "lg:col-span-2",
    icon: (
      <svg {...ICON}>
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3a8 8 0 0 0-8 8c0 1.5.4 2.9 1.1 4.1L4 21l6-1.1A8 8 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    span: "lg:col-span-2",
    icon: (
      <svg {...ICON}>
        <path d="M4 15V9a2 2 0 0 1 2-2h4l6-4v18l-6-4H6a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/** Vibrant tile colour per card, cycling the brand palette. */
const TILE_CLASSES = ["tile-violet", "tile-cyan", "tile-fuchsia", "tile-violet"] as const;

const SERVICE_CARDS = SERVICES.map((service, i) => ({
  ...service,
  ...SERVICE_UI[i],
  tile: TILE_CLASSES[i % TILE_CLASSES.length],
}));

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">מה אנחנו עושים</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-extrabold leading-tight sm:text-4xl">
            כל מה שצריך כדי לבלוט ברשת — במקום אחד.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {SERVICE_CARDS.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.07} className={cn("h-full", service.span)}>
              <div className="group flex h-full flex-col rounded-2xl border border-accent/35 bg-obsidian-800 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                <span className={cn("mb-5 inline-grid h-12 w-12 place-items-center rounded-xl shadow-glow", service.tile)}>
                  {service.icon}
                </span>
                <h3 className="text-lg font-semibold text-ivory">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slatecool">{service.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-md border border-accent/30 bg-black/[0.02] px-2.5 py-1 text-[11px] text-slatecool"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
