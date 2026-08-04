"use client";

import {
  Brain,
  ShieldCheck,
  Activity,
  Sparkles,
} from "lucide-react";

import { motion, animate } from "framer-motion";
import {useState } from "react";


const insights = [
  {
    title: "Market Sentiment",
    value: "Bullish",
    description: "Positive market momentum detected",
    icon: Activity,
    color: "text-green-400",
  },
  {
    title: "AI Confidence",
    value: "96%",
    description: "High prediction accuracy",
    icon: Brain,
    color: "text-cyan-400",
  },
  {
    title: "Risk Analysis",
    value: "Low",
    description: "Portfolio risk is controlled",
    icon: ShieldCheck,
    color: "text-blue-400",
  },
  {
    title: "AI Signal",
    value: "BUY",
    description: "Strong opportunity detected",
    icon: Sparkles,
    color: "text-purple-400",
  },
];


export function DashboardAI() {

  const [confidence, setConfidence] = useState(0);
  const [started, setStarted] = useState(false);





  return (

    <section className="glass-card rounded-3xl p-6">


      <div className="mb-6">

        <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
          Artificial Intelligence
        </p>


        <h2 className="mt-2 text-2xl font-semibold">
          AI Intelligence
        </h2>

      </div>




      <div className="grid gap-4 md:grid-cols-2">


        {insights.map((item, index) => {


          const Icon = item.icon;

          const isSignal = item.title === "AI Signal";
return (
  <motion.div
    key={item.title}
    onViewportEnter={() => {

  if (!started) {

    setStarted(true);

    animate(0, 96, {
      duration: 2.5,

      onUpdate(value) {
        setConfidence(Math.round(value));
      },

    });

  }

}}
    initial={{
      opacity: 0,
      y: 25,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 0.6,
      delay: index * 0.25,
    }}
    className={
      isSignal
        ? "rounded-2xl border border-purple-400/40 bg-purple-400/[0.08] p-5 shadow-[0_0_40px_rgba(168,85,247,0.25)]"
        : "rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 hover:border-cyan-400/30"
    }
  >

    <div className="flex items-start gap-4">

      <motion.div
        animate={
          isSignal
            ? {
                scale: [1, 1.18, 1],
                rotate: [0, 8, -8, 0],
              }
            : {}
        }
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08]"
      >

        <Icon
          size={22}
          className={item.color}
        />

      </motion.div>


      <div>

        <p className="text-sm text-foreground/50">
          {item.title}
        </p>


        {isSignal ? (
          <motion.h3
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
            }}
            className="mt-1 text-xl font-semibold text-purple-400"
          >
            {item.value}
          </motion.h3>
        ) : (
        <h3 className="mt-1 text-xl font-semibold">
  {item.title === "AI Confidence"
    ? confidence + "%"
    : item.value}
</h3>
        )}


        <p className="mt-2 text-xs text-foreground/40">
          {item.description}
        </p>

      </div>

    </div>

  </motion.div>
);

})}

 </div>


</section>
 );

}