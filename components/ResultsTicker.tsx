/**
 * Rotating headline results for the /work hero. CSS-only (see .ticker in globals.css);
 * reduced motion shows the first result, still. Every line is stated on that case study's page.
 */
const RESULTS = [
  { result: "5.7% → 8.9% conversion", where: "Nokkomo Mints · Amazon, 2026" },
  { result: "~60 hrs / week saved", where: "WEG · 27 automations, 72 scheduled tasks" },
  { result: "3 tracking systems → 1", where: "Novadontics · 3 brands" },
  { result: "30+ posts / mo per brand", where: "Cowork content pipeline" },
  { result: "13 MCP tools, open source", where: "hubspot-mcp" },
  { result: "Live site, same day", where: "Aqua · from 3 Airbnb links" },
];

export function ResultsTicker() {
  const lines = [...RESULTS, RESULTS[0]!];
  return (
    <div className="ticker">
      <ul className="ticker-track">
        {lines.map((r, i) => (
          <li key={i} className="ticker-item" aria-hidden={i === RESULTS.length ? true : undefined}>
            <span className="block whitespace-nowrap font-serif text-[1.75rem] leading-none text-accent sm:text-5xl">
              {r.result}
            </span>
            <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">{r.where}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
