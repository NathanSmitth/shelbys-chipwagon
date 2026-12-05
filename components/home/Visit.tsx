import { business } from "@/content/business";
import ButtonLink from "../ButtonLink";
import ExternalHint from "../ExternalHint";
import Hours from "../Hours";
import { CalendarIcon, PhoneIcon, PinIcon, TableIcon } from "../icons";
import MapEmbed from "../MapEmbed";
import SeasonStatus from "../SeasonStatus";

export default function Visit() {
  const label = "eyebrow mb-3 text-plum";

  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-blush py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-plum">Visit</p>
          <h2 id="visit-title" className="section-title mt-4">
            Find the pink wagon
          </h2>
          <SeasonStatus tone="light" className="mt-8" />

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className={label}>
                <span className="inline-flex items-center gap-2 font-sans">
                  <PinIcon className="size-4" /> Address
                </span>
              </h3>
              <address className="text-lg not-italic">
                {business.address.street}
                <br />
                {business.address.locality}, {business.address.region} {business.address.postalCode}
              </address>
            </div>

            <div>
              <h3 className={label}>
                <span className="inline-flex items-center gap-2 font-sans">
                  <CalendarIcon className="size-4" /> Season and hours
                </span>
              </h3>
              <Hours />
            </div>

            <div>
              <h3 className={label}>
                <span className="inline-flex items-center gap-2 font-sans">
                  <TableIcon className="size-4" /> On site
                </span>
              </h3>
              <p className="text-lg">Picnic tables to eat at. Order by phone, pick up at the window.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={business.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              variant="ink"
              track="directions"
              location="visit"
              className="text-lg"
            >
              <PinIcon />
              Get directions
              <ExternalHint text="(opens Google Maps)" />
            </ButtonLink>
            <ButtonLink href={business.phone.href} variant="outlineDark" location="visit" className="text-lg">
              <PhoneIcon />
              Call {business.phone.display}
            </ButtonLink>
          </div>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-sm bg-white ring-1 ring-line sm:min-h-[28rem] lg:col-span-7 lg:min-h-0">
          <MapEmbed src={business.links.mapEmbed} title={`Map of ${business.name}, ${business.addressLine}`} />
        </div>
      </div>
    </section>
  );
}
