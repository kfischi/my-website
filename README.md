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

## Live services

- **Sanity** — a dedicated project (`hhoubc7p`, dataset `production`, public
  read) is wired in as the default, pre-loaded with the five case studies.
  The site is Sanity-powered with no env configuration; edit content via
  `npm run sanity:dev`.
- **Neon** — set `DATABASE_URL` (e.g. in Netlify → Environment variables) to
  persist leads. The `leads` table **self-provisions on first write**, so no
  manual SQL step is required. `db/schema.sql` is kept as the canonical
  reference / for manual setup:

  ```bash
  psql "$DATABASE_URL" -f db/schema.sql
  ```

## Deploy (Netlify)

`netlify.toml` configures the official Next.js runtime (SSR + `/api/leads` as
a Function). In the Netlify dashboard: **Add new site → Import from GitHub →
`kfischi/my-website`**, then deploy. Add `DATABASE_URL` under Environment
variables to turn on lead persistence.
