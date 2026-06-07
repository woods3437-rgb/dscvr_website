"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 08 — Recs (the AI)
 * Brand gradient field. A breathing ambient orb (CSS radial + filter, no shader)
 * tracks the mouse with a soft spring. Conversation snippets float around it,
 * staggered in. The "AI moment" without WebGL overhead.
 */

// City refs constrained to the v1 four (Atlanta, Minneapolis, NYC, San Diego).
// Previously this list referenced Brooklyn/Wythe + Capitol Hill (Seattle) +
// East Village — only NYC borough refs stay; Capitol Hill replaced with an
// Atlanta neighborhood and Wythe (Brooklyn) replaced with a generic NYC ref.
const PROMPTS = [
  { q: "Date night in Atlanta",  a: "Rooftop in Old Fourth Ward. Live jazz Tuesdays. Book the 8pm." },
  { q: "Best coffee near me",    a: "Single-origin in North Loop, Minneapolis. The pour-over flight is the move." },
  { q: "Where do locals go?",    a: "Hidden ramen in the East Village, New York. Twelve seats. No reservations. Worth the wait." },
];

export function Recs() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 22, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 60, damping: 22, mass: 0.8 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 60);
      my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 60);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  return (
    <section
      id="recs"
      aria-label="Recs — the AI"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "var(--gradient-brand)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, rgba(13,45,79,0.45) 100%)",
        }}
      />

      <div
        ref={ref}
        className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1fr]"
      >
        {/* Copy */}
        <div>
          <ScrollReveal>
            <p
              className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
              <span>Act 08 · Recs</span>
            </p>
          </ScrollReveal>

          <ScrollReveal speed="long">
            <h2 className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em] text-white">
              Ask{" "}
              <span className="font-editorial italic" style={{ color: "#0D2D4F" }}>
                anything.
              </span>{" "}
              Get the spot.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.12} speed="med">
            <p
              className="mt-8 max-w-[44ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Recs is the discovery brain inside dscvr. Personal, contextual, fast.
              It learns what you like by what you save. Then it stops asking and
              starts telling.
            </p>
          </ScrollReveal>

          {/* Prompt list */}
          <ScrollReveal stagger="normal" delay={0.18}>
            <div className="mt-10 flex flex-col gap-4">
              {PROMPTS.map((p, i) => (
                <PromptBubble key={i} q={p.q} a={p.a} index={i} />
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Orb */}
        <div className="relative aspect-square w-full max-w-[520px] place-self-center">
          {/* Outer breathing halo */}
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            className="absolute inset-0"
            style={{ x: sx, y: sy }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 40% 35%, rgba(255,255,255,0.85) 0%, rgba(229,0,164,0.6) 25%, rgba(109,77,173,0.4) 50%, rgba(55,91,221,0.0) 75%)",
                filter: "blur(8px)",
              }}
            />
          </motion.div>
          {/* Inner orb */}
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity }}
            className="absolute inset-[14%]"
            style={{ x: sx, y: sy }}
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, #ffffff 0%, #ffd9f0 18%, #E500A4 38%, #6D4DAD 65%, #375BDD 95%)",
                boxShadow:
                  "inset 0 -30px 60px rgba(13,45,79,0.45), 0 40px 120px rgba(229,0,164,0.45)",
              }}
            />
          </motion.div>

          {/* Small accent ring */}
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 36, ease: "linear", repeat: Infinity }}
            className="absolute inset-[4%]"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                border: "1px dashed rgba(255,255,255,0.35)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PromptBubble({ q, a, index }: { q: string; a: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: dur.med, ease: ease.out, delay: 0.08 * index }}
      className="flex flex-col gap-1.5 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur"
    >
      <span className="text-[12px] uppercase tracking-[0.18em]" style={{ color: "rgba(255,255,255,0.6)" }}>
        You
      </span>
      <p className="text-[15px] font-semibold text-white">{q}</p>
      <span className="mt-3 text-[12px] uppercase tracking-[0.18em]" style={{ color: "#66B8BC" }}>
        Recs
      </span>
      <p className="text-[15px]" style={{ color: "rgba(255,255,255,0.85)" }}>
        {a}
      </p>
    </motion.div>
  );
}
