import { cn } from "@/lib/cn";
import type { InputProps } from "@/types/ui";

export function Input({
  label,
  error,
  hint,
  className,
  id,
  disabled,
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-foreground/70"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        disabled={disabled}
        className={cn(
          "w-full px-4 py-3 rounded-xl",
          "bg-white/[0.03] border border-white/10",
          "text-sm text-foreground placeholder:text-foreground/30",
          "backdrop-blur-sm transition-all duration-300",
          "nava-focus-ring",
          "hover:border-white/15",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-red-500/50 focus-visible:ring-red-500/50",
          className
        )}
        {...props}
      />
      {hint && !error && (
        <p className="text-xs text-foreground/30">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
