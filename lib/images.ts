import { existsSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { join } from "node:path";

/**
 * Photo slots. Pages are prerendered, so these checks run at build time: drop a
 * file with the expected name into public/images, rebuild, and it replaces its
 * labelled placeholder everywhere. Filenames are listed in public/images/README.txt.
 */
export const photos = {
  hero: {
    file: "/images/truck.jpg",
    alt: "Shelby's Chipwagon, the bright pink chip truck on Sharpe Street East in Gravenhurst",
    label: "Photo: the pink wagon from the street",
  },
  "buffalo-chicken-poutine": {
    file: "/images/buffalo-chicken-poutine.jpg",
    alt: "Buffalo Chicken Poutine from Shelby's Chipwagon in Gravenhurst",
    label: "Photo: Buffalo Chicken Poutine",
  },
  "pickle-lovers-poutine": {
    file: "/images/pickle-lovers-poutine.jpg",
    alt: "Pickle Lover's Poutine from Shelby's Chipwagon",
    label: "Photo: Pickle Lover's Poutine",
  },
  "420-burger": {
    file: "/images/420-burger.jpg",
    alt: "The 420 Burger from Shelby's Chipwagon",
    label: "Photo: 420 Burger",
  },
  "sweet-potato-fries": {
    file: "/images/sweet-potato-fries.jpg",
    alt: "Sweet potato fries from Shelby's Chipwagon",
    label: "Photo: sweet potato fries",
  },
  story: {
    file: "/images/story.jpg",
    alt: "Sherry Martin at the window of Shelby's Chipwagon",
    label: "Photo: Sherry at the order window",
  },
  "gallery-1": {
    file: "/images/gallery-1.jpg",
    alt: "Fresh-cut fries at Shelby's Chipwagon in Gravenhurst",
    label: "Photo: fresh-cut fries",
  },
  "gallery-2": {
    file: "/images/gallery-2.jpg",
    alt: "The order window at Shelby's Chipwagon",
    label: "Photo: the order window",
  },
  "gallery-3": {
    file: "/images/gallery-3.jpg",
    alt: "Picnic tables beside Shelby's Chipwagon",
    label: "Photo: the picnic tables",
  },
  "gallery-4": {
    file: "/images/gallery-4.jpg",
    alt: "A poutine from Shelby's Chipwagon up close",
    label: "Photo: poutine up close",
  },
  "gallery-5": {
    file: "/images/gallery-5.jpg",
    alt: "A burger and fries from Shelby's Chipwagon",
    label: "Photo: burger and fries",
  },
  "gallery-6": {
    file: "/images/gallery-6.jpg",
    alt: "Shelby's Chipwagon on a summer evening in Gravenhurst",
    label: "Photo: the wagon on a summer evening",
  },
} as const;

export type PhotoName = keyof typeof photos;

// Circular badge on a solid #070709 square (the site's near-black), so it only
// goes on dark backgrounds. Used untouched; only resized for icons and OG.
const LOGO = "/images/shelbys-logo-angled-black.png";
const publicFile = (path: string) => join(process.cwd(), "public", path);

export function photoSrc(name: PhotoName): string | null {
  return existsSync(publicFile(photos[name].file)) ? photos[name].file : null;
}

export interface LogoFile {
  src: string;
  width: number;
  height: number;
  /** A PNG data URL resized to `size` px wide, for next/og (icons, OG image). */
  dataUrl: (size: number) => Promise<string>;
}

/** The logo with its real pixel size (read from the PNG header), or null. */
export function getLogo(): LogoFile | null {
  if (!existsSync(publicFile(LOGO))) return null;
  const png = readFileSync(publicFile(LOGO));
  return {
    src: LOGO,
    width: png.readUInt32BE(16),
    height: png.readUInt32BE(20),
    dataUrl: async (size: number) => {
      const small = await sharp(png).resize(size).png().toBuffer();
      return `data:image/png;base64,${small.toString("base64")}`;
    },
  };
}
