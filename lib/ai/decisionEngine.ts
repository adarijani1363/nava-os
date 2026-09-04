
import {
  evaluateRisk,
} from "./riskEngine";
import type { RiskContext, RiskResult } from "./riskEngine";

import {
  analyzeMarket,
} from "./marketEngine";
import type { MarketAnalysis, MarketContext } from "./marketEngine";

export interface FinalDecision {
  action:
    | "BUY"
    | "WAIT"
    | "AVOID";

  confidence: number;

  reason: string;
}

export interface DecisionInput {
  risk: RiskContext;
  market: MarketContext;
  goal: string;
}

export interface DecisionResult extends FinalDecision {
  riskAnalysis: RiskResult;
  marketAnalysis: MarketAnalysis;
}

export function generateDecision(
  input: DecisionInput
): DecisionResult {
const { risk: riskContext, market, goal: suppliedGoal } = input;

// ارزیابی ریسک مالی
const risk =
  evaluateRisk(riskContext);

const goal =
  suppliedGoal.trim();

// تحلیل شرایط بازار
const marketAnalysis =
  analyzeMarket(market);

const withAnalysis = (
  decision: FinalDecision
): DecisionResult => ({
  ...decision,
  riskAnalysis: risk,
  marketAnalysis,
});

// امتیاز اولیه بر اساس بازار و ریسک مالی

const goalAdjustment =
  goal === "حفظ سرمایه"
    ? -10
    : goal === "رشد سرمایه"
      ? 5
      : goal === "درآمدزایی"
        ? -5
        : 0;

let confidence =
  Math.max(
    0,
    Math.min(
      100,
      Math.round(
        marketAnalysis.marketScore * 0.6 +
        risk.score * 0.4 +
        goalAdjustment
      )
    )
  );

  /*
   * ==================================================
   * RISK LEVEL
   * ==================================================
   */

  if (riskContext.riskLevel === "low") {
    /*
     * کاربر کم‌ریسک است.
     * بنابراین کمی از اعتماد به BUY کم می‌کنیم.
     */
    if (
      marketAnalysis.marketScore >= 65
    ) {
      confidence -= 10;
    }
  }

  if (riskContext.riskLevel === "high") {
    /*
     * کاربر ریسک‌پذیر است.
     * در شرایط بازار مثبت کمی امتیاز اضافه می‌کنیم.
     */
    if (
      marketAnalysis.marketScore >= 65
    ) {
      confidence += 5;
    }
  }

  /*
   * محدود کردن confidence
   * بین 0 و 100
   */
  confidence =
    Math.max(
      0,
      Math.min(
        100,
        confidence
      )
    );

  /*
   * ==================================================
   * FINANCIAL RISK OVERRIDE
   * ==================================================
   *
   * اگر وضعیت مالی کاربر مناسب نباشد،
   * حتی بازار خوب هم نباید باعث BUY شود.
   */

  if (!risk.allow) {
  return withAnalysis({
    action: "WAIT",
    confidence: Math.max(confidence, 80),
    reason:
      risk.warnings[0]?.message ??
      "Financial risk detected",
  });
}

  /*
   * ==================================================
   * GOAL-BASED DECISION
   * ==================================================
   */

  
  

  /*
   * اهداف محافظه‌کارانه
   */
  const preservationGoal =
    goal.includes("حفظ") ||
    goal.includes("امن") ||
    goal.includes("سرمایه") &&
    goal.includes("حفاظت");

  /*
   * اهداف رشد
   */
  const growthGoal =
    goal.includes("رشد") ||
    goal.includes("سود") ||
    goal.includes("افزایش");

  /*
   * ==================================================
   * LOW RISK + PRESERVATION
   * ==================================================
   */

  if (
    riskContext.riskLevel === "low" &&
    preservationGoal
  ) {

    if (
      marketAnalysis.marketScore < 75
    ) {

      return withAnalysis({
        action: "WAIT",

        confidence:
          Math.max(
            70,
            confidence
          ),

        reason:
          "Your goal is capital preservation and current market conditions do not justify additional risk.",
      });
    }
  }

  /*
   * ==================================================
   * LOW RISK
   * ==================================================
   */

  if (
    riskContext.riskLevel === "low" &&
    marketAnalysis.marketScore >= 65
  ) {

    return withAnalysis({
      action: "BUY",

      confidence:
        Math.max(
          65,
          confidence
        ),

      reason:
        growthGoal
          ? "Market conditions are favorable, but the strategy remains conservative because your risk profile is low."
          : "Market conditions are acceptable for a controlled and conservative investment.",
    });
  }

  /*
   * ==================================================
   * HIGH RISK + GROWTH
   * ==================================================
   */

  if (
    riskContext.riskLevel === "high" &&
    growthGoal
  ) {

    if (
      marketAnalysis.marketScore >= 60
    ) {

      return withAnalysis({
        action: "BUY",

        confidence:
          Math.min(
            100,
            confidence + 5
          ),

        reason:
          "Market conditions and your growth-oriented risk profile support a more aggressive investment strategy.",
      });
    }
  }

  /*
   * ==================================================
   * GENERAL BUY
   * ==================================================
   */

 const marketScore =
  marketAnalysis.marketScore;

const riskScore =
  risk.score;

const isGrowthGoal =
  goal === "رشد سرمایه";

const isIncomeGoal =
  goal === "درآمدزایی";

const isCapitalProtectionGoal =
  goal === "حفظ سرمایه";


// ================= BUY =================

if (
  marketScore >= 65 &&
  riskScore >= 70 &&
  (isGrowthGoal || isIncomeGoal)
) {
  return withAnalysis({
    action: "BUY",
    confidence,
    reason:
      isGrowthGoal
        ? "Market conditions and your risk profile support controlled growth"
        : "Market conditions support a controlled income-focused strategy",
  });
}


// ================= WAIT =================

if (
  isCapitalProtectionGoal &&
  marketScore > 40
) {
  return withAnalysis({
    action: "WAIT",
    confidence,
    reason:
      "Your goal is capital protection, so NAVA recommends waiting for a stronger and safer opportunity",
  });
}


if (
  isIncomeGoal &&
  marketScore >= 45 &&
  marketScore < 65
) {
  return withAnalysis({
    action: "WAIT",
    confidence,
    reason:
      "Market conditions are not yet strong enough for an income-focused strategy",
  });
}


if (
  isGrowthGoal &&
  marketScore > 40 &&
  marketScore < 65
) {
  return withAnalysis({
    action: "WAIT",
    confidence,
    reason:
      "Growth conditions are not strong enough yet; NAVA recommends patience",
  });
}


// ================= AVOID =================

if (
  marketScore <= 40 ||
  riskScore < 60
) {
  return withAnalysis({
    action: "AVOID",
    confidence,
    reason:
      riskScore < 60
        ? "Financial risk is currently too high for a new investment"
        : "Market uncertainty is currently too high",
  });
}


// ================= DEFAULT =================

return withAnalysis({
  action: "WAIT",
  confidence,
  reason:
    "Current conditions require patience",
});
}
