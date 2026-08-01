"use client";

import type { ReactNode } from "react";

import { Navbar } from "@/components/navigation";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({
  children,
}: AppShellProps) {

  const { language } = useLanguage();

  const isRTL = language === "fa";

  return (
    <div className="min-h-screen bg-background text-foreground">

      <Navbar />

      <div className="flex pt-16">

        <Sidebar />

        <main
          className={cn(
            "flex-1",
            isRTL
              ? "lg:mr-64"
              : "lg:ml-64"
          )}
        >

          <div className="min-h-[calc(100vh-4rem)]">
            {children}
          </div>

          <Footer />

        </main>

      </div>

    </div>
  );
}