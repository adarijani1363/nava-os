import { cn } from "@/lib/cn";
import type { GlassCardProps } from "@/types/ui";

const paddingStyles = {
  xs: "p-3",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-10",
} as const;

const glowHoverStyles = {
  cyan: "hover:glow-cyan",
  blue: "hover:glow-blue",
  neutral: "hover:border-white/15",
} as const;

const glowOverlayStyles = {
  cyan: "from-accent-cyan/[0.03]",
  blue: "from-accent-blue/[0.03]",
  neutral: "from-white/[0.02]",
} as const;

export function GlassCard({
  padding = "lg",
  hoverable = true,
  glow = "neutral",
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl glass-card",
        paddingStyles[padding],
        hoverable && "nava-hover-lift transition-all duration-500 ease-out",
        hoverable && glowHoverStyles[glow],
        className
      )}
      {...props}
    >
      {children}
      {hoverable && glow !== "neutral" && (
        <div
          className={cn(
            "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100",
            "transition-opacity duration-500 pointer-events-none",
            "bg-gradient-to-br to-transparent",
            glowOverlayStyles[glow]
          )}
        />
      )}
    </div>
  );
}
