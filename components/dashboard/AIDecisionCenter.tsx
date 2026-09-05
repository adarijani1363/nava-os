"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Brain, ShieldCheck, TrendingUp } from "lucide-react";

import {
  analyzeMemory,
  getDecisionHistory,
  getFinancialMemory,
  saveFinancialMemory,
} from "@/lib/ai/memoryEngine";
import { useRequiredDashboardData } from "./DashboardDataContext";

export function AIDecisionCenter() {
  const { decision } = useRequiredDashboardData();
  const previousMemory = getFinancialMemory();
  const decisionHistory = getDecisionHistory();
  const { recommendation, explanation, explainable } = decision;

  const memory = analyzeMemory(
    decision.financialHealthScore,
    previousMemory,
    decisionHistory
  );

  useEffect(() => {
    saveFinancialMemory({
      riskScore: decision.riskAnalysis.score,
      confidence: decision.confidence,
      financialHealthScore: decision.financialHealthScore,
      decision: decision.action,
    });
  }, [
    decision.riskAnalysis.score,
    decision.confidence,
    decision.financialHealthScore,
    decision.action,
  ]);

  const portfolioHealth = decision.financialHealthScore;
  const riskLabel = decision.riskProfile.toUpperCase();
  const riskStatus =
    decision.riskAnalysis.score >= 85
      ? "Controlled"
      : decision.riskAnalysis.allow
        ? "Requires Patience"
        : "High Risk";
  const decisionColor =
    decision.action === "BUY"
      ? "text-green-400"
      : decision.action === "WAIT"
        ? "text-yellow-400"
        : "text-red-400";
  const latestHistory = [...decisionHistory].reverse().slice(0, 3);

  return (
    <section className="glass-card rounded-3xl p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            NAVA AI DECISION CENTER
          </p>
          <h2 className="mt-2 text-xl font-semibold">
            AI Strategy & Decision Engine
          </h2>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Brain size={22} className="text-cyan-400" />
          </motion.div>
        </div>
      </motion.div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <ShieldCheck size={20} className="text-green-400" />
          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            Portfolio Health
          </p>
          <h3 className="mt-2 text-2xl font-semibold">{portfolioHealth}/100</h3>
          <p className="mt-1 text-sm text-green-400">
            {portfolioHealth >= 85
              ? "Excellent"
              : portfolioHealth >= 70
                ? "Stable"
                : "Needs Attention"}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            Stable portfolio structure detected
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <TrendingUp size={20} className="text-cyan-400" />
          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            AI Confidence
          </p>
          <h3 className="mt-2 text-2xl font-semibold">{decision.confidence}%</h3>
          <p className="mt-1 text-sm text-cyan-400">
            {decision.confidence >= 85 ? "High Accuracy" : "Model Confidence"}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            Prediction model confidence level
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <AlertTriangle
            size={20}
            className={riskLabel === "LOW" ? "text-green-400" : "text-yellow-400"}
          />
          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            Risk Analysis
          </p>
          <h3 className="mt-2 text-2xl font-semibold">{riskLabel}</h3>
          <p className="mt-1 text-sm text-yellow-400">{riskStatus}</p>
          <p className="mt-2 text-xs text-foreground/50">
            Portfolio risk is {decision.riskAnalysis.allow ? "controlled" : "elevated"}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
            Current AI Decision
          </p>
          <h3 className={`mt-3 text-3xl font-semibold ${decisionColor}`}>
            {decision.action}
          </h3>
          <p className="mt-2 text-sm text-foreground/60">{decision.reason}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400">
              {decision.marketAnalysis.message}
            </span>
            <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400">
              Confidence {decision.confidence}%
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            Decision Reason
          </p>
          <div className="mt-4 space-y-3">
            {explainable.factors.map((factor) => (
              <p key={factor.title} className="text-sm text-foreground/70">
                {factor.impact === "positive" ? "✓" : "⚠"} {factor.message}
              </p>
            ))}
            <p className="text-sm text-foreground/70">✓ {recommendation.reason}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
          Recommended Actions
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-white/[0.03] p-3">
            <p className="text-sm">Maintain Allocation</p>
            <p className="mt-1 text-xs text-foreground/50">{recommendation.reason}</p>
          </div>
          <div className="rounded-xl bg-white/[0.03] p-3">
            <p className="text-sm">Monitor Crypto</p>
            <p className="mt-1 text-xs text-foreground/50">
              {decision.marketAnalysis.warnings[0] ?? decision.marketAnalysis.message}
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.03] p-3">
            <p className="text-sm">Protect Capital</p>
            <p className="mt-1 text-xs text-foreground/50">
              {decision.riskAnalysis.reason}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
            AI Explanation
          </p>
          <h3 className="mt-3 text-lg font-semibold">Why NAVA decided this?</h3>
          <p className="mt-2 text-sm text-foreground/60">{explanation.summary}</p>
          <div className="mt-4 space-y-3">
            {explanation.actions.slice(0, 3).map((item) => (
              <p key={item} className="text-sm text-foreground/70">✓ {item}</p>
            ))}
          </div>
          <p className="mt-4 text-xs text-cyan-400">NAVA Memory: {memory.message}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            Decision Timeline
          </p>
          <div className="mt-4 space-y-4">
            {latestHistory.length === 0 ? (
              <p className="text-sm text-foreground/50">
                No NAVA decision history has been recorded yet.
              </p>
            ) : (
              latestHistory.map((item, index) => (
                <div key={`${item.date}-${index}`}>
                  <p className="text-xs text-cyan-400">
                    {new Date(item.date).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-sm">{item.decision} signal generated</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
