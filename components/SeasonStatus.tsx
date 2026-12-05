"use client";

import { useSyncExternalStore } from "react";
import { baseStatus, liveStatus, statusText } from "@/lib/hours";

// The clock only matters in season with hours set. Re-check once a minute.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};
const minute = () => Math.floor(Date.now() / 60_000);

/**
 * Season status from config/season.ts. The server renders the season state;
 * in season with hours set, the browser upgrades it to live open/closed.
 */
export default function SeasonStatus({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const now = useSyncExternalStore(subscribe, minute, () => null);
  const status = now === null ? baseStatus() : liveStatus(new Date(now * 60_000));
  const { label, detail, live } = statusText(status);

  const dot = live ? "bg-[#3FCB7F]" : tone === "dark" ? "bg-pink" : "bg-plum";

  return (
    <p
      className={`inline-flex items-center gap-3 rounded-full py-2 pr-4 pl-3.5 text-[0.9375rem] leading-snug ${
        tone === "dark" ? "bg-white/8 text-white ring-1 ring-white/15" : "bg-white text-ink ring-1 ring-line"
      } ${className}`}
    >
      <span aria-hidden="true" className={`relative size-2.5 shrink-0 rounded-full ${dot} ${live ? "status-dot-live" : ""}`} />
      <span>
        <strong className="font-bold">{label}</strong>
        {detail && <span className={tone === "dark" ? "text-muted-dark" : "text-muted"}> · {detail}</span>}
      </span>
    </p>
  );
}
