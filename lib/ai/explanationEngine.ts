import type { DecisionResult } from "./decisionEngine";
import type { Recommendation } from "./recommendationEngine";
import type { RiskLevel } from "./userProfile";

export interface ExplanationResult {
  title: string;
  summary: string;
  actions: string[];
}

export interface ExplanationInput {
  decision: DecisionResult;
  recommendation: Recommendation;
  goal: string;
  riskProfile: RiskLevel;
}

export function generateExplanation(input: ExplanationInput): ExplanationResult {
  const { decision, recommendation } = input;
  const warnings = [
    ...decision.riskAnalysis.warnings.map((warning) => warning.message),
    ...decision.marketAnalysis.warnings,
  ];

  if (decision.action === "WAIT") {
    return {
      title: "NAVA recommends waiting",
      summary: decision.reason,
      actions: warnings.length > 0
        ? warnings
        : [
            "Maintain the recommended defensive allocation",
            "Wait for stronger supporting conditions",
            "Review the decision before adding exposure",
          ],
    };
  }

  if (decision.action === "AVOID") {
    return {
      title: "NAVA recommends avoiding this move",
      summary: decision.reason,
      actions: [
        recommendation.reason,
        ...warnings,
      ].filter((item, index, items) => items.indexOf(item) === index),
    };
  }

  return {
    title: "NAVA investment conditions are acceptable",
    summary: decision.reason,
    actions: [
      recommendation.reason,
      "Maintain diversification",
      "Monitor market conditions",
    ],
  };
}
