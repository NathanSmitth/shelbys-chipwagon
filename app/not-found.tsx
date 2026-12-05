import type { Metadata } from "next";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import { PhoneIcon } from "@/components/icons";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Shelby's Chipwagon" },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="on-dark bg-ink py-24 text-white lg:py-36">
      <div className="shell max-w-3xl">
        <p className="eyebrow text-pink">404</p>
        <h1 id="nf-title" className="mt-4 text-[clamp(3.5rem,12vw,7rem)] leading-[0.88]">
          That page drove off
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg text-muted-dark">
          The wagon hasn’t moved, though. It’s still at {business.addressLine}.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={business.phone.href} variant="pink" location="404" className="text-lg">
            <PhoneIcon />
            Call {business.phone.display}
          </ButtonLink>
          <Link
            href="/menu"
            className="inline-flex min-h-13 items-center justify-center rounded-control border border-white/35 px-6 text-lg font-bold transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            See the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
