/**
 * Lead domain types — shared by the inquiry form and the /api/leads route.
 */

export type ServiceType =
  | "premium-website"
  | "landing-page"
  | "ai-automation"
  | "marketing-branding";

export type BudgetTier = "starter" | "growth" | "scale" | "enterprise";

export interface LeadInput {
  readonly fullName: string;
  readonly phone: string;
  readonly email: string | null;
  readonly serviceType: ServiceType;
  readonly budgetTier: BudgetTier | null;
  readonly message: string;
  readonly sourcePage: string;
}

export interface LeadApiSuccess {
  readonly ok: true;
  readonly persisted: boolean;
  readonly message: string;
}

export interface LeadApiError {
  readonly ok: false;
  readonly errors: Readonly<Record<string, string>>;
  readonly message: string;
}

export type LeadApiResponse = LeadApiSuccess | LeadApiError;

export const SERVICE_OPTIONS: readonly { value: ServiceType; label: string }[] = [
  { value: "premium-website", label: "אתר תדמית / מערכת פרימיום" },
  { value: "landing-page", label: "דף נחיתה ממוקד המרה" },
  { value: "ai-automation", label: "סוכן AI / אוטומציית וואטסאפ" },
  { value: "marketing-branding", label: "שיווק, מיתוג והפקת תוכן" },
];

export const BUDGET_OPTIONS: readonly { value: BudgetTier; label: string }[] = [
  { value: "starter", label: "עד ₪8,000" },
  { value: "growth", label: "₪8,000–20,000" },
  { value: "scale", label: "₪20,000–50,000" },
  { value: "enterprise", label: "₪50,000+" },
];

export const SERVICE_VALUES: readonly ServiceType[] = SERVICE_OPTIONS.map(
  (option) => option.value,
);

export const BUDGET_VALUES: readonly BudgetTier[] = BUDGET_OPTIONS.map(
  (option) => option.value,
);
