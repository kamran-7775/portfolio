"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skills, type Skill } from "@/lib/data";

const filters = ["All", "Frontend", "Backend", "Tools"] as const;
type Filter = (typeof filters)[number];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ "--brand": skill.color } as CSSProperties}
      className="group relative isolate flex min-h-48 flex-col overflow-hidden rounded-3xl border border-line bg-white/60 p-5 transition-[border-color,box-shadow,translate] duration-500 hover:-translate-y-1.5 hover:border-[var(--brand)] hover:shadow-[0_24px_50px_-20px_var(--brand)] sm:min-h-60 sm:p-6"
    >
      {/* Brand-coloured bar sweeping across the top */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[var(--brand)] transition-transform duration-500 group-hover:scale-x-100"
      />
      {/* Soft brand glow */}
      <span
        aria-hidden
        className="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[var(--brand)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
      />
      {/* Big faded logo watermark */}
      <Image
        src={skill.icon}
        alt=""
        width={160}
        height={160}
        unoptimized
        aria-hidden
        className="pointer-events-none absolute -right-8 -bottom-8 -z-10 size-36 rotate-12 object-contain opacity-0 transition-all duration-700 group-hover:-right-4 group-hover:-bottom-4 group-hover:opacity-[0.08] sm:size-44"
      />

      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded-full border border-line px-2 py-0.5 transition-colors duration-500 group-hover:border-[var(--brand)]">
          {skill.group}
        </span>
      </div>

      {/* Logo in a brand-tinted tile */}
      <div className="my-auto py-4">
        <span
          className="grid size-16 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 sm:size-20"
          style={{ background: `color-mix(in srgb, ${skill.color} 14%, white)` }}
        >
          <Image
            src={skill.icon}
            alt={`${skill.name} logo`}
            width={48}
            height={48}
            unoptimized
            className="size-9 object-contain sm:size-11"
          />
        </span>
      </div>

      <div>
        <p className="font-display text-base font-bold tracking-tight break-words sm:text-2xl">{skill.name}</p>
        <p className="mt-0.5 text-xs text-muted sm:text-sm">{skill.note}</p>
      </div>
    </motion.li>
  );
}

export function SkillsGrid() {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? skills : skills.filter((s) => s.group === active);

  return (
    <>
      <div role="tablist" aria-label="Filter skills" className="mb-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {filters.map((f) => {
          const count = f === "All" ? skills.length : skills.filter((s) => s.group === f).length;
          const isActive = active === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f)}
              className={`relative isolate rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                isActive ? "border-ink text-paper" : "border-line text-ink hover:border-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              {f} <span className={isActive ? "text-flame" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((s) => (
            <SkillCard key={s.name} skill={s} index={skills.indexOf(s)} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
