import { cn } from "@/lib/cn";
import { DashboardPanel } from "@/components/dashboard";

interface SettingsShellProps {
  className?: string;
}

export function SettingsShell({
  className,
}: SettingsShellProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h1 className="text-4xl font-bold gradient-text">
          Settings
        </h1>

        <p className="mt-2 text-foreground/40">
          Configure your NAVA experience and system preferences.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <DashboardPanel title="Profile">
          <p className="text-sm text-foreground/50">
            Manage account information and user identity.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Preferences">
          <p className="text-sm text-foreground/50">
            Customize interface and platform behavior.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Security">
          <p className="text-sm text-foreground/50">
            Account security and authentication controls.
          </p>
        </DashboardPanel>

        <DashboardPanel title="Notifications">
          <p className="text-sm text-foreground/50">
            Configure alerts and intelligence updates.
          </p>
        </DashboardPanel>

        <DashboardPanel title="System Configuration">
          <p className="text-sm text-foreground/50">
            Advanced NAVA system settings.
          </p>
        </DashboardPanel>

        <DashboardPanel title="AI Preferences">
          <p className="text-sm text-foreground/50">
            Control AI intelligence behavior and insights.
          </p>
        </DashboardPanel>
      </div>
    </div>
  );
}