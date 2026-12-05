"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";

// One listener reports every lead action to Vercel Analytics:
// call_click (any tel: link), directions_click, reviews_click, facebook_click,
// instagram_click, menu_click.
// Custom events need a Vercel plan that includes them.
export default function Tracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;
      const kind = link.href.startsWith("tel:") ? "call" : link.dataset.track;
      if (!kind) return;
      track(`${kind}_click`, {
        location: link.dataset.trackLocation ?? "unknown",
        path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return <Analytics />;
}
