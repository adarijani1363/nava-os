import { cn } from "@/lib/cn";
import type { SectionTitleProps } from "@/types/ui";

const accentStyles = {
  cyan: "text-accent-cyan/60",
  blue: "text-accent-blue/60",
  neutral: "text-foreground/40",
} as const;

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  accent = "cyan",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs tracking-widest uppercase mb-4",
            accentStyles[accent]
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground/90">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm text-foreground/40 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
