import type { ReactNode } from "react";

import { Navbar } from "@/components/navigation";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="flex pt-16">
        <Sidebar />

        <main className="flex-1 lg:ml-64">
          <div className="min-h-[calc(100vh-4rem)]">
            {children}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}