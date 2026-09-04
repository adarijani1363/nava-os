/** All monetary values in the current local profile model are stored as IRR amounts. */
export type MoneyAmount = number;
export type CurrencyCode = "IRR";

export const INTERNAL_CURRENCY: CurrencyCode = "IRR";

export type DebtCategory = "none" | "low" | "medium" | "high" | "unknown";

export interface DebtProfile {
  category: DebtCategory;
  hasDebt: boolean;
  outstandingAmount: MoneyAmount | null;
  monthlyPayment: MoneyAmount | null;
}

export interface PortfolioExposure {
  cash: MoneyAmount;
  gold: MoneyAmount;
  stocks: MoneyAmount;
  crypto: MoneyAmount;
  realEstate: MoneyAmount;
}

export const EMPTY_PORTFOLIO_EXPOSURE: PortfolioExposure = {
  cash: 0,
  gold: 0,
  stocks: 0,
  crypto: 0,
  realEstate: 0,
};

export function mapLegacyLoanCategory(value: string): DebtProfile {
  const normalized = value.trim().toLowerCase().replace(/\.$/, "");
  let category: DebtCategory = "unknown";

  if (["ندارم", "none", "no"].includes(normalized)) category = "none";
  if (["کم", "low"].includes(normalized)) category = "low";
  if (["متوسط", "medium"].includes(normalized)) category = "medium";
  if (["زیاد", "high"].includes(normalized)) category = "high";

  return {
    category,
    // Preserve legacy behavior: any non-empty, non-"none" value means debt exists.
    hasDebt: normalized.length > 0 && category !== "none",
    outstandingAmount: null,
    monthlyPayment: null,
  };
}
