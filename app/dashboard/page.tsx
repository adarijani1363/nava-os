import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { DashboardMarket } from "@/components/dashboard/DashboardMarket";
import { DashboardAI } from "@/components/dashboard/DashboardAI";

export default function DashboardPage() {
  return (
    <main className="space-y-6">

      <DashboardHero />

      <DashboardStats />

      <DashboardMarket />

      <DashboardAI />

    </main>
  );
}