import Image from "next/image";
import { experience, profile, projects, skills } from "@/lib/data";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";
import { ExperienceStat } from "./live-time";
import { SkillsBento } from "./skills-bento";
import { CountUp } from "./count-up";

export function About({ now }: { now: string }) {
  const stats: { key: string; value: ReactNode; label: ReactNode }[] = [
    // Counts itself up from the earliest job start date — never needs editing
    {
      key: "years",
      value: <ExperienceStat serverNow={now} part="value" />,
      label: <ExperienceStat serverNow={now} part="label" />,
    },
    { key: "companies", value: <CountUp value={String(experience.length).padStart(2, "0")} />, label: "Companies" },
    { key: "projects", value: <CountUp value={`${projects.length}+`} />, label: "Projects shipped" },
    { key: "tech", value: <CountUp value={String(skills.length)} />, label: "Technologies" },
  ];

  return (
    <section id="about" className="px-5 pt-16 sm:px-8 sm:pt-24">
      <SectionLabel index="01" title="About" note="A little about who I am and how I work" />

      <Reveal>
        <p className="max-w-6xl font-display text-3xl leading-[1.15] font-semibold tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          I build <em className="font-serif font-normal text-flame">secure, efficient</em> and maintainable web
          products — from responsive interfaces to REST APIs and databases — with a strong focus on{" "}
          <em className="font-serif font-normal">user experience</em> and scalability.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12">
        {/* Portrait */}
        <Reveal className="md:col-span-5 lg:col-span-4">
          <figure className="group relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-paper-2">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
                className="object-cover object-[50%_55%] grayscale-[0.35] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
            <span className="absolute -top-3 -right-3 rotate-6 rounded-full bg-flame px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink shadow-lg">
              Hi there 👋
            </span>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-10 md:col-span-7 lg:col-span-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">( Summary )</p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{profile.summary}</p>
        </Reveal>

        <div className="mt-auto grid grid-cols-2 border-t border-l border-line">
          {stats.map((s) => (
            <div key={s.key} className="group border-r border-b border-line p-6 transition-colors hover:bg-ink hover:text-paper sm:p-8">
              <p className="font-display text-4xl font-extrabold tracking-[-0.03em] md:text-5xl xl:text-7xl">
                {s.value}
                <span className="text-flame">.</span>
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-paper/60">
                {s.label}
              </p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel index="03" title="Stack" note="Tools and technologies I use every day" />
      <SkillsBento />
    </section>
  );
}
