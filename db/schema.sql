-- ─────────────────────────────────────────────────────────────
-- Multibrawn Studio — Neon PostgreSQL schema
-- Apply with: psql "$DATABASE_URL" -f db/schema.sql
-- ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS leads (
  id          BIGSERIAL PRIMARY KEY,
  full_name   TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT,
  service_type TEXT NOT NULL,
  budget_tier TEXT,
  message     TEXT NOT NULL,
  source_page TEXT DEFAULT 'multibrawn-portfolio',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Fast reverse-chronological listing of incoming leads.
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
