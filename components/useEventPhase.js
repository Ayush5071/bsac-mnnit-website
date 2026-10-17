"use client";

import { useEffect, useState } from "react";

const DAY = 86400000;

/** Calendar day in IST as a UTC-midnight timestamp. */
function istDay(ms) {
  const d = new Date(ms + 5.5 * 3600000);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function dayOf(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/**
 * Where today sits relative to an event day (IST).
 * Returns null until mounted so server and client render the same markup.
 */
export function useEventPhase(isoDate) {
  const [today, setToday] = useState(null);
  useEffect(() => {
    const tick = () => setToday(istDay(Date.now()));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  if (today === null) return null;
  const days = Math.round((dayOf(isoDate) - today) / DAY);
  return {
    today,
    days,
    phase: days > 0 ? "upcoming" : days === 0 ? "today" : "over",
  };
}
