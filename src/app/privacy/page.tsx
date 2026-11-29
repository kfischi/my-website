import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio.multibrawn.co.il";

export const metadata: Metadata = {
  title: "מדיניות פרטיות",
  description:
    "איך Multi Studio אוספת, שומרת ומשתמשת בפרטים שאתם משאירים בטופס יצירת הקשר.",
  alternates: { canonical: `${siteUrl}/privacy` },
  robots: { index: true, follow: true },
};

const UPDATED = "נובמבר 2026";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="content" className="px-4 pt-28 pb-20 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <span className="section-eyebrow mb-4">משפטי</span>
          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            מדיניות פרטיות
          </h1>
          <p className="mt-3 text-sm text-slatecool">עודכן לאחרונה: {UPDATED}</p>

          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ivory/85">
            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">מי אנחנו</h2>
              <p className="mt-2">
                Multi Studio בונה אתרים, דפי נחיתה ואוטומציות לעסקים. מסמך זה מסביר
                אילו פרטים נאספים באתר, לשם מה, וכיצד תוכלו לממש את זכויותיכם.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">אילו פרטים אנחנו אוספים</h2>
              <p className="mt-2">
                אנחנו אוספים רק את מה שאתם בוחרים למסור בטופס יצירת הקשר:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pe-5 marker:text-accent">
                <li>שם מלא</li>
                <li>מספר טלפון</li>
                <li>כתובת אימייל (אופציונלי)</li>
                <li>סוג השירות שמעניין אתכם</li>
                <li>טווח תקציב (אם בחרתם לציין)</li>
                <li>תוכן ההודעה שתכתבו</li>
              </ul>
              <p className="mt-3">
                אין חובה חוקית למסור את הפרטים, אך בלעדיהם לא נוכל לחזור אליכם.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">למה אנחנו משתמשים בפרטים</h2>
              <p className="mt-2">
                הפרטים משמשים אך ורק כדי ליצור איתכם קשר ולטפל בפנייה שלכם. איננו
                מוכרים את הפרטים ואיננו מעבירים אותם לצד שלישי לצורכי שיווק.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">איפה הפרטים נשמרים</h2>
              <p className="mt-2">
                הפנייה נשמרת במערכת ניהול הפניות שלנו ומעובדת אצל ספקי תשתית ואירוח
                מקובלים, בהתאם לצורך בטיפול בפנייה. אנחנו פועלים לשמור על הפרטים
                בצורה סבירה ומקובלת, ומחזיקים אותם רק כל עוד נדרש לטיפול בפנייה
                ולמעקב עסקי סביר.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">עוגיות ומעקב</h2>
              <p className="mt-2">
                האתר אינו משתמש בעוגיות פרסום או במעקב שיווקי אחר הגלישה שלכם.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">הזכויות שלכם</h2>
              <p className="mt-2">
                לפי חוק הגנת הפרטיות, אתם רשאים לבקש לעיין בפרטים שמסרתם, לתקן אותם
                או לבקש את מחיקתם. לכל בקשה בנושא פרטיות ניתן לפנות אלינו דרך{" "}
                <Link href="/#contact" className="text-accent hover:underline">
                  טופס יצירת הקשר
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">שינויים במדיניות</h2>
              <p className="mt-2">
                אנחנו עשויים לעדכן מסמך זה מעת לעת. הגרסה העדכנית תמיד תופיע בעמוד זה,
                עם תאריך העדכון למעלה.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
