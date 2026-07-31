import Link from "next/link";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import type { NavbarProps } from "@/types/ui";

export function Navbar({
  logo = "NAVA",
  links = [],
  actions,
  className,
}: NavbarProps) {
  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-[var(--z-sticky)]",
        "border-b border-white/[0.06]",
        "bg-background/60 backdrop-blur-xl",
        className
      )}
    >
      <Container className="flex items-center justify-between h-16">
        <Link
          href="/"
          className="text-sm font-semibold tracking-widest text-foreground/90 transition-colors hover:text-foreground"
        >
          {logo}
        </Link>

        {links.length > 0 && (
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/50 transition-colors duration-300 hover:text-foreground/90"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </Container>
    </header>
  );
}
