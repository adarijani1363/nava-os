"use client";

import { FinancialWizard } from "@/components/onboarding/FinancialWizard";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#07111F] p-6">
      <FinancialWizard />
    </main>
  );
}