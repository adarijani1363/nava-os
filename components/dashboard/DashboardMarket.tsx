import {
  Bitcoin,
  TrendingUp,
  Coins,
  BarChart3,
} from "lucide-react";

const markets = [
  {
    name: "Bitcoin",
    price: "$67,240",
    change: "+2.4%",
    icon: Bitcoin,
    status: "Bullish",
  },
  {
    name: "Ethereum",
    price: "$3,420",
    change: "+1.8%",
    icon: TrendingUp,
    status: "Positive",
  },
  {
    name: "Gold",
    price: "$2,450",
    change: "+0.7%",
    icon: Coins,
    status: "Stable",
  },
  {
    name: "NASDAQ",
    price: "18,520",
    change: "+1.2%",
    icon: BarChart3,
    status: "Growing",
  },
];

export function DashboardMarket() {
  return (
    <section className="glass-card rounded-3xl p-6">

      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
          Market Intelligence
        </p>

        <h2 className="mt-2 text-2xl font-semibold">
          Market Overview
        </h2>
      </div>


      <div className="grid gap-4 md:grid-cols-2">

        {markets.map((market) => {

          const Icon = market.icon;

          return (
            <div
              key={market.name}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
            >

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={20}/>
                  </div>

                  <div>
                    <p className="text-sm text-foreground/50">
                      {market.name}
                    </p>

                    <p className="text-lg font-semibold">
                      {market.price}
                    </p>
                  </div>

                </div>


                <div className="text-right">

                  <p className="text-sm text-green-400">
                    {market.change}
                  </p>

                  <p className="text-xs text-foreground/40">
                    {market.status}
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