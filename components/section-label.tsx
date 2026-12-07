export function SectionLabel({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <div className="relative mb-10 flex items-end justify-between gap-6 border-b border-ink pb-4 sm:mb-14">
      {/* Flame rule that draws over the border as the heading scrolls in */}
      <span aria-hidden className="rule-draw absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-flame" />
      <h2 className="flex items-baseline gap-3 text-[clamp(1rem,6.2vw,3.75rem)] leading-[1.05] font-extrabold uppercase tracking-[-0.02em]">
        <span className="font-mono text-xs font-normal tracking-normal text-flame sm:text-sm">({index})</span>
        {title}
      </h2>
      {note && (
        <p className="hidden max-w-xs shrink-0 text-right text-balance font-mono text-[11px] uppercase tracking-wider text-muted lg:block">
          {note}
        </p>
      )}
    </div>
  );
}
