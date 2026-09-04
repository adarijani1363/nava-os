import test from "node:test";
import assert from "node:assert/strict";

import { mapLegacyLoanCategory } from "../lib/ai/financialDomain.ts";
import { mapProfileToRiskContext } from "../lib/ai/profileMapper.ts";
import { evaluateRisk } from "../lib/ai/riskEngine.ts";

const legacyProfile = {
  name: "Legacy User",
  income: 50_000_000,
  expenses: 20_000_000,
  loans: "ندارم",
  capital: 100_000_000,
  currency: "IRR" as const,
  goal: "حفظ سرمایه",
  riskLevel: "low" as const,
};

test("maps legacy categorical loan values without inventing monetary debt", () => {
  assert.deepEqual(mapLegacyLoanCategory("ندارم"), {
    category: "none",
    hasDebt: false,
    outstandingAmount: null,
    monthlyPayment: null,
  });
  assert.equal(mapLegacyLoanCategory("کم").category, "low");
  assert.equal(mapLegacyLoanCategory("متوسط").category, "medium");
  assert.equal(mapLegacyLoanCategory("زیاد").category, "high");
  assert.equal(mapLegacyLoanCategory("legacy value").hasDebt, true);
});

test("uses the documented legacy emergency-fund fallback", () => {
  const context = mapProfileToRiskContext(legacyProfile);

  assert.equal(context.totalCapital, 100_000_000);
  assert.equal(context.emergencyFund, 90_000_000);
  assert.equal(context.availableCash, 10_000_000);
  assert.equal(context.investableCash, 10_000_000);
});

test("keeps emergency reserve, available cash, and investable cash distinct", () => {
  const context = mapProfileToRiskContext({
    ...legacyProfile,
    capital: 200_000_000,
    emergencyFund: 50_000_000,
  });

  assert.equal(context.totalCapital, 200_000_000);
  assert.equal(context.emergencyFund, 50_000_000);
  assert.equal(context.availableCash, 150_000_000);
  assert.equal(context.investableCash, 40_000_000);
});

test("scores high categorical debt without comparing it to a money amount", () => {
  const context = mapProfileToRiskContext({
    ...legacyProfile,
    income: 100_000_000,
    expenses: 20_000_000,
    capital: 500_000_000,
    loans: "زیاد",
    riskLevel: "medium",
  });
  const result = evaluateRisk(context);

  assert.equal(result.score, 85);
  assert.equal(
    result.warnings.some((warning) => warning.message.includes("Debt level is high")),
    true
  );
});

test("loads an existing nava-profile object without new domain fields", async () => {
  const stored = JSON.stringify({
    name: "Existing User",
    income: 50_000_000,
    expenses: 20_000_000,
    loans: "کم",
    capital: 100_000_000,
    goal: "رشد سرمایه",
    riskLevel: "medium",
  });

  globalThis.window = globalThis as typeof globalThis & Window;
  globalThis.localStorage = {
    getItem: (key: string) => key === "nava-profile" ? stored : null,
  } as Storage;

  const { getUserProfile } = await import("../lib/ai/userProfile.ts");
  const profile = getUserProfile();
  const context = mapProfileToRiskContext(profile);

  assert.equal(profile.currency, "IRR");
  assert.equal(profile.emergencyFund, undefined);
  assert.equal(context.debt.category, "low");
  assert.equal(context.emergencyFund, 90_000_000);
});
