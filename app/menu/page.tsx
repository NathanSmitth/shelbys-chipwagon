import ButtonLink from "@/components/ButtonLink";
import ExternalHint from "@/components/ExternalHint";
import { PhoneIcon, PinIcon } from "@/components/icons";
import JsonLd from "@/components/JsonLd";
import MenuBoard from "@/components/MenuBoard";
import SeasonStatus from "@/components/SeasonStatus";
import { business } from "@/content/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Poutine & Fries Menu in Gravenhurst | Shelby's Chipwagon",
  description:
    "The full menu at Shelby's Chipwagon in Gravenhurst: poutine, fresh-cut fries, burgers, hot dogs and veggie options. Call to order: (705) 646-8372.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <JsonLd />
      <section aria-labelledby="menu-title" className="on-dark bg-ink pt-12 pb-14 text-white lg:pt-20 lg:pb-20">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-pink">The menu</p>
            <h1 id="menu-title" className="mt-4 text-[clamp(3.25rem,12vw,8rem)] leading-[0.86]">
              Poutine, fries and burgers in Gravenhurst
            </h1>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4 lg:items-end">
            <p className="max-w-[34ch] text-lg text-muted-dark lg:text-right">
              Call-to-order only. Phone {business.phone.display} for prices or to place your order.
            </p>
            <SeasonStatus />
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href={business.phone.href} variant="pink" location="menu-hero" className="text-lg">
                <PhoneIcon />
                Call to order
              </ButtonLink>
              <ButtonLink
                href={business.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
                track="directions"
                location="menu-hero"
                className="text-lg"
              >
                <PinIcon />
                Directions
                <ExternalHint text="(opens Google Maps)" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <MenuBoard />
    </>
  );
}
