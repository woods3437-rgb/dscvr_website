"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  /** Easing-adjusted duration in ms */
  durationMs?: number;
  /** Format the number for display */
  format?: (n: number) => string;
  className?: string;
  /** Suffix appended after the number, e.g. "%" or "s" */
  suffix?: string;
};

/** Animates from 0 → `to` once the element enters the viewport. */
export function Counter({
  to,
  durationMs = 1100,
  format = (n) => Math.round(n).toString(),
  className,
  suffix,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / durationMs);
              const eased = 1 - Math.pow(1 - t, 3);
              setValue(eased * to);
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, durationMs]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
      {suffix}
    </span>
  );
}
