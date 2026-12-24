import { CountUp } from "@/components/CountUp";

/**
 * A case-study stat that counts up when scrolled into view.
 * Only a stand-alone number of 5 or more animates ("85+", "~20 hrs / brand / mo").
 * Everything else stays as written: two numbers ("5.7% → 8.9%", "78.5 / 200"), a number inside
 * a word ("B2B"), small ones ("1 env var") and none ("Same day").
 */
export function StatValue({ value, className }: { value: string; className?: string }) {
  const [, prefix, num, suffix] = value.match(/^([^\dA-Za-z]*)(\d+)((?:[^\dA-Za-z]\D*)?)$/) ?? [];
  if (!num || Number(num) < 5) return <span className={className}>{value}</span>;
  return <CountUp to={Number(num)} prefix={prefix} suffix={suffix} duration={1.1} className={className} />;
}
