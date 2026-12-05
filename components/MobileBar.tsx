import { business } from "@/content/business";
import ButtonLink from "./ButtonLink";
import ExternalHint from "./ExternalHint";
import { PhoneIcon, PinIcon } from "./icons";

/** Fixed bottom bar on phones and tablets: call and directions, one tap each. */
export default function MobileBar() {
  return (
    <aside
      data-behind-menu
      aria-label="Call or get directions"
      className="on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-2 border-t border-white/10 bg-ink px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ButtonLink href={business.phone.href} variant="pink" location="sticky-bar" size="compact">
        <PhoneIcon />
        Call to order
      </ButtonLink>
      <ButtonLink
        href={business.links.directions}
        target="_blank"
        rel="noopener noreferrer"
        variant="outlineLight"
        track="directions"
        location="sticky-bar"
        size="compact"
      >
        <PinIcon className="size-5 max-[22.4rem]:hidden" />
        Directions
        <ExternalHint text="(opens Google Maps)" />
      </ButtonLink>
    </aside>
  );
}
