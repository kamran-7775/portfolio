"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Floating "back to top" button whose ring fills as the page is scrolled. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      tabIndex={show ? undefined : -1}
      className={`group fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full bg-ink text-paper shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] transition-[opacity,translate,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-flame hover:text-ink sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
        <circle cx="24" cy="24" r="22" fill="none" stroke="rgb(241 237 228 / 0.15)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="var(--color-flame)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          className="scroll-ring group-hover:stroke-ink"
        />
      </svg>
      <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </a>
  );
}
