import {
  Brain,
  ShieldCheck,
  Activity,
  Sparkles,
} from "lucide-react";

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

        {insights.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <Icon
                    size={22}
                    className={item.color}
                  />
                </div>


                <div>

                  <p className="text-sm text-foreground/50">
                    {item.title}
                  </p>

                  <h3 className="mt-1 text-xl font-semibold">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs text-foreground/40">
                    {item.description}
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