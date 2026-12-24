// Headline metrics surfaced in the dashboard hero + KPI row + activity feed.
// Edit numbers here, they flow to every visualization.

export type Kpi = {
  id: string;
  label: string;
  value: number;
  /** Literal big-number text override. When set, skips CountUp animation. Useful for non-numeric KPIs like "Six figures". */
  display?: string;
  prefix?: string;
  suffix?: string;
  format?: "number" | "compact";
  decimals?: number;
  trend?: "up" | "flat" | "down";
  context?: string; // small sub-label
  spark?: number[]; // optional mini sparkline
};

export const kpis: Kpi[] = [
  {
    id: "weg-hours-saved",
    label: "Hours / week saved",
    value: 60,
    prefix: "~",
    trend: "up",
    context: "WEG · 27 automations running 72 scheduled tasks",
  },
  {
    id: "crm-leads",
    label: "Leads into the CRM / week",
    value: 1800,
    suffix: "+",
    trend: "up",
    context: "WEG · verified, with duplicate checks",
  },
  {
    id: "posts-automated",
    label: "Posts/mo automated",
    value: 30,
    suffix: "+",
    trend: "up",
    context: "per brand · HAZE Media Agency, 2024–25",
  },
  {
    id: "mcp-tools",
    label: "MCP tools shipped",
    value: 13,
    trend: "flat",
    context: "hubspot-mcp · open source",
  },
];

// Nokkomo revenue is deliberately NOT published: it is the company's figure, and Daniel
// co-founded it with someone else. The overview shows systems shipped instead.

export type ActivityEntry = {
  when: string; // human label, e.g. "2 hours ago" or "May 2026"
  title: string;
  meta?: string; // optional smaller right-side label
  href?: string;
};

export const activity: ActivityEntry[] = [
  {
    when: "2026",
    title: "WEG: AI marketing-automation platform live, 27 automations running 72 scheduled tasks, ~60 hrs/week saved, with compliance-gated GenAI content",
    meta: "72 scheduled tasks · 600+ tests",
  },
  {
    when: "2026",
    title: "Nokkomo Mints: Amazon conversion 5.7% to 8.9%, Subscribe & Save from 1 subscriber to 70",
    meta: "Family brand I co-founded",
  },
  {
    when: "May 2026",
    title: "Shipped hubspot-mcp v0.1.0: open-source MCP server for HubSpot CRM",
    meta: "13 tools · TypeScript · MIT",
    href: "https://github.com/daniel54269/hubspot-mcp",
  },
  {
    when: "May 2026",
    title: "Deployed danielmoran.dev on Vercel: Next.js portfolio with dashboard treatment",
    meta: "Next 15 · Tailwind · MDX",
  },
  {
    when: "Aug 2025",
    title: "Finished as Director of Marketing at Novadontics: 3 brands, 90-day HubSpot rebuild",
    meta: "May 2025 – Aug 2025",
  },
  {
    when: "2024–25",
    title: "HAZE Media Agency: AI content pipeline, 30+ posts a month per brand",
    meta: "Drive → Make.com → Buffer",
  },
];
