import Link from "next/link";
import { cn } from "@/lib/cn";

const navigation = [
  {
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    label: "Intelligence",
    href: "/intelligence",
  },
  {
    label: "Markets",
    href: "/markets",
  },
  {
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    label: "Settings",
    href: "/settings",
  },
];

export function Sidebar() {
  return (
    <aside
      className={cn(
        "fixed left-0 top-16 bottom-0 z-40",
        "w-64",
        "border-r border-white/[0.06]",
        "bg-background/60 backdrop-blur-xl",
        "hidden lg:block"
      )}
    >
      <div className="p-6">
        <p className="text-xs tracking-[0.3em] uppercase text-foreground/30 mb-8">
          Navigation
        </p>

        <nav className="flex flex-col gap-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-4 py-3 rounded-xl",
                "text-sm text-foreground/50",
                "transition-all duration-300",
                "hover:text-foreground hover:bg-white/[0.04]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}