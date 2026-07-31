import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface DashboardShellProps {
  sidebar?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DashboardShell({
  sidebar,
  header,
  children,
  className,
}: DashboardShellProps) {
  return (
    <div className={cn("flex min-h-screen bg-background", className)}>
      {sidebar && (
        <aside className="hidden lg:flex w-64 shrink-0 border-r border-white/[0.06] glass-surface">
          {sidebar}
        </aside>
      )}
      <div className="flex flex-1 flex-col">
        {header && (
          <header className="h-16 border-b border-white/[0.06] glass-surface flex items-center px-6">
            {header}
          </header>
        )}
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}

interface DashboardPanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function DashboardPanel({
  title,
  children,
  className,
}: DashboardPanelProps) {
  return (
    <div className={cn("rounded-2xl glass-card p-6", className)}>
      {title && (
        <h3 className="text-sm font-semibold text-foreground/70 mb-4 tracking-wide">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
