import Image from "next/image";
import type { CSSProperties } from "react";
import { profile, skills, type Skill } from "@/lib/data";

const core = skills.filter((s) => s.core);
const outer = skills.filter((s) => !s.core);

const groups = [
  { key: "Frontend", title: "Frontend", line: "Interfaces that feel fast and look sharp." },
  { key: "Backend", title: "Backend & Data", line: "APIs, auth and databases that scale." },
  { key: "Tools", title: "Tools", line: "Shipping and designing as a team." },
] as const;

/* ---------- Orbit ---------- */

/**
 * One ring of logos. The ring spins; every logo spins the other way at the
 * same speed, so the logos travel round the circle but stay upright.
 */
function Ring({
  items,
  inset,
  spin,
  counter,
  size,
  reverse = false,
}: {
  items: Skill[];
  inset: string;
  spin: string;
  counter: string;
  size: string;
  /** The ring spins anticlockwise: flip the comet trail to match */
  reverse?: boolean;
}) {
  return (
    <div className={`absolute ${inset} rounded-full border border-dashed border-paper/15`}>
      <div className={`absolute inset-0 ${spin} group-hover/orbit:[animation-play-state:paused]`}>
        <span aria-hidden className={`orbit-trail ${reverse ? "orbit-trail-rev" : ""}`} />
        {items.map((s, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={s.name}
              className="pop-in absolute -translate-x-1/2 -translate-y-1/2 hover:z-10"
              style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, "--i": i } as CSSProperties}
            >
              <span className={`group/logo relative block ${counter} group-hover/orbit:[animation-play-state:paused]`}>
                <span
                  style={{ "--brand": s.color } as CSSProperties}
                  className={`grid ${size} place-items-center rounded-full bg-paper shadow-[0_6px_20px_-6px_rgb(0_0_0/0.6)] ring-ink transition-[scale,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/logo:scale-125 group-hover/logo:shadow-[0_0_0_3px_var(--brand),0_10px_30px_-4px_var(--brand)]`}
                >
                  <Image src={s.icon} alt={s.name} width={32} height={32} unoptimized className="size-1/2 object-contain" />
                </span>
                <span className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink opacity-0 transition-[opacity,translate] duration-200 group-hover/logo:translate-y-0 group-hover/logo:opacity-100">
                  {s.name}
                </span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function OrbitTile() {
  return (
    <div className="group/orbit relative flex h-full min-h-[30rem] flex-col overflow-hidden rounded-3xl bg-ink p-6 text-paper sm:p-8">
      {/* Flame glow */}
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full bg-flame blur-[90px]" />

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-paper/50">
        <span>( Core stack )</span>
        <span>{skills.length} technologies</span>
      </div>

      {/* The orbit */}
      <div className="relative mx-auto my-8 aspect-square w-[90%] max-w-[26rem] sm:w-full">
        <Ring items={outer} inset="inset-0" spin="animate-orbit-slow" counter="animate-orbit-slow-rev" size="size-8 ring-2 sm:size-12 sm:ring-4" reverse />
        <Ring items={core} inset="inset-[22%]" spin="animate-orbit" counter="animate-orbit-rev" size="size-9 ring-2 sm:size-14 sm:ring-4" />

        {/* Centre: me, with a soft radar ping */}
        <span aria-hidden className="absolute inset-[39%] animate-ping-soft rounded-full border border-flame" />
        <span aria-hidden className="absolute inset-[39%] animate-ping-soft rounded-full border border-flame [animation-delay:1.5s]" />
        <div className="absolute inset-[39%] overflow-hidden rounded-full ring-2 ring-flame ring-offset-4 ring-offset-ink transition-transform duration-500 group-hover/orbit:scale-105">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="120px"
            className="object-cover object-[50%_25%] grayscale transition-[filter] duration-700 group-hover/orbit:grayscale-0"
          />
        </div>
      </div>

      <div className="relative mt-auto">
        <p className="font-display text-4xl font-extrabold uppercase tracking-[-0.03em] sm:text-5xl">
          MERN<span className="text-flame">.</span>
        </p>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/60">
          React, Next.js, Express, NestJS &amp; MongoDB on the inner ring — the tools I reach for every day.
        </p>
      </div>
    </div>
  );
}

/* ---------- Category tiles ---------- */

function Chip({ skill, index }: { skill: Skill; index: number }) {
  return (
    <li
      style={{ "--brand": skill.color, "--i": index % 3 } as CSSProperties}
      className="chip-in group/chip relative flex overflow-hidden min-w-0 flex-col items-center gap-2 rounded-2xl border border-line bg-paper/60 p-3 text-center min-[400px]:flex-row min-[400px]:gap-2.5 min-[400px]:p-2 min-[400px]:pr-2.5 min-[400px]:text-left sm:gap-3 sm:p-2.5 sm:pr-3 transition-[border-color,background-color,translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[var(--brand)] hover:bg-[color-mix(in_srgb,var(--brand)_8%,var(--color-paper))] hover:shadow-[0_12px_28px_-14px_var(--brand)]"
    >
      {/* Light sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/60 to-transparent opacity-0 transition-[translate,opacity] duration-700 ease-out group-hover/chip:translate-x-[300%] group-hover/chip:opacity-100"
      />
      <span
        className="relative grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/chip:-rotate-[10deg] group-hover/chip:scale-115"
        style={{ background: `color-mix(in srgb, ${skill.color} 14%, white)` }}
      >
        <Image src={skill.icon} alt="" width={24} height={24} unoptimized className="size-5 object-contain sm:size-6" />
      </span>
      <span className="relative w-full min-w-0">
        <span className="block truncate text-[13px] min-[400px]:text-sm font-semibold tracking-tight sm:text-base">{skill.name}</span>
        <span className="hidden truncate text-xs text-muted sm:block">{skill.note}</span>
      </span>
    </li>
  );
}

function GroupTile({
  group,
  className,
  cols,
}: {
  group: (typeof groups)[number];
  className: string;
  cols: string;
}) {
  const list = skills.filter((s) => s.group === group.key);
  return (
    <div className={`flex flex-col rounded-3xl border border-line bg-white/50 p-4 min-[400px]:p-5 sm:p-7 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{group.title}</h3>
          <p className="mt-1 text-sm text-muted">{group.line}</p>
        </div>
        <span className="font-display text-3xl font-extrabold tracking-[-0.03em] text-flame sm:text-4xl">
          {String(list.length).padStart(2, "0")}
        </span>
      </div>
      <ul className={`mt-6 grid gap-2.5 ${cols}`}>
        {list.map((s, i) => (
          <Chip key={s.name} skill={s} index={i} />
        ))}
      </ul>
    </div>
  );
}

/** Bento layout: a live orbit of the stack next to one tile per category. */
export function SkillsBento() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
      <div className="lg:col-span-5 lg:row-span-2">
        <OrbitTile />
      </div>
      <GroupTile group={groups[0]} className="lg:col-span-7" cols="grid-cols-2 xl:grid-cols-3" />
      <GroupTile group={groups[1]} className="lg:col-span-4" cols="grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" />
      <GroupTile group={groups[2]} className="lg:col-span-3" cols="grid-cols-2 lg:grid-cols-1" />
    </div>
  );
}
