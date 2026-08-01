"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type Language = "en" | "fa";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext =
  createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setLanguage] =
    useState<Language>("en");

  const direction =
    language === "fa" ? "rtl" : "ltr";

  return (
    <div dir={direction}>
      <LanguageContext.Provider
        value={{
          language,
          setLanguage,
        }}
      >
        {children}
      </LanguageContext.Provider>
    </div>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}