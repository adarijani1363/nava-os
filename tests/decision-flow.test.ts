import test from "node:test";
import assert from "node:assert/strict";

const { generateDecision } = await import("../lib/ai/decisionEngine.ts");

const baseRisk = {
  currency: "IRR" as const,
  totalCapital: 100_000_000,
  availableCash: 10_000_000,
  emergencyFund: 90_000_000,
  monthlyExpenses: 20_000_000,
  debt: {
    category: "none" as const,
    hasDebt: false,
    outstandingAmount: null,
    monthlyPayment: null,
  },
  investableCash: 10_000_000,
  portfolio: {
    cash: 0,
    crypto: 0,
    gold: 0,
    stocks: 0,
    realEstate: 0,
  },
};

const favorableMarket = {
  goldTrend: "up" as const,
  cryptoTrend: "up" as const,
  dollarTrend: "neutral" as const,
  inflationLevel: "medium" as const,
};

test("low-risk capital-preservation profile waits in the current favorable market", () => {
  const decision = generateDecision({
    risk: { ...baseRisk, riskLevel: "low" },
    market: favorableMarket,
    goal: "حفظ سرمایه",
  });

  assert.equal(decision.action, "WAIT");
  assert.equal(decision.confidence, 70);
  assert.equal(decision.riskAnalysis.score, 80);
  assert.equal(decision.marketAnalysis.marketScore, 65);
});

test("high-risk growth profile buys in the current favorable market", () => {
  const decision = generateDecision({
    risk: { ...baseRisk, riskLevel: "high" },
    market: favorableMarket,
    goal: "رشد سرمایه",
  });

  assert.equal(decision.action, "BUY");
  assert.equal(decision.confidence, 94);
  assert.equal(decision.riskAnalysis.score, 100);
  assert.equal(decision.marketAnalysis.marketScore, 65);
});
