import type { MarketContext } from "../ai/marketEngine";
import type { PortfolioExposure } from "../ai/financialDomain";
import type { UserProfile } from "../ai/userProfile";
import { mapProfileToRiskContext } from "../ai/profileMapper";
import { generateUnifiedDecision } from "../ai/decisionPipeline";
import type { UnifiedDecisionResult } from "../ai/decisionPipeline";

export type DevelopmentDataSource = "development-fallback";
export type MarketTrend = "up" | "down" | "neutral";
export type MarketIcon = "bitcoin" | "trend" | "gold" | "index";
export type PortfolioAssetName = "Cash" | "Crypto" | "Stocks" | "Gold" | "Real Estate";
export type PortfolioColor = "cyan" | "purple" | "green" | "yellow" | "blue";

export interface MarketInstrument {
  id: number;
  name: string;
  symbol: string;
  price: string;
  change: string;
  trend: MarketTrend;
  status: string;
  icon: MarketIcon;
}

export interface MarketSnapshot {
  source: DevelopmentDataSource;
  sourceLabel: string;
  context: MarketContext;
  instruments: MarketInstrument[];
  sentiment: string;
  moodDescription: string;
  monitoredAssets: number;
  updatedLabel: string;
  cryptoAlert: string;
}

export interface PortfolioAsset {
  id: number;
  title: PortfolioAssetName;
  value: number;
  percent: number;
  color: PortfolioColor;
}

export interface PortfolioSnapshot {
  source: DevelopmentDataSource;
  sourceLabel: string;
  displayCurrency: "USD";
  totalBalance: number;
  dailyChange: number;
  assets: PortfolioAsset[];
  /** No real holdings are collected yet, so decisions receive zero exposure. */
  decisionExposure: PortfolioExposure;
}

export interface DashboardDataSnapshot {
  profile: UserProfile;
  market: MarketSnapshot;
  portfolio: PortfolioSnapshot;
  decision: UnifiedDecisionResult;
}

/** Placeholder-only presentation values for components rendered outside the dashboard provider. */
export const DEVELOPMENT_DASHBOARD_PRESENTATION = {
  source: "development-fallback" as const,
  sourceLabel: "Development data",
  confidence: 94,
  financialHealthScore: 87,
  financialHealthStatus: "Excellent",
  action: "BUY" as const,
  riskProfile: "low" as const,
  sentiment: "Bullish Momentum",
};

const DEVELOPMENT_MARKET_SNAPSHOT: MarketSnapshot = {
  source: "development-fallback",
  sourceLabel: "Development data",
  context: {
    goldTrend: "up",
    cryptoTrend: "up",
    dollarTrend: "neutral",
    inflationLevel: "medium",
  },
  instruments: [
    { id: 1, name: "Bitcoin", symbol: "BTC", price: "$68,240", change: "+2.4%", trend: "up", status: "Bullish", icon: "bitcoin" },
    { id: 2, name: "Ethereum", symbol: "ETH", price: "$3,420", change: "+1.8%", trend: "up", status: "Positive", icon: "trend" },
    { id: 3, name: "Gold", symbol: "XAU", price: "$2,340", change: "-0.3%", trend: "down", status: "Stable", icon: "gold" },
    { id: 4, name: "NASDAQ", symbol: "NDX", price: "18,420", change: "+0.9%", trend: "up", status: "Growing", icon: "index" },
  ],
  sentiment: "Bullish Momentum",
  moodDescription: "Market conditions remain positive based on current indicators.",
  monitoredAssets: 147,
  updatedLabel: "Updated 2 min ago",
  cryptoAlert: "BTC volatility increased",
};

const DEVELOPMENT_PORTFOLIO_SNAPSHOT: PortfolioSnapshot = {
  source: "development-fallback",
  sourceLabel: "Development data",
  displayCurrency: "USD",
  totalBalance: 248_320,
  dailyChange: 2.8,
  assets: [
    { id: 1, title: "Cash", value: 12_500, percent: 5, color: "cyan" },
    { id: 2, title: "Crypto", value: 82_000, percent: 33, color: "purple" },
    { id: 3, title: "Stocks", value: 91_200, percent: 37, color: "green" },
    { id: 4, title: "Gold", value: 24_100, percent: 10, color: "yellow" },
    { id: 5, title: "Real Estate", value: 38_520, percent: 15, color: "blue" },
  ],
  decisionExposure: { cash: 0, gold: 0, stocks: 0, crypto: 0, realEstate: 0 },
};

export function getMarketSnapshot(): MarketSnapshot {
  return DEVELOPMENT_MARKET_SNAPSHOT;
}

export function getPortfolioSnapshot(): PortfolioSnapshot {
  return DEVELOPMENT_PORTFOLIO_SNAPSHOT;
}

export function createDashboardData(profile: UserProfile): DashboardDataSnapshot {
  const market = getMarketSnapshot();
  const portfolio = getPortfolioSnapshot();
  const risk = mapProfileToRiskContext(profile, portfolio.decisionExposure);
  const decision = generateUnifiedDecision({ risk, market: market.context, goal: profile.goal });

  return { profile, market, portfolio, decision };
}
