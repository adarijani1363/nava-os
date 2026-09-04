"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { NavaBoot } from "@/components/boot/NavaBoot";
import { DashboardDataContext } from "./DashboardDataContext";
import { createDashboardData } from "@/lib/data/dashboardData";
import type { DashboardDataSnapshot } from "@/lib/data/dashboardData";
import {
  getStoredUserProfile,
  resolveDashboardRoute,
} from "@/lib/ai/userProfile";

interface DashboardLoaderProps {
  children: React.ReactNode;
}

export function DashboardLoader({
  children,
}: DashboardLoaderProps) {
  const router = useRouter();
  const [booting, setBooting] = useState(true);
  const [data, setData] = useState<DashboardDataSnapshot | null>(null);


  useEffect(() => {
    const timer = setTimeout(() => {
      setBooting(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadProfile = () => {
      const profile = getStoredUserProfile();
      const completed = localStorage.getItem("nava-onboarding-complete") === "true";

      if (resolveDashboardRoute(profile, completed) === "/onboarding" || !profile) {
        router.replace("/onboarding");
        return;
      }

      setData(createDashboardData(profile));
    };

    loadProfile();
    window.addEventListener("storage", loadProfile);
    return () => window.removeEventListener("storage", loadProfile);
  }, [router]);


  return (
    <AnimatePresence mode="wait">

      {booting || !data ? (

  <NavaBoot key="boot" />

) : (

  <DashboardDataContext.Provider value={data}>
  <motion.div
    key="dashboard"
    initial={{
      opacity: 0,
      y: 30,
      scale: 0.98,
    }}
    animate={{
      opacity: 1,
      y: 0,
      scale: 1,
    }}
    transition={{
      duration: 0.8,
      ease: "easeOut",
    }}
  >
    {children}
  </motion.div>
  </DashboardDataContext.Provider>

)}

    </AnimatePresence>
  );
}
