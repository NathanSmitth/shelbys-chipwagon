import { days, season, seasonWindow } from "@/config/season";
import { business } from "@/content/business";
import { dayLabel, formatTime } from "@/lib/hours";
import ExternalHint from "./ExternalHint";

/**
 * The weekly hours table once config/season.ts has hours. Until then, a plain
 * note that points to Facebook, so no unconfirmed times are published.
 */
export default function Hours({ tone = "light" }: { tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-muted-dark" : "text-muted";
  const link =
    tone === "dark"
      ? "font-semibold text-white underline decoration-pink decoration-2 underline-offset-4 hover:decoration-white"
      : "font-semibold text-plum underline decoration-2 underline-offset-4 hover:text-ink";

  if (!season.hours) {
    return (
      <div>
        <p className={muted}>{seasonWindow}. Times change through the season.</p>
        <ul className="mt-2">
          <li>
            <a
              href={business.links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              data-track="facebook"
              data-track-location={`hours-${tone}`}
              className={`inline-flex min-h-11 items-center ${link}`}
            >
              Hours and updates on Facebook
              <ExternalHint text="(opens in a new tab)" />
            </a>
          </li>
          <li>
            <a
              href={business.phone.href}
              data-track-location={`hours-${tone}`}
              className={`inline-flex min-h-11 items-center whitespace-nowrap ${link}`}
            >
              Or call {business.phone.display}
            </a>
          </li>
        </ul>
      </div>
    );
  }

  const hours = season.hours;
  return (
    <table className="w-full max-w-sm text-left">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {days.map((day) => {
          const time = hours[day];
          return (
            <tr key={day} className={`border-b ${tone === "dark" ? "border-white/10" : "border-line"}`}>
              <th scope="row" className="py-2 pr-6 font-semibold">
                {dayLabel[day]}
              </th>
              <td className={`py-2 text-right tabular-nums ${time ? "" : muted}`}>
                {time ? `${formatTime(time[0])} – ${formatTime(time[1])}` : "Closed"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
