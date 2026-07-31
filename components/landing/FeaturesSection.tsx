import { FeatureCard } from "./FeatureCard";

const features = [
  {
    title: "AI Intelligence",
    description:
      "Advanced machine learning models analyze market patterns, sentiment, and macro signals to deliver actionable intelligence in real time.",
    glow: "cyan" as const,
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00E5FF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93" />
        <path d="M8.25 9.93A4 4 0 0 1 12 2" />
        <path d="M12 22a4 4 0 0 1-4-4c0-1.95 1.4-3.58 3.25-3.93" />
        <path d="M15.75 14.07A4 4 0 0 1 12 22" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Portfolio Management",
    description:
      "Unified portfolio oversight with intelligent rebalancing, risk assessment, and performance attribution across all asset classes.",
    glow: "blue" as const,
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#4F7CFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M12 12v4" />
        <path d="M8 12h8" />
      </svg>
    ),
  },
  {
    title: "Real-time Market Analytics",
    description:
      "Live market data streams with predictive analytics, volatility modeling, and institutional-grade charting infrastructure.",
    glow: "cyan" as const,
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#00E5FF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 3v18h18" />
        <path d="M7 16l4-4 4 4 5-6" />
      </svg>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section className="relative px-6 py-32 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs tracking-widest uppercase text-accent-cyan/60 mb-4">
          Capabilities
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground/90">
          Built for precision
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
