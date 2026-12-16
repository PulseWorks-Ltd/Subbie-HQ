import type { Metadata } from "next";
import { Hanken_Grotesk, Inter } from "next/font/google";
import { AuthProvider } from "@/components/providers/auth-provider";
import { StagingBanner } from "@/components/staging-banner";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-display" });
// Marketing site headings only (2026-09 redesign) — see the `heading`
// fontFamily entry in tailwind.config.cjs. Loaded globally here (same
// pattern as Inter above) rather than per-page, but only ever applied via
// the `font-heading` class, which the authenticated app never uses.
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading" });

export const metadata: Metadata = {
  // Single source of the canonical origin: every page's alternates.canonical
  // is a path resolved against this (https, no www).
  metadataBase: new URL("https://subbie-hq.com"),
  title: "Subbie HQ",
  description: "Contract, scope, programme and payment tracking for subcontractors."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${hankenGrotesk.variable}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-light text-[#0d141b] dark:bg-background-dark dark:text-slate-50 min-h-screen">
        <StagingBanner />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
