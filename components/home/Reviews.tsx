import { business } from "@/content/business";
import { reviews } from "@/content/reviews";
import ButtonLink from "../ButtonLink";
import ExternalHint from "../ExternalHint";
import { ArrowUpRightIcon, GoogleLogo, StarIcon } from "../icons";
import ReviewsMarquee from "./ReviewsMarquee";

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="on-dark overflow-hidden bg-ink py-20 text-white lg:py-32">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow text-pink">Reviews</p>
          <h2 id="reviews-title" className="section-title mt-4">
            What Gravenhurst customers say
          </h2>
        </div>
        <div className="flex items-center gap-5 lg:col-span-5 lg:justify-self-end">
          <p className="font-display text-8xl leading-none font-black">
            {business.rating.value}
            <span className="sr-only"> out of 5 on Google</span>
          </p>
          <div>
            <p className="flex gap-0.5 text-pink" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="size-5" />
              ))}
            </p>
            <p className="mt-1.5 flex items-center gap-2 font-semibold">
              <GoogleLogo className="size-4" />
              {business.rating.countLabel}
            </p>
          </div>
        </div>
      </div>

      <ReviewsMarquee reviews={reviews} />

      <div className="shell">
        <ButtonLink
          href={business.links.google}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlineLight"
          track="reviews"
          location="reviews"
          className="w-full sm:w-auto"
        >
          Read all reviews on Google
          <ArrowUpRightIcon className="size-[1.125rem]" />
          <ExternalHint text="(opens Google Maps)" />
        </ButtonLink>
      </div>
    </section>
  );
}
