"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  console.log("CURRENT LANGUAGE:", language);

  const isFa = language === "fa";

  return (
    <button
      onClick={() =>
        setLanguage(isFa ? "en" : "fa")
      }
      className="
        flex items-center gap-2
        rounded-xl
        border border-white/[0.08]
        bg-white/[0.03]
        px-3 py-2
        text-xs
        text-foreground/70
        transition
        hover:bg-white/[0.08]
      "
    >
      <span
        className={
          !isFa
            ? "text-cyan-400"
            : "text-foreground/40"
        }
      >
        EN
      </span>

      <span className="text-foreground/30">
        |
      </span>

      <span
        className={
          isFa
            ? "text-cyan-400"
            : "text-foreground/40"
        }
      >
        FA
      </span>
    </button>
  );
}