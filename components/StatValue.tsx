import { CountUp } from "@/components/CountUp";

/**
 * A case-study stat that counts up when scrolled into view.
 * Only values shaped like "<prefix><number><text>" animate ("85+", "~20 hrs / brand / mo").
 * Values with two numbers ("5.7% → 8.9%", "3 → 1") or none ("Same day") stay static,
 * because counting either side from zero would misstate them.
 * Screen readers get the exact text; the animated copy is aria-hidden.
 */
export function StatValue({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*?)(\d+)(\D*)$/);
  if (!m) return <span className={className}>{value}</span>;
  const [, prefix = "", num = "0", suffix = ""] = m;
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        <CountUp to={Number(num)} prefix={prefix} suffix={suffix} duration={1.1} />
      </span>
    </span>
  );
}
