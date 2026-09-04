"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Brain,
  TrendingUp,
  BriefcaseBusiness,
  Settings,
} from "lucide-react";

import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslation } from "@/lib/i18n/translations";

const navigation = [
  {
    key: "dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    key: "intelligence",
    href: "/intelligence",
    icon: Brain,
  },
  {
    key: "markets",
    href: "/markets",
    icon: TrendingUp,
  },
  {
    key: "portfolio",
    href: "/portfolio",
    icon: BriefcaseBusiness,
  },
  {
    key: "settings",
    href: "/settings",
    icon: Settings,
  },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  const { language } = useLanguage();

  const t = getTranslation(language);

  const isRTL = language === "fa";

  return (
    <aside
      className={cn(
        "fixed top-16 bottom-0 z-40",
        isRTL ? "right-0" : "left-0",
        "w-64",
        "border-white/[0.06]",
        isRTL ? "border-l" : "border-r",
        "glass-surface",
        "hidden lg:block"
      )}
    >
      <div className="p-6">

        <div className="mb-10">

          <h2 className="text-lg font-semibold tracking-widest gradient-text">
            NAVA
          </h2>

          <p className="mt-1 text-xs text-foreground/30 uppercase tracking-[0.25em]">
            {language === "fa"
              ? "سیستم هوشمند"
              : "Intelligence OS"}
          </p>

        </div>


        <p className="text-xs tracking-[0.3em] uppercase text-foreground/30 mb-6">
          {language === "fa"
            ? "منو"
            : "Navigation"}
        </p>
        <nav className="flex flex-col gap-2">

          {navigation.map((item) => {

            const Icon = item.icon;

            const active =
              pathname === item.href;


            return (

              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3",
                  "px-4 py-3 rounded-xl",
                  "text-sm",
                  "transition-all duration-300",

                  active
                    ? "text-foreground bg-white/[0.06] border border-accent-cyan/20 shadow-[0_0_30px_rgba(0,229,255,0.08)]"
                    : "text-foreground/50 hover:text-foreground hover:bg-white/[0.04]"
                )}
              >

                <Icon
                  size={18}
                  className={cn(
                    "transition-colors duration-300",
                    active
                      ? "text-accent-cyan"
                      : "group-hover:text-accent-cyan"
                  )}
                />


                <span>
                  {language === "fa"
                    ? t[item.key]
                    : item.key.charAt(0).toUpperCase() +
                      item.key.slice(1)}
                </span>


              </Link>

            );

          })}

        </nav>

      </div>
    </aside>
  );
}
