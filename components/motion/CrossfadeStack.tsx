"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { dur, ease } from "@/lib/tokens";

type Props<T> = {
  items: T[];
  intervalMs?: number;
  className?: string;
  render: (item: T, index: number) => React.ReactNode;
  /** Pause when hovered */
  pauseOnHover?: boolean;
};

/** Crossfades through a list of items at a fixed interval. */
export function CrossfadeStack<T>({
  items,
  intervalMs = 2400,
  className,
  render,
  pauseOnHover = false,
}: Props<T>) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % items.length), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, items.length, paused]);

  return (
    <div
      className={`relative ${className ?? ""}`}
      onMouseEnter={pauseOnHover ? () => setPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setPaused(false) : undefined}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: dur.med, ease: ease.out }}
          className="absolute inset-0"
        >
          {render(items[i], i)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
