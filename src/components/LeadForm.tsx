"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";

import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  type BudgetTier,
  type LeadApiResponse,
  type ServiceType,
} from "@/types/lead";

import { Reveal } from "./Reveal";

type Status = "idle" | "submitting" | "success" | "error";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  serviceType: ServiceType | "";
  budgetTier: BudgetTier | "";
  message: string;
  /** Honeypot — real people never see or fill this; bots do. */
  company: string;
}

const EMPTY: FormState = {
  fullName: "",
  phone: "",
  email: "",
  serviceType: "",
  budgetTier: "",
  message: "",
  company: "",
};

const FIELD_CLASS =
  "w-full rounded-xl border border-black/[0.1] bg-obsidian-700/60 px-4 py-3 text-sm text-ivory placeholder:text-slatecool transition-colors focus:border-accent/50 focus:outline-none";

export function LeadForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string>("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]): void {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validateClient(): boolean {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "נא להזין שם מלא";
    }
    if (!/^0(5\d|[2-489])-?\d{7}$/.test(form.phone.replace(/[\s()]/g, ""))) {
      next.phone = "מספר טלפון ישראלי תקין";
    }
    if (form.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "כתובת אימייל תקינה";
    }
    if (!form.serviceType) {
      next.serviceType = "נא לבחור שירות";
    }
    if (form.message.trim().length < 10) {
      next.message = "לפחות 10 תווים";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (status === "submitting") {
      return;
    }
    if (!validateClient()) {
      setStatus("error");
      setFeedback("נא לתקן את השדות המסומנים");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          email: form.email || null,
          serviceType: form.serviceType,
          budgetTier: form.budgetTier || null,
          message: form.message,
          company: form.company,
          sourcePage: "multibrawn-portfolio",
        }),
      });

      const data = (await response.json()) as LeadApiResponse;

      if (data.ok) {
        setStatus("success");
        setFeedback(data.message);
        setForm(EMPTY);
      } else {
        setStatus("error");
        setErrors(data.errors);
        setFeedback(data.message);
      }
    } catch {
      setStatus("error");
      setFeedback("אירעה תקלה בשליחה. נסו שוב בעוד רגע.");
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-4 py-20 sm:py-28">
      {/* colourful glow behind the contact card */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[26rem] w-[44rem] max-w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(107,63,228,0.2),rgba(194,19,111,0.14)_45%,transparent_72%)] blur-2xl" aria-hidden />
      <div className="relative z-10 mx-auto max-w-5xl rounded-3xl bg-accent-gradient p-[2px] shadow-card">
        <div className="grid gap-10 rounded-[22px] bg-obsidian-800 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="section-eyebrow mb-4">דברו איתנו</span>
            <h2 className="text-balance font-serif text-3xl font-extrabold leading-tight sm:text-4xl">
              בואו נבנה יחד
              <br />
              <span className="accent-gradient-text">את הצעד הבא שלכם.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slatecool">
              ספרו לנו על העסק ועל מה שאתם רוצים להשיג, ונחזור אליכם עם כיוון
              ברור — בלי התחייבות ובלי שיחת מכירה לוחצת.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slatecool">
              {["תגובה תוך יום עסקים", "הצעה מותאמת, לא תבנית", "ליווי אישי מההתחלה"].map(
                (point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/15 text-accent">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {point}
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-xs font-medium text-slatecool">
                    שם מלא
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="השם שלך"
                    className={FIELD_CLASS}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-accent-soft">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-slatecool">
                    טלפון
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="050-0000000"
                    className={`${FIELD_CLASS} text-end`}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-accent-soft">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slatecool">
                  אימייל <span className="text-slatecool">(לא חובה)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="name@example.com"
                  className={`${FIELD_CLASS} text-end`}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-accent-soft">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="serviceType" className="mb-1.5 block text-xs font-medium text-slatecool">
                  סוג השירות
                </label>
                <select
                  id="serviceType"
                  value={form.serviceType}
                  onChange={(e) => update("serviceType", e.target.value as ServiceType | "")}
                  className={FIELD_CLASS}
                  aria-invalid={Boolean(errors.serviceType)}
                >
                  <option value="">בחרו שירות…</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.serviceType && <p className="mt-1 text-xs text-accent-soft">{errors.serviceType}</p>}
              </div>

              <div>
                <label htmlFor="budgetTier" className="mb-1.5 block text-xs font-medium text-slatecool">
                  טווח תקציב <span className="text-slatecool">(לא חובה)</span>
                </label>
                <select
                  id="budgetTier"
                  value={form.budgetTier}
                  onChange={(e) => update("budgetTier", e.target.value as BudgetTier | "")}
                  className={FIELD_CLASS}
                >
                  <option value="">בחרו טווח…</option>
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slatecool">
                  על הפרויקט
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="ספרו לנו מה אתם רוצים להשיג…"
                  className={`${FIELD_CLASS} resize-none`}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="mt-1 text-xs text-accent-soft">{errors.message}</p>}
              </div>

              {/* Honeypot: off-screen, hidden from AT and keyboard. Bots fill it; people don't. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden" tabIndex={-1}>
                <label htmlFor="company">אל תמלאו שדה זה</label>
                <input
                  id="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-button px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-obsidian/30 border-t-obsidian" />
                    שולח…
                  </>
                ) : (
                  "שליחת פנייה"
                )}
              </button>

              <AnimatePresence>
                {feedback && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl px-4 py-3 text-sm ${
                      status === "success"
                        ? "border border-accent/25 bg-accent/10 text-accent-soft"
                        : "border border-black/[0.1] bg-black/[0.03] text-slatecool"
                    }`}
                  >
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
