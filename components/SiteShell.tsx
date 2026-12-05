import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import Footer from "./Footer";
import Header from "./Header";
import Logo from "./Logo";
import MobileBar from "./MobileBar";
import Tracking from "./Tracking";

/** The html document plus header, footer and mobile bar, shared by every page and the 404. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-control focus:bg-pink focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <Header logo={<Logo className="size-12 lg:size-14" sizes="56px" eager />} />
        <main id="main" data-behind-menu>
          {children}
        </main>
        <Footer />
        <MobileBar />
        <Tracking />
      </body>
    </html>
  );
}
