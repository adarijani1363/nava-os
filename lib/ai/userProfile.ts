import type { CurrencyCode, MoneyAmount } from "./financialDomain";
import { INTERNAL_CURRENCY } from "./financialDomain";

export type RiskLevel = "low" | "medium" | "high";

export interface UserProfile {
  name: string;
  income: MoneyAmount;
  expenses: MoneyAmount;
  loans: string;
  capital: MoneyAmount;
  emergencyFund?: MoneyAmount;
  currency: CurrencyCode;
  goal: string;
  riskLevel: RiskLevel;
}

const defaultProfile: UserProfile = {
  name: "",
  income: 0,
  expenses: 0,
  loans: "",
  capital: 0,
  currency: INTERNAL_CURRENCY,
  goal: "",
  riskLevel: "medium",
};

export function parseUserProfile(value: unknown): UserProfile | null {
  if (!value || typeof value !== "object") return null;
  const parsed = value as Record<string, unknown>;

  return {
    name: typeof parsed.name === "string" ? parsed.name : "",
    income: Number.isFinite(Number(parsed.income)) ? Number(parsed.income) : 0,
    expenses: Number.isFinite(Number(parsed.expenses)) ? Number(parsed.expenses) : 0,
    loans: typeof parsed.loans === "string" ? parsed.loans : "",
    capital: Number.isFinite(Number(parsed.capital)) ? Number(parsed.capital) : 0,
    emergencyFund:
      Number.isFinite(Number(parsed.emergencyFund)) && Number(parsed.emergencyFund) >= 0
        ? Number(parsed.emergencyFund)
        : undefined,
    currency: INTERNAL_CURRENCY,
    goal: typeof parsed.goal === "string" ? parsed.goal : "",
    riskLevel:
      parsed.riskLevel === "low" || parsed.riskLevel === "high"
        ? parsed.riskLevel
        : "medium",
  };
}

export function isValidUserProfile(profile: UserProfile | null): profile is UserProfile {
  return Boolean(
    profile &&
    profile.name.trim() &&
    Number.isFinite(profile.income) && profile.income >= 0 &&
    Number.isFinite(profile.expenses) && profile.expenses >= 0 &&
    profile.loans.trim() &&
    Number.isFinite(profile.capital) && profile.capital >= 0 &&
    ["حفظ سرمایه", "رشد سرمایه", "درآمدزایی"].includes(profile.goal) &&
    ["low", "medium", "high"].includes(profile.riskLevel)
  );
}

export function resolveDashboardRoute(
  profile: UserProfile | null,
  onboardingComplete: boolean
): "/dashboard" | "/onboarding" {
  // A structurally complete stored profile remains valid for users created
  // before the completion flag existed.
  return isValidUserProfile(profile) && (onboardingComplete || profile !== null)
    ? "/dashboard"
    : "/onboarding";
}

export function getStoredUserProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem("nava-profile");
    return saved ? parseUserProfile(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

export function getUserProfile(): UserProfile {
  return getStoredUserProfile() ?? defaultProfile;
}
