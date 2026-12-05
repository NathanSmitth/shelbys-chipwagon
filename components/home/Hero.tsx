import { business } from "@/content/business";
import ButtonLink from "../ButtonLink";
import ExternalHint from "../ExternalHint";
import { PhoneIcon, PinIcon, StarIcon } from "../icons";
import Logo from "../Logo";
import Photo from "../Photo";
import SeasonStatus from "../SeasonStatus";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="shell grid gap-10 pt-8 pb-12 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-10 lg:pb-12">
        <div className="flex flex-col lg:col-span-6">
          <div data-hero-logo className="self-start">
            <Logo className="size-28 sm:size-32 lg:size-28" sizes="128px" eager alt="Shelby's Chipwagon, est. 1998, Muskoka" />
          </div>

          <p className="eyebrow mt-8 text-pink">Chip truck · Gravenhurst, Ontario</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(3.6rem,15vw,8.25rem)] leading-[0.86] lg:text-[clamp(4.5rem,6.2vw,6.5rem)]">
            Fresh-cut fries in Muskoka since 1998
          </h1>
          <p className="mt-6 max-w-[42ch] text-lg text-muted-dark sm:text-xl">
            The bright pink chip truck on Sharpe Street East. Poutine, burgers, hot dogs and fries. Call ahead to
            order.
          </p>

          <SeasonStatus className="mt-7 self-start lg:mt-6" />

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-6">
            <ButtonLink href={business.phone.href} variant="pink" location="hero" className="text-lg sm:px-7">
              <PhoneIcon />
              Call to order
            </ButtonLink>
            <ButtonLink
              href={business.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
              track="directions"
              location="hero"
              className="text-lg sm:px-7"
            >
              <PinIcon />
              Get directions
              <ExternalHint text="(opens Google Maps)" />
            </ButtonLink>
          </div>
        </div>

        <div className="hero-photo relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[36rem]">
          <Photo name="hero" tone="dark" preload sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>

      <TrustStrip />
    </section>
  );
}

function TrustStrip() {
  const figure = "font-display text-[2.5rem] leading-none font-black uppercase sm:text-5xl";
  const caption = "mt-2 text-[0.9375rem] leading-snug text-muted-dark";

  return (
    <div className="border-t border-white/10">
      <ul className="shell grid grid-cols-3 divide-x divide-white/10" aria-label="At a glance">
        <li className="py-6 pr-3 sm:py-8">
          <a
            href={business.links.google}
            target="_blank"
            rel="noopener noreferrer"
            data-track="reviews"
            data-track-location="trust-strip"
            className="group block"
          >
            <span className={`${figure} flex items-center gap-2`}>
              {business.rating.value}
              <StarIcon className="size-6 text-pink sm:size-8" />
            </span>
            <span className={`${caption} block group-hover:text-white`}>
              Google rating<span className="sr-only"> out of 5</span>
              <ExternalHint text="(opens Google Maps)" />
            </span>
          </a>
        </li>
        <li className="px-3 py-6 sm:px-8 sm:py-8">
          <p className={figure}>350+</p>
          <p className={caption}>Google reviews</p>
        </li>
        <li className="py-6 pl-3 sm:pl-8 sm:py-8">
          <p className={figure}>{business.founded}</p>
          <p className={caption}>In business since</p>
        </li>
      </ul>
    </div>
  );
}
