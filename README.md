# Multibrawn — סטודיו דיגיטלי הנדסי

פלטפורמת פורטפוליו ולידים עבור **Multibrawn** — סטודיו דיגיטלי שבונה אתרים, דפי
נחיתה, אוטומציות AI ווואטסאפ ושיווק. אתר מהיר, RTL מלא, בגימור פרימיום.

## Tech Stack

- **Next.js 15** (App Router) · **TypeScript** (`strict`) · **Tailwind CSS 3**
- **Framer Motion** — מיקרו-אינטראקציות, חשיפות בגלילה, מעברי מודאל נגישים
- **Sanity** — ניהול תוכן הפרויקטים (Studio עצמאי)
- **Cloudinary** — וידאו תצוגה מקדימה (`cloudinaryPreviewUrl`)
- **Neon PostgreSQL** — קליטת לידים דרך `POST /api/leads`

## Getting Started

```bash
npm install
npm run dev          # http://localhost:3000
```

האתר רץ במלואו ללא משתני סביבה — על נתוני seed עשירים (`src/data/seedProjects.ts`)
ועם fallback חינני לטופס הלידים. להפעלה מלאה, העתיקו `.env.example` ל-`.env.local`.

## Scripts

| Script | תיאור |
| --- | --- |
| `npm run dev` | פיתוח מקומי |
| `npm run build` | בילד production |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run sanity:dev` | הרצת Sanity Studio מקומית |
| `npm run sanity:deploy` | פריסת ה-Studio |

## Architecture

```
src/
  app/
    layout.tsx            # fonts (Heebo + Frank Ruhl Libre), metadata, dir="rtl"
    page.tsx              # Server Component — fetches projects, composes sections
    globals.css           # obsidian palette, spotlight, reduced-motion
    api/leads/route.ts    # POST handler — validation + parameterized Neon SQL
  components/             # Navbar, Hero, ProofStrip, Portfolio, CaseStudyModal, …
  data/seedProjects.ts    # חמשת הפרויקטים האמיתיים (seed/fallback)
  lib/
    sanity.client.ts      # @sanity/client (null when unconfigured)
    projects.ts           # Sanity fetch → seed fallback
  types/                  # project.ts · lead.ts (single source of truth)
sanity/
  schemas/project.ts      # document type `project`
  schemas/index.ts
sanity.config.ts          # Standalone Studio config
db/schema.sql             # leads table
```

## Data Flow

- **Projects** — `getProjects()` reads from Sanity when
  `NEXT_PUBLIC_SANITY_PROJECT_ID` + `NEXT_PUBLIC_SANITY_DATASET` exist, and falls
  back seamlessly to the seed data otherwise (or on any fetch error).
- **Leads** — `POST /api/leads` validates strictly, writes to Neon with
  parameterized SQL when `DATABASE_URL` is set, and returns a safe JSON
  acknowledgement when it is not.

## Database

```bash
psql "$DATABASE_URL" -f db/schema.sql
```
