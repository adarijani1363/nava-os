"use client";

import { createContext, useContext } from "react";
import type { DashboardDataSnapshot } from "@/lib/data/dashboardData";

export const DashboardDataContext = createContext<DashboardDataSnapshot | null>(null);

export function useDashboardData(): DashboardDataSnapshot | null {
  return useContext(DashboardDataContext);
}

export function useRequiredDashboardData(): DashboardDataSnapshot {
  const data = useDashboardData();
  if (!data) throw new Error("Dashboard data is unavailable outside DashboardLoader");
  return data;
}
