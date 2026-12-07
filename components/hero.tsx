import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { experience, profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Magnetic } from "./magnetic";
import { Spotlight } from "./spotlight";

const current = experience.find((job) => !job.end);

/** Words that cycle in "Senior ___ Developer". The first one is repeated at the end for a seamless loop. */
const roles = ["MERN Stack", "React & Next.js", "Node & NestJS", "Full-Stack", "ERP & SaaS"];

const enter = (step: number) => ({ animationDelay: `${100 + step * 90}ms` });

export function Hero() {
  return (
    <section id="top" className="px-3 pt-[4.25rem] sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink text-paper sm:rounded-[2.5rem]">
        {/* ---- Background: drifting flame light, cursor spotlight + dotted grid ---- */}
        <Spotlight />
        <span
          aria-hidden
          className="animate-drift absolute top-[-20%] left-[10%] -z-10 size-[30rem] rounded-full bg-flame/35 blur-[130px]"
        />
        <span
          aria-hidden
          className="animate-drift-rev absolute right-[-5%] bottom-[-25%] -z-10 size-[28rem] rounded-full bg-[#ff9a3d]/20 blur-[130px]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(241_237_228/0.12)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />

        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-14 pb-14 text-center sm:px-8 sm:pt-20 sm:pb-20">
          {/* Availability */}
          <p
            className="hero-in inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper/80 backdrop-blur"
            style={enter(0)}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-flame" />
            </span>
            Available for new projects
          </p>

          {/* Portrait with a spinning flame ring */}
          <div className="hero-in relative mt-10 size-32 sm:size-40" style={enter(1)}>
            <span
              aria-hidden
              className="absolute -inset-[5px] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,var(--color-flame),transparent_35%,transparent_65%,var(--color-flame))]"
            />
            <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-flame/25 blur-2xl" />
            <div className="relative size-full overflow-hidden rounded-full border-4 border-ink bg-ink-soft">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="160px"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <span className="absolute -right-3 bottom-2 rotate-6 rounded-full bg-flame px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink shadow-lg">
              Hi 👋
            </span>
          </div>

          <h1 className="mt-8 w-full">
            <span className="hero-in block font-serif text-xl text-paper/60 italic sm:text-2xl" style={enter(2)}>
              {profile.greeting}
            </span>
            <span
              className="hero-in mt-2 block font-display text-[calc((100vw-5rem)/10.9)] leading-[0.9] font-extrabold uppercase tracking-[-0.03em] whitespace-nowrap sm:text-[min(calc((100vw-6.5rem)/10.9),5.5rem)]"
              style={enter(3)}
            >
              Kamran Ali<span className="text-flame">.</span>
            </span>

            {/* "Senior ___ Developer" with a cycling word */}
            <span className="hero-in mt-5 block text-lg text-paper/80 sm:text-2xl" style={enter(4)}>
              <span className="sr-only">{profile.role}</span>
              <span aria-hidden className="inline-flex flex-wrap items-baseline justify-center gap-x-2">
                Senior
                <span className="relative inline-block h-[1.25em] overflow-hidden align-bottom">
                  <span className="animate-word-cycle flex flex-col">
                    {[...roles, roles[0]].map((r, i) => (
                      <span key={i} className="h-[1.25em] text-center font-serif whitespace-nowrap text-flame italic">
                        {r}
                      </span>
                    ))}
                  </span>
                </span>
                Developer
              </span>
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-xl leading-relaxed text-paper/60 sm:text-lg" style={enter(5)}>
            I build fast, secure and scalable web apps — from pixel-perfect React &amp; Next.js interfaces to
            Node.js &amp; NestJS APIs{current ? `, currently at ${current.company}` : ""}.
          </p>

          {/* Actions */}
          <div className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3" style={enter(6)}>
            <Magnetic>
            <a
              href="#work"
              className="group inline-flex h-13 items-center gap-3 rounded-full bg-flame pr-2 pl-6 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-paper"
            >
              View my work
              <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
                <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:-rotate-45" />
              </span>
            </a>
            </Magnetic>
            <Magnetic>
            <a
              href="#contact"
              className="group inline-flex h-13 items-center gap-2 rounded-full border border-paper/25 px-6 font-mono text-xs uppercase tracking-wider transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            </Magnetic>
          </div>

          <ul className="hero-in mt-6 flex gap-2" style={enter(7)}>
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
                  className="grid size-11 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-flame hover:bg-flame hover:text-ink"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
