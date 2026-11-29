import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

import {
  BUDGET_OPTIONS,
  BUDGET_VALUES,
  SERVICE_OPTIONS,
  SERVICE_VALUES,
  type BudgetTier,
  type LeadApiResponse,
  type LeadInput,
  type ServiceType,
} from "@/types/lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISRAELI_PHONE_PATTERN = /^0(5\d|[2-489])-?\d{7}$/;

type FieldErrors = Record<string, string>;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validate(body: Record<string, unknown>): {
  lead: LeadInput | null;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};

  const fullName = asString(body.fullName);
  if (fullName.length < 2) {
    errors.fullName = "נא להזין שם מלא";
  }

  const phoneRaw = asString(body.phone).replace(/[\s()]/g, "");
  if (!ISRAELI_PHONE_PATTERN.test(phoneRaw)) {
    errors.phone = "נא להזין מספר טלפון ישראלי תקין";
  }

  const emailRaw = asString(body.email);
  let email: string | null = null;
  if (emailRaw.length > 0) {
    if (EMAIL_PATTERN.test(emailRaw)) {
      email = emailRaw;
    } else {
      errors.email = "כתובת האימייל אינה תקינה";
    }
  }

  const serviceRaw = asString(body.serviceType);
  const serviceType = (SERVICE_VALUES as readonly string[]).includes(serviceRaw)
    ? (serviceRaw as ServiceType)
    : null;
  if (!serviceType) {
    errors.serviceType = "נא לבחור סוג שירות";
  }

  const budgetRaw = asString(body.budgetTier);
  let budgetTier: BudgetTier | null = null;
  if (budgetRaw.length > 0) {
    if ((BUDGET_VALUES as readonly string[]).includes(budgetRaw)) {
      budgetTier = budgetRaw as BudgetTier;
    } else {
      errors.budgetTier = "טווח התקציב אינו תקין";
    }
  }

  const message = asString(body.message);
  if (message.length < 10) {
    errors.message = "נא לפרט מעט יותר על הפרויקט (לפחות 10 תווים)";
  } else if (message.length > 2000) {
    errors.message = "ההודעה ארוכה מדי";
  }

  if (Object.keys(errors).length > 0 || !serviceType) {
    return { lead: null, errors };
  }

  const sourcePage = asString(body.sourcePage) || "multibrawn-portfolio";

  return {
    lead: {
      fullName,
      phone: phoneRaw,
      email,
      serviceType,
      budgetTier,
      message,
      sourcePage,
    },
    errors,
  };
}

// Ensure the `leads` table exists — runs once per cold start so the app is
// plug-and-play: set DATABASE_URL and the schema self-provisions on first write.
let schemaReady: Promise<void> | null = null;

async function persistLead(lead: LeadInput): Promise<boolean> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return false;
  }

  const sql = neon(databaseUrl);

  if (!schemaReady) {
    schemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id           BIGSERIAL PRIMARY KEY,
          full_name    TEXT NOT NULL,
          phone        TEXT NOT NULL,
          email        TEXT,
          service_type TEXT NOT NULL,
          budget_tier  TEXT,
          message      TEXT NOT NULL,
          source_page  TEXT DEFAULT 'multibrawn-portfolio',
          created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC)`;
    })().catch((error: unknown) => {
      schemaReady = null; // allow a retry on the next request
      throw error;
    });
  }
  await schemaReady;

  await sql`
    INSERT INTO leads
      (full_name, phone, email, service_type, budget_tier, message, source_page)
    VALUES
      (${lead.fullName}, ${lead.phone}, ${lead.email}, ${lead.serviceType},
       ${lead.budgetTier}, ${lead.message}, ${lead.sourcePage})
  `;
  return true;
}

/**
 * Automation: mirror each lead into the Multibrawn Airtable CRM. Best-effort —
 * runs in parallel with the DB write and never blocks or fails the response.
 * Set AIRTABLE_TOKEN (a Personal Access Token) to enable.
 */
async function notifyAirtable(lead: LeadInput): Promise<void> {
  const token = process.env.AIRTABLE_TOKEN;
  if (!token) {
    return;
  }

  const baseId = process.env.AIRTABLE_BASE_ID ?? "appNwNlYs6cWkoVsS";
  const table = process.env.AIRTABLE_TABLE ?? "Leads";

  const serviceLabel =
    SERVICE_OPTIONS.find((option) => option.value === lead.serviceType)?.label ??
    lead.serviceType;
  const budgetLabel = lead.budgetTier
    ? (BUDGET_OPTIONS.find((option) => option.value === lead.budgetTier)?.label ??
      "לא צוין")
    : "לא צוין";

  await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      typecast: true,
      fields: {
        "שם מלא": lead.fullName,
        "טלפון": lead.phone,
        "אימייל": lead.email ?? "",
        "שירות": serviceLabel,
        "תקציב": budgetLabel,
        "הודעה": lead.message,
        "מקור": lead.sourcePage,
        "סטטוס": "חדש",
        "התקבל": new Date().toISOString(),
      },
    }),
  });
}

export async function POST(request: Request): Promise<NextResponse<LeadApiResponse>> {
  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
    body = typeof parsed === "object" && parsed !== null ? (parsed as Record<string, unknown>) : {};
  } catch {
    return NextResponse.json(
      { ok: false, errors: {}, message: "בקשה לא תקינה" },
      { status: 400 },
    );
  }

  // Honeypot: a filled "company" field means a bot. Pretend success so it moves
  // on, but persist and notify nothing.
  if (asString(body.company).length > 0) {
    return NextResponse.json(
      { ok: true, persisted: false, message: "הפנייה התקבלה. נחזור אליך בהקדם." },
      { status: 200 },
    );
  }

  const { lead, errors } = validate(body);

  if (!lead) {
    return NextResponse.json(
      { ok: false, errors, message: "נא לתקן את השדות המסומנים" },
      { status: 422 },
    );
  }

  // Fire the CRM automation in parallel; swallow its errors so it can never
  // break lead capture.
  const automation = notifyAirtable(lead).catch(() => undefined);

  try {
    const persisted = await persistLead(lead);
    await automation;
    return NextResponse.json(
      {
        ok: true,
        persisted,
        message: persisted
          ? "הפנייה התקבלה — נחזור אליך בהקדם."
          : "הפנייה התקבלה. נחזור אליך בהקדם.",
      },
      { status: 200 },
    );
  } catch {
    await automation;
    return NextResponse.json(
      {
        ok: false,
        errors: {},
        message: "אירעה תקלה זמנית בשמירת הפנייה. נסו שוב בעוד רגע.",
      },
      { status: 500 },
    );
  }
}
