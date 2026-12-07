import { cacheLife } from "next/cache";

/**
 * Today's date for server rendering. Cached and refreshed once a day, so the
 * prerendered page stays current without a rebuild. Browsers recompute it
 * on load anyway (see components/live-time.tsx).
 */
export async function getNow() {
  "use cache";
  cacheLife("days");
  return new Date().toISOString();
}
