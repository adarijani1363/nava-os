import { generateDecision } from "./decisionEngine";
import type { DecisionInput, DecisionResult } from "./decisionEngine";
import { generateExplainableDecision } from "./explainableEngine";
import type { ExplainResult } from "./explainableEngine";
import { generateExplanation } from "./explanationEngine";
import type { ExplanationResult } from "./explanationEngine";
import { generateRecommendation } from "./recommendationEngine";
import type { Recommendation } from "./recommendationEngine";
import type { RiskLevel } from "./userProfile";

export interface UnifiedDecisionResult extends DecisionResult {
  goal: string;
  riskProfile: RiskLevel;
  financialHealthScore: number;
  recommendation: Recommendation;
  explanation: ExplanationResult;
  explainable: ExplainResult;
}

export function generateUnifiedDecision(
  input: DecisionInput
): UnifiedDecisionResult {
  const decision = generateDecision(input);
  const goal = input.goal.trim();
  const riskProfile = input.risk.riskLevel;
  const financialHealthScore = decision.riskAnalysis.score;
  const recommendation = generateRecommendation(goal, riskProfile, decision.action);
  const explanation = generateExplanation({
    decision,
    recommendation,
    goal,
    riskProfile,
  });
  const explainable = generateExplainableDecision(
    decision.riskAnalysis.score,
    decision.marketAnalysis.marketScore
  );

  return {
    ...decision,
    goal,
    riskProfile,
    financialHealthScore,
    recommendation,
    explanation,
    explainable,
  };
}
