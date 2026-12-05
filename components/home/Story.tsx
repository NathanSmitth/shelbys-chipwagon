import { business } from "@/content/business";
import Photo from "../Photo";

// TODO (owner to approve): story copy. One public listing says Sherry Martin
// and Doug Matchett bought the truck in 1998; confirm how it began and the name.
export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="bg-blush py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="relative order-last aspect-[4/3] overflow-hidden rounded-sm lg:order-none lg:col-span-5 lg:aspect-[4/5]" data-reveal>
          <Photo name="story" tone="onBlush" sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-plum">Our story</p>
          <h2 id="story-title" className="section-title mt-4">
            Named for Shelby
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-5 text-lg">
            <p>
              {business.owner} named the wagon after her daughter, Shelby. It’s been serving Gravenhurst since{" "}
              {business.founded}.
            </p>
            <p>
              You’ll find it on Sharpe Street East, painted bright pink so you can’t miss it. The fries are
              cut fresh, and reviewers keep bringing up the portion sizes.
            </p>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-2 [&>div]:min-w-0 border-t border-plum/25">
            <div className="pt-5 pr-4">
              <dt className="text-[0.9375rem] font-semibold text-muted">Serving since</dt>
              <dd className="mt-1 font-display text-4xl leading-none font-black text-plum sm:text-5xl">{business.founded}</dd>
            </div>
            <div className="border-l border-plum/25 pt-5 pl-6">
              <dt className="text-[0.9375rem] font-semibold text-muted">Home turf</dt>
              <dd className="mt-1 font-display text-4xl leading-none font-black text-plum uppercase sm:text-5xl">{business.region}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
