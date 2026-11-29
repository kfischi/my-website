import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studio.multibrawn.co.il";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description:
    "האתר של Multi Studio נבנה בהתאם לעקרונות הנגישות (תקן ישראלי 5568 / WCAG 2.1 ברמה AA).",
  alternates: { canonical: `${siteUrl}/accessibility` },
  robots: { index: true, follow: true },
};

const UPDATED = "נובמבר 2026";

export default function AccessibilityPage() {
  return (
    <>
      <Navbar />
      <main id="content" className="px-4 pt-28 pb-20 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <span className="section-eyebrow mb-4">נגישות</span>
          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            הצהרת נגישות
          </h1>
          <p className="mt-3 text-sm text-slatecool">עודכן לאחרונה: {UPDATED}</p>

          <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ivory/85">
            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">המחויבות שלנו</h2>
              <p className="mt-2">
                אנחנו רואים חשיבות בכך שהאתר יהיה נגיש לכלל המשתמשים, כולל אנשים עם
                מוגבלות. האתר נבנה מתוך שאיפה לעמוד בעקרונות תקן ישראלי 5568 ובהנחיות
                הנגישות הבינלאומיות WCAG 2.1 ברמה AA.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">מה יושם באתר</h2>
              <ul className="mt-3 list-disc space-y-1.5 pe-5 marker:text-accent">
                <li>מבנה HTML סמנטי וכותרות היררכיות</li>
                <li>ניווט מלא במקלדת ומיקוד (focus) נראה לעין</li>
                <li>קישור דילוג ישיר לתוכן המרכזי</li>
                <li>ניגודיות צבעים תקינה לטקסט</li>
                <li>טקסט חלופי לתמונות וכיתובים לשדות הטופס</li>
                <li>כיבוד העדפת המערכת להפחתת תנועה (prefers-reduced-motion)</li>
                <li>תמיכה בכיווניות ימין-לשמאל (RTL) ובהגדלת טקסט</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">שיפור מתמשך</h2>
              <p className="mt-2">
                הנגשת אתר היא תהליך מתמשך. אנחנו ממשיכים לבדוק ולשפר את הנגישות לאורך
                זמן. אם נתקלתם ברכיב שאינו נגיש או בקושי בשימוש — נשמח שתעדכנו אותנו
                כדי שנוכל לתקן.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-ivory">יצירת קשר בנושא נגישות</h2>
              <p className="mt-2">
                לפניות בנושא נגישות ניתן לפנות אלינו דרך{" "}
                <Link href="/#contact" className="text-accent hover:underline">
                  טופס יצירת הקשר
                </Link>
                , ונטפל בפנייה בהקדם.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
