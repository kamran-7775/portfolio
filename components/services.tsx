import { LayoutDashboard, Layers, MonitorSmartphone, Server, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const icons = { frontend: MonitorSmartphone, backend: Server, fullstack: Layers, dashboard: LayoutDashboard };

export function Services() {
  return (
    <section id="services" className="px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel index="02" title="Services" note="What I can build for you and your team" />

      <div className="grid grid-cols-1 border-t border-l border-ink md:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.title} className="group relative overflow-hidden border-r border-b border-ink">
              {/* Flame fill sweeping in from the left */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-flame transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
              />
              <div className="relative flex h-full flex-col p-6 sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-full border border-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-flame">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-mono text-xs text-muted transition-colors group-hover:text-ink">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-10 flex items-center gap-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                  {s.title}
                  <ArrowUpRight className="size-7 -translate-x-2 opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-ink-soft group-hover:text-ink">{s.description}</p>

                <ul className="mt-8 flex flex-wrap gap-2 pt-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-ink/25 px-3 py-1 font-mono text-[11px] uppercase transition-colors group-hover:border-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
