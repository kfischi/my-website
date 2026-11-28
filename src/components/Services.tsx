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
    title: "אתרים שעושים רושם",
    body: "אתר תדמית שמשדר בדיוק מי אתם — מרשים, מהיר, ובונה אמון מהרגע הראשון שנכנסים.",
    points: ["עיצוב שמתאים לכם", "בולט בגוגל", "קל לעדכן לבד"],
    span: "lg:col-span-2",
    icon: (
      <svg {...ICON}>
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "דפי נחיתה שמביאים פניות",
    body: "כל פרט בדף מתוכנן כדי להוביל לפעולה אחת: שישאירו פרטים. ואנחנו מודדים שזה באמת קורה.",
    points: ["ממוקד תוצאה", "נטען מיד", "מדיד ושקוף"],
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "אוטומציות שחוסכות לכם זמן",
    body: "סוכן חכם שעונה בוואטסאפ, מסנן פניות ומעביר אליכם רק את החמות — אתם רק סוגרים.",
    points: ["מענה טבעי בעברית", "זמין 24/7", "מתחבר למערכות שלכם"],
    span: "",
    icon: (
      <svg {...ICON}>
        <path d="M12 3a8 8 0 0 0-8 8c0 1.5.4 2.9 1.1 4.1L4 21l6-1.1A8 8 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "שיווק שבונה לכם מותג",
    body: "פרסום אורגני, תוכן איכותי ונוכחות ברשת שמייצרים חשיפה, אמון ותנועה אמיתית לאורך זמן.",
    points: ["נוכחות ברשת", "קופי ומיתוג", "תוכן וקהילות"],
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
          <span className="section-eyebrow mb-4">מה אנחנו עושים</span>
          <h2 className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            כל מה שצריך כדי לבלוט ברשת — במקום אחד.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.07} className={cn("h-full", service.span)}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-obsidian-800 p-7 transition-colors hover:border-accent/25">
                <span className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-accent/12 text-accent">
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
