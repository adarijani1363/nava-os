"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import {
Brain,
ShieldCheck,
TrendingUp,
AlertTriangle,
} from "lucide-react";

import {
  analyzeMemory,
  getFinancialMemory,
  getDecisionHistory,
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
const memoryInsight = memory.message;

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

const riskLabel =
  decision.riskProfile === "low"
    ? "LOW"
    : decision.riskProfile === "high"
      ? "HIGH"
      : "MEDIUM";

const riskStatus =
  decision.riskAnalysis.score >= 85
    ? "Controlled"
    : decision.riskAnalysis.allow
      ? "Requires Patience"
      : "High Risk";

return ( <section className="glass-card rounded-3xl p-6">

  {/* ================= HEADER ================= */}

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
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        <Brain
          size={22}
          className="text-cyan-400"
        />
      </motion.div>
    </div>
  </motion.div>


  {/* ================= HEALTH CARDS ================= */}

  <div className="mt-6 grid gap-4 md:grid-cols-3">

    {/* Portfolio Health */}

    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

      <ShieldCheck
        size={20}
        className="text-green-400"
      />

      <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
        Portfolio Health
      </p>

      <h3 className="mt-2 text-2xl font-semibold">
        {portfolioHealth}/100
      </h3>

      <p className="mt-1 text-sm text-green-400">
        {portfolioHealth >= 85
          ? "Excellent"
          : portfolioHealth >= 70
            ? "Stable"
            : "Needs Attention"}
      </p>

      <p className="mt-2 text-xs text-foreground/50">
        Portfolio structure evaluated by NAVA
      </p>

    </div>


    {/* AI Confidence */}

    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

      <TrendingUp
        size={20}
        className="text-cyan-400"
      />

      <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
        AI Confidence
      </p>

      <h3 className="mt-2 text-2xl font-semibold">
        {decision.confidence}%
      </h3>

      <p className="mt-1 text-sm text-cyan-400">
        {decision.confidence >= 85
          ? "High Confidence"
          : decision.confidence >= 65
            ? "Moderate Confidence"
            : "Low Confidence"}
      </p>

      <p className="mt-2 text-xs text-foreground/50">
        Current decision confidence level
      </p>

    </div>


    {/* Risk Analysis */}

    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

      <AlertTriangle
        size={20}
        className={
          riskLabel === "LOW"
            ? "text-green-400"
            : riskLabel === "MEDIUM"
              ? "text-yellow-400"
              : "text-red-400"
        }
      />

      <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
        Risk Analysis
      </p>

      <h3 className="mt-2 text-2xl font-semibold">
        {riskLabel}
      </h3>

      <p className="mt-1 text-sm text-yellow-400">
        {riskStatus}
      </p>

      <p className="mt-2 text-xs text-foreground/50">
        Risk engine status
      </p>

    </div>

  </div>


  {/* ================= CURRENT AI DECISION ================= */}

  <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">

    <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
      Current AI Decision
    </p>

    <h3
      className={`mt-3 text-3xl font-semibold ${
        decision.action === "BUY"
          ? "text-green-400"
          : decision.action === "WAIT"
            ? "text-yellow-400"
            : "text-red-400"
      }`}
    >
      {decision.action}
    </h3>

    <p className="mt-2 text-sm text-foreground/60">
      {decision.reason}
    </p>

    <div className="mt-4 flex flex-wrap gap-2">

      <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400">
        Confidence {decision.confidence}%
      </span>

      <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-foreground/60">
        NAVA Risk: {riskLabel}
      </span>

    </div>

  </div>
  <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5">
  <div className="flex items-center gap-3">
    <Brain
      size={18}
      className="text-cyan-400"
    />

    <p className="text-sm font-semibold">
      NAVA Memory Insight
    </p>
  </div>

  <p className="mt-3 text-sm leading-7 text-foreground/60">
    {memoryInsight}
  </p>

  {memory.improvement !== 0 && (
    <p
      className={`mt-3 text-xs font-semibold ${
        memory.improvement > 0
          ? "text-green-400"
          : "text-red-400"
      }`}
    >
      {memory.improvement > 0
        ? `+${memory.improvement}`
        : memory.improvement}{" "}
        Financial Health Change
    </p>
  )}
</div>


  {/* ================= RECOMMENDED ALLOCATION ================= */}

  <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

    <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
      Recommended Allocation
    </p>

    <div className="mt-4 grid gap-3 md:grid-cols-3">

      <div className="mt-4 space-y-4">
  {recommendation.allocation.map((item) => {
    const color =
      item.asset === "Cash"
        ? "bg-slate-400"
        : item.asset === "Gold"
          ? "bg-yellow-400"
          : item.asset === "Stocks"
            ? "bg-cyan-400"
            : "bg-purple-400";

    return (
      <div key={item.asset}>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">
            {item.asset}
          </p>

          <p className="text-sm font-semibold text-cyan-400">
            {item.percentage}%
          </p>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${item.percentage}%`,
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className={`h-full rounded-full ${color}`}
          />
        </div>
      </div>
    );
  })}
</div>

    </div>

    <p className="mt-5 text-sm text-foreground/60">
      {recommendation.reason}
    </p>

  </div>


  {/* ================= AI EXPLANATION ================= */}

  <div className="mt-6 grid gap-4 lg:grid-cols-2">

    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">

      <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
        AI Explanation
      </p>

      <h3 className="mt-3 text-lg font-semibold">
        {explanation.title}
      </h3>

      <p className="mt-2 text-sm text-foreground/60">
        {explanation.summary}
      </p>

      <p className="mt-3 text-xs text-cyan-400">
        NAVA Memory: {memory.message}
      </p>

      <div className="mt-4 space-y-3">

        {explanation.actions.map(
          (item) => (
            <p
              key={item}
              className="text-sm text-foreground/70"
            >
              ✓ {item}
            </p>
          )
        )}

      </div>

      <div className="mt-5 border-t border-white/10 pt-4">

        <p className="text-xs uppercase tracking-widest text-foreground/40">
          Decision Factors
        </p>

        <div className="mt-3 space-y-2">

          {explainable.factors.map(
            (factor) => (
              <p
                key={factor.title}
                className="text-sm text-foreground/70"
              >
                {factor.impact === "positive"
                  ? "✓"
                  : "⚠️"}{" "}
                {factor.message}{" "}
                ({factor.score > 0 ? "+" : ""}
                {factor.score})
              </p>
            )
          )}

        </div>

      </div>

    </div>

{/* ================= DECISION TIMELINE ================= */}

<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

  <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
    Decision Timeline
  </p>

  <div className="mt-5 space-y-4">

    {decisionHistory.length === 0 ? (

      <p className="text-sm text-foreground/50">
        هنوز سابقه‌ای برای تصمیم‌های NAVA ثبت نشده است.
      </p>

    ) : (

      [...decisionHistory]
        .reverse()
        .map((item, index) => (

          <div
            key={`${item.date}-${index}`}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
          >

            <div className="flex items-center justify-between gap-3">

              <p className="text-xs text-cyan-400">
                {new Date(
                  item.date
                ).toLocaleString("fa-IR")}
              </p>

              <span
                className={`text-xs font-semibold ${
                  item.decision === "BUY"
                    ? "text-green-400"
                    : item.decision === "WAIT"
                      ? "text-yellow-400"
                      : "text-red-400"
                }`}
              >
                {item.decision}
              </span>

            </div>

            <div className="mt-3 flex items-center justify-between">

              <p className="text-sm text-foreground/70">
                NAVA decision generated
              </p>

              <span className="text-xs text-foreground/40">
                Risk Score: {item.riskScore ?? "N/A"}
              </span>

            </div>

          </div>

        ))
    )}

  </div>

</div>

</div>

</section>
);
}
