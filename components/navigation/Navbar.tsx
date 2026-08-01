"use client";

import {
  Bell,
  Search,
  Sparkles,
} from "lucide-react";

import { LanguageSwitcher } from "./LanguageSwitcher";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

export function Navbar() {

  const { language } = useLanguage();

  const isRTL = language === "fa";


  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16",
        "border-b border-white/[0.08]",
        "bg-background/60 backdrop-blur-xl"
      )}
    >

      <div
        className={cn(
          "flex h-full items-center px-6",
          "justify-between",
          isRTL && "flex-row-reverse"
        )}
      >


        <div className="flex items-center gap-3">

          <div
            className="
              flex h-9 w-9 items-center justify-center
              rounded-xl
              bg-cyan-400/10
              border border-cyan-400/20
            "
          >
            <Sparkles
              size={18}
              className="text-cyan-400"
            />
          </div>


          <div>

            <p className="text-lg font-semibold tracking-wide">
              NAVA
            </p>


            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40">
              {isRTL
                ? "هوش مالی"
                : "Intelligence"}
            </p>


          </div>

        </div>



        <div
          className="
            hidden md:flex
            items-center gap-3
            rounded-xl
            border border-white/[0.08]
            bg-white/[0.03]
            px-4 py-2
          "
        >

          <Search
            size={16}
            className="text-foreground/40"
          />


          <span className="text-sm text-foreground/40">

            {isRTL
              ? "جستجوی بازار..."
              : "Search markets..."}

          </span>


        </div>




        <div
          className={cn(
            "flex items-center gap-3",
            isRTL && "flex-row-reverse"
          )}
        >
          <div
            className="
              hidden sm:flex
              items-center gap-2
              rounded-full
              border border-green-400/20
              bg-green-400/10
              px-3 py-1
            "
          >

            <span
              className="
                h-2 w-2
                rounded-full
                bg-green-400
              "
            />


            <span className="text-xs text-green-400">

              {isRTL
                ? "هوش فعال"
                : "AI Online"}

            </span>


          </div>



          <LanguageSwitcher />



          <button
            className="
              relative
              flex h-9 w-9
              items-center justify-center
              rounded-xl
              border border-white/[0.08]
              bg-white/[0.03]
              transition
              hover:bg-white/[0.08]
            "
          >

            <Bell
              size={17}
              className="text-foreground/70"
            />

          </button>




          <button
            className="
              h-9 w-9
              rounded-full
              bg-gradient-to-br
              from-cyan-400
              to-blue-500
              text-black
              font-semibold
            "
          >
            N
          </button>


        </div>


      </div>


    </header>
  );
}