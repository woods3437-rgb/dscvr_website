"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { WordStagger } from "@/components/motion/WordStagger";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CrossfadeStack } from "@/components/motion/CrossfadeStack";
import { Counter } from "@/components/motion/Counter";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 02 — Discover Your City
 * Pulse Pink field. Editorial typography in white. Massive city-name
 * crossfade as the centerpiece (the place is the hero). Stats row at the
 * bottom anchors with the count-up primitive.
 */

const CITIES = [
  "Atlanta",
  "Minneapolis",
  "New York",
  "San Diego",
];

export function DiscoverYourCity() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Subtle dual-axis parallax on the eyebrow + decorative glyph
  const glyphY = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  const glyphRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      ref={ref}
      id="discover"
      aria-label="Discover your city"
      data-cursor-tone="purple"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#E500A4" /* Pulse Pink */ }}
    >
      {/* Floating wordmark, slow parallax — Logo-08 (white wordmark + blue
          cursor) contrasts the Pulse Pink field. Wordmark only, no square
          icons. */}
      <motion.img
        src="/brand/dscvr_Logo-08.svg"
        alt=""
        aria-hidden
        style={{ y: glyphY, rotate: glyphRotate }}
        className="pointer-events-none absolute right-[6%] top-[10%] hidden w-[420px] opacity-[0.28] lg:block xl:right-[8%] xl:w-[480px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <ScrollReveal>
          <p
            className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
            <span>Act 02 · Discover your city</span>
          </p>
        </ScrollReveal>

        <ScrollReveal speed="long">
          <h2 className="font-display max-w-[18ch] text-[clamp(40px,7vw,104px)] font-semibold leading-[0.98] tracking-[-0.035em] text-white">
            Your city is doing something <span className="font-editorial italic" style={{ color: "#0D2D4F" }}>tonight.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15} speed="med">
          <p
            className="mt-8 max-w-[58ch] text-[clamp(17px,1.4vw,21px)] leading-[1.55]"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            From late-night Chinatown counters in New York to beachside taco stands in
            San Diego, real people are filming what their city is doing right now. dscvr
            surfaces it for you — sorted by vibe, not algorithm bait.
          </p>
        </ScrollReveal>

        {/* The hero moment: a single massive city name, crossfading. Font scale
            tuned so the longest name ("Minneapolis") always fits
            on a single line — the absolutely-positioned children of CrossfadeStack
            can't push the tally below them, so we have to prevent wrap. */}
        <div className="mt-16 lg:mt-24">
          <ScrollReveal delay={0.25}>
            <div className="relative h-[clamp(80px,12vw,200px)]">
              <CrossfadeStack
                items={CITIES}
                intervalMs={2400}
                className="h-full"
                render={(city) => (
                  <div className="flex h-full items-center">
                    <span
                      className="font-display block w-full whitespace-nowrap text-[clamp(44px,11vw,180px)] font-semibold leading-[0.92] tracking-[-0.05em] text-white"
                      style={{ textShadow: "0 8px 40px rgba(13,45,79,0.18)" }}
                    >
                      {city}.
                    </span>
                  </div>
                )}
              />
            </div>
            {/* Tally — separate row, never overlaps the city name */}
            <p
              className="mt-6 text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              + {CITIES.length} cities in the v1 plan
            </p>
          </ScrollReveal>
        </div>

        {/* Stats strip — strictly product-spec facts. No adoption or monetization
            claims; everything here is true on day-zero regardless of launch state. */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/20 pt-12 md:grid-cols-3 lg:mt-24">
          <Stat
            num={
              <span className="font-display text-[clamp(48px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] text-white">
                2026
              </span>
            }
            label="Target launch year"
          />
          <Stat
            num={
              <Counter
                to={CITIES.length}
                suffix=""
                className="font-display text-[clamp(48px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] text-white"
              />
            }
            label="Cities mapped for v1"
          />
          <Stat
            num={
              <span className="font-display text-[clamp(48px,5vw,76px)] font-semibold leading-none tracking-[-0.04em] text-white">
                9:16
              </span>
            }
            label="Vertical, full-screen"
          />
        </div>

        {/* Subtle bottom line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: dur.long, ease: ease.out, delay: 0.25 }}
          className="mt-16 text-[13px]"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          v1 cities, in plan: Atlanta, Minneapolis, New York, San Diego.
        </motion.p>
      </div>
    </section>
  );
}

function Stat({ num, label }: { num: React.ReactNode; label: string }) {
  return (
    <ScrollReveal>
      <div className="flex flex-col gap-3">
        {num}
        <span
          className="text-[12px] uppercase tracking-[0.18em]"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          {label}
        </span>
      </div>
    </ScrollReveal>
  );
}
