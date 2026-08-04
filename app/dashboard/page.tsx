"use client";

import { motion } from "framer-motion";

import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { DashboardDailyBrief } from "@/components/dashboard/DashboardDailyBrief";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { DashboardAI } from "@/components/dashboard/DashboardAI";
import { PortfolioSummary } from "@/components/dashboard/PortfolioSummary";
import { PortfolioAllocation } from "@/components/dashboard/PortfolioAllocation";
import { MarketIntelligence } from "@/components/dashboard/MarketIntelligence";
import { AIDecisionCenter } from "@/components/dashboard/AIDecisionCenter";
import { DashboardLoader } from "@/components/dashboard/DashboardLoader";
import { DashboardMarket } from "@/components/dashboard/DashboardMarket";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
export default function DashboardPage() {
  return (
    <DashboardLoader>

      <main className="space-y-6">

  <AnimatedSection delay={0}>
    <DashboardHero />
  </AnimatedSection>


  <AnimatedSection delay={0.8}>
    <DashboardDailyBrief />
  </AnimatedSection>


  <AnimatedSection delay={1.6}>
    <DashboardStats />
  </AnimatedSection>


  <AnimatedSection delay={2.4}>
    <div className="grid gap-6 xl:grid-cols-2">

      <PortfolioSummary />

      <PortfolioAllocation />

    </div>
  </AnimatedSection>


  <AnimatedSection delay={3.2}>
    <MarketIntelligence />
  </AnimatedSection>


  <AnimatedSection delay={4.0}>
    <AIDecisionCenter />
  </AnimatedSection>


  <AnimatedSection delay={4.8}>
    <DashboardMarket />
  </AnimatedSection>


  <AnimatedSection delay={5.6}>
    <DashboardAI />
  </AnimatedSection>


</main>

    </DashboardLoader>
  );
}