import type { Project } from "@/types/project";

/**
 * Rich deterministic seed data — the five real Multibrawn builds.
 * Used verbatim when Sanity is not configured, and as a resilient
 * fallback if a live fetch fails. Copy is production-grade, not placeholder.
 */
export const seedProjects: readonly Project[] = [
  {
    _id: "seed-ellahagitart",
    title: "חגית אלה ארגמן — אמנות ואוצרות",
    slug: "ellahagitart",
    featured: true,
    order: 1,
    category: "catalog-commerce",
    sector: "אמנות ואוצרות",
    liveUrl: "https://ellahagitart.co.il/he",
    shortSummary:
      "קטלוג יצירות עשיר עם תצוגת In-Situ בחללים אמיתיים, תמיכה רב-לשונית ועוזר וירטואלי מובנה.",
    challenge:
      "אמנית פעילה עם גוף עבודות גדל שנזקקה לבמה דיגיטלית שתכבד את היצירה עצמה — לא חנות גנרית. האתגר היה להציג עשרות יצירות בלי להציף, לאפשר לקולקציונרים לדמיין כל עבודה בחלל שלהם, ולשרת קהל ישראלי ובינלאומי כאחד.",
    solution:
      "בנינו קטלוג מנוהל-תוכן עם תצוגת In-Situ שמטמיעה כל יצירה בחללים ריאליסטיים, שכבת רב-לשוניות מלאה, ועוזר וירטואלי שמלווה את המבקר מהגעתו ועד לפנייה. הארכיטקטורה מהירה, נקייה, וממוקדת בחוויית הצפייה.",
    highlights: [
      "תצוגת In-Situ שמדמה כל יצירה בחלל אמיתי",
      "ניהול קטלוג עצמאי ללא תלות במפתח",
      "חוויה רב-לשונית מלאה לקהל בינלאומי",
      "עוזר וירטואלי שמוביל מצפייה לפנייה",
    ],
    techStack: ["Next.js", "Sanity", "i18n", "AI Assistant"],
    coverImage: { url: "", alt: "קטלוג היצירות של חגית אלה ארגמן" },
    cloudinaryPreviewUrl: null,
    gallery: [],
  },
  {
    _id: "seed-liorerez",
    title: 'עו"ד ליאור-קלואי ארז — משרד עורכי דין',
    slug: "liorerez-adv",
    featured: true,
    order: 2,
    category: "brand-portfolio",
    sector: "משפט ועריכת דין",
    liveUrl: "https://liorerez-adv.co.il",
    shortSummary:
      "אתר תדמית מדויק עם עוזרת וירטואלית קולית מובנית ונוכחות חיפוש מותאמת.",
    challenge:
      "משרד עורכי דין נדרש לנוכחות דיגיטלית שמשדרת סמכות ואמון מהשנייה הראשונה, מאפשרת פנייה מיידית גם ללקוחות שלא אוהבים לכתוב, ומופיעה היטב בחיפוש על שאילתות משפטיות תחרותיות.",
    solution:
      "עיצבנו אתר תדמית נקי וסמכותי, הטמענו עוזרת וירטואלית קולית שמנהלת שיחה טבעית ומכניסה פניות ישירות, ובנינו תשתית תוכן וחיפוש שממקמת את המשרד מול הקהל הנכון.",
    highlights: [
      "עוזרת וירטואלית קולית שמנהלת שיחה טבעית",
      "מיצוב אמון וסמכות מהמסך הראשון",
      "נוכחות חיפוש מותאמת לשאילתות משפטיות",
      "מסלול פנייה מיידי בלחיצה אחת",
    ],
    techStack: ["Next.js", "Voice AI", "SEO", "Lead Capture"],
    coverImage: { url: "", alt: 'אתר התדמית של עו"ד ליאור-קלואי ארז' },
    cloudinaryPreviewUrl: null,
    gallery: [],
  },
  {
    _id: "seed-shusterman",
    title: "משק שוסטרמן — קטלוג ומארזים",
    slug: "meshek-shusterman",
    featured: true,
    order: 3,
    category: "catalog-commerce",
    sector: "מזון וחקלאות",
    liveUrl: "https://meshek-shusterman.co.il",
    shortSummary:
      "קטלוג דיגיטלי מנוהל ב-Sanity Studio עם אוטומציית וואטסאפ מקצה-לקצה.",
    challenge:
      "משק עם קטלוג מוצרים ומארזים שמתעדכן בעונתיות, שנדרש לעדכן מחירים ומלאי בעצמו בלי מפתח, ולהפוך כל פנייה להזמנה ישירות בוואטסאפ — הערוץ שבו הלקוחות כבר נמצאים.",
    solution:
      "הקמנו קטלוג מנוהל במלואו ב-Sanity Studio כך שהמשק שולט בתוכן, ובנינו אוטומציית וואטסאפ שממירה כל פנייה לשיחה חמה עם כל פרטי המארז — בלי טפסים מיותרים.",
    highlights: [
      "ניהול קטלוג ומחירים עצמאי ב-Sanity Studio",
      "אוטומציית וואטסאפ שממירה פנייה להזמנה",
      "עדכוני עונתיות מהירים ללא פיתוח",
      "חוויית קנייה ישירה בערוץ של הלקוח",
    ],
    techStack: ["Next.js", "Sanity Studio", "WhatsApp Automation"],
    coverImage: { url: "", alt: "הקטלוג הדיגיטלי של משק שוסטרמן" },
    cloudinaryPreviewUrl: null,
    gallery: [],
  },
  {
    _id: "seed-multilanding",
    title: "Multi Landing — פלטפורמת דפי נחיתה ו-AI",
    slug: "multi-landing",
    featured: false,
    order: 4,
    category: "landing-saas",
    sector: "פלטפורמות ושירות לעסקים",
    liveUrl: "https://service-pro-web.netlify.app",
    shortSummary:
      "ארכיטקטורת דפי נחיתה ופתרונות דיגיטליים לעסקים ולנותני שירות.",
    challenge:
      "נותני שירות זקוקים לדף נחיתה שעולה מהר, ממיר, ואפשר להשיק אותו בימים — לא בשבועות. האתגר היה לבנות תשתית שמייצרת דפים חדים ומדידים בלי להתחיל כל פעם מאפס.",
    solution:
      "בנינו פלטפורמת דפי נחיתה מודולרית עם רכיבים ממוקדי המרה ושכבת AI שמסייעת בהתאמת מסרים. התוצאה: השקה מהירה, מדידה נקייה, וארכיטקטורה שגדלה עם העסק.",
    highlights: [
      "השקת דף נחיתה בימים, לא בשבועות",
      "רכיבים מודולריים ממוקדי המרה",
      "שכבת AI להתאמת מסרים",
      "מדידה נקייה ומבנה שמתרחב",
    ],
    techStack: ["Next.js", "Landing Architecture", "AI", "Analytics"],
    coverImage: { url: "", alt: "פלטפורמת דפי הנחיתה Multi Landing" },
    cloudinaryPreviewUrl: null,
    gallery: [],
  },
  {
    _id: "seed-multibrawn",
    title: "Multibrawn — פלטפורמת אירוח ותיירות",
    slug: "multibrawn",
    featured: false,
    order: 5,
    category: "ai-automation",
    sector: "אירוח ותיירות",
    liveUrl: "https://multibrawn.co.il",
    shortSummary: "חוויית תוכן ומשפכי פנייה מותאמים לעולם האירוח והתיירות.",
    challenge:
      "מותג אירוח עם קהל קיים נדרש לבמה שממנפת תוכן איכותי למשפכי פנייה חכמים — להפוך חשיפה ועניין לתנועה, לידים וחיבורים עסקיים לאורך זמן.",
    solution:
      "בנינו חוויית תוכן עשירה עם משפכי פנייה מותאמים לכל קהל, כך שכל ביקור מתורגם לצעד הבא הנכון. הדגש הוא על בניית אמון ותנועה מתמשכת, לא על מכירה חד-פעמית.",
    highlights: [
      "משפכי פנייה מותאמים לכל קהל",
      "חוויית תוכן שבונה אמון ותנועה",
      "המרה של חשיפה ללידים וחיבורים",
      "במה שמתרחבת לקהילות ושיתופי פעולה",
    ],
    techStack: ["Next.js", "Content Experience", "AI Automation", "CRM"],
    coverImage: { url: "", alt: "פלטפורמת האירוח והתיירות של Multibrawn" },
    cloudinaryPreviewUrl: null,
    gallery: [],
  },
];
