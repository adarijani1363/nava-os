import { cn } from "@/lib/cn";
import type { BadgeProps } from "@/types/ui";

const variantStyles = {
  default: "bg-white/5 text-foreground/60 border-white/10",
  cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20",
  blue: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
  outline: "bg-transparent text-foreground/50 border-white/15",
} as const;

const sizeStyles = {
  xs: "px-2 py-0.5 text-[10px]",
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-xs",
  lg: "px-4 py-1.5 text-sm",
  xl: "px-5 py-2 text-base",
} as const;

export function Badge({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border",
        "font-medium tracking-wide uppercase",
        "transition-colors duration-300",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
