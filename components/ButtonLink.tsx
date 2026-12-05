import type { ComponentProps } from "react";

const variants = {
  /** Wagon pink with black text. Never white on this pink (2.6:1). */
  pink: "bg-pink text-ink hover:bg-pink-press",
  ink: "bg-ink text-white hover:bg-surface",
  outlineLight: "border border-white/35 text-white hover:border-white hover:bg-white hover:text-ink",
  outlineDark: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white",
} as const;

export type TrackKind = "directions" | "facebook" | "instagram" | "reviews" | "menu";

interface Props extends ComponentProps<"a"> {
  variant: keyof typeof variants;
  /** Where the click happened, reported with the analytics event. */
  location: string;
  track?: TrackKind;
  /** compact: tighter padding for the two-up mobile bar. */
  size?: "md" | "compact";
}

/** tel: links are tracked as calls automatically (see Tracking.tsx). */
export default function ButtonLink({ variant, location, track, size = "md", className = "", ...props }: Props) {
  return (
    <a
      data-track={track}
      data-track-location={location}
      className={`inline-flex min-h-13 items-center justify-center rounded-control text-base ${size === "md" ? "gap-2.5 px-6" : "gap-2 px-3"} font-bold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-hover active:scale-[0.97] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
