import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import type { FeatureCardProps } from "@/types/ui";

export function FeatureCard({
  title,
  description,
  icon,
  glow = "cyan",
  className,
}: FeatureCardProps) {
  return (
    <GlassCard glow={glow} className={cn("flex flex-col", className)}>
      <div
        className={[
          "flex items-center justify-center w-12 h-12 mb-6 rounded-xl",
          "bg-gradient-to-br from-white/5 to-white/[0.02]",
          "border border-white/10",
          "transition-transform duration-500 group-hover:scale-110",
        ].join(" ")}
      >
        {icon}
      </div>

      <h3 className="relative text-lg font-semibold tracking-tight text-foreground/90 mb-3">
        {title}
      </h3>

      <p className="relative text-sm leading-relaxed text-foreground/40">
        {description}
      </p>
    </GlassCard>
  );
}
