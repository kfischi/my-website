import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface Service {
  readonly title: string;
  readonly body: string;
  readonly points: readonly string[];
  readonly span: string;
  readonly icon: React.ReactElement;
}

const ICON = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": true,
} as const;

const SERVICES: readonly Service[] = [
  {
    title: "אתרי תדמית ומערכות פרימיום",
    body: "ארכיטקטורת Next.js ייעודית שמשדרת סמכות, נטענת מיידית וגדלה עם העסק.",
    points: ["עיצוב מותאם למותג", "ביצועים וקידום אורגני", "ניהול תוכן עצמאי"],
    span: "lg:col-span-2",
    icon: (
      <svg {...ICON}>
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "דפי נחיתה ממוקדי המרה",
    body: "כל אלמנט נבנה כדי להוביל לפעולה אחת — והנתונים מוכיחים את זה.",
    points: ["מבנה פסיכולוגי להמרה", "טעינה מהירה", "מדידה ו-A/B"],
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "סוכני AI ואוטומציות וואטסאפ",
    body: "סוכנים שמגיבים, מסננים ומעבירים כל פנייה לשיחה חמה — אוטונומית, 24/7.",
    points: ["מענה טבעי בעברית", "סינון והעברה חכמה", "חיבור ל-CRM"],
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3a8 8 0 0 0-8 8c0 1.5.4 2.9 1.1 4.1L4 21l6-1.1A8 8 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "שיווק, מיתוג והפקת תוכן",
    body: "פרסום אורגני, בניית מותג ותוכן איכותי שמייצר חשיפה, אמון ותנועה לאורך זמן.",
    points: ["אסטרטגיית נוכחות", "קופי ומיתוג", "תוכן וקהילות"],
    span: "lg:col-span-2",
    icon: (
      <svg {...ICON}>
        <path d="M4 15V9a2 2 0 0 1 2-2h4l6-4v18l-6-4H6a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow mb-4">יכולות ושירותים</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            מערכת אחת שמחברת בנייה, המרה ואוטומציה.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.07} className={cn("h-full", service.span)}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-obsidian-800 p-7 transition-colors hover:border-champagne/25">
                <span className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-champagne/12 text-champagne">
                  {service.icon}
                </span>
                <h3 className="text-lg font-semibold text-ivory">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slatecool">{service.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-[11px] text-slatecool"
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
