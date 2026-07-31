const technologies = [
  { name: "Next.js", color: "#ffffff" },
  { name: "React", color: "#61DAFB" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "AI Infrastructure", color: "#00E5FF" },
];

export function TechnologySection() {
  return (
    <section className="relative px-6 py-32 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs tracking-widest uppercase text-accent-blue/60 mb-4">
          Technology
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground/90">
          Engineered for scale
        </h2>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className={[
              "px-6 py-3 rounded-full glass-card",
              "text-sm font-medium tracking-wide text-foreground/60",
              "transition-all duration-300",
              "hover:text-foreground/90 hover:border-white/15 hover:-translate-y-0.5",
            ].join(" ")}
          >
            <span
              className="inline-block w-2 h-2 rounded-full mr-2.5"
              style={{ backgroundColor: tech.color }}
            />
            {tech.name}
          </div>
        ))}
      </div>
    </section>
  );
}
