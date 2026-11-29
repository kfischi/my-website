export interface ProcessStep {
  readonly n: string;
  readonly title: string;
  readonly body: string;
}

/** Single source of truth for the work process — read by the Process section
 *  and by the studio chatbot. */
export const PROCESS_STEPS: readonly ProcessStep[] = [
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
