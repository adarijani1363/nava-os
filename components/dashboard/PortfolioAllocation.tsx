"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { getPortfolioSnapshot } from "@/lib/data/dashboardData";
import { useDashboardData } from "./DashboardDataContext";


const COLORS = [
  "#22d3ee",
  "#a855f7",
  "#4ade80",
  "#facc15",
  "#3b82f6",
];


export function PortfolioAllocation() {
  const dashboardData = useDashboardData();
  const portfolioData = dashboardData?.portfolio ?? getPortfolioSnapshot();
  const data = portfolioData.assets.map((asset) => ({
    name: asset.title,
    value: asset.percent,
  }));


  return (
    <section className="glass-card rounded-3xl p-6">

      <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">
        Asset Allocation
      </p>


      <h3 className="mt-2 text-xl font-semibold">
        Portfolio Distribution
      </h3>


      <div className="mt-6 h-[280px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={5}
            >

              {data.map((item, index) => (

                <Cell
                  key={item.name}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>


            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>


      <div className="space-y-3">

        {data.map((item, index) => (

          <div
            key={item.name}
            className="flex items-center justify-between"
          >

            <div className="flex items-center gap-3">

              <span
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: COLORS[index],
                }}
              />

              <span className="text-sm text-foreground/70">
                {item.name}
              </span>

            </div>


            <span className="text-sm font-medium">
              {item.value}%
            </span>


          </div>

        ))}

      </div>


    </section>
  );
}
