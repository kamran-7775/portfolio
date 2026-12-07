"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { Clock } from "./clock";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-5 font-mono text-[11px] uppercase tracking-wider sm:px-8">
          <a href="#top" className="font-display text-sm font-extrabold normal-case tracking-tight">
            Kamran Ali<span className="text-flame">©</span>
          </a>

          <nav className="hidden items-center gap-5 xl:flex">
            {navLinks.map((l, i) => (
              <a key={l.href} href={l.href} className="group flex items-center gap-1.5">
                <span className="text-muted transition group-hover:text-flame">0{i + 1}</span>
                <span className="link-underline">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 sm:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-flame" />
              </span>
              Available
            </span>
            <Clock className="hidden md:inline" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-ink px-3 py-1 xl:hidden"
            >
              Menu
            </button>
          </div>
        </div>
        {/* Scroll progress (CSS scroll-driven animation) */}
        <div aria-hidden className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-flame" />
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-[70] flex flex-col bg-ink text-paper transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-14 items-center justify-between px-5 font-mono text-[11px] uppercase tracking-wider">
          <span className="text-sm font-bold normal-case">
            Kamran Ali<span className="text-flame">©</span>
          </span>
          <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-paper px-3 py-1">
            Close
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-5">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-paper/15 py-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              <span className="font-mono text-xs text-flame">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex justify-between px-5 pb-8 font-mono text-[11px] uppercase tracking-wider text-paper/60">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <Clock />
        </div>
      </div>
    </>
  );
}
