import Image from "next/image";
import { skills } from "@/lib/data";

const statements = [
  "Available for new projects",
  "Scalable web apps",
  "ERP & SaaS dashboards",
  "Clean, typed code",
  "Pixel-perfect UI",
  "REST APIs that scale",
];

/**
 * One endless strip. The list is rendered twice and slid by -50%, so every
 * item carries its own trailing space (padding, not `gap`) — that keeps the
 * loop seamless with no jump.
 */
function Strip({
  reverse = false,
  className,
  children,
}: {
  reverse?: boolean;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`group overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}
      >
        {children}
        <div aria-hidden className="contents">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Two crossing "tape" strips: skills with logos, and what I offer. */
export function Tape() {
  return (
    <div className="relative my-6 h-56 sm:my-12 sm:h-72">
      {/* Dark tape — the stack, with real logos */}
      <Strip
        reverse
        className="absolute inset-x-[-5%] top-[30%] -translate-y-1/2 -rotate-[2deg] border-y border-paper/10 bg-ink py-3 text-paper sm:py-4"
      >
        <ul aria-label="Tech stack" className="flex">
          {skills.map((s) => (
            <li key={s.name} className="flex items-center gap-3 pr-10 sm:gap-4 sm:pr-14">
              <span className="grid size-9 place-items-center rounded-full bg-paper sm:size-11">
                <Image src={s.icon} alt="" width={28} height={28} unoptimized className="size-5 object-contain sm:size-6" />
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-tight whitespace-nowrap sm:text-3xl">
                {s.name}
              </span>
            </li>
          ))}
        </ul>
      </Strip>

      {/* Flame tape — what I do, solid and outlined words alternating */}
      <Strip className="absolute inset-x-[-5%] top-[68%] -translate-y-1/2 rotate-[2deg] bg-flame py-3 text-ink shadow-[0_20px_40px_-20px_rgb(18_18_18/0.45)] sm:py-5">
        <ul aria-label="What I offer" className="flex">
          {statements.map((t, i) => (
            <li key={t} className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
              <span
                className={`font-display text-3xl font-extrabold uppercase tracking-tight whitespace-nowrap sm:text-5xl ${
                  i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]" : ""
                }`}
              >
                {t}
              </span>
              <span aria-hidden className="text-2xl sm:text-3xl">
                ✺
              </span>
            </li>
          ))}
        </ul>
      </Strip>
    </div>
  );
}
