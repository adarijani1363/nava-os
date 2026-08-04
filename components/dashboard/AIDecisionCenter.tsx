"use client";

import {
  Brain,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";

export function AIDecisionCenter() {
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



      <div className="mt-6 grid gap-4 md:grid-cols-3">


        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

          <ShieldCheck
            size={20}
            className="text-green-400"
          />

          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            Portfolio Health
          </p>

          <h3 className="mt-2 text-2xl font-semibold">
            92/100
          </h3>

          <p className="mt-1 text-sm text-green-400">
            Excellent
          </p>

          <p className="mt-2 text-xs text-foreground/50">
            Stable portfolio structure detected
          </p>

        </div>



        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

          <TrendingUp
            size={20}
            className="text-cyan-400"
          />

          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            AI Confidence
          </p>

          <h3 className="mt-2 text-2xl font-semibold">
            96%
          </h3>

          <p className="mt-1 text-sm text-cyan-400">
            High Accuracy
          </p>

          <p className="mt-2 text-xs text-foreground/50">
            Prediction model confidence level
          </p>

        </div>



        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

          <AlertTriangle
            size={20}
            className="text-yellow-400"
          />

          <p className="mt-3 text-xs uppercase tracking-widest text-foreground/40">
            Risk Analysis
          </p>

          <h3 className="mt-2 text-2xl font-semibold">
            LOW
          </h3>

          <p className="mt-1 text-sm text-yellow-400">
            Controlled
          </p>

          <p className="mt-2 text-xs text-foreground/50">
            Portfolio risk is controlled
          </p>

        </div>


      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">


        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">

          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
            Current AI Decision
          </p>


          <h3 className="mt-3 text-3xl font-semibold">
            BUY
          </h3>


          <p className="mt-2 text-sm text-foreground/60">
            Strong opportunity detected based on current market momentum.
          </p>


          <div className="mt-4 flex flex-wrap gap-2">

            <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400">
              Positive Momentum
            </span>


            <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400">
              Confidence 96%
            </span>

          </div>

        </div>



        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            Decision Reason
          </p>


          <div className="mt-4 space-y-3">


            <p className="text-sm text-foreground/70">
              ✓ Market momentum remains positive
            </p>


            <p className="text-sm text-foreground/70">
              ✓ Portfolio allocation is balanced
            </p>


            <p className="text-sm text-foreground/70">
              ✓ Risk exposure is within safe limits
            </p>


          </div>

        </div>


      </div>



      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">


        <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
          Recommended Actions
        </p>


        <div className="mt-4 grid gap-3 md:grid-cols-3">


          <div className="rounded-xl bg-white/[0.03] p-3">

            <p className="text-sm">
              Maintain Allocation
            </p>

            <p className="mt-1 text-xs text-foreground/50">
              Current balance is healthy
            </p>

          </div>



          <div className="rounded-xl bg-white/[0.03] p-3">

            <p className="text-sm">
              Monitor Crypto
            </p>

            <p className="mt-1 text-xs text-foreground/50">
              Volatility is above average
            </p>

          </div>



          <div className="rounded-xl bg-white/[0.03] p-3">

            <p className="text-sm">
              Protect Capital
            </p>

            <p className="mt-1 text-xs text-foreground/50">
              Defensive strategy active
            </p>

          </div>


        </div>


      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">


        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">

          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
            AI Explanation
          </p>


          <h3 className="mt-3 text-lg font-semibold">
            Why NAVA decided this?
          </h3>


          <div className="mt-4 space-y-3">


            <p className="text-sm text-foreground/70">
              ✓ Bitcoin momentum increased
            </p>


            <p className="text-sm text-foreground/70">
              ✓ Portfolio risk remains controlled
            </p>


            <p className="text-sm text-foreground/70">
              ✓ Defensive assets are recommended
            </p>


          </div>

        </div>



        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">


          <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
            Decision Timeline
          </p>


          <div className="mt-4 space-y-4">


            <div>

              <p className="text-xs text-cyan-400">
                09:30
              </p>

              <p className="text-sm">
                Market scan completed
              </p>

            </div>



            <div>

              <p className="text-xs text-cyan-400">
                11:45
              </p>

              <p className="text-sm">
                Risk analysis updated
              </p>

            </div>



            <div>

              <p className="text-xs text-green-400">
                14:20
              </p>

              <p className="text-sm">
                BUY signal generated
              </p>

            </div>


          </div>

        </div>


      </div>

    </section>
  );
}