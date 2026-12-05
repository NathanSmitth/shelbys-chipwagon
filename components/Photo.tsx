import Image from "next/image";
import { photos, photoSrc, type PhotoName } from "@/lib/images";

const tones = {
  light: "bg-blush text-plum",
  onBlush: "bg-white text-plum",
  dark: "bg-surface text-muted-dark",
  pink: "bg-ink/8 text-ink",
} as const;

/**
 * Fills its positioned parent with the real photo, or with a labelled slot
 * while the file is missing (filenames: public/images/README.txt).
 */
export default function Photo({
  name,
  sizes,
  preload = false,
  tone = "light",
  className = "",
}: {
  name: PhotoName;
  sizes: string;
  preload?: boolean;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const src = photoSrc(name);
  const { alt, label } = photos[name];

  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
  }

  return (
    <div className={`absolute inset-0 p-4 sm:p-5 ${tones[tone]} ${className}`}>
      <div className="crop-marks flex h-full items-center justify-center px-6 text-center text-sm font-semibold opacity-90">
        {label}
      </div>
    </div>
  );
}
