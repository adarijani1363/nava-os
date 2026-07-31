import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div className={cn("relative min-h-screen", className)}>
      {children}
    </div>
  );
}

interface MainContentProps {
  children: ReactNode;
  className?: string;
}

export function MainContent({ children, className }: MainContentProps) {
  return <main className={cn("relative", className)}>{children}</main>;
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
}

export function Section({
  children,
  className,
  containerSize = "lg",
}: SectionProps) {
  return (
    <section className={cn("relative py-32", className)}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
