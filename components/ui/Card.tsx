import { cn } from "@/lib/cn";
import type { CardProps } from "@/types/ui";

const paddingStyles = {
  xs: "p-3",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
  xl: "p-10",
} as const;

export function Card({
  padding = "md",
  hoverable = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/[0.02] border border-white/[0.06]",
        paddingStyles[padding],
        hoverable && "nava-hover-lift nava-hover-glow cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
