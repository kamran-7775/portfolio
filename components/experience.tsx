import { Plus } from "lucide-react";
import { experience } from "@/lib/data";
import { formatRange } from "@/lib/time";
import { SectionLabel } from "./section-label";
import { RoleDuration } from "./live-time";

export function Experience({ now }: { now: string }) {
  return (
    <section id="experience" className="px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel index="04" title="Experience" note="Click a role to read more" />

      <div className="hidden grid-cols-12 gap-4 pb-3 font-mono text-[11px] uppercase tracking-wider text-muted md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-3">Period</span>
        <span className="col-span-5">Company</span>
        <span className="col-span-3">Role</span>
      </div>

      <div className="md:border-t md:border-ink">
        {experience.map((job, i) => (
          <details key={`${job.company}-${job.start}`} className="group border-b border-ink" open={i === 0}>
            <summary className="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-6 transition-colors hover:text-flame sm:py-8 md:grid-cols-12">
              <span className="hidden font-mono text-xs text-muted md:col-span-1 md:block">0{i + 1}</span>
              <span className="font-mono text-xs uppercase tracking-wider md:col-span-3">
                <span className="text-muted md:hidden">0{i + 1} · </span>
                {formatRange(job.start, job.end)}
                {!job.end && <span className="ml-2 rounded-full bg-flame px-2 py-0.5 text-[10px] text-ink">Now</span>}
                <span className="mt-1 block normal-case tracking-normal text-muted">
                  <RoleDuration serverNow={now} start={job.start} end={job.end} />
                </span>
              </span>
              <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:col-span-5">
                {job.company}
              </span>
              <span className="text-muted md:col-span-2">{job.role}</span>
              <span className="col-start-2 row-span-3 row-start-1 flex justify-end md:col-span-1 md:col-start-auto md:row-span-1 md:row-start-auto">
                <span className="grid size-10 place-items-center rounded-full border border-current transition-transform duration-500 group-open:rotate-45 group-open:bg-ink group-open:text-paper">
                  <Plus className="size-4" />
                </span>
              </span>
            </summary>

            <div className="grid grid-cols-1 gap-4 pb-10 md:grid-cols-12">
              <div className="md:col-span-6 md:col-start-5">
                <ul className="space-y-3 text-ink-soft">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-flame" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.responsibilities.map((r) => (
                    <span key={r} className="rounded-full border border-ink/25 px-3 py-1 font-mono text-[11px] uppercase">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
