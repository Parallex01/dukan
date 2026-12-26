import type { Metadata } from "next";

import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";

import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/jost/700.css";

import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";

import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} â€” ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  keywords: [
    "premium sporting equipment",
    "sports equipment",
    "cricket equipment",
    "cricket bat",
    "cricket ball",
    "cricket helmet",
    "outdoor equipment",
    "GAMEON",
  ],

  openGraph: {
    title: `${siteConfig.name} â€” ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="
            fixed
            left-4
            top-4
            z-[200]
            -translate-y-[200%]
            bg-field-green
            px-6
            py-3
            font-interface
            text-sm
            font-medium
            text-white
            focus:translate-y-0
          "
        >
          Skip to content
        </a>

        <Header />

        <div className="min-w-0 flex-1">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}