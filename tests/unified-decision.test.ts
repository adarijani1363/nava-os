import test from "node:test";
import assert from "node:assert/strict";

import { generateUnifiedDecision } from "../lib/ai/decisionPipeline.ts";
import {
  getDecisionHistory,
  saveFinancialMemory,
} from "../lib/ai/memoryEngine.ts";

const baseRisk = {
  currency: "IRR" as const,
  totalCapital: 100_000_000,
  availableCash: 100_000_000,
  emergencyFund: 60_000_000,
  monthlyExpenses: 20_000_000,
  debt: {
    category: "none" as const,
    hasDebt: false,
    outstandingAmount: null,
    monthlyPayment: null,
  },
  investableCash: 20_000_000,
  portfolio: {
    cash: 100_000_000,
    gold: 0,
    stocks: 0,
    crypto: 0,
    realEstate: 0,
  },
};

const favorableMarket = {
  goldTrend: "up" as const,
  cryptoTrend: "up" as const,
  dollarTrend: "neutral" as const,
  inflationLevel: "medium" as const,
};

test("BUY growth/high-risk output is semantically unified", () => {
  const result = generateUnifiedDecision({
    risk: { ...baseRisk, riskLevel: "high" },
    market: favorableMarket,
    goal: "رشد سرمایه",
  });

  assert.equal(result.action, "BUY");
  assert.equal(result.riskProfile, "high");
  assert.equal(result.goal, "رشد سرمایه");
  assert.match(result.recommendation.reason, /growth|aggressive/i);
  assert.equal(result.explanation.summary, result.reason);
});

test("WAIT capital-preservation/low-risk output stays defensive and consistent", () => {
  const result = generateUnifiedDecision({
    risk: { ...baseRisk, riskLevel: "low" },
    market: favorableMarket,
    goal: "حفظ سرمایه",
  });

  assert.equal(result.action, "WAIT");
  assert.equal(result.recommendation.allocation[0].asset, "Cash");
  assert.equal(result.recommendation.allocation[0].percentage, 50);
  assert.equal(result.explanation.summary, result.reason);
  assert.match(result.recommendation.reason, /defensive/i);
});

test("AVOID output protects capital across recommendation and explanation", () => {
  const result = generateUnifiedDecision({
    risk: { ...baseRisk, riskLevel: "medium" },
    market: {
      goldTrend: "neutral",
      cryptoTrend: "up",
      dollarTrend: "up",
      inflationLevel: "high",
    },
    goal: "رشد سرمایه",
  });

  assert.equal(result.marketAnalysis.marketScore, 40);
  assert.equal(result.action, "AVOID");
  assert.deepEqual(result.recommendation.allocation, [
    { asset: "Cash", percentage: 100 },
  ]);
  assert.equal(result.explanation.summary, result.reason);
  assert.match(result.explanation.title, /avoiding/i);
});

test("memory stores separate metrics and suppresses repeated writes", () => {
  const values = new Map<string, string>();
  let writes = 0;

  globalThis.window = globalThis as typeof globalThis & Window;
  globalThis.localStorage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      writes += 1;
      values.set(key, value);
    },
  } as Storage;

  const snapshot = {
    riskScore: 80,
    confidence: 70,
    financialHealthScore: 80,
    decision: "WAIT" as const,
  };

  assert.equal(saveFinancialMemory(snapshot), true);
  assert.equal(saveFinancialMemory(snapshot), false);
  assert.equal(writes, 1);

  const [stored] = getDecisionHistory();
  assert.equal(stored.riskScore, 80);
  assert.equal(stored.confidence, 70);
  assert.equal(stored.financialHealthScore, 80);
});
