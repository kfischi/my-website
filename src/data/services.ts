export interface ServiceInfo {
  readonly title: string;
  readonly body: string;
  readonly points: readonly string[];
}

/** Single source of truth for the studio's services — read by the Services
 *  section and by the studio chatbot, so both stay in sync. */
export const SERVICES: readonly ServiceInfo[] = [
  {
    title: "אתרים שעושים רושם",
    body: "אתר תדמית שמשדר בדיוק מי אתם — מרשים, מהיר, ובונה אמון מהרגע הראשון שנכנסים.",
    points: ["עיצוב שמתאים לכם", "בולט בגוגל", "קל לעדכן לבד"],
  },
  {
    title: "דפי נחיתה שמביאים פניות",
    body: "כל פרט בדף מתוכנן כדי להוביל לפעולה אחת: שישאירו פרטים. ואנחנו מודדים שזה באמת קורה.",
    points: ["ממוקד תוצאה", "נטען מהר", "מדיד ושקוף"],
  },
  {
    title: "אוטומציות שחוסכות לכם זמן",
    body: "סוכן חכם שעונה בוואטסאפ, מסנן פניות ומעביר אליכם רק את החמות — אתם רק סוגרים.",
    points: ["מענה טבעי בעברית", "זמין 24/7", "מתחבר למערכות שלכם"],
  },
  {
    title: "שיווק שבונה לכם מותג",
    body: "פרסום אורגני, תוכן איכותי ונוכחות ברשת שמייצרים חשיפה, אמון ותנועה אמיתית לאורך זמן.",
    points: ["נוכחות ברשת", "קופי ומיתוג", "תוכן וקהילות"],
  },
];
