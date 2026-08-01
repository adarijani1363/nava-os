import { cn } from "@/lib/cn";
import { DashboardPanel } from "@/components/dashboard";

interface PortfolioShellProps {
  className?: string;
}

export function PortfolioShell({
  className,
}: PortfolioShellProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h1 className="text-4xl font-bold gradient-text">
          Portfolio
        </h1>

        <p className="mt-2 text-foreground/40">
          Intelligent portfolio management and risk optimization.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardPanel title="Asset Allocation">
          <p className="text-sm text-foreground/50">
            Portfolio distribution across asset classes.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Holdings Overview">
          <p className="text-sm text-foreground/50">
            Unified view of portfolio positions and assets.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Performance Analytics">
          <p className="text-sm text-foreground/50">
            Returns, growth metrics and performance attribution.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Risk Metrics">
          <p className="text-sm text-foreground/50">
            AI powered risk assessment and exposure analysis.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Rebalancing Engine">
          <p className="text-sm text-foreground/50">
            Intelligent allocation suggestions and optimization.
          </p>
        </DashboardPanel>

        <DashboardPanel title="AI Recommendations">
          <p className="text-sm text-foreground/50">
            Personalized financial insights and actions.
          </p>
        </DashboardPanel>
      </div>
    </div>
  );
}