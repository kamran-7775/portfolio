"use client";

import { useEffect, useRef } from "react";

/**
 * Shows a stat like "05", "7+" or "21", and counts its number up from zero
 * the first time it scrolls into view. The real value is rendered on the
 * server, so it reads correctly with no JavaScript.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Write to React's own text node (not textContent), so later React updates still land
    const el = ref.current?.firstChild;
    const match = value.match(/^(\d+)(.*)$/);
    if (!(el instanceof Text) || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, digits, suffix] = match;
    const target = Number(digits);
    const show = (n: number) => (el.data = String(n).padStart(digits.length, "0") + suffix);
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          show(Math.round(target * (1 - Math.pow(1 - p, 4)))); // ease-out
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        show(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el.parentElement!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.data = value;
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
