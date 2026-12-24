"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

export type CountUpProps = {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  format?: "number" | "compact"; // compact uses k/M suffix when applicable
  className?: string;
};

function fmt(n: number, decimals: number, format: "number" | "compact") {
  if (format === "compact" && Math.abs(n) >= 1000) {
    if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(decimals || 1) + "M";
    return (n / 1000).toFixed(decimals || 0) + "K";
  }
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function CountUp({
  to,
  from = 0,
  duration = 1.2,
  prefix = "",
  suffix = "",
  decimals = 0,
  format = "number",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  // Starts on the real number: search engines, link previews, printouts and slow phones must never read 0.
  const [display, setDisplay] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let controls: ReturnType<typeof animate> | undefined;
    let first = true;
    const io = new IntersectionObserver(([e]) => {
      const onScreenAtLoad = first && e?.isIntersecting;
      first = false;
      if (!e?.isIntersecting) return;
      io.disconnect();
      if (onScreenAtLoad) return; // someone is already reading it: leave it alone
      controls = animate(from, to, {
        duration,
        ease: [0.23, 1, 0.32, 1],
        onUpdate: (v) => setDisplay(v),
      });
    });
    io.observe(el);
    return () => {
      io.disconnect();
      controls?.stop();
    };
  }, [from, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {fmt(display, decimals, format)}
      {suffix}
    </span>
  );
}
