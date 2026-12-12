"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Today's date in Pakistan as "YYYY-MM-DD".
const getPakistanToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/**
 * Returns today's date in Pakistan, or null while server rendering and
 * hydrating, so the static HTML never disagrees with the browser.
 */
export function usePakistanToday() {
  return useSyncExternalStore(subscribe, getPakistanToday, () => null);
}

/**
 * Status of one stop: "completed", "today", "next" (the first upcoming stop)
 * or "upcoming". Null until the browser knows today's date.
 */
export function getStopStatus(stop, schedule, today) {
  if (!today) return null;
  if (stop.isoDate < today) return "completed";
  if (stop.isoDate === today) return "today";
  const nextStop = schedule.find((s) => s.isoDate >= today);
  return nextStop?.id === stop.id ? "next" : "upcoming";
}
