"use client";

import {
  Wallet,
  TrendingUp,
  Brain,
  ShieldCheck,
} from "lucide-react";
import { DEVELOPMENT_DASHBOARD_PRESENTATION, getMarketSnapshot, getPortfolioSnapshot } from "@/lib/data/dashboardData";
import { useDashboardData } from "./DashboardDataContext";


export function DashboardStats() {
  const data = useDashboardData();
  const portfolio = data?.portfolio ?? getPortfolioSnapshot();
  const market = data?.market ?? getMarketSnapshot();
  const confidence = data?.decision.confidence ?? DEVELOPMENT_DASHBOARD_PRESENTATION.confidence;
  const riskProfile = data?.decision.riskProfile ?? DEVELOPMENT_DASHBOARD_PRESENTATION.riskProfile;
  const portfolioValue = data
    ? `IRR ${data.profile.capital.toLocaleString()}`
    : `$${portfolio.totalBalance.toLocaleString()}`;
  const stats = [
    { title: "Portfolio Value", value: portfolioValue, change: data ? "Current Capital" : `+${portfolio.dailyChange}%`, icon: Wallet, color: "text-cyan-400", bg: "bg-cyan-400/10", glow: "bg-cyan-400/30" },
    { title: "Market Status", value: market.sentiment.replace(" Momentum", ""), change: market.instruments[0]?.change ?? "Stable", icon: TrendingUp, color: "text-green-400", bg: "bg-green-400/10", glow: "bg-green-400/30" },
    { title: "AI Confidence", value: `${confidence}%`, change: "High Accuracy", icon: Brain, color: "text-purple-400", bg: "bg-purple-400/10", glow: "bg-purple-400/30" },
    { title: "Risk Level", value: riskProfile[0].toUpperCase() + riskProfile.slice(1), change: data?.decision.riskAnalysis.allow ? "Protected" : "Attention", icon: ShieldCheck, color: "text-blue-400", bg: "bg-blue-400/10", glow: "bg-blue-400/30" },
  ];

  return (

    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => {

        const Icon = item.icon;


        return (

          <div
            key={item.title}
            className="
              relative
              rounded-3xl
              p-[1px]
              transition-all
              duration-500
              hover:-translate-y-3
              group
            "
          >


            <div
              className={
                "absolute inset-0 rounded-3xl opacity-80 animated-border " +
                item.glow
              }
            />


            <div
              className="
                relative
                rounded-3xl
                bg-background
                p-6
                overflow-hidden
                glass-card
              "
            >
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                  blur-3xl
                "
              />


              <div
                className={
                  "relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] " +
                  item.bg
                }
              >

                <Icon
                  size={22}
                  className={item.color}
                />

              </div>



              <div className="relative mt-6">

                <p className="text-xs uppercase tracking-[0.25em] text-foreground/40">
                  {item.title}
                </p>


                <h3
                  className={
                    "mt-3 text-3xl font-semibold tracking-tight " +
                    item.color
                  }
                >
                  {item.value}
                </h3>


                <p
                  className={
                    "mt-2 text-sm font-medium " +
                    item.color
                  }
                >
                  {item.change}
                </p>

              </div>


            </div>


          </div>

        );

      })}

    </section>

  );
}
