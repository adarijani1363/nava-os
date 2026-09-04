"use client";

import {
  Wallet,
  Bitcoin,
  TrendingUp,
  Coins,
  Landmark,
  ShieldCheck,
} from "lucide-react";

import { getPortfolioSnapshot } from "@/lib/data/dashboardData";
import { useDashboardData } from "./DashboardDataContext";

const iconMap = {
  Cash: Wallet,
  Crypto: Bitcoin,
  Stocks: TrendingUp,
  Gold: Coins,
  "Real Estate": Landmark,
};

const colorMap = {
  cyan: "text-cyan-400",
  purple: "text-purple-400",
  green: "text-green-400",
  yellow: "text-yellow-400",
  blue: "text-blue-400",
};

const barMap = {
  cyan: "bg-cyan-400",
  purple: "bg-purple-400",
  green: "bg-green-400",
  yellow: "bg-yellow-400",
  blue: "bg-blue-400",
};

export function PortfolioSummary() {
  const dashboardData = useDashboardData();
  const portfolioData = dashboardData?.portfolio ?? getPortfolioSnapshot();
  const healthScore = dashboardData?.decision.financialHealthScore ?? 87;
  const healthStatus = healthScore >= 85 ? "Excellent" : healthScore >= 70 ? "Stable" : "Needs Attention";

  return (
    <section className="glass-card rounded-3xl p-7">

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            Portfolio Summary
          </p>

          <h2 className="mt-3 text-4xl font-semibold">
            ${portfolioData.totalBalance.toLocaleString()}
          </h2>

          <p className="mt-2 text-sm text-green-400">
            ▲ {portfolioData.dailyChange}% Today • {portfolioData.sourceLabel}
          </p>
        </div>


        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">

          <ShieldCheck
            size={24}
            className="text-cyan-400"
          />

          <div>
            <p className="text-xs uppercase tracking-widest text-foreground/40">
              Financial Health
            </p>

            <p className="text-xl font-semibold">
              {healthScore}/100
            </p>

            <p className="text-sm text-green-400">
              {healthStatus}
            </p>
          </div>

        </div>

      </div>


      <div className="mt-8 space-y-5">

        {portfolioData.assets.map((asset) => {

          const Icon =
            iconMap[asset.title as keyof typeof iconMap];

          return (
            <div key={asset.id}>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <Icon
                    size={20}
                    className={
                      colorMap[
                        asset.color as keyof typeof colorMap
                      ]
                    }
                  />

                  <span className="text-sm text-foreground/70">
                    {asset.title}
                  </span>

                </div>


                <div className="text-right">

                  <span className="text-sm font-medium">
                    ${asset.value.toLocaleString()}
                  </span>

                  <span className="ml-3 text-xs text-foreground/40">
                    {asset.percent}%
                  </span>

                </div>

              </div>


              <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
  <div
    className={
      "h-full rounded-full " +
      barMap[asset.color as keyof typeof barMap]
    }
    style={{
  width: asset.percent + "%",
}}
  />


              </div>

            </div>
          );

        })}

      </div>

    </section>
  );
}
