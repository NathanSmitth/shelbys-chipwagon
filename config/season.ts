/**
 * Season status and hours: the only file to edit when the wagon opens or closes.
 *
 * state
 *   "closed-for-season"  off-season. Shows `closed.headline` and `closed.detail`.
 *   "open-for-season"    in season. With `hours` set, the site shows live
 *                        "Open now" / "Closed now" (Gravenhurst time). With
 *                        `hours` null, it says it's open for the season and
 *                        points to Facebook for today's times.
 *
 * hours
 *   Leave null until the owner confirms them (sources disagree today).
 *   Format, 24-hour clock, list only the days it opens:
 *     { wednesday: ["11:00", "18:00"], friday: ["11:00", "19:00"], ... }
 *   Set hours and they appear on the page, in the footer and in the JSON-LD.
 */

export type Day = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
export type WeeklyHours = Partial<Record<Day, readonly [opens: string, closes: string]>>;

export interface SeasonConfig {
  state: "closed-for-season" | "open-for-season";
  closed: { headline: string; detail: string };
  hours: WeeklyHours | null;
  /** Optional season dates for the JSON-LD, e.g. "2027-05-01". */
  validFrom: string | null;
  validThrough: string | null;
}

export const season: SeasonConfig = {
  state: "closed-for-season",
  closed: {
    headline: "Closed for the season",
    detail: "Back in spring",
  },
  hours: null,
  validFrom: null,
  validThrough: null,
};

export const days: readonly Day[] = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

/** Roughly when the wagon runs. From the owner's brief, shown as approximate. */
export const seasonWindow = "Roughly early May to October";
