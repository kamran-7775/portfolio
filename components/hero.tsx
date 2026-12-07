import Image from "next/image";
import { ArrowDown, Mail } from "lucide-react";
import { experience, profile } from "@/lib/data";
import { formatMonth } from "@/lib/time";
import { GithubIcon, LinkedinIcon } from "./icons";

const current = experience.find((job) => !job.end);

function SpinningBadge({ id }: { id: string }) {
  const text = "AVAILABLE FOR WORK • MERN STACK DEVELOPER • ";
  return (
    <a
      href="#work"
      aria-label="See my work"
      className="group relative grid size-28 shrink-0 place-items-center rounded-full bg-flame text-ink sm:size-36 lg:size-44"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden>
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink font-mono text-[7.2px] font-medium tracking-[0.1em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <ArrowDown className="size-6 transition-transform duration-500 group-hover:-rotate-45 sm:size-8" />
    </a>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-24 sm:px-8 sm:pt-28">
      {/* Meta row */}
      <div className="grid grid-cols-2 gap-4 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-wider text-muted lg:grid-cols-4">
        <p>(Portfolio — v2)</p>
        <p className="text-right lg:text-left">{profile.role}</p>
        <p className="hidden lg:block">Based in {profile.location}</p>
        <p className="hidden text-right lg:block">Scroll to explore ↓</p>
      </div>

      <h1 className="mt-6 uppercase leading-[0.9] font-extrabold tracking-[-0.03em]">
        <span className="block font-serif text-[clamp(1.4rem,3vw,2.4rem)] font-normal normal-case italic tracking-normal text-muted">
          {profile.greeting}
        </span>
        <span className="block text-[calc((100vw-2.5rem)/7.7)] sm:text-[min(calc((100vw-4rem)/7.7),calc((1600px-4rem)/7.7))]">Kamran</span>
        <span className="flex items-center gap-[0.12em] text-[calc((100vw-2.5rem)/7.7)] sm:text-[min(calc((100vw-4rem)/7.7),calc((1600px-4rem)/7.7))]">
          <span className="relative inline-block h-[0.8em] w-[1.5em] overflow-hidden rounded-full bg-paper-2">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 768px) 30vw, 40vw"
              className="object-cover object-[50%_28%] grayscale transition duration-700 hover:grayscale-0"
            />
          </span>
          Ali<span className="text-flame">.</span>
          <span className="ml-auto hidden self-center text-base tracking-normal normal-case md:block">
            <SpinningBadge id="badge-desktop" />
          </span>
        </span>
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-8 pb-8 sm:grid-cols-2 sm:pb-14 lg:grid-cols-12 lg:items-end">
        <p className="max-w-xl text-xl leading-snug text-ink-soft sm:col-span-2 sm:text-2xl lg:col-span-6">
          Senior MERN Stack Developer crafting{" "}
          <em className="font-serif text-[1.15em] text-flame">scalable</em>, high-performance web apps with React,
          Next.js, Node.js &amp; NestJS — clean code, sharp interfaces.
        </p>

        {current && (
          <div className="sm:self-center lg:col-span-3 lg:self-end">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">( Currently )</p>
            <p className="mt-2 text-lg font-semibold tracking-tight">{current.role}</p>
            <p className="text-ink-soft">@ {current.company}</p>
            <p className="text-muted">Since {formatMonth(current.start)}</p>
          </div>
        )}

        <div className="flex items-center justify-between gap-6 sm:justify-end lg:col-span-3">
          <ul className="flex gap-2">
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
                  className="grid size-12 place-items-center rounded-full border border-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <span className="md:hidden">
            <SpinningBadge id="badge-mobile" />
          </span>
        </div>
      </div>
    </section>
  );
}
