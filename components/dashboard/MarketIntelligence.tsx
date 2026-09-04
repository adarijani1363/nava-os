"use client";

import {
  TrendingUp,
  TrendingDown,
  Activity,
} from "lucide-react";
import { getMarketSnapshot } from "@/lib/data/dashboardData";
import { useDashboardData } from "./DashboardDataContext";

export function MarketIntelligence() {
  const dashboardData = useDashboardData();
  const market = dashboardData?.market ?? getMarketSnapshot();
  const marketData = market.instruments;
  return (
    <section className="glass-card rounded-3xl p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            MARKET INTELLIGENCE
          </p>

          <h2 className="mt-2 text-xl font-semibold">
            Global Market Overview
          </h2>

        </div>

        <Activity
          size={24}
          className="text-cyan-400"
        />

      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        {marketData.map((item) => {

          const isUp = item.trend === "up";

          return (

            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:bg-white/[0.06]"
            >

              <div className="flex justify-between">

                <div>

                  <p className="text-xs text-foreground/40">
                    {item.symbol}
                  </p>

                  <p className="mt-1 font-medium">
                    {item.name}
                  </p>

                </div>

                <div
                  className={
                    isUp
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >

                  {isUp ? (
                    <TrendingUp size={22} />
                  ) : (
                    <TrendingDown size={22} />
                  )}

                </div>

              </div>

              <div className="mt-4 flex items-center justify-between">

                <span className="text-lg font-semibold">
                  {item.price}
                </span>

                <span
                  className={
                    isUp
                      ? "text-sm text-green-400"
                      : "text-sm text-red-400"
                  }
                >
                  {item.change}
                </span>

              </div>

            </div>

          );

        })}

      </div>
      <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">

        <p className="text-xs uppercase tracking-widest text-cyan-400">
          AI Market Mood
        </p>

        <h3 className="mt-2 text-lg font-semibold">
          {market.sentiment}
        </h3>

        <p className="mt-2 text-sm text-foreground/60">
          {market.moodDescription} {market.sourceLabel}.
        </p>

      </div>

    </section>
  );
}
