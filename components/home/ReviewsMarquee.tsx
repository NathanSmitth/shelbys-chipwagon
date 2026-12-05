"use client";

import { useState } from "react";
import type { Review } from "@/content/reviews";
import { GoogleLogo, PauseIcon, PlayIcon } from "../icons";

/**
 * Two copies of the list slide left forever; the second copy is hidden from
 * assistive tech. It pauses on hover, on keyboard focus and with the button
 * (WCAG 2.2.2). With reduced motion it's a still row you can scroll.
 */
export default function ReviewsMarquee({ reviews }: { reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  // About 7 seconds per card keeps long quotes readable.
  const duration = `${reviews.length * 7}s`;

  return (
    <div className="marquee my-12 lg:my-16" data-paused={paused}>
      <div className="shell mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="marquee-toggle inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.9375rem] font-semibold text-muted-dark ring-1 ring-white/20 transition-colors hover:text-white hover:ring-white/50"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
          {paused ? "Play reviews" : "Pause reviews"}
        </button>
      </div>

      <div
        className="marquee-viewport relative"
        role="region"
        aria-label="Customer reviews from Google"
        tabIndex={0}
      >
        <div className="marquee-track flex w-max" style={{ "--marquee-duration": duration } as React.CSSProperties}>
          <List reviews={reviews} />
          <List reviews={reviews} hidden />
        </div>
        {/* Static edge fades (a mask on the moving strip forced a full repaint every frame) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-ink sm:w-20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-ink sm:w-20" />
      </div>
    </div>
  );
}

function List({ reviews, hidden = false }: { reviews: Review[]; hidden?: boolean }) {
  return (
    <ul className="flex gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden={hidden || undefined}>
      {reviews.map((review) => (
        <li
          key={review.author}
          className="flex w-[19rem] shrink-0 flex-col justify-between rounded-lg bg-surface p-7 ring-1 ring-white/8 sm:w-[24rem] sm:p-8"
        >
          <blockquote
            className={`font-display leading-[1.05] font-extrabold text-pretty uppercase ${
              review.text.length > 80 ? "text-[1.375rem] sm:text-2xl" : "text-[1.875rem] sm:text-[2.125rem]"
            }`}
          >
            “{review.text}”
          </blockquote>
          <p className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="font-semibold">{review.author}</span>
            <span className="flex items-center gap-1.5 text-sm text-muted-dark">
              <GoogleLogo className="size-4" />
              Google review
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}
