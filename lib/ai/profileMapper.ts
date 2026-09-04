import {
  EMPTY_PORTFOLIO_EXPOSURE,
  mapLegacyLoanCategory,
} from "./financialDomain";
import type { MoneyAmount, PortfolioExposure } from "./financialDomain";
import type { RiskContext } from "./riskEngine";
import type { UserProfile } from "./userProfile";

function nonNegativeAmount(value: number): MoneyAmount {
  return Number.isFinite(value) ? Math.max(value, 0) : 0;
}

export function mapProfileToRiskContext(
  profile: UserProfile,
  exposure: PortfolioExposure = EMPTY_PORTFOLIO_EXPOSURE
): RiskContext {
  const income = nonNegativeAmount(Number(profile.income));
  const monthlyExpenses = nonNegativeAmount(Number(profile.expenses));
  const totalCapital = nonNegativeAmount(Number(profile.capital));
  const monthlySurplus = Math.max(income - monthlyExpenses, 0);

  // Legacy profiles do not contain this field. Keep the existing three-month
  // surplus estimate, capped so the reserve cannot exceed total capital.
  const fallbackEmergencyFund = Math.min(totalCapital, monthlySurplus * 3);
  const emergencyFund = Math.min(
    totalCapital,
    profile.emergencyFund === undefined
      ? fallbackEmergencyFund
      : nonNegativeAmount(Number(profile.emergencyFund))
  );

  const availableCash = Math.max(totalCapital - emergencyFund, 0);
  const investableCash = Math.min(totalCapital * 0.2, availableCash);

  return {
    currency: profile.currency,
    totalCapital,
    emergencyFund,
    availableCash,
    investableCash,
    monthlyExpenses,
    debt: mapLegacyLoanCategory(profile.loans),
    portfolio: {
      ...exposure,
      cash: nonNegativeAmount(exposure.cash),
      gold: nonNegativeAmount(exposure.gold),
      stocks: nonNegativeAmount(exposure.stocks),
      crypto: nonNegativeAmount(exposure.crypto),
      realEstate: nonNegativeAmount(exposure.realEstate),
    },
    riskLevel: profile.riskLevel,
  };
}
