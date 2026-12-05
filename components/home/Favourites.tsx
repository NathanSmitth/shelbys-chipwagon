import Link from "next/link";
import { business } from "@/content/business";
import { favourites } from "@/content/menu";
import type { PhotoName } from "@/lib/images";
import ButtonLink from "../ButtonLink";
import { ArrowIcon, PhoneIcon } from "../icons";
import Photo from "../Photo";

const photoFor: Record<string, PhotoName> = {
  "Buffalo Chicken Poutine": "buffalo-chicken-poutine",
  "Pickle Lover's Poutine": "pickle-lovers-poutine",
  "420 Burger": "420-burger",
  "Sweet potato fries": "sweet-potato-fries",
};

// Zig-zag: wide, narrow / narrow, wide.
const wide = { col: "lg:col-span-7", media: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[7/5]" };
const narrow = { col: "lg:col-span-5", media: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:flex-1" };
const layout = [wide, narrow, narrow, wide];

/** The pink wall: favourites set like the board on the side of the truck. */
export default function Favourites() {
  return (
    <section id="favourites" aria-labelledby="favourites-title" className="on-pink pink-wall py-20 text-ink lg:py-32">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Favourites</p>
            <h2 id="favourites-title" className="section-title mt-4">
              Start with these
            </h2>
          </div>
          <p className="max-w-[40ch] text-lg lg:col-span-5 lg:justify-self-end">
            Not sure what to get? Two poutines, the 420 Burger and sweet potato fries. The full menu has the rest.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-y-14">
          {favourites.map((item, i) => (
            <li key={item.name} className={`flex flex-col ${layout[i].col}`} data-reveal>
              <div className={`relative overflow-hidden rounded-sm ${layout[i].media}`}>
                <Photo name={photoFor[item.name]} tone="pink" sizes="(min-width: 1024px) 50vw, 50vw" />
              </div>
              <div className="mt-3 flex flex-col gap-1 border-t-2 border-ink pt-3 sm:mt-4 sm:flex-row sm:items-baseline sm:gap-4 sm:pt-4">
                <span className="font-display text-base font-black tabular-nums sm:text-xl" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="text-[1.625rem] leading-[0.95] sm:text-[2.5rem]">{item.name}</h3>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row lg:mt-16">
          <Link
            href="/menu"
            data-track="menu"
            data-track-location="favourites"
            className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-control bg-ink px-7 text-lg font-bold text-white transition-[background-color,transform] duration-200 ease-hover hover:bg-surface active:scale-[0.97]"
          >
            See the full menu
            <ArrowIcon className="size-5 transition-transform duration-200 ease-hover group-hover:translate-x-1" />
          </Link>
          <ButtonLink href={business.phone.href} variant="outlineDark" location="favourites" className="text-lg sm:px-7">
            <PhoneIcon />
            Call {business.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
