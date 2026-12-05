import { days, season } from "@/config/season";
import { business } from "@/content/business";
import { menu } from "@/content/menu";
import { dayLabel } from "@/lib/hours";
import { getLogo } from "@/lib/images";

/**
 * Restaurant (a LocalBusiness subtype). Confirmed facts only. No
 * aggregateRating, per the brief. Hours appear once config/season.ts has them.
 */
export default function JsonLd() {
  const { siteUrl, address, geo } = business;
  const logo = getLogo();
  const hours = season.hours;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: business.name,
    description:
      "Shelby's Chipwagon is the bright pink chip truck in Gravenhurst, Ontario, serving fresh-cut fries, poutine and burgers in Muskoka since 1998. Call to order.",
    url: `${siteUrl}/`,
    telephone: business.phone.e164,
    image: `${siteUrl}/opengraph-image`,
    ...(logo && { logo: `${siteUrl}${logo.src}` }),
    foundingDate: String(business.founded),
    servesCuisine: ["Poutine", "Fries", "Burgers", "Hot dogs"],
    acceptsReservations: false,
    hasMenu: {
      "@type": "Menu",
      url: `${siteUrl}/menu`,
      hasMenuSection: menu.map((section) => ({
        "@type": "MenuSection",
        name: section.title,
        hasMenuItem: section.items.map((item) => ({ "@type": "MenuItem", name: item.name })),
      })),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", ...geo },
    hasMap: business.links.google,
    areaServed: { "@type": "Place", name: "Gravenhurst, Muskoka, Ontario" },
    sameAs: [business.links.facebook, business.links.instagram],
    ...(hours && {
      openingHoursSpecification: days
        .filter((day) => hours[day])
        .map((day) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayLabel[day]}`,
          opens: hours[day]![0],
          closes: hours[day]![1],
          ...(season.validFrom && { validFrom: season.validFrom }),
          ...(season.validThrough && { validThrough: season.validThrough }),
        })),
    }),
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no value can close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
