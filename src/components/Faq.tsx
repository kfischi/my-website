"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { Reveal } from "./Reveal";

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

const FAQ: readonly FaqItem[] = [
  {
    question: "למה Next.js ולא וורדפרס או בונה אתרים?",
    answer:
      "כי מהירות, אבטחה ושליטה מלאה הן יתרון עסקי, לא פינוק. ארכיטקטורה ייעודית נטענת מתחת לשנייה, מדורגת טוב יותר וממירה יותר — בלי תבניות מנופחות ותוספים שבירים.",
  },
  {
    question: "כמה זמן לוקח להשיק פרויקט?",
    answer:
      "דף נחיתה ממוקד יוצא לאוויר תוך ימים. אתר תדמית או מערכת מלאה נעים בדרך כלל בין שבועיים לחודש, בהתאם להיקף התוכן והאוטומציות. נגדיר לוח זמנים ברור באפיון.",
  },
  {
    question: "אני אוכל לעדכן תוכן בעצמי?",
    answer:
      "בהחלט. אנחנו מחברים Sanity Studio כך שתוכלו לעדכן טקסטים, תמונות, מוצרים ומחירים בעצמכם — בלי לחכות למפתח ובלי עלויות נוספות על כל שינוי.",
  },
  {
    question: "איך עובדות האוטומציות של AI ווואטסאפ?",
    answer:
      "סוכן חכם מקבל כל פנייה, מנהל שיחה טבעית בעברית, מסנן לפי הצורך ומעביר ליד חם ישירות אליכם או ל-CRM — מסביב לשעון, בלי שתפספסו פנייה.",
  },
  {
    question: "אתם מתמחים במכירות או בבניית נוכחות?",
    answer:
      "אנחנו בונים מערכת שמייצרת הזדמנויות, אמון ותנועה לאורך זמן — פרסום אורגני, קהילות, תוכן ולידים. פחות דחיפה למכירה חד-פעמית, יותר צמיחה שנשארת.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <span className="section-eyebrow mb-4">שאלות נפוצות</span>
          <h2 className="text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
            מה שחשוב לדעת לפני שמתחילים.
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQ.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.question} delay={index * 0.05}>
                <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-obsidian-800">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                    >
                      <span className="text-[15px] font-medium text-ivory">{item.question}</span>
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/[0.1] text-champagne transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slatecool">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
