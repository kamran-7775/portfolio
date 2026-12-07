import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-ink px-5 text-center text-paper">
      <span
        aria-hidden
        className="animate-drift absolute top-[-15%] left-[15%] -z-10 size-[28rem] rounded-full bg-flame/30 blur-[130px]"
      />
      <div className="flex flex-col items-center">
        <p className="font-mono text-[11px] uppercase tracking-wider text-paper/50">( Error 404 )</p>
        <h1 className="hero-in mt-4 font-display text-[clamp(6rem,28vw,16rem)] leading-[0.85] font-extrabold tracking-[-0.05em]">
          4<span className="text-flame">0</span>4
        </h1>
        <p className="hero-in mt-6 max-w-sm text-lg text-paper/65" style={{ animationDelay: "120ms" }}>
          This page wandered off. Let&apos;s get you back to the{" "}
          <em className="font-serif text-flame">good stuff</em>.
        </p>
        <Link
          href="/"
          className="hero-in group mt-10 inline-flex h-13 items-center gap-3 rounded-full bg-flame pr-2 pl-6 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:bg-paper"
          style={{ animationDelay: "240ms" }}
        >
          Back home
          <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </Link>
      </div>
    </main>
  );
}
