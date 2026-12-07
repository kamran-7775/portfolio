import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { experience, profile, skills } from "@/lib/data";
import { formatMonth } from "@/lib/time";
import { Clock } from "./clock";
import { ExperienceStat } from "./live-time";
import { GithubIcon, LinkedinIcon } from "./icons";

const current = experience.find((job) => !job.end);
const companies = [...new Set(experience.map((job) => job.company))];
const stackPreview = skills.filter((s) => s.core).slice(0, 4);

/** Staggered fade-up on first paint (turned off for reduced motion in globals.css). */
const enter = (step: number) => ({ animationDelay: `${120 + step * 90}ms` });

export function Hero({ now }: { now: string }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-24 pb-14 sm:px-8 sm:pt-32 sm:pb-20">
      {/* Background: faint grid fading out + flame glow behind the portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)] opacity-60"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-24 right-[-10%] -z-10 size-[34rem] rounded-full bg-flame/25 blur-[120px]"
      />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* ---------------- Text ---------------- */}
        <div className="min-w-0 lg:col-span-7">
          <div className="hero-in flex flex-wrap items-center gap-3" style={enter(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-flame" />
              </span>
              Available for work
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {profile.location} · <Clock />
            </span>
          </div>

          <h1 className="mt-8">
            <span className="hero-in block font-serif text-2xl text-muted italic sm:text-3xl" style={enter(1)}>
              {profile.greeting} {profile.name}
            </span>
            <span
              className="hero-in mt-4 block font-display text-[clamp(2rem,7.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.035em] sm:text-[clamp(2.6rem,6vw,3.6rem)] lg:text-[clamp(2.6rem,3.9vw,4.4rem)]"
              style={enter(2)}
            >
              Building{" "}
              <em className="font-serif font-normal tracking-[-0.01em] text-flame">scalable</em> web apps with the{" "}
              <span className="relative inline-block whitespace-nowrap">
                MERN stack
                <svg
                  aria-hidden
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.12em] left-0 h-[0.18em] w-full text-flame"
                >
                  <path d="M2 14 C 80 4, 200 4, 298 12" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-flame">.</span>
            </span>
          </h1>

          <p className="hero-in mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={enter(3)}>
            {profile.role} turning ideas into fast, secure products — from pixel-perfect React &amp; Next.js
            interfaces to Node.js &amp; NestJS APIs.
          </p>

          <div className="hero-in mt-10 flex flex-wrap items-center gap-3" style={enter(4)}>
            <a
              href="#work"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pr-2 pl-7 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:bg-flame hover:text-ink"
            >
              View my work
              <span className="grid size-10 place-items-center rounded-full bg-flame text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" />
              </span>
            </a>
            <a
              href="#contact"
              className="group inline-flex h-14 items-center gap-2 rounded-full border border-ink px-7 font-mono text-xs uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>

            <ul className="flex gap-2 sm:ml-2">
              {[
                { label: "GitHub", href: profile.github, Icon: GithubIcon },
                { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
                { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
              ].map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-12 place-items-center rounded-full border border-ink/20 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Worked with */}
          <div className="hero-in mt-14 border-t border-line pt-6" style={enter(5)}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">( Worked with )</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {companies.map((c) => (
                <li key={c} className="font-display text-base font-bold tracking-tight text-ink/70 sm:text-lg">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------------- Portrait ---------------- */}
        <div className="hero-in relative mx-auto w-[88%] max-w-md sm:w-full lg:col-span-5 lg:max-w-none" style={enter(2)}>
          {/* Flame block behind the photo */}
          <span aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 -rotate-3 rounded-[2rem] bg-flame sm:-translate-x-5 sm:translate-y-5" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink bg-paper-2">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover object-[50%_35%]"
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/60 to-transparent" />

            {/* Experience badge */}
            <div className="absolute top-3 left-3 rounded-2xl bg-flame px-3 py-2 text-ink shadow-lg sm:top-5 sm:left-5 sm:px-4 sm:py-3">
              <p className="font-display text-2xl leading-none font-extrabold tracking-[-0.03em] sm:text-4xl">
                <ExperienceStat serverNow={now} part="value" />
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider">
                <ExperienceStat serverNow={now} part="label" />
              </p>
            </div>

            {/* Stack preview */}
            <div className="absolute top-4 right-4 hidden items-center rounded-full min-[420px]:flex bg-paper/90 py-1.5 pr-3 pl-1.5 shadow-lg backdrop-blur sm:top-5 sm:right-5">
              {stackPreview.map((s, i) => (
                <span
                  key={s.name}
                  title={s.name}
                  className={`grid size-8 place-items-center rounded-full bg-white ring-2 ring-paper ${i ? "-ml-2" : ""}`}
                >
                  <Image src={s.icon} alt={s.name} width={20} height={20} unoptimized className="size-4 object-contain" />
                </span>
              ))}
              <span className="ml-2 font-mono text-[11px] font-medium">+{skills.length - stackPreview.length}</span>
            </div>

            {/* Currently */}
            {current && (
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-paper/20 bg-paper/85 p-3 sm:p-4 shadow-xl backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">( Currently )</p>
                <p className="mt-1.5 text-base font-semibold tracking-tight sm:text-lg">{current.role}</p>
                <p className="text-sm text-ink-soft">
                  @ {current.company}{" "}
                  <span className="whitespace-nowrap text-muted">· since {formatMonth(current.start)}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
