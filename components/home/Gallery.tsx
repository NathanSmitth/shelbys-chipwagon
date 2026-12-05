import type { PhotoName } from "@/lib/images";
import Photo from "../Photo";

// Asymmetric: wide + narrow, then three across. Phones: one wide, then pairs.
const tiles: { name: PhotoName; className: string }[] = [
  { name: "gallery-1", className: "col-span-2 aspect-[4/3] lg:col-span-7 lg:aspect-[7/5]" },
  { name: "gallery-2", className: "aspect-[3/4] lg:col-span-5 lg:aspect-auto" },
  { name: "gallery-3", className: "aspect-[3/4] lg:col-span-4 lg:aspect-[4/5]" },
  { name: "gallery-4", className: "aspect-[3/4] lg:col-span-4 lg:aspect-[4/5]" },
  { name: "gallery-5", className: "aspect-[3/4] lg:col-span-4 lg:aspect-[4/5]" },
  { name: "gallery-6", className: "col-span-2 aspect-[16/9] lg:col-span-12 lg:aspect-[21/8]" },
];

export default function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="bg-white py-20 lg:py-32">
      <div className="shell">
        <p className="eyebrow text-plum">Gallery</p>
        <h2 id="gallery-title" className="section-title mt-4">
          From the wagon
        </h2>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {tiles.map((tile) => (
            <li key={tile.name} className={`relative overflow-hidden rounded-sm ${tile.className}`} data-reveal>
              <Photo name={tile.name} sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
