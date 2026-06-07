"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { WordStagger } from "@/components/motion/WordStagger";
import { dur, ease } from "@/lib/tokens";

type Scene = {
  n: string;
  tag: string;
  title: string;
  /** index of word (1-based) to render in italic Fraunces pink */
  emph: number;
  body: string;
  image: string;
  alt: string;
  accent: string; // hex used for the per-scene number tint
};

const SCENES: Scene[] = [
  {
    n: "01",
    tag: "Discover",
    title: "Open. See what's near you.",
    emph: 2,
    body:
      "Your city lights up with verified spots — each one backed by real video from people who've actually been there. No guesswork.",
    image: "/images/screen-home.png",
    alt: "dscvr feed showing real videos of nearby places",
    accent: "#E500A4",
  },
  {
    n: "02",
    tag: "Save",
    title: "Collect what catches you.",
    emph: 3,
    body:
      "Tap to keep. Build private lists by mood, by night, by trip. Your taste, your map, your library.",
    image: "/images/screen-livemusic.png",
    alt: "dscvr video feed of a live music venue",
    accent: "#6D4DAD",
  },
  {
    n: "03",
    tag: "Explore",
    title: "Open the map. Read the city.",
    emph: 6,
    body:
      "Pins for every spot you've watched. Filter by vibe, by distance, by who you trust. Suddenly the city is legible.",
    image: "/images/screen-explore.png",
    alt: "dscvr explore map with nearby spots",
    accent: "#375BDD",
  },
  {
    n: "04",
    tag: "Experience",
    title: "Go. Be there. Feel it.",
    emph: 4,
    body:
      "The whole point. dscvr stays out of the way once you've decided. The story is the night you actually had, not the app you opened.",
    image: "/images/screen-create.png",
    alt: "dscvr create your video screen",
    accent: "#66B8BC",
  },
  {
    n: "05",
    tag: "Share",
    title: "Film it. Put it on the map.",
    emph: 7,
    body:
      "Found something incredible? Fifteen seconds. One tap. Help the next person discover what you just did.",
    image: "/images/screen-home.png",
    alt: "dscvr feed",
    accent: "#E500A4",
  },
];

export function HowItFlows() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const apply = () => setIsDesktop(mql.matches);
    apply();
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, []);

  return isDesktop ? <PinnedHorizontal /> : <StackedVertical />;
}

/* ──────────────────────────────────────────────
 * Desktop: 5 scenes pinned, scroll moves a horizontal track left.
 * Each scene also fades in/out as it crosses the viewport center.
 * ────────────────────────────────────────────── */
function PinnedHorizontal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Move the track from 0 to -((N-1)/N)*100% over the full pin distance.
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${((SCENES.length - 1) / SCENES.length) * 100}%`]
  );

  return (
    <section
      ref={ref}
      id="how"
      aria-label="How dscvr works"
      className="relative bg-[color:var(--color-night)]"
      style={{ height: `${SCENES.length * 100}vh` }}
    >
      {/* Intro header sits at the top, scrolls past normally before the pin engages */}
      <SectionHeader />

      {/* Pinned viewport */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Ambient brand-color motion behind the scenes — kills the "boring navy" */}
        <AmbientBg progress={scrollYProgress} />
        <motion.div
          className="relative z-10 flex h-full"
          style={{ x: trackX, width: `${SCENES.length * 100}%` }}
        >
          {SCENES.map((s, i) => (
            <SceneCell
              key={s.n}
              scene={s}
              index={i}
              progress={scrollYProgress}
              total={SCENES.length}
            />
          ))}
        </motion.div>

        {/* Quiet step indicator anchored bottom-center */}
        <StepIndicator progress={scrollYProgress} total={SCENES.length} />
      </div>
    </section>
  );
}

function SectionHeader() {
  return (
    <div className="px-6 pb-12 pt-32 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/40">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-pink)]" />
          <span>How it flows</span>
        </p>
        <WordStagger
          text="Five moves from wondering to going."
          className="font-display text-[clamp(36px,5vw,72px)] font-semibold leading-[1.02] tracking-[-0.03em]"
          emphasize={[7]}
        />
      </div>
    </div>
  );
}

type CellProps = {
  scene: Scene;
  index: number;
  progress: MotionValue<number>;
  total: number;
};

function SceneCell({ scene, index, progress, total }: CellProps) {
  // Each cell occupies a 1/total slice of the parent's scroll progress.
  // It is "active" between [(i-0.4)/N, (i+0.4)/N], peaking at i/N.
  const slice = 1 / total;
  const center = (index + 0.5) * slice;
  const enter = center - slice * 0.6;
  const leave = center + slice * 0.6;

  const opacity = useTransform(progress, [enter, center, leave], [0.2, 1, 0.2]);
  const y = useTransform(progress, [enter, center, leave], [40, 0, -40]);
  const imgY = useTransform(progress, [enter, leave], [60, -60]);
  const imgScale = useTransform(progress, [enter, leave], [1.04, 1.12]);

  return (
    <div className="flex h-full shrink-0 grow basis-0 items-center justify-center px-10 lg:px-20" style={{ width: "100%" }}>
      <div className="grid w-full max-w-[1180px] grid-cols-[1.1fr_0.9fr] items-center gap-16">
        {/* Text */}
        <motion.div style={{ opacity, y }}>
          <div className="mb-8 flex items-baseline gap-4">
            <span
              className="font-display text-[64px] font-semibold leading-none tracking-tight"
              style={{ color: scene.accent }}
            >
              {scene.n}
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-white/40">
              {scene.tag}
            </span>
          </div>
          <h3 className="mb-6 font-display text-[clamp(32px,4vw,56px)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {scene.title.split(/\s+/).map((w, idx) => {
              const isEm = idx + 1 === scene.emph;
              return (
                <span
                  key={idx}
                  className={isEm ? "font-editorial text-[color:var(--color-pink)] pr-[0.06em]" : "pr-[0.22em]"}
                >
                  {w}
                </span>
              );
            })}
          </h3>
          <p className="max-w-[44ch] text-[clamp(16px,1.2vw,18px)] leading-[1.6] text-white/55">
            {scene.body}
          </p>
        </motion.div>

        {/* Phone visual — opacity intentionally NOT bound to scroll, so the
            phone never goes translucent mid-scroll. Only text fades for focus. */}
        <motion.div className="relative flex items-center justify-center">
          {/* Ambient accent glow per scene */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 rounded-full blur-[80px]"
            style={{ background: `radial-gradient(circle, ${scene.accent}33 0%, transparent 70%)` }}
          />
          <motion.div
            style={{ y: imgY, scale: imgScale }}
            className="relative w-[280px] overflow-hidden rounded-[44px] bg-black shadow-[0_60px_120px_rgba(0,0,0,0.55)]"
          >
            <div className="aspect-[9/19.5] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={scene.image}
                alt={scene.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/** Brand-color ambient bg — drifting blobs that shift hue as scenes advance.
 *  Stays behind the pinned scenes, gives the navy section visible motion + life. */
function AmbientBg({ progress }: { progress: MotionValue<number> }) {
  // Color stops follow the SCENES accent colors so the bg pulse matches scene tone
  const pinkX = useTransform(progress, [0, 1], ["-10%", "60%"]);
  const blueX = useTransform(progress, [0, 1], ["70%", "10%"]);
  const violetY = useTransform(progress, [0, 1], ["20%", "-10%"]);
  const mintX = useTransform(progress, [0, 1], ["40%", "80%"]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Tiled brand pattern at very low opacity for texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "url(/brand/patterns/dscvr_pattern-15.svg)",
          backgroundSize: "640px auto",
          backgroundRepeat: "repeat",
        }}
      />
      {/* Pink blob */}
      <motion.div
        style={{ left: pinkX, top: "10%" }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
        className="absolute h-[55vh] w-[55vh] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(229,0,164,0.35) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </motion.div>
      {/* Blue blob */}
      <motion.div
        style={{ left: blueX, top: "55%" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
        className="absolute h-[60vh] w-[60vh] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(55,91,221,0.32) 0%, transparent 70%)",
            filter: "blur(44px)",
          }}
        />
      </motion.div>
      {/* Violet blob */}
      <motion.div
        style={{ left: "30%", top: violetY }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 12, ease: "easeInOut", repeat: Infinity }}
        className="absolute h-[40vh] w-[40vh] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(109,77,173,0.28) 0%, transparent 70%)",
            filter: "blur(36px)",
          }}
        />
      </motion.div>
      {/* Mint blob */}
      <motion.div
        style={{ left: mintX, top: "30%" }}
        animate={{ scale: [1, 1.18, 1] }}
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        className="absolute h-[45vh] w-[45vh] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(102,184,188,0.24) 0%, transparent 70%)",
            filter: "blur(36px)",
          }}
        />
      </motion.div>
    </div>
  );
}

function StepIndicator({ progress, total }: { progress: MotionValue<number>; total: number }) {
  const stepIndex = useTransform(progress, (v) => Math.min(total - 1, Math.max(0, Math.floor(v * total))));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-10 z-10 flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {Array.from({ length: total }, (_, i) => (
          <Dot key={i} i={i} active={stepIndex} />
        ))}
      </div>
      <span className="text-[11px] uppercase tracking-[0.22em] text-white/30">
        scroll to advance
      </span>
    </div>
  );
}

function Dot({ i, active }: { i: number; active: MotionValue<number> }) {
  const scale = useTransform(active, (v) => (v === i ? 1.4 : 1));
  const opacity = useTransform(active, (v) => (v === i ? 1 : 0.3));
  return (
    <motion.span
      style={{ scale, opacity }}
      className="block h-1.5 w-6 rounded-full bg-[color:var(--color-pink)]"
    />
  );
}

/* ──────────────────────────────────────────────
 * Mobile: stack scenes vertically. No pinning, each scene
 * gets its own viewport-tall slot with the same content motion.
 * ────────────────────────────────────────────── */
function StackedVertical() {
  return (
    <section
      id="how"
      aria-label="How dscvr works"
      className="relative bg-[color:var(--color-night)] px-6 pb-32 pt-32"
    >
      <div className="mx-auto max-w-[640px]">
        <p className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/40">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-pink)]" />
          <span>How it flows</span>
        </p>
        <h2 className="mb-20 font-display text-[clamp(34px,8vw,52px)] font-semibold leading-[1.02] tracking-[-0.03em]">
          Five moves from wondering to{" "}
          <span className="font-editorial text-[color:var(--color-pink)]">going.</span>
        </h2>

        <div className="space-y-28">
          {SCENES.map((s) => (
            <MobileScene key={s.n} scene={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileScene({ scene }: { scene: Scene }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: dur.med, ease: ease.out }}
      className="flex flex-col items-start gap-8"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[44px] font-semibold leading-none" style={{ color: scene.accent }}>
          {scene.n}
        </span>
        <span className="text-[11px] uppercase tracking-[0.22em] text-white/40">{scene.tag}</span>
      </div>
      <h3 className="font-display text-[clamp(26px,7vw,36px)] font-semibold leading-[1.1] tracking-[-0.03em]">
        {scene.title.split(/\s+/).map((w, idx) => {
          const isEm = idx + 1 === scene.emph;
          return (
            <span key={idx} className={isEm ? "font-editorial text-[color:var(--color-pink)] pr-[0.06em]" : "pr-[0.22em]"}>
              {w}
            </span>
          );
        })}
      </h3>
      <p className="text-[16px] leading-[1.6] text-white/55">{scene.body}</p>
      <div className="relative w-full max-w-[260px] self-center overflow-hidden rounded-[36px] border border-white/15 bg-black">
        <div className="aspect-[9/19.5] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene.image} alt={scene.alt} className="h-full w-full object-cover" loading="lazy" />
        </div>
      </div>
    </motion.article>
  );
}
