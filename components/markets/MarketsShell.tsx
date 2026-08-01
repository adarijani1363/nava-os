import { cn } from "@/lib/cn";
import { DashboardPanel } from "@/components/dashboard";

interface MarketsShellProps {
  className?: string;
}

export function MarketsShell({
  className,
}: MarketsShellProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h1 className="text-4xl font-bold gradient-text">
          Markets
        </h1>

        <p className="mt-2 text-foreground/40">
          Real-time market analytics and asset intelligence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardPanel title="Market Overview">
          <p className="text-sm text-foreground/50">
            Global market performance and key indicators.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Asset Watchlist">
          <p className="text-sm text-foreground/50">
            Track selected assets and financial instruments.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Price Intelligence">
          <p className="text-sm text-foreground/50">
            AI assisted price analysis and market patterns.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Volatility Analysis">
          <p className="text-sm text-foreground/50">
            Volatility metrics and risk movement tracking.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Market Trends">
          <p className="text-sm text-foreground/50">
            Emerging trends detected by intelligence models.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Live Signals">
          <p className="text-sm text-foreground/50">
            Real-time market signals and alerts.
          </p>
        </DashboardPanel>
      </div>
    </div>
  );
}