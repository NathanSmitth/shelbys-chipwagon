import { days, season, type Day } from "@/config/season";

export const dayLabel: Record<Day, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

/** "18:00" -> "6 pm", "11:30" -> "11:30 am" */
export function formatTime(value: string): string {
  const [h, m] = value.split(":").map(Number);
  const suffix = h >= 12 && h < 24 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}

export type Status =
  | { kind: "closed-for-season"; headline: string; detail: string }
  | { kind: "in-season" }
  | { kind: "open-now"; closes: string }
  | { kind: "closed-now"; next: string | null };

/** Season state without the clock: the same on the server and the first client render. */
export function baseStatus(): Status {
  if (season.state === "closed-for-season") {
    return { kind: "closed-for-season", ...season.closed };
  }
  return { kind: "in-season" };
}

const toMinutes = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
};

/** Live open/closed in Gravenhurst time. Only when in season and hours are set. */
export function liveStatus(now: Date): Status {
  const base = baseStatus();
  const hours = season.hours;
  if (base.kind !== "in-season" || !hours) return base;

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const today = get("weekday").toLowerCase() as Day;
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));

  const todayHours = hours[today];
  if (todayHours && minutes >= toMinutes(todayHours[0]) && minutes < toMinutes(todayHours[1])) {
    return { kind: "open-now", closes: formatTime(todayHours[1]) };
  }

  // Next opening: later today, or the next day with hours.
  if (todayHours && minutes < toMinutes(todayHours[0])) {
    return { kind: "closed-now", next: `today at ${formatTime(todayHours[0])}` };
  }
  const start = days.indexOf(today);
  for (let i = 1; i <= 7; i++) {
    const day = days[(start + i) % 7];
    const next = hours[day];
    if (next) return { kind: "closed-now", next: `${i === 1 ? "tomorrow" : dayLabel[day]} at ${formatTime(next[0])}` };
  }
  return { kind: "closed-now", next: null };
}

export function statusText(status: Status): { label: string; detail: string; live: boolean } {
  switch (status.kind) {
    case "closed-for-season":
      return { label: status.headline, detail: status.detail, live: false };
    case "in-season":
      return { label: "Open for the season", detail: "Today's hours on Facebook", live: true };
    case "open-now":
      return { label: "Open now", detail: `Until ${status.closes}`, live: true };
    case "closed-now":
      return { label: "Closed now", detail: status.next ? `Opens ${status.next}` : "", live: false };
  }
}
