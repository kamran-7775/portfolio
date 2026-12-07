"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionLabel } from "./section-label";

export function Work() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 28 });
  const sy = useSpring(y, { stiffness: 250, damping: 28 });

  function onMove(e: MouseEvent) {
    x.set(e.clientX);
    y.set(e.clientY);
  }

  return (
    <section id="work" className="px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel index="05" title="Selected Work" note="Hover a project to preview it" />

      <ul onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li
            key={p.title}
            onMouseEnter={() => setActive(i)}
            className="group relative border-b border-ink"
          >
            {/* Hover fill sweeping up */}
            <span
              aria-hidden
              className="absolute inset-y-0 -inset-x-3 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
            />
            <div className="relative grid grid-cols-1 gap-x-6 gap-y-3 py-8 transition-colors duration-500 group-hover:text-paper sm:py-10 lg:grid-cols-12 lg:items-start">
              {/* Mobile image */}
              <div className="relative mb-3 aspect-[16/10] overflow-hidden rounded-lg bg-paper-2 sm:aspect-[16/8] lg:hidden">
                <Image src={p.image} alt={p.title} fill sizes="100vw" className="object-cover object-top" />
              </div>

              <span className="font-mono text-xs text-muted lg:col-span-1 lg:pt-3">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 lg:col-span-6">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-extrabold tracking-[-0.02em] sm:text-4xl xl:text-5xl">
                  {p.title}
                  {p.featured && (
                    <span className="rounded-full bg-flame px-2.5 py-1 font-mono text-[10px] font-normal tracking-wider text-ink">
                      Featured
                    </span>
                  )}
                </h3>
              </div>
              <div className="min-w-0 lg:col-span-4 lg:pt-2">
                <p className="leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-paper/70">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-flame">
                  {p.tags.map((t, ti) => (
                    <span key={t}>
                      {t}
                      {ti < p.tags.length - 1 && " /"}
                    </span>
                  ))}
                </div>
              </div>
              <span className="hidden justify-end lg:col-span-1 lg:flex lg:pt-1">
                <ArrowUpRight className="size-8 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </div>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview (desktop) */}
      <motion.div
        aria-hidden
        style={{ left: sx, top: sy }}
        className="pointer-events-none fixed z-40 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ scale: 0, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: -4, opacity: 1 }}
              exit={{ scale: 0, rotate: 8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative h-56 w-80 overflow-hidden rounded-xl border-4 border-paper bg-paper-2 shadow-2xl lg:h-64 lg:w-96"
            >
              {projects.map((p, i) => (
                <Image
                  key={p.title}
                  src={p.image}
                  alt=""
                  fill
                  sizes="384px"
                  className={`object-cover object-top transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
