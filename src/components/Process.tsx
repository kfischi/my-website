import { Reveal } from "./Reveal";

interface Step {
  readonly n: string;
  readonly title: string;
  readonly body: string;
}

const STEPS: readonly Step[] = [
  {
    n: "01",
    title: "אפיון ואסטרטגיה",
    body: "מבינים את הקהל, המטרה והמסע. מגדירים מה נחשב הצלחה — עוד לפני שורת קוד.",
  },
  {
    n: "02",
    title: "עיצוב וחוויה",
    body: "בונים שפה חזותית מדויקת וממוקדת המרה, עם מסרים חדים וניווט אינטואיטיבי.",
  },
  {
    n: "03",
    title: "פיתוח ואוטומציה",
    body: "מהנדסים ב-Next.js, מחברים Sanity לניהול עצמאי, ומשיקים סוכני AI ווואטסאפ.",
  },
  {
    n: "04",
    title: "השקה ואופטימיזציה",
    body: "עולים לאוויר, מודדים ביצועים אמיתיים, ומשפרים לפי נתונים — לא ניחושים.",
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">תהליך העבודה</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            שקוף, מדיד, ובלי הפתעות.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.08}>
              <div className="h-full bg-obsidian-800 p-7">
                <span className="font-serif text-3xl font-bold text-champagne/30">{step.n}</span>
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
