import Link from "next/link";
import { business } from "@/content/business";
import ButtonLink from "./ButtonLink";
import ExternalHint from "./ExternalHint";
import Hours from "./Hours";
import { PhoneIcon } from "./icons";
import Logo from "./Logo";
import SeasonStatus from "./SeasonStatus";

const newTab = "(opens in a new tab)";

export default function Footer() {
  const year = new Date().getFullYear();
  const heading = "eyebrow mb-4 text-muted-dark";
  const textLink = "inline-flex min-h-11 items-center hover:text-pink transition-colors";

  return (
    <footer data-behind-menu className="on-dark bg-ink pb-28 text-white lg:pb-0">
      {/* Final call to action */}
      <div className="border-b border-white/10">
        <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.9] font-black uppercase">
              Hungry? <span className="text-pink">Call it in.</span>
            </p>
            <p className="mt-5 max-w-[46ch] text-lg text-muted-dark">
              Phone your order in, then grab it at the window on Sharpe Street East.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <SeasonStatus />
            <ButtonLink href={business.phone.href} variant="pink" location="footer-cta" className="w-full text-lg sm:w-auto">
              <PhoneIcon />
              Call {business.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <Logo className="size-32" sizes="128px" alt="Shelby's Chipwagon" />
          <p className="mt-5 max-w-[34ch] text-muted-dark">
            Fresh-cut fries and poutine from the pink chip truck in Gravenhurst, {business.region}. Since {business.founded}.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h2 className={heading}>Find the wagon</h2>
          <address className="not-italic">
            <p className="font-semibold">{business.name}</p>
            <p>{business.address.street}</p>
            <p>
              {business.address.locality}, {business.address.region} {business.address.postalCode}
            </p>
            <a href={business.phone.href} data-track-location="footer" className={`${textLink} font-semibold`}>
              {business.phone.display}
            </a>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className={heading}>Hours</h2>
          <Hours tone="dark" />
        </div>

        <div className="lg:col-span-2">
          <h2 className={heading}>Explore</h2>
          <ul>
            <li>
              <Link href="/menu" className={textLink}>
                Menu
              </Link>
            </li>
            <li>
              <a href={business.links.directions} target="_blank" rel="noopener noreferrer" data-track="directions" data-track-location="footer" className={textLink}>
                Directions
                <ExternalHint text={newTab} />
              </a>
            </li>
            <li>
              <a href={business.links.facebook} target="_blank" rel="noopener noreferrer" data-track="facebook" data-track-location="footer" className={textLink}>
                Facebook
                <ExternalHint text={newTab} />
              </a>
            </li>
            <li>
              <a href={business.links.instagram} target="_blank" rel="noopener noreferrer" data-track="instagram" data-track-location="footer" className={textLink}>
                Instagram
                <ExternalHint text={newTab} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-muted-dark sm:flex-row sm:justify-between">
        <p>
          © {year} {business.name}. Chip truck in Gravenhurst, {business.region}.
        </p>
        <p>Call-to-order only. No online orders.</p>
      </div>
    </footer>
  );
}
