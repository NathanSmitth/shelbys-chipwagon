"use client";

import { useEffect } from "react";

// Soft fade and rise for [data-reveal] blocks. Only blocks that start below the
// fold are hidden, so nothing flashes, and nothing is hidden without JS or for
// visitors who prefer reduced motion.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.dataset.reveal === "shown" || el.getBoundingClientRect().top <= window.innerHeight) continue;
      el.dataset.reveal = "pending";
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
