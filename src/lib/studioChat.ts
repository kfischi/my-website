import { FAQ_ITEMS } from "@/data/faq";
import { PROCESS_STEPS } from "@/data/process";
import { SERVICES } from "@/data/services";
import type { Project } from "@/types/project";

export interface ChatLink {
  readonly label: string;
  readonly href: string;
}

export interface ChatEntry {
  readonly id: string;
  /** Keywords / phrases that route a question to this entry. */
  readonly keywords: readonly string[];
  readonly answer: string;
  readonly links?: readonly ChatLink[];
  /** Follow-up quick replies offered after this answer. */
  readonly chips?: readonly string[];
  /** Higher wins ties. */
  readonly weight?: number;
}

export interface Knowledge {
  readonly greeting: string;
  readonly starters: readonly string[];
  readonly entries: readonly ChatEntry[];
  readonly fallback: ChatEntry;
}

/** Strip niqqud, punctuation and case so matching is robust. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[֑-ׇ]/g, "")
    .replace(/[^א-ת0-9a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Build the chatbot's knowledge from the site's own content, so it stays in
 *  sync whenever services, process, FAQ or projects change (code or CMS). */
export function buildKnowledge(projects: readonly Project[]): Knowledge {
  const entries: ChatEntry[] = [];

  // Services
  entries.push({
    id: "services",
    keywords: ["שירות", "שירותים", "מה אתם עושים", "מה אתם מציעים", "מה אתם בונים", "מה יש לכם"],
    answer:
      "אנחנו מציעים ארבעה תחומים:\n" +
      SERVICES.map((s) => `• ${s.title} — ${s.body}`).join("\n"),
    links: [{ label: "לכל השירותים", href: "/#services" }],
    chips: ["איך זה עובד", "העבודות שלכם", "מחירים"],
    weight: 3,
  });
  for (const s of SERVICES) {
    entries.push({
      id: `service-${s.title}`,
      keywords: [s.title, ...s.points],
      answer: `${s.title}: ${s.body}`,
      links: [{ label: "לפרטים", href: "/#services" }],
    });
  }

  // Process
  entries.push({
    id: "process",
    keywords: ["תהליך", "איך זה עובד", "איך עובדים", "שלבים", "איך מתחילים", "התחלה", "לבנות אתר", "בניית אתר", "רוצה אתר"],
    answer:
      "ככה אנחנו עובדים:\n" +
      PROCESS_STEPS.map((p) => `${p.n}. ${p.title} — ${p.body}`).join("\n"),
    links: [
      { label: "התהליך המלא", href: "/#process" },
      { label: "לפתוח פנייה", href: "/#contact" },
    ],
    chips: ["כמה זמן זה לוקח", "מחירים", "העבודות שלכם"],
    weight: 3,
  });

  // Projects
  entries.push({
    id: "projects",
    keywords: ["עבודות", "פרויקטים", "דוגמאות", "תיק עבודות", "לקוחות", "מה בניתם", "אתרים שבניתם"],
    answer: "הנה כמה מהעבודות שלנו — כל אחת עם מקרה בוחן מלא:",
    links: [
      ...projects.slice(0, 5).map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
      { label: "לכל העבודות", href: "/work" },
    ],
    chips: ["השירותים", "איך זה עובד", "יצירת קשר"],
    weight: 3,
  });
  for (const p of projects) {
    entries.push({
      id: `project-${p.slug}`,
      keywords: [p.title, p.sector, ...p.title.split(/[\s—-]+/).filter((w) => w.length > 2)],
      answer: `${p.title}: ${p.shortSummary}`,
      links: [{ label: "למקרה הבוחן", href: `/work/${p.slug}` }],
    });
  }

  // Pricing — honest, custom
  entries.push({
    id: "pricing",
    keywords: ["מחיר", "מחירים", "כמה עולה", "עלות", "תקציב", "חבילה", "כמה זה"],
    answer:
      "המחיר נקבע לפי ההיקף — אתר תדמית, דף נחיתה או מערכת עם אוטומציות זה לא אותו דבר. " +
      "נשמח להבין מה אתם צריכים ולתת הצעה מדויקת. אם אתם עסק קטן שמחפש פתרון מובנה ומהיר, " +
      "יש לנו גם מוצר ייעודי לזה — Multi Landing.",
    links: [
      { label: "לפתוח פנייה להצעה", href: "/#contact" },
      { label: "Multi Landing", href: "/work/multi-landing" },
    ],
    weight: 2,
  });

  // Contact
  entries.push({
    id: "contact",
    keywords: ["צור קשר", "יצירת קשר", "לדבר", "להתקשר", "פנייה", "להשאיר פרטים", "ליצור קשר", "מעוניין"],
    answer: "אשמח לחבר אתכם — השאירו פרטים בטופס ונחזור אליכם.",
    links: [{ label: "לטופס יצירת הקשר", href: "/#contact" }],
    weight: 2,
  });

  // About
  entries.push({
    id: "about",
    keywords: ["מי אתם", "עליכם", "על הסטודיו", "מי עומד", "multi studio", "מולטי סטודיו"],
    answer:
      "Multi Studio הוא סטודיו שבונה נוכחות דיגיטלית לעסקים — אתרים, דפי נחיתה, " +
      "אוטומציות ושיווק. כל פרויקט נבנה בהתאמה אישית, עם דגש על עיצוב גבוה, מהירות ותוצאות.",
    links: [{ label: "העבודות שלנו", href: "/work" }, { label: "איך זה עובד", href: "/#process" }],
    chips: ["השירותים", "העבודות שלכם"],
  });

  // Privacy / accessibility
  entries.push({
    id: "privacy",
    keywords: ["פרטיות", "מידע אישי", "נתונים שלי"],
    answer: "כל הפרטים על איסוף ושמירת מידע נמצאים בעמוד מדיניות הפרטיות.",
    links: [{ label: "מדיניות פרטיות", href: "/privacy" }],
  });
  entries.push({
    id: "accessibility",
    keywords: ["נגישות", "נגיש"],
    answer: "האתר נבנה בהתאם לעקרונות הנגישות. הפרטים המלאים בהצהרת הנגישות.",
    links: [{ label: "הצהרת נגישות", href: "/accessibility" }],
  });

  // FAQ — each question becomes an entry
  for (const [i, f] of FAQ_ITEMS.entries()) {
    const words = normalize(f.question).split(" ").filter((w) => w.length > 2);
    entries.push({
      id: `faq-${i}`,
      keywords: [f.question, ...words],
      answer: f.answer,
      links: [{ label: "לכל השאלות", href: "/#faq" }],
    });
  }

  return {
    greeting:
      "היי! 👋 אני הנציג של Multi Studio. אפשר לשאול אותי על השירותים, התהליך, " +
      "העבודות או מחירים — ואקשר אתכם לכל מה שצריך.",
    starters: ["השירותים שלכם", "איך זה עובד", "העבודות שלכם", "מחירים", "יצירת קשר"],
    entries,
    fallback: {
      id: "fallback",
      keywords: [],
      answer:
        "לא בטוח שהבנתי בדיוק 🙂 אפשר לשאול על השירותים, התהליך, העבודות או מחירים — " +
        "או פשוט להשאיר פרטים ונחזור אליכם.",
      links: [{ label: "לטופס יצירת הקשר", href: "/#contact" }],
      chips: ["השירותים שלכם", "איך זה עובד", "העבודות שלכם"],
    },
  };
}

/** Pick the best entry for a question by keyword/phrase overlap. */
export function matchIntent(
  text: string,
  entries: readonly ChatEntry[],
): ChatEntry | null {
  const q = normalize(text);
  if (!q) return null;
  let best: ChatEntry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    let score = 0;
    for (const kw of entry.keywords) {
      const k = normalize(kw);
      if (!k) continue;
      if (q.includes(k)) {
        // longer / multi-word keywords are stronger signals
        score += k.includes(" ") ? 3 : 1 + Math.min(k.length / 6, 1);
      }
    }
    score *= entry.weight ?? 1;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return bestScore > 0 ? best : null;
}
