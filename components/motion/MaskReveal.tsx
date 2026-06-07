"use client";

import { motion, type Variants } from "framer-motion";
import { dur, ease } from "@/lib/tokens";

type Direction = "ltr" | "rtl" | "ttb" | "btt";

type Props = {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  /** Duration token */
  speed?: "short" | "med" | "long";
  delay?: number;
};

/** Clip-path-driven wipe-in reveal. */
export function MaskReveal({
  children,
  className,
  direction = "ltr",
  speed = "long",
  delay = 0,
}: Props) {
  const clips: Record<Direction, { hidden: string; show: string }> = {
    ltr: { hidden: "inset(0 100% 0 0)", show: "inset(0 0% 0 0)" },
    rtl: { hidden: "inset(0 0 0 100%)", show: "inset(0 0 0 0%)" },
    ttb: { hidden: "inset(100% 0 0 0)", show: "inset(0% 0 0 0)" },
    btt: { hidden: "inset(0 0 100% 0)", show: "inset(0 0 0% 0)" },
  };

  const variants: Variants = {
    hidden: { clipPath: clips[direction].hidden, opacity: 1 },
    show: {
      clipPath: clips[direction].show,
      transition: { duration: dur[speed], ease: ease.swipe, delay },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-15%" }}
    >
      {children}
    </motion.div>
  );
}
