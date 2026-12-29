import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Built with Claude Code",
  description:
    "The architecture, decisions, and AI-augmented workflow behind this site. The site itself is a portfolio piece.",
};

export default function BuiltWithClaudePage() {
  return (
    <Container size="prose" className="py-12 sm:py-20">
      <div className="text-xs font-semibold uppercase tracking-widest text-ink-400">Meta</div>
      <h1 className="mt-2 font-serif font-normal text-4xl sm:text-5xl tracking-tight leading-[1.05] text-ink-50">
        How this site was built.
      </h1>
      <p className="mt-3 text-ink-300">
        The site you are reading is itself a portfolio piece. Written in collaboration with Claude Code,
        deployed in days, intentionally over-engineered in the places that matter and intentionally simple
        everywhere else.
      </p>

      <div className="prose-custom mt-10">
        <h2>Stack</h2>
        <ul>
          <li><strong>Next.js 16</strong> (App Router): static rendering for every page, zero client-side data fetching.</li>
          <li><strong>React 19</strong> + <strong>TypeScript</strong>, strict mode on.</li>
          <li><strong>Tailwind CSS</strong>: design tokens defined in <code>tailwind.config.ts</code>, custom <code>ink</code> + <code>accent</code> palettes.</li>
          <li><strong>MDX</strong> via <code>next-mdx-remote</code>: case studies are content files, not React components. Edit a paragraph, redeploy in 30 seconds.</li>
          <li><strong>Gray-matter</strong> for front-matter (metrics, stack, ordering, featured flag).</li>
          <li><strong>Vercel</strong> for hosting and preview deploys.</li>
        </ul>

        <h2>On the MCP server</h2>
        <p>
          There are now official marketing-stack MCP servers, including one from HubSpot. I built my own{" "}
          <a href="https://github.com/daniel54269/hubspot-mcp">hubspot-mcp</a>{" "}
          before that, to learn the protocol from the ground up and to demonstrate the architecture I would build
          inside a marketing organization.
        </p>

        <h2>The build partner: Claude Code</h2>
        <p>
          Claude Code is Anthropic's CLI for Claude: agentic, file-system-aware, runs tools, takes a brief and
          ships code. I drafted the spec for this site (positioning, sections, content), Claude turned that into
          a working Next.js app, I reviewed, asked for changes, repeated. The same pattern I use professionally for
          marketing automation: human owns judgment, model owns mechanics.
        </p>
        <p>
          The case study MDX system, the SEO and OG image setup, and the Lighthouse-passing performance
          tuning were all collaborative: fast iterations, explicit decisions, full version history.
        </p>

        <h2>Architecture decisions, briefly</h2>

        <h3>Static everything</h3>
        <p>
          Most of the codebase avoids <code>"use client"</code>. Pages are server-rendered at build time. The
          result: first contentful paint under a second on a cold cache, JS bundle close to zero. Visitors
          on a slow mobile connection see content immediately.
        </p>

        <h3>Content as front-matter</h3>
        <p>
          Case studies live in <code>content/work/*.mdx</code> with structured front-matter for the metrics,
          stack, and ordering. The home page and the work index both call <code>getAllWork()</code> from{" "}
          <code>lib/work.ts</code>. Add a new case study, push, deploy. It shows up everywhere with no manual
          wiring. The same pattern I used for client content pipelines at HAZE.
        </p>

        <h3>Dark mode, one accent</h3>
        <p>
          Technical readers are at home in dark mode, and it avoids the standard agency-portfolio look. One accent color (a desaturated warm cream) used sparingly, applied to the
          primary CTA and case-study links, keeps the page from looking generic.
        </p>

        <h2>What I'd build next</h2>
        <ul>
          <li>An MDX component library for inline metric callouts inside case studies.</li>
          <li>Per-case-study OG images generated from front-matter (next/og dynamic OG).</li>
          <li>A small writing section once I have 2–3 essays worth shipping.</li>
        </ul>

        <h2>Why this page exists</h2>
        <p>
          Claiming "I ship with AI tooling" is easy. Demonstrating it is the harder part. This page
          is the evidence. <Link href="/contact">Let&rsquo;s talk</Link> if you have a question about any of it.
        </p>
      </div>

      <div className="mt-10 rounded-xl border border-ink-800 bg-ink-900/60 p-5 text-sm text-ink-300">
        Source code:{" "}
        <span className="text-ink-100">
          available on request.
        </span>
        {" "}<a className="text-accent-soft hover:text-accent" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </Container>
  );
}
