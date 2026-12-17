import Link from "next/link";
import type { WorkEntry } from "@/lib/work";
import { cn } from "@/lib/cn";
import { CaseViz } from "@/components/CaseViz";
import { StatValue } from "@/components/StatValue";

export function CaseCard({ entry, featured = false }: { entry: WorkEntry; featured?: boolean }) {
  return (
    <Link
      href={`/work/${entry.slug}`}
      className={cn(
        "case-card group relative flex flex-col overflow-hidden card-lift rounded-xl border border-ink-800 bg-ink-900 transition-[border-color,background-color,transform,box-shadow] duration-200 ease-emil hover:border-accent/60 active:scale-[0.995]",
        featured && "md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]"
      )}
    >
      {/* Visual header: a chart, diagram or screenshot from this case study */}
      <div
        className={cn(
          "case-viz relative shrink-0 border-b border-ink-800",
          featured ? "h-60 sm:h-72 md:h-auto md:min-h-[22rem] md:border-b-0 md:border-r" : "h-52"
        )}
      >
        <CaseViz slug={entry.slug} featured={featured} />
      </div>

      <div className={cn("flex flex-1 flex-col gap-3 p-6", featured && "md:p-8")}>
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-wider text-ink-400">
          <span>{entry.client}</span>
          <span className="text-right">{entry.domain}</span>
        </div>
        <h3
          className={cn(
            "font-semibold text-ink-50 leading-snug tracking-tight group-hover:text-accent-soft transition-colors",
            featured ? "text-2xl" : "text-xl"
          )}
        >
          {entry.headline}
        </h3>
        <p className="text-sm text-ink-300 leading-relaxed">{entry.description}</p>
        <div className="mt-auto flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-ink-800 pt-4">
          {entry.metric.slice(0, 3).map((m) => (
            <div key={m.label} className="flex flex-col">
              <StatValue value={m.value} className="text-xl font-semibold text-ink-50 tabular-nums" />
              <span className="text-[11px] uppercase tracking-wider text-ink-400">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {entry.stack.slice(0, featured ? 6 : 4).map((s) => (
              <span key={s} className="rounded-full border border-ink-700 px-2 py-0.5 text-[11px] text-ink-300">
                {s}
              </span>
            ))}
          </div>
          <span className="shrink-0 text-sm text-ink-300 transition-[color,transform] duration-200 ease-emil group-hover:translate-x-0.5 group-hover:text-accent-soft">
            Read <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
