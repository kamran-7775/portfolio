"use client";

import { useSyncExternalStore } from "react";
import { experienceStat, formatDuration, monthsBetween } from "@/lib/time";
import { CountUp } from "./count-up";

const noopSubscribe = () => () => {};
/** Current month as "YYYY-MM" — a stable string, so React doesn't re-render needlessly. */
const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

/**
 * Uses the server's date while hydrating (so the HTML matches),
 * then the visitor's real current date.
 */
function useNow(serverNow: string) {
  const key = useSyncExternalStore(
    noopSubscribe,
    () => monthKey(new Date()),
    () => monthKey(new Date(serverNow)),
  );
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 15);
}

/** Total years of experience, e.g. "2+" with its label. */
export function ExperienceStat({ serverNow, part }: { serverNow: string; part: "value" | "label" }) {
  const stat = experienceStat(useNow(serverNow));
  return part === "value" ? <CountUp value={stat.value} /> : <>{stat.label}</>;
}

/** Length of one role, e.g. "1 yr 8 mos". */
export function RoleDuration({ serverNow, start, end }: { serverNow: string; start: string; end?: string }) {
  const now = useNow(serverNow);
  return <>{formatDuration(monthsBetween(start, end, now))}</>;
}
