import type { Metadata } from "next";
import { business } from "@/content/business";

const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Shelby's Chipwagon, the pink chip truck in Gravenhurst" };

/**
 * Next replaces (doesn't merge) openGraph and twitter per page, so every page
 * builds its full set here to keep the OG image and site name.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: business.name,
      locale: "en_CA",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
