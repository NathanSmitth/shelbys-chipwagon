import Image from "next/image";
import { getLogo } from "@/lib/images";

/**
 * The logo file, untouched (path in lib/images.ts). It sits on its own
 * near-black square, so it only goes on dark backgrounds. Until the file exists, a
 * labelled slot shows instead; the logo is never redrawn.
 */
export default function Logo({
  className,
  sizes,
  eager = false,
  alt = "",
}: {
  className: string;
  sizes: string;
  eager?: boolean;
  alt?: string;
}) {
  const logo = getLogo();

  if (!logo) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={`inline-flex aspect-[2/1] items-center justify-center rounded-sm border border-dashed border-white/40 px-2 text-center text-[0.6875rem] leading-tight font-semibold tracking-[0.08em] text-muted-dark uppercase ${className}`}
      >
        Logo
      </span>
    );
  }

  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={alt}
      sizes={sizes}
      preload={eager}
      loading={eager ? undefined : "lazy"}
      className={`object-contain ${className}`}
    />
  );
}
