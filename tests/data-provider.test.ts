import test from "node:test";
import assert from "node:assert/strict";

import {
  createDashboardData,
  getMarketSnapshot,
  getPortfolioSnapshot,
} from "../lib/data/dashboardData.ts";
import {
  isValidUserProfile,
  parseUserProfile,
  resolveDashboardRoute,
} from "../lib/ai/userProfile.ts";

const validProfile = {
  name: "NAVA User",
  income: 100_000_000,
  expenses: 20_000_000,
  loans: "ندارم",
  capital: 500_000_000,
  currency: "IRR" as const,
  goal: "رشد سرمایه",
  riskLevel: "high" as const,
};

test("market provider exposes one typed development snapshot", () => {
  const market = getMarketSnapshot();

  assert.equal(market.source, "development-fallback");
  assert.equal(market.instruments.length, 4);
  assert.equal(market.context.goldTrend, "up");
  assert.equal(market.context.cryptoTrend, "up");
});

test("portfolio provider labels fallback holdings and withholds unknown decision exposure", () => {
  const portfolio = getPortfolioSnapshot();

  assert.equal(portfolio.source, "development-fallback");
  assert.equal(portfolio.assets.reduce((sum, asset) => sum + asset.percent, 0), 100);
  assert.deepEqual(portfolio.decisionExposure, {
    cash: 0,
    gold: 0,
    stocks: 0,
    crypto: 0,
    realEstate: 0,
  });
});

test("dashboard data boundary preserves BUY behavior", () => {
  const data = createDashboardData(validProfile);

  assert.equal(data.decision.action, "BUY");
  assert.equal(data.decision.confidence, 94);
  assert.equal(data.decision.marketAnalysis.marketScore, 65);
  assert.equal(data.market.source, "development-fallback");
});

test("validates profiles and preserves completed legacy profile routing", () => {
  const parsed = parseUserProfile({
    name: "Legacy User",
    income: 50_000_000,
    expenses: 20_000_000,
    loans: "کم",
    capital: 100_000_000,
    goal: "حفظ سرمایه",
    riskLevel: "low",
  });

  assert.equal(isValidUserProfile(parsed), true);
  assert.equal(resolveDashboardRoute(parsed, false), "/dashboard");
  assert.equal(resolveDashboardRoute(parsed, true), "/dashboard");
});

test("dashboard guard rejects absent or incomplete profiles", () => {
  const incomplete = parseUserProfile({ name: "", goal: "" });

  assert.equal(resolveDashboardRoute(null, false), "/onboarding");
  assert.equal(resolveDashboardRoute(incomplete, true), "/onboarding");
});
