import Link from "next/link";

const LINKS: readonly { href: string; label: string }[] = [
  { href: "/work", label: "עבודות" },
  { href: "/#services", label: "שירותים" },
  { href: "/#process", label: "איך זה עובד" },
  { href: "/#faq", label: "שאלות נפוצות" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-button text-white">
            <span className="font-display text-lg font-bold leading-none">M</span>
          </span>
          <div className="leading-tight">
            <p dir="ltr" className="font-display text-[15px] font-semibold text-ivory">Multi&nbsp;Studio</p>
            <p className="text-xs text-slatecool">נוכחות דיגיטלית שעובדת בשבילך</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="ניווט תחתון">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slatecool transition-colors hover:text-ivory"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="#contact"
          className="text-sm text-slatecool transition-colors hover:text-accent"
        >
          דברו איתנו
        </a>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slatecool/70">
          © {year} Multi Studio — כל הזכויות שמורות. נבנה ב-Next.js.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/privacy"
            className="text-xs text-slatecool/70 transition-colors hover:text-accent"
          >
            מדיניות פרטיות
          </Link>
          <Link
            href="/accessibility"
            className="text-xs text-slatecool/70 transition-colors hover:text-accent"
          >
            הצהרת נגישות
          </Link>
          <Link
            href="/studio"
            className="text-xs text-slatecool/50 transition-colors hover:text-accent"
          >
            ניהול תוכן
          </Link>
        </div>
      </div>
    </footer>
  );
}
