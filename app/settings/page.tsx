import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { DashboardMarket } from "@/components/dashboard/DashboardMarket";
import { DashboardAI } from "@/components/dashboard/DashboardAI";
import { PortfolioSummary } from "@/components/dashboard/PortfolioSummary";

export default function Home() {
  return (
    <main className="space-y-6">

      <DashboardHero />

      <DashboardStats />

      <PortfolioSummary />

      <DashboardMarket />

      <DashboardAI />

    </main>
  );
}