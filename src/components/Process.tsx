import { Reveal } from "./Reveal";

interface Step {
  readonly n: string;
  readonly title: string;
  readonly body: string;
}

const STEPS: readonly Step[] = [
  {
    n: "01",
    title: "קודם מכירים אתכם",
    body: "מבינים את העסק, הקהל והמטרה. מה נחשב הצלחה בשבילכם? הכול מתחיל משם.",
  },
  {
    n: "02",
    title: "מעצבים את החוויה",
    body: "שפה חזותית מדויקת, מסרים חדים וניווט פשוט — שגורמים לאנשים להישאר ולפעול.",
  },
  {
    n: "03",
    title: "בונים ומחברים",
    body: "בונים את האתר, נותנים לכם שליטה מלאה בתוכן, ומפעילים את האוטומציות שעובדות בשבילכם.",
  },
  {
    n: "04",
    title: "עולים לאוויר",
    body: "משיקים, עוקבים אחרי מה שבאמת עובד, ומשפרים לפי נתונים אמיתיים — לא לפי ניחושים.",
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">איך זה עובד</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            פשוט, שקוף, ובלי הפתעות.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.n} delay={index * 0.08}>
              <div className="h-full bg-obsidian-800 p-7">
                <span className="font-serif text-3xl font-bold text-accent/30">{step.n}</span>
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
