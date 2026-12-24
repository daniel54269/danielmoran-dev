import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CaseCard } from "@/components/CaseCard";
import { ResultsTicker } from "@/components/ResultsTicker";
import { getAllWork } from "@/lib/work";

const description =
  "Selected case studies: AI marketing automation and attribution, a HubSpot and tracking rebuild across three brands, Amazon growth in 2026, and an open-source HubSpot MCP server.";

export const metadata: Metadata = {
  title: "Work",
  description,
  openGraph: { title: "Daniel Moran: AI and marketing automation work", description, url: "/work", type: "website" },
  twitter: { card: "summary_large_image", title: "Daniel Moran: AI and marketing automation work", description },
};

export default async function WorkIndex() {
  const all = await getAllWork();
  const [first, ...rest] = all;
  return (
    <Container className="py-12 sm:py-16">
      {/* Without JS the in-view trigger never fires; show every figure in its final state. */}
      <noscript>
        <style>{`.viz .a{animation:none!important}`}</style>
      </noscript>
      <div className="mb-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-ink-400">Work</div>
        <h1 className="mt-2 font-serif font-normal text-4xl sm:text-5xl tracking-tight leading-[1.05] text-ink-50">
          Case studies.
        </h1>
        <p className="mt-3 max-w-2xl text-ink-300">
          A small set, each one with the numbers and the system behind them.
        </p>
        <div className="mt-7 border-l-2 border-accent/50 pl-4">
          <ResultsTicker />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {first && <CaseCard entry={first} featured />}
        {rest.map((w) => (
          <CaseCard key={w.slug} entry={w} />
        ))}
        {/* Same closing line as on every case study page */}
        <div className="flex flex-col items-start justify-center gap-4 rounded-xl border border-ink-800 p-6 md:p-8">
          <div className="text-xl leading-snug text-ink-100">Want to talk about a system like this for your team?</div>
          <Link href="/contact" className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-ink-900 hover:bg-accent-soft">
            Get in touch
          </Link>
        </div>
      </div>
    </Container>
  );
}
