"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  /** 0 = no motion, 1 = full element-height shift over the scroll range */
  depth?: number;
  /** Optional scale at start → end */
  scaleFrom?: number;
  scaleTo?: number;
};

/**
 * ParallaxImg — translates Y based on the element's scroll progress.
 * Use sparingly; one parallax per fold keeps it tasteful.
 */
export function ParallaxImg({
  src,
  alt = "",
  className,
  depth = 0.3,
  scaleFrom = 1,
  scaleTo = 1.06,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${depth * 50}%`, `${depth * 50}%`]);
  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block h-full w-full object-cover" draggable={false} />
      </motion.div>
    </div>
  );
}
