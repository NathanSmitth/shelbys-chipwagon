import { Big_Shoulders, Figtree } from "next/font/google";

const shoulders = Big_Shoulders({
  variable: "--font-shoulders",
  subsets: ["latin"],
  weight: ["800", "900"],
  display: "swap",
  // next/font has no metrics for this family, so name a narrow fallback.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Roboto Condensed", "sans-serif-condensed", "Impact", "sans-serif"],
});

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });

export const fontVariables = `${shoulders.variable} ${figtree.variable}`;
