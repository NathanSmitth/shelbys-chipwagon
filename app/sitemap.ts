import type { MetadataRoute } from "next";
import { business } from "@/content/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, business.siteUrl).href;
  return [
    { url: url("/"), lastModified: new Date(), priority: 1 },
    { url: url("/menu"), lastModified: new Date(), priority: 0.8 },
  ];
}
