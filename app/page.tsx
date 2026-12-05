import Favourites from "@/components/home/Favourites";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import Reviews from "@/components/home/Reviews";
import Social from "@/components/home/Social";
import Story from "@/components/home/Story";
import Visit from "@/components/home/Visit";
import JsonLd from "@/components/JsonLd";
import ScrollReveal from "@/components/ScrollReveal";
import { pageMetadata } from "@/lib/seo";

// "Chip Truck in Gravenhurst | Shelby's Chipwagon" = 47 chars; description < 155.
export const metadata = pageMetadata({
  title: "Chip Truck in Gravenhurst | Shelby's Chipwagon",
  description:
    "Fresh-cut fries and poutine in Muskoka since 1998. The pink chip truck on Sharpe St E, Gravenhurst. Call to order: (705) 646-8372.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Favourites />
      <Story />
      <Reviews />
      <Gallery />
      <Visit />
      <Social />
      <ScrollReveal />
    </>
  );
}
