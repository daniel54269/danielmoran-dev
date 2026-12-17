"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sets data-inview="true" once the element scrolls into view, so CSS animations
 * (see .viz rules in globals.css) start when the reader actually sees them.
 */
export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return (
    <div ref={ref} className={className} data-inview={seen ? "true" : "false"}>
      {children}
    </div>
  );
}
