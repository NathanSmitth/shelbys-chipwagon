"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { business } from "@/content/business";
import { PhoneIcon } from "./icons";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/#story", label: "Our story" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#visit", label: "Visit" },
];

/** `logo` is rendered on the server: the logo file is looked up at build time. */
export default function Header({ logo }: { logo: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // On the home page the hero shows the big logo, so the header's fades in
  // only once that one has scrolled away.
  const [heroLogoInView, setHeroLogoInView] = useState(true);
  const heroLogoVisible = pathname === "/" && heroLogoInView;

  useEffect(() => {
    const heroLogo = document.querySelector("[data-hero-logo]");
    if (!heroLogo) return;
    const observer = new IntersectionObserver(([entry]) => setHeroLogoInView(entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    observer.observe(heroLogo);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    // The panel covers the page, so the page behind it must not take focus.
    const behind = document.querySelectorAll<HTMLElement>("[data-behind-menu]");
    behind.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const bar = "block h-0.5 w-6 bg-white transition-transform duration-200 ease-hover";

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="shell flex h-16 items-center gap-3 lg:h-20">
        <Link
          href="/"
          aria-label="Shelby's Chipwagon, home"
          className={`mr-auto flex min-h-11 min-w-0 items-center transition-opacity duration-300 ease-hover ${
            heroLogoVisible && !open ? "opacity-0 focus-visible:opacity-100" : "opacity-100"
          }`}
        >
          {logo}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9 pr-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="relative flex min-h-11 items-center text-[0.9375rem] font-semibold text-white/85 transition-colors duration-200 hover:text-white after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-pink after:transition-transform after:duration-200 after:ease-hover hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={business.phone.href}
          data-track-location="header"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-pink px-4 font-bold text-ink transition-[background-color,transform] duration-200 ease-hover hover:bg-pink-press active:scale-[0.97] lg:px-5"
        >
          <PhoneIcon className="size-[1.125rem]" />
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">{business.phone.display}</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2.5 flex size-11 shrink-0 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`${bar} ${open ? "scale-x-0" : ""}`} />
          <span className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-ink transition-[opacity,transform,visibility] duration-250 ease-settle lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Main" className="shell flex min-h-full flex-col py-4 pb-10">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-18 items-center font-display text-[2.75rem] leading-none font-black uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={business.phone.href}
            data-track-location="mobile-menu"
            className="mt-8 flex min-h-14 items-center justify-center gap-2.5 rounded-control bg-pink px-6 text-lg font-bold text-ink"
          >
            <PhoneIcon />
            Call {business.phone.display}
          </a>
          <p className="mt-4 text-center text-base text-muted-dark">Call-to-order only. No online orders.</p>
        </nav>
      </div>
    </header>
  );
}
