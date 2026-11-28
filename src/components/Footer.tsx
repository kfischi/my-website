import Link from "next/link";

const LINKS: readonly { href: string; label: string }[] = [
  { href: "#projects", label: "פרויקטים" },
  { href: "#services", label: "יכולות ושירותים" },
  { href: "#process", label: "תהליך העבודה" },
  { href: "#faq", label: "שאלות נפוצות" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-champagne-soft to-champagne-deep text-obsidian">
            <span className="font-serif text-lg font-bold leading-none">M</span>
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ivory">Multibrawn</p>
            <p className="text-xs text-slatecool">סטודיו דיגיטלי הנדסי</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="ניווט תחתון">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slatecool transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://multibrawn.co.il"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-slatecool transition-colors hover:text-champagne"
          dir="ltr"
        >
          multibrawn.co.il
        </a>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slatecool/70">
          © {year} Multibrawn — כל הזכויות שמורות. נבנה ב-Next.js.
        </p>
        <Link
          href="/studio"
          className="text-xs text-slatecool/50 transition-colors hover:text-champagne"
        >
          ניהול תוכן
        </Link>
      </div>
    </footer>
  );
}
