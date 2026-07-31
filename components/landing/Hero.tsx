import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-32 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full glass-card text-xs tracking-widest uppercase text-foreground/50">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
        Financial Intelligence Platform
      </div>

      <h1 className="text-[clamp(4rem,12vw,9rem)] font-bold tracking-[-0.04em] leading-[0.9] gradient-text mb-6">
        NAVA
      </h1>

      <p className="text-lg sm:text-xl md:text-2xl font-light tracking-tight text-foreground/80 mb-4 max-w-2xl">
        AI Powered Financial Intelligence Platform
      </p>

      <p className="text-sm sm:text-base text-foreground/40 max-w-xl leading-relaxed mb-12">
        The next generation financial operating system powered by artificial
        intelligence. Built for investors, traders and financial professionals.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button variant="primary">Launch Platform</Button>
        <Button variant="secondary">Explore Vision</Button>
      </div>
    </section>
  );
}
