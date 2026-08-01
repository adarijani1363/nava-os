import {
  Wallet,
  TrendingUp,
  Brain,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    title: "Portfolio Value",
    value: "$248,320",
    change: "+12.8%",
    icon: Wallet,
    color: "text-cyan-400",
  },
  {
    title: "Market Status",
    value: "Bullish",
    change: "+3.4%",
    icon: TrendingUp,
    color: "text-green-400",
  },
  {
    title: "AI Confidence",
    value: "98%",
    change: "High Accuracy",
    icon: Brain,
    color: "text-purple-400",
  },
  {
    title: "Risk Level",
    value: "Low",
    change: "Protected",
    icon: ShieldCheck,
    color: "text-blue-400",
  },
];

export function DashboardStats() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08]">
              <Icon
                size={22}
                className={item.color}
              />
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-foreground/40">
                {item.title}
              </p>

              <h3 className="mt-3 text-2xl font-semibold text-foreground">
                {item.value}
              </h3>

              <p className="mt-2 text-sm">
                {item.change}
              </p>
            </div>

          </div>
        );
      })}
    </section>
  );
}