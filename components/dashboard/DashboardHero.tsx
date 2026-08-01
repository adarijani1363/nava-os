import { Sparkles, Activity } from "lucide-react";

export function DashboardHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-10">

      {/* Glow */}
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-400/20 blur-[100px]" />

      <div className="relative z-10 flex flex-col gap-6">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/20">
            <Sparkles
              size={20}
              className="text-accent-cyan"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
              NAVA AI
            </p>

            <p className="text-sm text-foreground/60">
              Financial Intelligence Platform
            </p>
          </div>
        </div>


        <div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Welcome back,
            <span className="gradient-text">
              {" "}Investor
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm md:text-base text-foreground/50">
            Real-time market intelligence powered by artificial intelligence.
            Monitor markets, analyze risks and optimize your portfolio.
          </p>
        </div>


        <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 w-fit">

          <Activity
            size={18}
            className="text-green-400"
          />

          <div>
            <p className="text-xs uppercase tracking-widest text-foreground/40">
              System Status
            </p>

            <p className="text-sm text-green-400">
              AI Engine Online
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}