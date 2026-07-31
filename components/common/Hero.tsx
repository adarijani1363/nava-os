import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { HeroProps } from "@/types/ui";

export function Hero({
  badge = "Financial Intelligence Platform",
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative flex flex-col items-center justify-center",
        "min-h-screen px-6 pt-24 pb-32 text-center",
        className
      )}
    >
      {badge && (
        <Badge
          variant="outline"
          size="md"
          className="mb-8 normal-case tracking-widest gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
          {badge}
        </Badge>
      )}

      <h1 className="text-[var(--text-hero)] font-bold tracking-[-0.04em] leading-[0.9] gradient-text mb-6">
        {title}
      </h1>

      <p className="text-lg sm:text-xl md:text-2xl font-light tracking-tight text-foreground/80 mb-4 max-w-2xl">
        {subtitle}
      </p>

      <p className="text-sm sm:text-base text-foreground/40 max-w-xl leading-relaxed mb-12">
        {description}
      </p>

      {(primaryAction || secondaryAction) && (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {primaryAction && (
            <Button variant="primary" onClick={primaryAction.onClick}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="secondary" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
