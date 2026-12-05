import { PROCESS_STEPS as STEPS } from "@/data/process";

import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">איך זה עובד</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-extrabold leading-tight sm:text-4xl">
            פשוט, שקוף, ובלי הפתעות.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-accent/35 bg-gradient-to-br from-accent/40 via-[#C2136F]/30 to-cyan/40 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.08}>
              <div className="h-full bg-obsidian-800 p-7 transition-colors hover:bg-obsidian-700/70">
                <span className="accent-gradient-text font-serif text-4xl font-extrabold">{step.n}</span>
                <h3 className="mt-4 text-base font-semibold text-ivory">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slatecool">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
