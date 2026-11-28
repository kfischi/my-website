import { Reveal } from "./Reveal";

interface ProofItem {
  readonly title: string;
  readonly body: string;
  readonly icon: React.ReactElement;
}

const ICON_PROPS = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true,
} as const;

const PROOF: readonly ProofItem[] = [
  {
    title: "טעינה מתחת לשנייה",
    body: "ביצועים שמתרגמים לדירוג, להמרה ולחוויה — לא רק למספרים ב-Lighthouse.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "ארכיטקטורת Next.js ייעודית",
    body: "בלי תבניות WordPress מנופחות. כל שורת קוד נכתבת למטרה שלך.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "שליטת תוכן עצמאית",
    body: "Sanity Studio נותן לך שליטה מלאה בתוכן — עדכון בלי לחכות למפתח.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 7a8 3 0 0 0 16 0 8 3 0 0 0-16 0Zm0 0v10a8 3 0 0 0 16 0V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "אוטומציית AI ווואטסאפ",
    body: "סוכנים שמגיבים, מסננים ומעבירים כל פנייה לשיחה חמה — מסביב לשעון.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3a8 8 0 0 0-8 8c0 1.5.4 2.9 1.1 4.1L4 21l6-1.1A8 8 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function ProofStrip() {
  return (
    <section className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="h-full bg-obsidian-800 p-6 transition-colors hover:bg-obsidian-700/70">
                <span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-champagne/12 text-champagne">
                  {item.icon}
                </span>
                <h3 className="text-base font-semibold text-ivory">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slatecool">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
