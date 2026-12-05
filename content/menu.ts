/**
 * The whole menu. One file, names only: no prices or descriptions are
 * published until the owner sends them (TODO).
 *
 * To add a price or note later, add `price: "12.00"` or `note: "..."` to an
 * item; MenuBoard renders them when present.
 *
 * `favourite: true` puts an item on the home page (the four from the brief).
 * Source notes say where each name came from, so the owner can check them.
 */

export interface MenuItem {
  name: string;
  price?: string;
  note?: string;
  favourite?: boolean;
}

export interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

export const menu: MenuSection[] = [
  {
    id: "poutine",
    title: "Poutine",
    items: [
      // Brief. Also named on public listings.
      { name: "Buffalo Chicken Poutine", favourite: true },
      // Brief. TODO: a Google review calls a pickle fry the "pickle punting fry". Confirm the exact name.
      { name: "Pickle Lover's Poutine", favourite: true },
      // Brief: "Poutine" section. TODO: owner to list the other poutines.
      { name: "Poutine" },
    ],
  },
  {
    id: "fries",
    title: "Fries",
    items: [
      { name: "Fresh-cut fries" },
      { name: "Sweet potato fries", favourite: true },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    items: [
      // Written "420 Burger" in the brief, "4:20 burger" in one review.
      { name: "420 Burger", favourite: true },
    ],
  },
  {
    id: "hot-dogs",
    title: "Hot dogs",
    // TODO: owner to list the hot dogs.
    items: [{ name: "Hot dogs" }],
  },
  {
    id: "steak-on-a-bun",
    title: "Steak on a bun",
    items: [{ name: "Steak on a bun" }],
  },
  {
    id: "sides",
    title: "Sides and snacks",
    items: [{ name: "Onion rings" }, { name: "Chicken fingers" }, { name: "Deep-fried pickles" }],
  },
  {
    id: "veggie",
    title: "Veggie",
    // Named on public listings. TODO: owner to confirm they're still served.
    items: [{ name: "Veggie burger" }, { name: "Veggie chicken tenders" }, { name: "Veggie chicken sandwich" }],
  },
];

/** Home page favourites, in the order the owner listed them. */
const favouriteOrder = ["Buffalo Chicken Poutine", "Pickle Lover's Poutine", "420 Burger", "Sweet potato fries"];

export const favourites = menu
  .flatMap((section) => section.items.filter((item) => item.favourite))
  .sort((a, b) => favouriteOrder.indexOf(a.name) - favouriteOrder.indexOf(b.name));
