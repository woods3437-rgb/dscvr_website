"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 11 — Personalized Discovery
 * Royal Purple field. A radial spotlight follows the cursor on desktop,
 * revealing brighter content beneath. Mobile gets a static grid (no
 * cursor → no point in the gimmick).
 */

type Hint = { title: string; tag: string; accent: string };

const HINTS: Hint[] = [
  { title: "You like late ramen", tag: "Recommended for you", accent: "#E500A4" },
  { title: "Friday rooftops", tag: "Saved by 3 friends", accent: "#66B8BC" },
  { title: "Live jazz in Atlanta", tag: "Trending tonight", accent: "#FFFFFF" },
  // "Capitol Hill" was a Seattle ref — replaced with an in-scope v1 city.
  { title: "Hidden coffee, Minneapolis", tag: "From people you trust", accent: "#E500A4" },
  { title: "Speakeasies near you", tag: "Match: 92%", accent: "#66B8BC" },
  { title: "Live music, weekend", tag: "Upcoming", accent: "#FFFFFF" },
];

export function PersonalizedDiscovery() {
  const ref = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { stiffness: 90, damping: 22 });
  const sy = useSpring(my, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const apply = () => setIsDesktop(mql.matches);
    apply();
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isDesktop) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width) * 100);
      my.set(((e.clientY - r.top) / r.height) * 100);
    };
    const onLeave = () => {
      mx.set(50);
      my.set(50);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktop, mx, my]);

  const maskImage = useTransform([sx, sy], ([x, y]) =>
    `radial-gradient(circle 280px at ${x}% ${y}%, black 0%, black 60%, transparent 100%)`,
  );
  // Top-level hooks for the cursor halo position (rules of hooks — never call
  // useTransform inside conditional JSX).
  const haloLeft = useTransform(sx, (v: number) => `${v}%`);
  const haloTop = useTransform(sy, (v: number) => `${v}%`);

  return (
    <section
      id="personalized"
      aria-label="Personalized discovery"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#6D4DAD" /* Royal Purple */ }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <ScrollReveal>
              <p
                className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
                <span>Act 11 · Personalized</span>
              </p>
            </ScrollReveal>

            <ScrollReveal speed="long">
              <h2 className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em] text-white">
                A feed that{" "}
                <span className="font-editorial italic" style={{ color: "#66B8BC" }}>
                  learns you.
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.12} speed="med">
              <p
                className="mt-8 max-w-[44ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
                style={{ color: "rgba(255,255,255,0.78)" }}
              >
                Save five spots — dscvr already knows what kind of night you want. The
                more you save, the more you stop scrolling and start going.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22}>
              <p
                className="mt-8 text-[12px] uppercase tracking-[0.18em]"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Move your cursor over the grid →
              </p>
            </ScrollReveal>
          </div>

          {/* Spotlight grid */}
          <div
            ref={ref}
            className="relative overflow-hidden rounded-3xl border border-white/15"
            style={{ aspectRatio: "5 / 6", background: "rgba(255,255,255,0.05)" }}
          >
            {/* Base layer — muted */}
            <Grid hints={HINTS} muted />

            {/* Spotlit layer — bright, masked to cursor */}
            {isDesktop && (
              <motion.div
                aria-hidden
                className="absolute inset-0"
                style={
                  {
                    WebkitMaskImage: maskImage,
                    maskImage,
                  } as never
                }
              >
                <Grid hints={HINTS} />
              </motion.div>
            )}

            {/* Cursor halo */}
            {isDesktop && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  left: haloLeft,
                  top: haloTop,
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(229,0,164,0.10) 40%, transparent 70%)",
                  mixBlendMode: "screen",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Grid({ hints, muted = false }: { hints: Hint[]; muted?: boolean }) {
  return (
    <div className="grid h-full w-full grid-cols-2 gap-2 p-2">
      {hints.map((h) => (
        <div
          key={h.title}
          className="flex flex-col justify-between rounded-2xl p-4"
          style={{
            background: muted ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.14)",
            border: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: muted ? "rgba(255,255,255,0.35)" : h.accent }}
          >
            {h.tag}
          </span>
          <h3
            className="font-display text-[clamp(15px,1.4vw,20px)] font-semibold leading-tight"
            style={{ color: muted ? "rgba(255,255,255,0.55)" : "#FFFFFF" }}
          >
            {h.title}
          </h3>
        </div>
      ))}
    </div>
  );
}
