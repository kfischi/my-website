import Link from "next/link";

import type { Testimonial } from "@/types/testimonial";

import { Reveal } from "./Reveal";

export function Testimonials({ items }: { readonly items: readonly Testimonial[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">מה אומרים עלינו</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            תוצאות מדברות. וגם הלקוחות.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item._id} delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-obsidian-800 p-7">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className="mb-5 text-champagne/40"
                >
                  <path
                    d="M10 11H6a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2h1a1 1 0 0 1 1 1v4Zm0 0v3a4 4 0 0 1-4 4m13-7h-4a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2h1a1 1 0 0 1 1 1v4Zm0 0v3a4 4 0 0 1-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ivory">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/[0.06] pt-5">
                  <div className="font-semibold text-ivory">{item.author}</div>
                  <div className="mt-0.5 text-xs text-slatecool">{item.role}</div>
                  {item.projectSlug && (
                    <Link
                      href={`/work/${item.projectSlug}`}
                      className="mt-2 inline-block text-xs text-champagne transition-opacity hover:opacity-80"
                    >
                      לצפייה במקרה הבוחן ←
                    </Link>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
