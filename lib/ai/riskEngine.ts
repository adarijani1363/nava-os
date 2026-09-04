import type {
  CurrencyCode,
  DebtProfile,
  MoneyAmount,
  PortfolioExposure,
} from "./financialDomain";

export interface RiskContext {
  currency: CurrencyCode;
  totalCapital: MoneyAmount;
  availableCash: MoneyAmount;
  emergencyFund: MoneyAmount;
  monthlyExpenses: MoneyAmount;
  debt: DebtProfile;
  investableCash: MoneyAmount;
  portfolio: PortfolioExposure;
  riskLevel: "low" | "medium" | "high";
}

export interface RiskResult {
  allow: boolean;
  score: number;
  reason: string;
  warnings: RiskWarning[];
}

type RiskWarning = {
  level: "low" | "medium" | "high";
  message: string;
};

export function evaluateRisk(context: RiskContext): RiskResult {
  const warnings: RiskWarning[] = [];
  let score = 100;

  if (context.emergencyFund < context.monthlyExpenses * 3) {
    score -= 25;
    warnings.push({
      level: "high",
      message: "Emergency fund is below recommended level",
    });
  }

  if (
    context.debt.hasDebt &&
    context.availableCash < context.monthlyExpenses * 2
  ) {
    score -= 20;
    warnings.push({
      level: "high",
      message: "Active loans with limited cash liquidity",
    });
  }

  // Onboarding provides debt severity, not a monetary balance. A high category
  // therefore replaces the invalid count-versus-money comparison.
  if (context.debt.category === "high") {
    score -= 15;
    warnings.push({
      level: "medium",
      message: "Debt level is high compared to income capacity",
    });
  }

  const investedExposure =
    context.portfolio.crypto +
    context.portfolio.gold +
    context.portfolio.stocks +
    context.portfolio.realEstate;

  if (investedExposure > 0) {
    const cryptoRatio = context.portfolio.crypto / investedExposure;

    if (cryptoRatio > 0.5 && context.riskLevel === "low") {
      score -= 25;
      warnings.push({
        level: "high",
        message: "Crypto exposure is too high for your risk profile",
      });
    }
  }

  if (context.riskLevel === "low" && context.portfolio.crypto > 0) {
    score -= 15;
    warnings.push({
      level: "medium",
      message: "Investment choice does not match your risk profile",
    });
  }

  if (
    context.riskLevel === "low" &&
    context.investableCash > context.availableCash * 0.3
  ) {
    score -= 20;
    warnings.push({
      level: "high",
      message: "Investment amount is too aggressive for your profile",
    });
  }

  return {
    allow: score >= 60,
    score,
    reason: score >= 60
      ? "Risk level acceptable"
      : "High financial risk detected",
    warnings,
  };
}
