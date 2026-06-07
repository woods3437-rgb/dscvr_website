"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  fromColor: string;
  toColor: string;
  /** Total height of the curtain section in vh, default 100 */
  heightVh?: number;
  className?: string;
};

/**
 * SectionCurtain — a transition strip between two acts that smoothly
 * morphs the background from one brand color to the next as the viewport
 * crosses it. Used to avoid hard color jumps between major sections.
 */
export function SectionCurtain({ fromColor, toColor, heightVh = 80, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bg = useTransform(scrollYProgress, [0, 1], [fromColor, toColor]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.18, 0]);

  return (
    <motion.section
      ref={ref}
      aria-hidden
      className={`relative w-full ${className ?? ""}`}
      style={{ height: `${heightVh}vh`, background: bg }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: overlayOpacity,
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, transparent 60%)",
        }}
      />
    </motion.section>
  );
}
