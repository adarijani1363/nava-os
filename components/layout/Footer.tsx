import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import type { FooterProps } from "@/types/ui";

export function Footer({
  copyright = "© NAVA",
  tagline = "Financial Intelligence Platform",
  className,
}: FooterProps) {
  return (
    <footer className={cn("relative py-12 border-t border-white/[0.06]", className)}>
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-foreground/30 tracking-wide">{copyright}</p>
        <p className="text-xs text-foreground/20 tracking-widest uppercase">
          {tagline}
        </p>
      </Container>
    </footer>
  );
}
