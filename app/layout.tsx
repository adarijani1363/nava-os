import { AuroraBackground } from "@/components/background/AuroraBackground";
import type { Metadata } from "next";
import "./globals.css";

import { AppShell } from "@/components/layout/AppShell";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";

export const metadata: Metadata = {
  title: "NAVA — AI Powered Financial Intelligence Platform",
  description:
    "The next generation financial operating system powered by artificial intelligence. Built for investors, traders and financial professionals.",
  keywords: [
    "NAVA",
    "financial intelligence",
    "AI trading",
    "portfolio management",
    "market analytics",
  ],
  openGraph: {
    title: "NAVA — AI Powered Financial Intelligence Platform",
    description:
      "The next generation financial operating system powered by artificial intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body
        className={'${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground'}
      >

        <LanguageProvider>

          <AuroraBackground>

            <AppShell>
              {children}
            </AppShell>

          </AuroraBackground>

        </LanguageProvider>

      </body>

    </html>
  );
}
