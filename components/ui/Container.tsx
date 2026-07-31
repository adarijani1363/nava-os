import { cn } from "@/lib/cn";
import type { ContainerProps } from "@/types/ui";

const sizeStyles = {
  sm: "max-w-3xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
} as const;

export function Container({
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("w-full mx-auto px-6", sizeStyles[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
