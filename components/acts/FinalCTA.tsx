"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { WaitlistForm } from "@/components/primitives/WaitlistForm";
import { WordStagger } from "@/components/motion/WordStagger";
import { dur, ease } from "@/lib/tokens";

const CITIES = [
  "Atlanta", "Minneapolis", "New York", "San Diego",
];

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.4]);

  return (
    <section
      ref={ref}
      id="join"
      aria-label="Join the waitlist"
      className="relative isolate overflow-hidden bg-[color:var(--color-deep)] px-6 pb-40 pt-48 lg:px-10"
    >
      {/* Ambient brand glow */}
      <motion.div
        aria-hidden
        style={{ y: glowY, opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <div
          className="h-full w-full"
          style={{ background: "radial-gradient(circle, rgba(229,0,164,0.22) 0%, rgba(109,77,173,0.10) 40%, rgba(13,45,79,0) 70%)" }}
        />
      </motion.div>

      {/* Centered editorial composition */}
      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: dur.med, ease: ease.out }}
          className="mb-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/40"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-pink)]" />
          <span>Be the first</span>
        </motion.div>

        <WordStagger
          text="Your next favorite place is waiting."
          className="font-display text-[clamp(44px,7.5vw,112px)] font-semibold leading-[0.98] tracking-[-0.035em]"
          emphasize={[6]} /* "waiting." italic + pink */
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: dur.med, ease: ease.out, delay: 0.4 }}
          className="mt-10 max-w-[52ch] text-[clamp(17px,1.4vw,21px)] leading-[1.55] text-white/65"
        >
          Join the waitlist. We&apos;ll let you know the moment dscvr lands on your phone.
          No spam, no fluff — just an invitation to discover.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: dur.med, ease: ease.out, delay: 0.65 }}
          className="mt-12 flex w-full justify-center"
        >
          <WaitlistForm variant="editorial" source="landing-finalcta" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: dur.long, ease: ease.out, delay: 0.95 }}
          className="mt-6 text-[12px] text-white/35"
        >
          iOS first · Launching 2026
        </motion.p>
      </div>

      {/* City ticker — sits below the centered composition, very quiet */}
      <div
        className="relative z-10 mt-32 overflow-hidden"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
        aria-hidden
      >
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        >
          {[...CITIES, ...CITIES].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="font-display text-[clamp(28px,4vw,56px)] font-medium tracking-tight text-white/15"
            >
              {c}
              <span className="ml-8 inline-block h-2 w-2 rounded-full bg-[color:var(--color-pink)]/60 align-middle" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
