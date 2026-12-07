import { experience } from "./data";

/** Pure date helpers. Pass `now` in so the same maths runs on the server and in the browser. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parse(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return { y, m }; // m is 1–12
}

/** "2025-04" → "Apr 2025" */
export function formatMonth(ym: string) {
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "Apr 2025 — Present" / "Mar 2024 — Oct 2024" */
export function formatRange(start: string, end?: string) {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

/** Whole months from `start` to `end` (or to `now`), counting both the first and last month. */
export function monthsBetween(start: string, end: string | undefined, now: Date) {
  const s = parse(start);
  const e = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  return Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
}

/** 20 → "1 yr 8 mos" */
export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** The month the career started: the earliest `start` across all roles. */
export const careerStart = experience.map((j) => j.start).sort()[0];

/** Total experience since the career started, e.g. { value: "2+", label: "Years of experience" }. */
export function experienceStat(now: Date) {
  const months = monthsBetween(careerStart, undefined, now);
  if (months < 12) return { value: `${months}`, label: "Months of experience" };
  const years = Math.floor(months / 12);
  return { value: `${years}+`, label: `Year${years > 1 ? "s" : ""} of experience` };
}
