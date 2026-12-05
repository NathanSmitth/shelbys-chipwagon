/**
 * Business facts. Name, address and phone must match the Google Business
 * Profile character for character (TODO: confirm against the live profile).
 */
const address = {
  street: "191 Sharpe Street East",
  locality: "Gravenhurst",
  region: "ON",
  postalCode: "P1P 1J2",
  country: "CA",
} as const;

const addressLine = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`;

// Google Maps place ID for the listing (from the public listing, 2026-12-05).
const placeId = "ChIJIzo_Lf-aKk0REOI06OuXKQo";
const mapsName = encodeURIComponent(`Shelby's Chipwagon, ${addressLine}`);

// Set NEXT_PUBLIC_SITE_URL in Vercel once the real domain is known. Until then
// canonicals, sitemap and OG tags use the Vercel production URL.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const business = {
  name: "Shelby's Chipwagon",
  siteUrl,
  founded: 1998,
  owner: "Sherry Martin",
  address,
  addressLine,
  region: "Muskoka",
  phone: { display: "(705) 646-8372", href: "tel:+17056468372", e164: "+1-705-646-8372" },
  // Pin of the Google Maps listing.
  geo: { latitude: 44.918177, longitude: -79.37207 },
  /** Shown on the page only. Not in the JSON-LD, per the brief. */
  rating: { value: "4.7", countLabel: "350+ Google reviews" },

  links: {
    facebook: "https://www.facebook.com/shelbyschipwagon",
    instagram: "https://www.instagram.com/shelbyschipwagon/",
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsName}&destination_place_id=${placeId}`,
    google: `https://www.google.com/maps/search/?api=1&query=${mapsName}&query_place_id=${placeId}`,
    mapEmbed: `https://www.google.com/maps?q=${mapsName}&z=16&output=embed`,
  },
} as const;
