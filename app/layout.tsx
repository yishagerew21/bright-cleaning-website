/**
 * layout.tsx — Root layout for Bright Cleaning Service website
 *
 * Loads Playfair Display (headings) and Inter (body) via next/font/google
 * for zero-CLS font rendering. Both fonts are exposed as CSS variables so
 * all components can reference them without re-importing.
 *
 * SEO metadata is declared here so it applies site-wide. Page-level
 * overrides can be added by exporting `metadata` from any page.tsx.
 */

import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Playfair Display for decorative headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

// Inter for all body / UI text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bright Cleaning Service, Inc. | Commercial Cleaning Chicago",
  description:
    "Professional commercial cleaning in Chicago. Office cleaning, janitorial, post-construction, medical facility, and disinfection services. Fully insured & bonded. Call 773-386-2127.",
  keywords: [
    "commercial cleaning Chicago",
    "office cleaning Chicago",
    "janitorial services Chicago",
    "post construction cleaning",
    "medical facility cleaning",
    "disinfection services Chicago",
    "Bright Cleaning Service",
  ],
  openGraph: {
    title: "Bright Cleaning Service, Inc. | Commercial Cleaning Chicago",
    description:
      "Reliable, detail-first commercial cleaning for Chicago offices, medical facilities, retail spaces, and more.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
