import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/InView";

/**
 * Visual header for each case-study card. Every figure is drawn from numbers or
 * facts stated on that case study's own page (content/work/<slug>.mdx).
 * Animations start when scrolled into view and are off under reduced motion
 * (see the .viz rules in globals.css).
 */

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const CREAM = "#e8e4dc";
const LINE = "#3f3f46";
const MUTED = "#71717a";

function Caption({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
      {children}
    </div>
  );
}

/* Novadontics: three brands' tracking stacks merge into one. */
function Merge() {
  const brands = ["Novadontics", "Care Pulse", "Calif. Implant Inst."];
  const ys = [52, 110, 168];
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {ys.map((y, i) => (
        <g key={brands[i]}>
          <rect className="a a-fade" style={d(i * 0.12)} x="10" y={y - 15} width="156" height="30" rx="8" fill="#141416" stroke={LINE} />
          <text className="a a-fade viz-text" style={d(i * 0.12)} x="88" y={y + 4} textAnchor="middle" fill="#d4d4d8" fontSize="12">
            {brands[i]}
          </text>
          <path
            className="a a-draw"
            style={d(0.35 + i * 0.12)}
            pathLength={1}
            d={`M166 ${y} C 224 ${y}, 224 110, 262 110`}
            fill="none"
            stroke={MUTED}
            strokeWidth="1.5"
          />
          <path
            className="a viz-flow"
            d={`M166 ${y} C 224 ${y}, 224 110, 262 110`}
            fill="none"
            stroke={CREAM}
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
        </g>
      ))}
      <g className="a a-pop" style={d(1.1)}>
        <rect x="262" y="82" width="134" height="56" rx="10" fill={CREAM} />
        <text className="viz-text" x="329" y="106" textAnchor="middle" fill="#1a1815" fontSize="12.5" fontWeight="600">
          1 tracking stack
        </text>
        <text className="viz-text" x="329" y="124" textAnchor="middle" fill="#3f3a33" fontSize="11">
          weekly to the CEO
        </text>
      </g>
    </svg>
  );
}

/* WEG: 72 scheduled tasks, lit one by one, with a sweep for the scheduled runs. */
function TaskGrid() {
  const cols = 18;
  const cells = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {cells.map((i) => {
        const x = 47 + (i % cols) * 17;
        const y = 62 + Math.floor(i / cols) * 17;
        return <rect key={i} className="a a-light" style={d(0.2 + i * 0.016)} x={x} y={y} width="12" height="12" rx="3" fill={CREAM} fillOpacity="0.85" />;
      })}
      <rect className="a viz-sweep" x="44" y="58" width="3" height="71" rx="1.5" fill={CREAM} />
      <text className="a a-fade viz-text" style={d(1.6)} x="47" y="160" fill="#d4d4d8" fontSize="13.5">
        27 automations · 72 scheduled tasks
      </text>
      <text className="a a-fade viz-text" style={d(1.75)} x="47" y="178" fill={MUTED} fontSize="11.5">
        ~60 hrs / week saved
      </text>
    </svg>
  );
}

/* Nokkomo on Amazon, 2026: conversion (Jan-Mar vs Apr-Sep) and Subscribe & Save subscribers (Jan vs Dec). */
function Bars() {
  const track = 230;
  const x0 = 120;
  const rows = [
    { label: "Conversion", before: 0.57, after: 0.89, b: "5.7% Jan–Mar", a: "8.9%", y: 58 },
    { label: "Subscribers", before: 1 / 70, after: 1, b: "1 in January", a: "70", y: 134 },
  ];
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {rows.map((r, i) => (
        <g key={r.label}>
          <text className="viz-text" x="20" y={r.y + 22} fill="#d4d4d8" fontSize="13.5">
            {r.label}
          </text>
          <rect className="a a-grow" style={d(0.2 + i * 0.5)} x={x0} y={r.y} width={track * r.before} height="16" rx="4" fill={LINE} />
          <text className="a a-fade viz-text" style={d(0.7 + i * 0.5)} x={x0 + track * r.before + 6} y={r.y + 12} fill={MUTED} fontSize="11.5">
            {r.b}
          </text>
          <rect className="a a-grow" style={d(0.45 + i * 0.5)} x={x0} y={r.y + 22} width={track * r.after} height="16" rx="4" fill={CREAM} />
          <text className="a a-fade viz-text" style={d(0.95 + i * 0.5)} x={x0 + track * r.after + 6} y={r.y + 34} fill={CREAM} fontSize="12.5" fontWeight="600">
            {r.a}
          </text>
        </g>
      ))}
      <text className="viz-text" x="20" y="204" fill={MUTED} fontSize="11.5">
        Amazon · 2026
      </text>
    </svg>
  );
}

/* TikTok framework: the first six seconds, as the SOP defines them. */
function Timeline() {
  const x = (s: number) => 30 + (s / 6) * 340;
  const cuts = [1.5, 2.6, 3.5, 4.7, 5.6];
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <rect className="a a-grow" style={d(0.15)} x={x(0)} y="78" width={x(1.5) - x(0)} height="56" rx="6" fill={CREAM} fillOpacity="0.16" stroke={CREAM} strokeOpacity="0.6" />
      <text className="a a-fade viz-text" style={d(0.5)} x={x(0) + 8} y="70" fill={CREAM} fontSize="12.5" fontWeight="600">
        Hook · 1.5s
      </text>
      <line className="a a-draw" style={d(0.1)} pathLength={1} x1={x(0)} y1="106" x2={x(6)} y2="106" stroke={LINE} strokeWidth="2" />
      {cuts.map((c, i) => (
        <line key={c} className="a a-fade" style={d(0.6 + i * 0.12)} x1={x(c)} y1="90" x2={x(c)} y2="122" stroke={MUTED} strokeWidth="1.5" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((s) => (
        <text key={s} className="viz-text" x={x(s)} y="148" textAnchor="middle" fill={MUTED} fontSize="11">
          {s}s
        </text>
      ))}
      <text className="a a-fade viz-text" style={d(1.3)} x={x(1.5) + 30} y="70" fill="#d4d4d8" fontSize="11.5">
        then a cut every 0.8–1.4s
      </text>
      <path className="a a-draw" style={d(1.4)} pathLength={1} d={`M${x(6)} 160 C ${x(6)} 196, ${x(0)} 196, ${x(0)} 160`} fill="none" stroke={CREAM} strokeOpacity="0.55" strokeWidth="1.25" />
      <text className="a a-fade viz-text" style={d(1.8)} x="200" y="206" textAnchor="middle" fill={MUTED} fontSize="11.5">
        second-watch hook → loop
      </text>
      <rect className="a viz-playhead" x={x(0) - 1} y="84" width="2" height="44" rx="1" fill={CREAM} />
    </svg>
  );
}

/* hubspot-mcp: the 13 tools the server exposes; the two write tools are gated. */
function Tools() {
  const read = [
    "search_contacts", "get_contact", "list_deals", "get_deal", "list_pipelines", "pipeline_summary",
    "search_companies", "get_company", "recent_engagements", "list_owners", "list_email_campaigns",
  ];
  const write = ["update_contact", "create_note"];
  return (
    <div className="flex h-full flex-wrap content-center gap-1.5 px-4 pb-3 pt-9">
      {read.map((t, i) => (
        <span key={t} className="a a-pop rounded-md border border-ink-700 bg-ink-800/70 px-1.5 py-0.5 font-mono text-[10.5px] text-ink-200" style={d(0.1 + i * 0.06)}>
          {t}
        </span>
      ))}
      {write.map((t, i) => (
        <span key={t} className="a a-pop rounded-md border border-dashed border-accent/60 px-1.5 py-0.5 font-mono text-[10.5px] text-accent" style={d(0.85 + i * 0.08)}>
          {t} <span className="text-ink-400">· gated</span>
        </span>
      ))}
    </div>
  );
}

/* Cowork pipeline: brief in, scheduled posts out. A pulse walks the steps. */
function Pipeline() {
  const steps = ["Brief", "Claude", "HF MCP", "Drive", "Make.com", "Buffer", "IG / TikTok"];
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-4 pb-3 pt-9">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className="a a-pop viz-pulse rounded-full border border-ink-700 bg-ink-800/70 px-2.5 py-1 font-mono text-[11px] text-ink-200"
              style={{ ...d(0.1 + i * 0.1), "--p": `${i * 0.45}s` } as CSSProperties}
            >
              {s}
            </span>
            {i < steps.length - 1 && <span className="a a-fade text-ink-500" style={d(0.2 + i * 0.1)}>→</span>}
          </span>
        ))}
      </div>
      <div className="a a-fade font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400" style={d(0.9)}>
        0 posts queued by hand · 12+ brands
      </div>
    </div>
  );
}

/* Clay table: 25 local businesses in, an owner's name for 10, a verified email for 7. One mark each. */
function Enriched() {
  const rows = [
    { label: "Businesses", n: 25, y: 66 },
    { label: "Owner named", n: 10, y: 110 },
    { label: "Email verified", n: 7, y: 154 },
  ];
  const x0 = 134;
  const step = 9.4;
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      {rows.map((r, i) => (
        <g key={r.label}>
          <text className="viz-text" x="20" y={r.y + 13} fill="#d4d4d8" fontSize="12.5">
            {r.label}
          </text>
          {Array.from({ length: r.n }, (_, k) => (
            <rect key={k} className="a a-light" style={d(0.2 + i * 0.45 + k * 0.02)} x={x0 + k * step} y={r.y} width="6.4" height="18" rx="2" fill={CREAM} fillOpacity="0.85" />
          ))}
          <text className="a a-fade viz-text" style={d(0.4 + i * 0.45)} x={x0 + r.n * step + 6} y={r.y + 14} fill={CREAM} fontSize="13.5" fontWeight="600">
            {r.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* Aqua: a real screenshot of the page that shipped at aqua.mx. */
function Shot({ priority }: { priority?: boolean }) {
  return (
    <>
      <Image
        src="/work/aqua-hero.png"
        alt="The live Aqua page at aqua.mx: an aerial photo of the bungalows on La Madera Beach"
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        priority={priority}
        className="object-cover object-[50%_30%] transition-transform duration-700 ease-emil group-hover:scale-[1.04]"
      />
      <span className="absolute right-3 top-3 rounded-full bg-ink-900/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-100 backdrop-blur">
        Live at aqua.mx
      </span>
    </>
  );
}

const VIZ: Record<string, { caption?: string; render: (featured: boolean) => ReactNode }> = {
  "novadontics-multi-brand": { caption: "3 tracking systems → 1", render: () => <Merge /> },
  "weg-paid-media": { caption: "27 automations, ~60 hrs a week saved", render: () => <TaskGrid /> },
  "nokkomo-amazon-ads": { caption: "More buyers, more repeat orders", render: () => <Bars /> },
  "cowork-automation-pipeline": { caption: "30+ posts / month, per brand", render: () => <Pipeline /> },
  "haze-tiktok-framework": { caption: "The first six seconds", render: () => <Timeline /> },
  "hubspot-mcp": { caption: "13 tools · writes off by default", render: () => <Tools /> },
  "clay-lead-enrichment": { caption: "From a list to people you can email", render: () => <Enriched /> },
  "aqua-zihuatanejo": { render: (f) => <Shot priority={f} /> },
};

export function CaseViz({ slug, featured = false }: { slug: string; featured?: boolean }) {
  const viz = VIZ[slug];
  if (!viz) return null;
  return (
    <InView className="viz relative h-full w-full overflow-hidden">
      {viz.caption && <Caption>{viz.caption}</Caption>}
      {viz.render(featured)}
    </InView>
  );
}
