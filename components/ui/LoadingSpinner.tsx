import { cn } from "@/lib/cn";
import type { LoadingSpinnerProps } from "@/types/ui";

const sizeStyles = {
  xs: "w-3 h-3 border",
  sm: "w-4 h-4 border-[1.5px]",
  md: "w-6 h-6 border-2",
  lg: "w-8 h-8 border-2",
  xl: "w-10 h-10 border-[3px]",
} as const;

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full animate-spin",
        "border-white/20 border-t-accent-cyan",
        sizeStyles[size],
        className
      )}
    />
  );
}
