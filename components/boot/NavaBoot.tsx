"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Database,
  ShieldCheck,
} from "lucide-react";

const bootSteps = [
  {
    icon: Cpu,
    title: "Initializing Core Engine",
    delay: 0.2,
  },
  {
    icon: Database,
    title: "Connecting Market Feeds",
    delay: 0.8,
  },
  {
    icon: ShieldCheck,
    title: "Sync Portfolio",
    delay: 1.4,
  },
  {
    icon: Brain,
    title: "Loading AI Engine",
    delay: 2.0,
  },
];

export function NavaBoot() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#05080F]"
    >

      {/* Background Glow */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10" />

      </div>


      <div className="relative z-10 w-full max-w-xl px-8">

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
          }}
          className="flex flex-col items-center"
        >

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10">

            <Brain
              size={42}
              className="text-cyan-400"
            />

          </div>

          <h1 className="mt-8 text-4xl font-semibold tracking-tight">

            NAVA

            <span className="gradient-text">
              {" "}
              Intelligence OS
            </span>

          </h1>

          <p className="mt-3 text-sm uppercase tracking-[0.4em] text-foreground/40">
  Financial AI Operating System
</p>

</motion.div>


<div className="mt-14 space-y-5"></div>

          {bootSteps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{
                  opacity: 0,
                  x: -30,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: step.delay,
                  duration: 0.5,
                }}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4"
              >

                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10"
                >

                  <Icon
                    size={20}
                    className="text-cyan-400"
                  />

                </motion.div>

                <div className="flex-1">

                  <p className="text-sm font-medium">
                    {step.title}
                  </p>

                  <p className="mt-1 text-xs text-foreground/40">
                    Processing...
                  </p>

                </div>

                <motion.div
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                  }}
                  className="h-2 w-2 rounded-full bg-green-400"
                />

              </motion.div>
            );
          })}

        </div>



        <div className="mt-12">

          <div className="h-2 overflow-hidden rounded-full bg-white/10">

            <motion.div
              initial={{
                width: "0%",
              }}
              animate={{
                width: "100%",
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
              }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300"
            />

          </div>

          <div className="mt-4 flex items-center justify-between">

            <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
              Booting AI Modules...
            </p>

            <motion.p
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
              className="text-xs text-cyan-400"
            >
              Please Wait...
            </motion.p>

          </div>
          
    
          
          </div>





    </motion.div>
  );
}