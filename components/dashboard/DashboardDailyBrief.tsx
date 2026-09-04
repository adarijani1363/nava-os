"use client";

import {
  Brain,
  TrendingUp,
 Wallet,
  CircleAlert,
  Clock3,
} from "lucide-react";
import { DEVELOPMENT_DASHBOARD_PRESENTATION, getMarketSnapshot } from "@/lib/data/dashboardData";
import { useDashboardData } from "./DashboardDataContext";

export function DashboardDailyBrief() {
  const data = useDashboardData();
  const confidence = data?.decision.confidence ?? DEVELOPMENT_DASHBOARD_PRESENTATION.confidence;
  const healthScore = data?.decision.financialHealthScore ?? DEVELOPMENT_DASHBOARD_PRESENTATION.financialHealthScore;
  const market = data?.market ?? getMarketSnapshot();
  const healthStatus = healthScore >= 85 ? "Excellent" : healthScore >= 70 ? "Stable" : "Needs Attention";
  const items = [
    { icon: Wallet, color: "text-green-400", title: "Portfolio Health", value: `${healthStatus} • Score ${healthScore}/100` },
    { icon: TrendingUp, color: "text-cyan-400", title: "Market Trend", value: market.sentiment },
    { icon: CircleAlert, color: "text-orange-400", title: "Crypto Alert", value: `${market.cryptoAlert} • ${market.sourceLabel}` },
    { icon: Brain, color: "text-purple-400", title: "AI Recommendation", value: data?.decision.action ?? DEVELOPMENT_DASHBOARD_PRESENTATION.action },
  ];
  return (
    <section className="glass-card rounded-3xl p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            DAILY BRIEF
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            AI Financial Summary
          </h2>

        </div>

        <div className="text-right">

          <div className="flex items-center justify-end gap-2">

            <Clock3
              size={15}
              className="text-foreground/40"
            />

            <span className="text-sm text-foreground/50">
              {market.updatedLabel}
            </span>

          </div>

          <p className="mt-2 text-cyan-400 text-sm font-medium">
            AI Confidence {confidence}%
          </p>

        </div>

      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">

        {items.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >

              <div className="flex items-start gap-4">

                <div className="rounded-xl bg-white/[0.04] p-3">

                  <Icon
                    size={18}
                    className={item.color}
                  />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/40">
                    {item.title}
                  </p>

                  <p className="mt-2 text-sm text-foreground/80">
                    {item.value}
                  </p>

                </div>

              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}
