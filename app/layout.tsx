import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteShell from "@/components/SiteShell";
import { business } from "@/content/business";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  applicationName: business.name,
  title: { default: business.name, template: `%s | ${business.name}` },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#070709" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
