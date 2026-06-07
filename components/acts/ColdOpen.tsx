"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease } from "@/lib/tokens";

/**
 * ACT 01 — Cold Open
 * Fullscreen black-to-content reveal. Video plate behind, two curtain panels
 * peel away as scroll begins. The wordmark snaps in at the threshold.
 *
 * The act is `min-h-[120vh]` so the curtain has scroll-room to peel before
 * we move on to Act 02 (Hero Claim).
 */
export function ColdOpen() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Curtains slide apart between 0 and 0.55 of the act's scroll life.
  const leftX = useTransform(scrollYProgress, [0, 0.55], ["0%", "-100%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.55], ["0%", "100%"]);
  // Wordmark scales down + moves into nav-ish position as curtains finish.
  const markScale = useTransform(scrollYProgress, [0, 0.4, 0.65], [1, 1, 0.4]);
  const markY = useTransform(scrollYProgress, [0, 0.4, 0.65], ["0%", "0%", "-220%"]);
  const markOpacity = useTransform(scrollYProgress, [0, 0.55, 0.7], [1, 1, 0]);
  const plateOpacity = useTransform(scrollYProgress, [0, 0.55], [0.2, 0.45]);

  return (
    <section
      ref={ref}
      aria-label="Cold open"
      className="relative h-[120vh] overflow-hidden bg-[color:var(--color-night)]"
    >
      {/* Video plate — sits behind the curtain, subtly visible as curtains separate */}
      <motion.div className="absolute inset-0" style={{ opacity: plateOpacity }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/video/poster-city.jpg"
          className="h-full w-full object-cover"
          style={{ filter: "saturate(1.1) brightness(0.6)" }}
        >
          {/* TODO: replace with hosted HLS */}
          <source src="/video/cold-open.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,45,79,0.4) 0%, rgba(13,45,79,0.0) 30%, rgba(13,45,79,0.0) 70%, rgba(13,45,79,0.85) 100%)",
          }}
        />
      </motion.div>

      {/* Curtains */}
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 z-10 h-full w-1/2 bg-[color:var(--color-night)]"
        style={{ x: leftX, transition: `transform 0s ${ease.swipe.join(",")}` }}
      />
      <motion.div
        aria-hidden
        className="absolute right-0 top-0 z-10 h-full w-1/2 bg-[color:var(--color-night)]"
        style={{ x: rightX }}
      />

      {/* Wordmark — real brand SVG */}
      <motion.div
        style={{ scale: markScale, y: markY, opacity: markOpacity }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/dscvr_Logo-09.svg"
          alt="dscvr"
          className="block"
          style={{ width: "min(72vw, 900px)", height: "auto", aspectRatio: "300 / 93" }}
        />
      </motion.div>

      {/* Tiny scroll cue */}
      <motion.div
        style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
        className="absolute inset-x-0 bottom-10 z-30 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/40"
      >
        <span>Scroll</span>
        <span className="h-8 w-px bg-white/30" />
      </motion.div>
    </section>
  );
}
