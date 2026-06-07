"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ease } from "@/lib/tokens";

/**
 * PhoneLogoLoader — cinematic brand-reveal sequence inside the phone screen.
 *
 * Stage machine:
 *   boot      → black/dark with a faint brand pulse                  (1.4s)
 *   reveal    → first beat fades in slowly                            (1.4s)
 *   pause     → holds                                                  (0.6s)
 *   evolution → 8 beats accelerating, each (bg + logo) contrasted     (~5.6s)
 *   lockup    → settles on gradient bg + white wordmark                (1.1s)
 *   idle      → infinite subtle breathing + slow gradient drift
 *
 * Each beat is a (background, foreground-logo) pair chosen so the logo
 * always pops off the background. Real brand pattern PNGs are used.
 *
 * All GPU transforms/opacity. Reduced-motion safe.
 */

type Stage = "boot" | "reveal" | "pause" | "evolution" | "lockup" | "idle";

const TIMINGS: Record<Stage, number> = {
  boot: 1200,
  reveal: 1200,
  pause: 500,
  evolution: 7200, // 16 beats @ ~450ms avg — fast rapid-fire showcase
  lockup: 1200,
  idle: 0,
};

const SEQ: Stage[] = ["boot", "reveal", "pause", "evolution", "lockup", "idle"];

/* ── Beats ──────────────────────────────────────────────────
 * bg.type:
 *   "solid"   – flat brand color
 *   "pattern" – tiled brand pattern PNG
 *   "gradient"– the signature pink → violet → blue gradient
 * fg.src points to a brand logo SVG. Choose so it contrasts the bg.
 * ────────────────────────────────────────────────────────── */

type Beat = {
  bg:
    | { type: "solid"; color: string }
    | { type: "pattern"; src: string; tint?: string }
    | { type: "gradient" };
  fg: { src: string; scale: number; rotate?: number };
};

// Only WORDMARK logos here — no square app icons. The wordmark variants we
// have available, with their cursor colors:
//   Logo-08 → white wordmark + BLUE cursor   (#375BDD)
//   Logo-09 → white wordmark + PINK cursor   (#E500A4)
//   Logo-10 → blue  wordmark + PINK cursor   (mixed-color variant)
// Each beat pairs a wordmark with a background that contrasts BOTH the
// letters AND the cursor — no camouflage.
const WORDMARK = {
  bluCursor:  "/brand/png/dscvr_Logo-08.png", // white text · blue cursor
  pinkCursor: "/brand/png/dscvr_Logo-09.png", // white text · pink cursor
  duo:        "/brand/png/dscvr_Logo-10.png", // blue text · pink cursor
} as const;

const BEATS: Beat[] = [
  // Rapid-fire showcase. Order chosen so adjacent beats jump in color for energy.
  { bg: { type: "pattern", src: "/brand/patterns/dscvr_pattern-01.png" }, fg: { src: WORDMARK.pinkCursor, scale: 0.88 } },                  // pink-cursor pattern bg · white wordmark + pink cursor
  { bg: { type: "solid", color: "#E500A4" },                              fg: { src: WORDMARK.bluCursor,  scale: 0.92, rotate: -6 } },     // pink bg · white wordmark + blue cursor (cursor pops)
  { bg: { type: "gradient" },                                              fg: { src: WORDMARK.pinkCursor, scale: 0.88 } },                  // brand gradient · white wordmark + pink cursor
  { bg: { type: "solid", color: "#FFFFFF" },                              fg: { src: WORDMARK.duo,        scale: 0.85 } },                  // white bg · blue wordmark + pink cursor
  { bg: { type: "solid", color: "#375BDD" },                              fg: { src: WORDMARK.pinkCursor, scale: 0.92, rotate: 6 } },      // blue bg · white wordmark + pink cursor
  { bg: { type: "pattern", src: "/brand/patterns/dscvr_pattern-32.png" }, fg: { src: WORDMARK.duo,        scale: 0.85 } },                  // pink topo on white · blue wordmark + pink cursor
  { bg: { type: "solid", color: "#6D4DAD" },                              fg: { src: WORDMARK.pinkCursor, scale: 0.92 } },                  // violet bg · white wordmark + pink cursor
  { bg: { type: "solid", color: "#66B8BC" },                              fg: { src: WORDMARK.duo,        scale: 0.85 } },                  // mint bg · blue wordmark + pink cursor
  { bg: { type: "pattern", src: "/brand/patterns/dscvr_pattern-35.png" }, fg: { src: WORDMARK.bluCursor,  scale: 0.88 } },                  // violet topo on white · white wordmark + blue cursor
  { bg: { type: "solid", color: "#E500A4" },                              fg: { src: WORDMARK.bluCursor,  scale: 0.92, rotate: -4 } },     // pink bg again · white wordmark + blue cursor
  { bg: { type: "solid", color: "#FFFFFF" },                              fg: { src: WORDMARK.duo,        scale: 0.85 } },                  // white · blue wordmark + pink cursor
  { bg: { type: "solid", color: "#375BDD" },                              fg: { src: WORDMARK.pinkCursor, scale: 0.92 } },                  // blue · white wordmark + pink cursor
  { bg: { type: "gradient" },                                              fg: { src: WORDMARK.duo,        scale: 0.85 } },                  // gradient · blue wordmark + pink cursor
  { bg: { type: "solid", color: "#0D2D4F" },                              fg: { src: WORDMARK.pinkCursor, scale: 0.92 } },                  // navy · white wordmark + pink cursor
  { bg: { type: "solid", color: "#66B8BC" },                              fg: { src: WORDMARK.bluCursor,  scale: 0.92, rotate: 4 } },      // mint · white wordmark + blue cursor
  { bg: { type: "gradient" },                                              fg: { src: WORDMARK.pinkCursor, scale: 0.95 } },                  // final pre-lockup pop · brand gradient + pink-cursor wordmark
];

// Fast accelerating cadence — each beat ~450ms avg, sum ~7200ms
const BEAT_LENGTHS = [550, 520, 500, 480, 460, 440, 430, 420, 420, 420, 420, 420, 420, 420, 420, 420];

export function PhoneLogoLoader() {
  const [stage, setStage] = useState<Stage>("boot");

  useEffect(() => {
    if (stage === "idle") return;
    const idx = SEQ.indexOf(stage);
    if (idx < 0 || idx >= SEQ.length - 1) return;
    const t = window.setTimeout(() => setStage(SEQ[idx + 1]), TIMINGS[stage]);
    return () => window.clearTimeout(t);
  }, [stage]);

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: "#000000" }}
    >
      <LightSweep stage={stage} />
      <Grain />

      <AnimatePresence mode="wait">
        {stage === "boot" && <BootPulse key="boot" />}
        {(stage === "reveal" || stage === "pause") && (
          <RevealBeat key="reveal" beat={BEATS[0]} />
        )}
        {stage === "evolution" && <Evolution key="evo" />}
        {(stage === "lockup" || stage === "idle") && (
          <Lockup key="lockup" stage={stage} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function BootPulse() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="relative h-3 w-3 rounded-full bg-[color:var(--color-pink)]">
        <motion.span
          animate={{ scale: [1, 5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-[color:var(--color-pink)]"
        />
      </div>
    </motion.div>
  );
}

function RevealBeat({ beat }: { beat: Beat }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: ease.out }}
      className="absolute inset-0"
    >
      <BeatBg beat={beat} initialScale={1.05} />
      <BeatFg beat={beat} initialBlur />
    </motion.div>
  );
}

function Evolution() {
  const [i, setI] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let elapsed = 0;
    const tick = (n: number) => {
      if (cancelled) return;
      const len = BEAT_LENGTHS[n % BEAT_LENGTHS.length];
      elapsed += len;
      window.setTimeout(() => {
        if (cancelled) return;
        setI(n + 1);
        if (elapsed < TIMINGS.evolution) tick(n + 1);
      }, len);
    };
    tick(0);
    return () => { cancelled = true; };
  }, []);

  const beat = BEATS[i % BEATS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0"
    >
      {/* Crossfade beats — no "wait" so fast beats overlap cleanly */}
      <AnimatePresence>
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.28, ease: ease.out }}
          className="absolute inset-0"
        >
          <BeatBg beat={beat} />
          <BeatFg beat={beat} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

/* Idle: rapid fun cycle through brand patterns, gradients, and solids.
   The settled wordmark stays anchored. Backgrounds flip every ~700ms with a
   short snappy crossfade — the screen feels alive, not "stuck on a logo." */
const IDLE_BGS: Beat["bg"][] = [
  { type: "gradient" },
  { type: "pattern", src: "/brand/patterns/dscvr_pattern-01.png" },
  { type: "solid", color: "#E500A4" },
  { type: "pattern", src: "/brand/patterns/dscvr_pattern-32.png" },
  { type: "solid", color: "#375BDD" },
  { type: "pattern", src: "/brand/patterns/dscvr_pattern-35.png" },
  { type: "solid", color: "#6D4DAD" },
  { type: "pattern", src: "/brand/patterns/dscvr_pattern-21.svg" },
  { type: "solid", color: "#66B8BC" },
  { type: "gradient" },
  { type: "solid", color: "#E500A4" },
  { type: "pattern", src: "/brand/patterns/dscvr_pattern-15.svg" },
];

const IDLE_BEAT_MS = 700;

function Lockup({ stage }: { stage: Stage }) {
  const idle = stage === "idle";
  const [bgIdx, setBgIdx] = useState(0);

  useEffect(() => {
    if (!idle) return;
    const id = window.setInterval(() => setBgIdx((i) => (i + 1) % IDLE_BGS.length), IDLE_BEAT_MS);
    return () => window.clearInterval(id);
  }, [idle]);

  const bg: Beat["bg"] = idle ? IDLE_BGS[bgIdx] : { type: "gradient" };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0"
    >
      {/* Rapid crossfade background — snappy, fun cadence */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${bg.type}-${bg.type === "pattern" ? bg.src : bg.type === "solid" ? bg.color : "g"}-${bgIdx}`}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: ease.out }}
          className="absolute inset-0"
          style={
            bg.type === "solid"
              ? { background: bg.color }
              : bg.type === "gradient"
              ? { background: "var(--gradient-brand)" }
              : {
                  backgroundImage: `url(${bg.src})`,
                  // Phone screen is ~280-360px wide on desktop; tile to ~90px
                  // so patterns read as fine repeating texture rather than a
                  // single huge fragment. Mobile auto-scales smaller via the
                  // viewport-relative phone width.
                  backgroundSize: "90px auto",
                  backgroundRepeat: "repeat",
                  backgroundPosition: "center",
                }
          }
        />
      </AnimatePresence>

      {/* Soft vignette so the wordmark always pops */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* The settled wordmark — breathes subtly in idle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
        animate={{
          opacity: 1,
          scale: idle ? [1, 1.03, 1] : 1,
          filter: "blur(0px)",
        }}
        transition={
          idle
            ? {
                scale: { duration: 4.2, ease: "easeInOut", repeat: Infinity },
                opacity: { duration: 0.7 },
                filter: { duration: 0.7 },
              }
            : { duration: 0.9, ease: ease.out }
        }
        className="relative flex h-full w-full items-center justify-center p-[14%]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/dscvr_Logo-09.svg"
          alt="dscvr"
          className="block h-auto w-full max-w-[82%]"
          draggable={false}
          style={{ filter: "drop-shadow(0 8px 28px rgba(0,0,0,0.45))" }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function BeatBg({ beat, initialScale }: { beat: Beat; initialScale?: number }) {
  if (beat.bg.type === "solid") {
    return <div className="absolute inset-0" style={{ background: beat.bg.color }} />;
  }
  if (beat.bg.type === "gradient") {
    return (
      <div className="absolute inset-0" style={{ background: "var(--gradient-brand)" }} />
    );
  }
  // pattern
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ scale: initialScale ?? 1.05 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5, ease: ease.out }}
      style={{
        backgroundImage: `url(${beat.bg.src})`,
        // Phone screen is ~280-360px wide on desktop. Tile at ~90px so the
        // pattern reads as a fine repeating brand texture, not as ONE giant
        // fragment of art. Was "auto 130%" which scaled the pattern to ~360px
        // tall — fragments dominated and the wordmark fought for legibility.
        backgroundSize: "90px auto",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
      }}
    />
  );
}

function BeatFg({ beat, initialBlur }: { beat: Beat; initialBlur?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[12%]">
      <motion.img
        // eslint-disable-next-line @next/next/no-img-element
        src={beat.fg.src}
        alt=""
        aria-hidden
        draggable={false}
        initial={{
          opacity: 0,
          scale: beat.fg.scale * 0.86,
          rotate: (beat.fg.rotate ?? 0) - 10,
          filter: initialBlur ? "blur(10px)" : "blur(4px)",
        }}
        animate={{
          opacity: 1,
          scale: beat.fg.scale,
          rotate: beat.fg.rotate ?? 0,
          filter: "blur(0px)",
        }}
        exit={{
          opacity: 0,
          scale: beat.fg.scale * 1.12,
          rotate: (beat.fg.rotate ?? 0) + 14,
          filter: "blur(6px)",
        }}
        transition={{ duration: 0.32, ease: ease.out }}
        className="h-full w-full object-contain"
        style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.28))" }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function LightSweep({ stage }: { stage: Stage }) {
  const visible = stage === "evolution" || stage === "lockup";
  return (
    <motion.div
      aria-hidden
      animate={{ opacity: visible ? 0.5 : 0 }}
      transition={{ duration: 0.4 }}
      className="pointer-events-none absolute inset-0 z-[5]"
      style={{
        background:
          "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.10) 50%, transparent 70%)",
        mixBlendMode: "overlay",
      }}
    />
  );
}

function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[6] opacity-[0.05]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "180px",
        mixBlendMode: "overlay",
      }}
    />
  );
}
