"use client";

import type * as React from "react";
import { motion, type Variants } from "framer-motion";
import { dur, ease, stagger } from "@/lib/tokens";

type Props = {
  text: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  /** Render specific words wrapped in <em> with brand accent. 1-based word indices. */
  emphasize?: number[];
  /** Class applied to emphasized words. Defaults to italic Fraunces in Pulse Pink. */
  emClassName?: string;
  delay?: number;
};

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: stagger.normal, delayChildren: 0.05 },
  },
};

const word: Variants = {
  hidden: { y: 36, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: dur.med, ease: ease.out },
  },
};

export function WordStagger({
  text,
  as = "h1",
  className,
  emphasize = [],
  emClassName = "font-editorial text-[color:var(--color-pink)] pr-[0.05em]",
  delay = 0,
}: Props) {
  const Tag = motion[as as keyof typeof motion] as typeof motion.h1;
  const words = text.split(/\s+/);
  const emph = new Set(emphasize);

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => {
        const isEm = emph.has(i + 1);
        return (
          <span
            key={i}
            // pb-[0.18em] gives descenders (y, g, p) room below the baseline so
            // they don't get clipped by overflow-hidden (which is needed for the
            // word-stagger slide-up animation).
            className="inline-block overflow-hidden pb-[0.18em] align-baseline"
            aria-hidden
          >
            <motion.span
              variants={word}
              className={"inline-block " + (isEm ? emClassName : "pr-[0.22em]")}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
