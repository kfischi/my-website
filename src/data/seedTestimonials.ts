import type { Testimonial } from "@/types/testimonial";

/**
 * Placeholder testimonials (role-based, no real names) shown until real client
 * quotes are added in the Studio. Replace them at /studio → "המלצה".
 */
export const seedTestimonials: readonly Testimonial[] = [
  {
    _id: "testimonial-1",
    quote:
      "העבודה עם Multi Studio הרגישה כמו שותפות, לא כמו ספק. הם הבינו בדיוק מה אנחנו צריכים, ובנו לנו נוכחות שמייצרת פניות באופן קבוע.",
    author: "בעל/ת עסק",
    role: "דוגמה — יש להחליף בהמלצה אמיתית",
    projectSlug: null,
    order: 1,
  },
  {
    _id: "testimonial-2",
    quote:
      "האתר נטען מיד, נראה מדויק, ואת התוכן אנחנו מנהלים לבד בלי להתעסק בטכני. בדיוק מה שחיפשנו.",
    author: "מנהל/ת שיווק",
    role: "דוגמה — יש להחליף בהמלצה אמיתית",
    projectSlug: null,
    order: 2,
  },
  {
    _id: "testimonial-3",
    quote:
      "האוטומציות חוסכות לנו שעות בכל שבוע, וכל פנייה מגיעה אלינו מסודרת וחמה. חוויה אחרת לגמרי.",
    author: "יזם/ית",
    role: "דוגמה — יש להחליף בהמלצה אמיתית",
    projectSlug: null,
    order: 3,
  },
];
