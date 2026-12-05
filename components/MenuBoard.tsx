import { menu } from "@/content/menu";

/** The full menu as real HTML text, from content/menu.ts. Set on the pink wall. */
export default function MenuBoard() {
  return (
    <div className="on-pink pink-wall text-ink">
      {/* Jump links: a scrollable row on phones */}
      <nav aria-label="Menu sections" className="sticky top-16 z-30 border-b border-ink/15 bg-pink lg:top-20">
        <ul className="shell flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {menu.map((section) => (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-bold ring-1 ring-ink/25 transition-colors duration-200 hover:bg-ink hover:text-white"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell py-16 lg:py-24">
        <div className="gap-x-16 lg:columns-2">
          {menu.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="mb-14 break-inside-avoid scroll-mt-36 lg:mb-20"
            >
              <h2 id={`${section.id}-title`} className="border-b-4 border-ink pb-3 text-[clamp(3rem,10vw,4.75rem)]">
                {section.title}
              </h2>
              <ul>
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline gap-3 border-b border-ink/20 py-4">
                    <div className="min-w-0">
                      <h3 className="text-[1.75rem] leading-none font-extrabold sm:text-[2rem]">{item.name}</h3>
                      {item.note && <p className="mt-1.5 text-base">{item.note}</p>}
                    </div>
                    {item.price && (
                      <>
                        <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-ink/40" />
                        <span className="font-display text-2xl font-black tabular-nums">${item.price}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
