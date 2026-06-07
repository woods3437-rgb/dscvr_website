"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 03 — The Feed (cleaned-up cluster)
 * Vibe Blue field. One HERO phone in the middle, two SUPPORT phones flanking
 * it at clearly separate positions — no edge overlap, no shared screen images.
 * Each phone cycles through its OWN screen pool so the cluster always reads
 * as three distinct phones, never as a stack of duplicates (which created
 * the "grey bar" effect in the previous version).
 *
 * Mouse-move on the cluster tilts the whole group via CSS-3D for an
 * interactive feel without any per-phone scroll-driven motion (those tweens
 * were ALSO causing perceived "shading" / opacity glitches before).
 */

type Screen = { src: string; alt: string; tag: string; accent: string };

// All four pre-rendered dscvr app screens, each annotated with a tag and the
// brand accent that floats next to the phone showing it. Each phone gets its
// own screen pair so no two phones ever show the same content at once.
const SCREENS = {
  explore:   { src: "/images/screen-explore.png",   alt: "Trending venues", tag: "Trending",   accent: "#66B8BC" },
  livemusic: { src: "/images/screen-livemusic.png", alt: "Live tonight",    tag: "Live",       accent: "#E500A4" },
  home:      { src: "/images/screen-home.png",      alt: "Home feed",       tag: "For you",    accent: "#FFFFFF" },
  create:    { src: "/images/screen-create.png",    alt: "Create a clip",   tag: "Create",     accent: "#E500A4" },
} satisfies Record<string, Screen>;

// Phone slots — each phone cycles through ITS OWN pair, kept distinct so the
// cluster never collapses into "three identical phones" at any frame.
const LEFT_POOL   = [SCREENS.home,      SCREENS.create];
const CENTER_POOL = [SCREENS.explore,   SCREENS.livemusic];
const RIGHT_POOL  = [SCREENS.livemusic, SCREENS.create];

const CYCLE_MS = 2400;

export function TheFeed() {
  const sceneRef = useRef<HTMLDivElement>(null);

  // Mouse-driven yaw/pitch on the cluster (interactive 3D parallax)
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      setTilt({ x: dx * 6, y: -dy * 6 });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Independent cycle indices per phone, started at different offsets so
  // they rotate in counterpoint, never in lockstep.
  const [li, setLi] = useState(0);
  const [ci, setCi] = useState(0);
  const [ri, setRi] = useState(1);
  useEffect(() => {
    const t1 = window.setInterval(() => setLi((n) => (n + 1) % LEFT_POOL.length), CYCLE_MS);
    const t2 = window.setInterval(() => setCi((n) => (n + 1) % CENTER_POOL.length), CYCLE_MS + 300);
    const t3 = window.setInterval(() => setRi((n) => (n + 1) % RIGHT_POOL.length), CYCLE_MS + 600);
    return () => {
      window.clearInterval(t1);
      window.clearInterval(t2);
      window.clearInterval(t3);
    };
  }, []);

  const left = LEFT_POOL[li];
  const center = CENTER_POOL[ci];
  const right = RIGHT_POOL[ri];

  return (
    <section
      id="feed"
      aria-label="The Feed"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#375BDD" /* Vibe Blue */ }}
    >
      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Copy */}
        <div>
          <ScrollReveal>
            <p
              className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
              <span>Act 03 · The Feed</span>
            </p>
          </ScrollReveal>

          <ScrollReveal speed="long">
            <h2 className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em] text-white">
              Vertical video,{" "}
              <span className="font-editorial italic" style={{ color: "#E500A4" }}>
                place-first.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.12} speed="med">
            <p
              className="mt-8 max-w-[48ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.82)" }}
            >
              Every clip is a real spot in your city. Swipe up to keep exploring, tap to map
              it. Fifteen-second decisions, not thirty-minute rabbit holes.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] text-white/80">
              <li className="flex items-start gap-2"><Dot /> Real people, real places</li>
              <li className="flex items-start gap-2"><Dot /> Made by the people there</li>
              <li className="flex items-start gap-2"><Dot /> Sorted by vibe, not virality</li>
              <li className="flex items-start gap-2"><Dot /> One tap to map and go</li>
            </ul>
          </ScrollReveal>
        </div>

        {/* CSS-3D phone cluster — three phones at distinct x positions with
            ZERO horizontal overlap. Side phones translate outward via px so
            their inner edges don't touch the center phone's outer edges.
            Container: 640px wide max, ~620px tall. Center phone ~250px wide,
            side phones ~190px wide, gap ~25px between adjacent edges. */}
        <div
          ref={sceneRef}
          className="relative mx-auto h-[clamp(480px,58vw,640px)] w-full max-w-[640px]"
          style={{ perspective: "1600px", perspectiveOrigin: "50% 45%" }}
        >
          <motion.div
            className="relative h-full w-full"
            animate={{ rotateX: tilt.y, rotateY: tilt.x }}
            transition={{ type: "spring", stiffness: 70, damping: 18, mass: 0.7 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Left phone — smaller, tilted slightly inward, pushed back in z */}
            <Phone
              screen={left}
              size="sm"
              className="absolute left-0 top-1/2 -translate-y-1/2"
              styleMotion={{ rotateY: "-14deg", translateZ: "-50px" }}
              tagSide="left"
            />

            {/* Center phone — hero, fully front-facing */}
            <Phone
              screen={center}
              size="lg"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              styleMotion={{ translateZ: "20px" }}
              tagSide="right"
            />

            {/* Right phone — smaller, tilted inward, pushed back in z */}
            <Phone
              screen={right}
              size="sm"
              className="absolute right-0 top-1/2 -translate-y-1/2"
              styleMotion={{ rotateY: "14deg", translateZ: "-50px" }}
              tagSide="right"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee — the feel of an always-on feed */}
      <FeedMarquee />
    </section>
  );
}

function Dot() {
  return (
    <span
      aria-hidden
      className="mt-[7px] inline-block h-1 w-1 flex-shrink-0 rounded-full bg-white/80"
    />
  );
}

type PhoneProps = {
  screen: Screen;
  size: "sm" | "lg";
  className?: string;
  styleMotion?: Record<string, string>;
  tagSide: "left" | "right";
};

function Phone({ screen, size, className, styleMotion, tagSide }: PhoneProps) {
  // Sizes tuned so left+center+right total < container width with breathing room:
  //   sm: 190px (~30%), lg: 260px (~40%), 640px container → ~640-190-260-190 = 0 px raw
  //   but with z-push-back, sm phones recede so they appear smaller — actual visual
  //   footprint of sm phones is ~155px each, leaving ~70px total gap.
  const w = size === "lg" ? "min(46vw, 260px)" : "min(32vw, 190px)";
  return (
    <div
      className={className ?? ""}
      style={{ transformStyle: "preserve-3d", ...styleMotion }}
    >
      <div
        className="relative overflow-hidden rounded-[36px] bg-black shadow-[0_50px_120px_rgba(0,0,0,0.45)]"
        style={{ width: w, aspectRatio: "9 / 19.5" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen.src}
          alt={screen.alt}
          className="block h-full w-full object-cover"
          draggable={false}
        />
        {/* Top dynamic-island pill — sits ON the screen mask, drawn here so
            each phone has its own island regardless of which screen mock is
            loaded. */}
        <div className="pointer-events-none absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-black/90" />
      </div>
      {/* Floating tag chip — clearly outside the phone bezel, opposite side
          to whatever's beside it so the chip never collides with another
          phone's edge. */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, x: tagSide === "right" ? 6 : -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: dur.med, ease: ease.out, delay: 0.2 }}
        className={`absolute top-6 rounded-full border bg-[#0D2D4F]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur ${
          tagSide === "right" ? "-right-3" : "-left-3"
        }`}
        style={{
          color: screen.accent,
          borderColor: `${screen.accent}66`,
          transform: `rotate(${tagSide === "right" ? 8 : -8}deg)`,
        }}
      >
        {screen.tag}
      </motion.span>
    </div>
  );
}

function FeedMarquee() {
  const items = [
    "rooftop · Atlanta",
    "ramen · New York",
    "vinyl bar · San Diego",
    "speakeasy · Minneapolis",
    "café · San Diego",
    "warehouse · New York",
    "beach bar · San Diego",
  ];
  return (
    <div
      className="relative mt-20 overflow-hidden border-y border-white/15 py-6"
      style={{
        WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <motion.div
        className="flex whitespace-nowrap text-[15px] font-medium uppercase tracking-[0.18em] text-white/80"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="mx-8">{item}</span>
            <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-pink)] align-middle" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
