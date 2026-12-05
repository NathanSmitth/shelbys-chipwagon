/**
 * Real Google reviews only. Text is copied exactly: never write, merge or
 * reword a review. A shortened excerpt must be an exact run of words from it.
 *
 * TODO before launch: open the Google listing, check every quote and name
 * character for character, then set `checked: true`. Swap in the 8–12 best
 * recent 5-star reviews.
 */

export interface Review {
  author: string;
  text: string;
  /** True once the quote has been checked against the live Google listing. */
  checked: boolean;
}

export const reviews: Review[] = [
  // Excerpts supplied in the owner brief.
  { author: "Josh TheBroG", text: "It's pink and putting out epic food.", checked: false },
  { author: "Carol deVille", text: "Best crispy fries ever! Delicious poutine!", checked: false },
  { author: "Cory Crete", text: "This is by far the best chip truck", checked: false },
  { author: "Anushka Datta", text: "the food is fresh! And the people are so nice and polite.", checked: false },
  { author: "Kevin Mitchell", text: "Quality and quantity.", checked: false },
  { author: "s lynn", text: "HUGE portion sizes.", checked: false },
  // Found via restaurantguru.com, which attributes both to Google.
  {
    author: "Steph A",
    text: "Always great food and generous portions! They have a fantastic variety of options to choose from, and everything we’ve tried has been delicious.",
    checked: false,
  },
  {
    author: "Neil J Schwab",
    text: "Food was astounding. Big portions great prices and absolutely freshest as it can be.",
    checked: false,
  },
];
