import { cn } from "@/lib/cn";
import type { ButtonProps } from "@/types/ui";
import { LoadingSpinner } from "./LoadingSpinner";

const variantStyles = {
  primary: [
    "bg-gradient-to-r from-accent-cyan to-accent-blue",
    "text-background font-semibold",
    "shadow-[var(--shadow-glow-cyan-strong)]",
    "hover:brightness-110",
    "hover:shadow-[0_0_40px_rgba(0,229,255,0.4)]",
  ],
  secondary: [
    "bg-transparent text-foreground/90 font-medium",
    "border border-white/15 backdrop-blur-sm",
    "hover:bg-white/5 hover:border-white/25",
  ],
  ghost: [
    "bg-transparent text-foreground/70 font-medium",
    "hover:bg-white/5 hover:text-foreground/90",
  ],
  danger: [
    "bg-red-500/10 text-red-400 font-medium",
    "border border-red-500/20",
    "hover:bg-red-500/20",
  ],
} as const;

const sizeStyles = {
  xs: "px-3 py-1.5 text-xs rounded-full",
  sm: "px-5 py-2.5 text-xs rounded-full",
  md: "px-8 py-3.5 text-sm rounded-full",
  lg: "px-10 py-4 text-base rounded-full",
  xl: "px-12 py-5 text-lg rounded-full",
} as const;

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "tracking-wide transition-all duration-300 ease-out",
        "cursor-pointer nava-focus-ring",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        ...variantStyles[variant],
        sizeStyles[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner size="xs" />}
      {children}
    </button>
  );
}
