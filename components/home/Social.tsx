import { business } from "@/content/business";
import type { TrackKind } from "../ButtonLink";
import ExternalHint from "../ExternalHint";
import { ArrowUpRightIcon, FacebookLogo, InstagramLogo } from "../icons";

const cards: { name: string; href: string; handle: string; blurb: string; track: TrackKind; logo: React.ReactNode }[] = [
  {
    name: "Facebook",
    href: business.links.facebook,
    handle: "/shelbyschipwagon",
    blurb: "Opening day, hours and season updates.",
    track: "facebook",
    logo: <FacebookLogo className="size-12 sm:size-14" />,
  },
  {
    name: "Instagram",
    href: business.links.instagram,
    handle: "@shelbyschipwagon",
    blurb: "Photos from the pink wagon.",
    track: "instagram",
    logo: <InstagramLogo className="size-11 text-ink sm:size-13" />,
  },
];

export default function Social() {
  return (
    <section aria-labelledby="social-title" className="bg-white py-20 lg:py-32">
      <div className="shell">
        <p className="eyebrow text-plum">Follow along</p>
        <h2 id="social-title" className="section-title mt-4">
          Is it open yet?
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg text-muted">Facebook is the place to check when the season starts.</p>

        <ul className="mt-12 grid gap-4 sm:gap-5 lg:mt-16 lg:grid-cols-2">
          {cards.map((card) => (
            <li key={card.name} data-reveal>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track={card.track}
                data-track-location="social"
                className="group flex min-h-64 flex-col justify-between rounded-lg bg-blush p-7 ring-1 ring-line transition-[background-color,box-shadow] duration-300 ease-hover hover:bg-[#f3e3ed] hover:shadow-[0_18px_40px_-24px_rgba(110,58,94,0.45)] sm:min-h-80 sm:p-10"
              >
                <div className="flex items-start justify-between">
                  {card.logo}
                  <ArrowUpRightIcon className="size-7 text-plum transition-transform duration-300 ease-hover group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <div>
                  <p className="font-display text-[clamp(3rem,9vw,5.5rem)] leading-[0.9] font-black uppercase">{card.name}</p>
                  <p className="mt-3 text-lg">
                    <span className="font-semibold">{card.handle}</span>
                    <span className="text-muted"> · {card.blurb}</span>
                  </p>
                </div>
                <ExternalHint text="(opens in a new tab)" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
