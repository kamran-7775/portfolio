import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { Clock } from "./clock";
import { CopyEmail } from "./copy-email";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Magnetic } from "./magnetic";

const label = "font-mono text-[11px] uppercase tracking-wider text-paper/45";

export function Contact({ now }: { now: string }) {
  const year = new Date(now).getFullYear();
  const socials = [
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
    { label: "GitHub", href: profile.github, Icon: GithubIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  ];

  return (
    <footer id="contact" className="relative mt-28 overflow-hidden rounded-t-[2rem] bg-ink text-paper sm:mt-40 sm:rounded-t-[3rem]">
      {/* Soft flame glow behind the call to action */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-flame/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8">
        {/* ---- Call to action ---- */}
        <div className="pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className={label}>
              <span className="text-flame">(07)</span> Contact — Have a project in mind?
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper/80">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-flame" />
              </span>
              Available for new projects
            </p>
          </div>

          <h2 className="mt-8 font-display text-[calc((100vw-2.5rem)/11.4)] leading-[0.92] sm:text-[min(calc((100vw-4rem)/11.4),calc((1600px-4rem)/11.4))] font-extrabold uppercase tracking-[-0.03em]">
            {/* Each line rises out of its own mask as it scrolls in */}
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="line-rise block">Let&apos;s build</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="line-rise block" style={{ animationRange: "entry 5% cover 35%" }}>something</span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="line-rise block" style={{ animationRange: "entry 10% cover 40%" }}>
                <em className="font-serif font-normal normal-case tracking-normal text-flame">great</em>
                <span className="text-flame">.</span>
              </span>
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <p className="max-w-md text-lg leading-relaxed text-paper/65 lg:col-span-5">
              Got an idea, an ERP to build or a team that needs a MERN developer? Tell me about it — I usually reply
              within a day.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end">
              <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-flame px-7 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-paper"
              >
                Start a project
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
              </Magnetic>
              <CopyEmail email={profile.email} />
            </div>
          </div>
        </div>

        {/* ---- Info columns ---- */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/15 py-12 md:grid-cols-4">
          <div>
            <p className={label}>Menu</p>
            <ul className="mt-4 space-y-2">
              {navLinks.slice(0, -1).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-paper/85 hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={label}>Socials</p>
            <ul className="mt-4 space-y-2">
              {socials.map(({ label: name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 text-paper/85 hover:text-paper"
                  >
                    <Icon className="size-4" />
                    <span className="link-underline">{name}</span>
                    <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>


          <div>
            <p className={label}>Based in</p>
            <p className="mt-4 text-paper/85">{profile.location}</p>
            <p className="mt-2 text-paper/85">
              <Clock />
            </p>
          </div>
          <div className="col-span-2 min-w-0 md:col-span-1">
            <p className={label}>Contact</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`mailto:${profile.email}`} className="link-underline break-all text-paper/85 hover:text-paper">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone}`} className="link-underline text-paper/85 hover:text-paper">
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ---- Giant wordmark ---- */}
      <div aria-hidden className="relative mx-auto max-w-[1600px] px-5 pt-4 select-none sm:px-8">
        {/* Two lines on phones (like the hero), one line from sm up — always full width */}
        <p className="bg-linear-to-b from-paper/30 to-paper/10 bg-clip-text pb-2 font-display text-[calc((100vw-2.5rem)/7.45)] leading-[0.88] font-extrabold whitespace-nowrap uppercase tracking-[-0.03em] text-transparent sm:text-[min(calc((100vw-4rem)/10.2),calc((1600px-4rem)/10.2))]">
          <span className="block sm:inline">Kamran</span> <span className="block sm:inline">Ali</span>
        </p>
      </div>

      {/* ---- Bottom bar ---- */}
      <div className="relative border-t border-paper/15 bg-ink">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-5 font-mono text-[11px] uppercase tracking-wider text-paper/45 sm:px-8">
          <p>
            © {year} {profile.name}
          </p>
          <p className="hidden sm:block">Designed &amp; built with Next.js</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-paper/70 transition-colors hover:text-flame"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-current transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
