"use client";

import { motion, type Variants } from "framer-motion";
import { dur, ease, stagger as staggerTokens } from "@/lib/tokens";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Translate distance in px. */
  y?: number;
  /** "med" (default), "short", "long" — duration token */
  speed?: "short" | "med" | "long";
  /** Stagger child delay if `as` is a container */
  stagger?: "tight" | "normal" | "loose" | "none";
  delay?: number;
  /** "once" (default): play once on enter. "every": replay on each enter. */
  trigger?: "once" | "every";
  /** Margin string for the IntersectionObserver root margin */
  margin?: string;
};

/**
 * ScrollReveal — fade-up entrance on viewport enter.
 * Children inherit the variant via the children variant if Framer sees a stagger.
 */
export function ScrollReveal({
  children,
  className,
  y = 24,
  speed = "med",
  stagger = "none",
  delay = 0,
  trigger = "once",
  margin = "-10%",
}: Props) {
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger === "none" ? 0 : staggerTokens[stagger],
        delayChildren: delay,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: dur[speed], ease: ease.out },
    },
  };

  return (
    <motion.div
      className={className}
      variants={stagger === "none" ? item : container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: trigger === "once", margin }}
    >
      {children}
    </motion.div>
  );
}
