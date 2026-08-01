import { DashboardPanel } from "@/components/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold gradient-text">
          Dashboard
        </h1>

        <p className="mt-2 text-foreground/40">
          AI powered financial intelligence overview.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardPanel title="Market Overview">
          <p className="text-sm text-foreground/50">
            Real-time market analytics will appear here.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Portfolio Summary">
          <p className="text-sm text-foreground/50">
            Portfolio intelligence and risk metrics.
          </p>
        </DashboardPanel>

        <DashboardPanel title="AI Intelligence">
          <p className="text-sm text-foreground/50">
            AI generated insights and signals.
          </p>
        </DashboardPanel>
      </div>
    </div>
  );
}