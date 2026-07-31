interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  glow?: "cyan" | "blue";
}

export function FeatureCard({
  title,
  description,
  icon,
  glow = "cyan",
}: FeatureCardProps) {
  return (
    <div
      className={[
        "group relative flex flex-col p-8 rounded-2xl glass-card",
        "transition-all duration-500 ease-out",
        "hover:border-white/15 hover:-translate-y-1",
        glow === "cyan" ? "hover:glow-cyan" : "hover:glow-blue",
      ].join(" ")}
    >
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

      <h3 className="text-lg font-semibold tracking-tight text-foreground/90 mb-3">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-foreground/40">
        {description}
      </p>

      <div
        className={[
          "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
          glow === "cyan"
            ? "bg-gradient-to-br from-accent-cyan/[0.03] to-transparent"
            : "bg-gradient-to-br from-accent-blue/[0.03] to-transparent",
        ].join(" ")}
      />
    </div>
  );
}
