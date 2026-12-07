import { processSteps, profile } from "@/lib/data";
import { SectionLabel } from "./section-label";

/* Tiny hand-rolled syntax colouring for the code card */
const K = ({ children }: { children: string }) => <span className="text-[#ff7b5c]">{children}</span>;
const S = ({ children }: { children: string }) => <span className="text-[#a5d6a7]">{children}</span>;
const P = ({ children }: { children: string }) => <span className="text-[#9ecbff]">{children}</span>;
const C = ({ children }: { children: string }) => <span className="text-paper/35">{children}</span>;

function CodeCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink bg-ink text-paper shadow-[8px_8px_0_0_var(--color-flame)]">
      <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-paper/50">kamran.ts</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 break-words whitespace-pre-wrap sm:p-6 sm:text-sm sm:leading-7 sm:whitespace-pre">
        <code>
          <C>{"// Senior MERN Stack Developer"}</C>
          {"\n"}
          <K>const</K> developer = {"{"}
          {"\n  "}
          <P>name</P>: <S>{`"${profile.name}"`}</S>,{"\n  "}
          <P>role</P>: <S>{`"${profile.role}"`}</S>,{"\n  "}
          <P>location</P>: <S>{`"${profile.location}"`}</S>,{"\n  "}
          <P>frontend</P>: [<S>&quot;React&quot;</S>, <S>&quot;Next.js&quot;</S>, <S>&quot;Vue&quot;</S>, <S>&quot;Angular&quot;</S>],{"\n  "}
          <P>backend</P>: [<S>&quot;Node.js&quot;</S>, <S>&quot;Express&quot;</S>, <S>&quot;NestJS&quot;</S>],{"\n  "}
          <P>database</P>: [<S>&quot;MongoDB&quot;</S>, <S>&quot;PostgreSQL&quot;</S>],{"\n  "}
          <P>styling</P>: [<S>&quot;Tailwind CSS&quot;</S>, <S>&quot;Material UI&quot;</S>],{"\n  "}
          <P>available</P>: <K>true</K>,{"\n"}
          {"};"}
          {"\n\n"}
          <K>export default</K> developer;
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-flame" />
        </code>
      </pre>
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel index="06" title="Process" note="How a project goes from idea to production" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <ol className="min-w-0 lg:col-span-7">
          {processSteps.map((step, i) => (
              <li key={step.title} className="reveal group grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-b border-line py-8 first:pt-0 sm:gap-10">
                <span className="w-[2.2em] shrink-0 font-display text-5xl leading-none font-extrabold tracking-[-0.03em] text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--color-ink)] group-hover:text-flame group-hover:[-webkit-text-stroke:1.5px_var(--color-flame)] sm:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-ink-soft">{step.description}</p>
                </div>
              </li>
          ))}
        </ol>

        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <CodeCard />
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-muted">
              ( Clean, typed, maintainable — every time )
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
