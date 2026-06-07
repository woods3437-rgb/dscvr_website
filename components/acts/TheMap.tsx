"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ActLabel } from "@/components/primitives/ActLabel";
import { dur, ease, stagger } from "@/lib/tokens";

/**
 * Act 04 — The Map
 * Night Drive bg. Stylized abstract map with pins dropping in choreographed
 * order. Each pin is a dscvr cursor mark in pink — the brand IS the pin.
 */

type Pin = { x: number; y: number; label: string; tone: "pink" | "blue" | "mint" };

// Pin coordinates calibrated to the actual US outline drawn inside
// /brand/us-outline.png. The outline's bbox occupies x: 11.8–88.2%,
// y: 7.0–92.3% of the image (PIL-measured). Each pin's (city_pct_west_east,
// city_pct_north_south) in outline-space is mapped into container coords:
//   container_x = 11.8 + (city_x_pct/100) * 76.4
//   container_y = 7.0  + (city_y_pct/100) * 85.2
const PINS: Pin[] = [
  // x: % of container | y: % of container | refined visually against the
  // rendered outline so each pin sits clearly INSIDE the US landmass, not
  // riding the border line.
  // Coords retuned to land each pin inside the actual US landmass on the brand
  // outline (PIL-bbox: x 11.8-88.2%, y 7.0-92.3%). Atlanta nudged up so it
  // sits above the Florida peninsula (was creeping toward the GA/FL border).
  // San Diego nudged right + down — at x=14.5 it was kissing the Pacific
  // coast; SoCal is just inside the left edge of the outline at ~17%.
  // Coordinates derived from real lat/lon projected onto the visible outline bbox.
  // US bounding box: West 124.7°W, East 66.9°W, North 49.4°N, South 24.5°N.
  // Outline visible bbox in container: x 12–86%, y 15–85%.
  // Formula: container_x = 12 + (city_x_pct * 0.74), container_y = 15 + (city_y_pct * 0.70).
  //   Minneapolis (45.0°N, 93.3°W) → 54.4% W-E, 17.8% N-S → (52.3, 27.5)
  //   New York    (40.7°N, 74.0°W) → 87.7% W-E, 34.9% N-S → (77.0, 39.4)
  //   Atlanta     (33.7°N, 84.4°W) → 69.7% W-E, 62.9% N-S → (63.6, 59.0)
  //   San Diego   (32.7°N,117.2°W) → 13.0% W-E, 67.0% N-S → (21.6, 61.9)
  { x: 52.3, y: 27.5, label: "Minneapolis", tone: "blue" },
  { x: 77.0, y: 39.4, label: "New York",    tone: "pink" },
  { x: 63.6, y: 59.0, label: "Atlanta",     tone: "pink" },
  { x: 21.6, y: 61.9, label: "San Diego",   tone: "mint" },
];

const TONE: Record<Pin["tone"], string> = {
  pink: "#E500A4",
  blue: "#375BDD",
  mint: "#66B8BC",
};

export function TheMap() {
  return (
    <section
      id="map"
      aria-label="The Map"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#0D2D4F" /* Night Drive */ }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "url(/brand/patterns/dscvr_pattern-15.svg)",
          backgroundSize: "560px auto",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Copy */}
        <div>
          <ScrollReveal>
            <div className="mb-8">
              <ActLabel number="04" title="The Map" color="rgba(255,255,255,0.6)" />
            </div>
          </ScrollReveal>

          <ScrollReveal speed="long">
            <h2 className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em] text-white">
              Pin every spot,{" "}
              <span className="font-editorial italic" style={{ color: "#66B8BC" }}>
                read the city.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.12} speed="med">
            <p
              className="font-switzer mt-8 max-w-[44ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              The feed surfaces it. The map makes it legible. Filter by vibe, distance,
              who you trust. Every pin is a real place someone filmed.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {(["nightlife", "food", "coffee", "live music", "trails", "hidden"] as const).map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 px-3 py-1.5 text-[12px] font-medium"
                    style={{ color: "rgba(255,255,255,0.75)" }}
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Map */}
        <ScrollReveal delay={0.15}>
          <div
            className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10"
            style={{ background: "linear-gradient(135deg, #0a2440 0%, #112f54 100%)" }}
          >
            <MapSurface />
            {/* Pins layered on top */}
            <div className="absolute inset-0">
              {PINS.map((p, i) => (
                <Pin key={p.label} pin={p} delay={0.25 + i * 0.09} />
              ))}
            </div>

            {/* Floating chips bottom-left — out of the way of pins. NE/NYC pin
                is in the upper-right; pins also fill the Southeast (Atlanta)
                and Southwest (San Diego), so bottom-left below the outline
                is the only chip-safe zone. */}
            <div className="absolute bottom-4 left-4 flex flex-col items-start gap-2">
              <Chip>Sample v1 view</Chip>
              <Chip tone="pink">Coming soon</Chip>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function MapSurface() {
  // Brand US outline — a transparent PNG generated via nano-banana, then
  // chroma-keyed (green→alpha) and saved as /brand/us-outline.png. The line
  // follows the actual continental coastline (incl. Great Lakes, Florida
  // peninsula, Gulf coast) with a Pulse Pink → Royal Purple gradient stroke.
  // Pin positions are measured visually against this image's coordinate space.
  return (
    <div className="absolute inset-0">
      {/* Faint atmospheric grid (matches the rest of the night-drive surface) */}
      <svg
        viewBox="0 0 960 540"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <g stroke="rgba(255,255,255,0.04)" strokeWidth="0.6">
          {Array.from({ length: 17 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 60} y1={0} x2={i * 60} y2={540} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 60} x2={960} y2={i * 60} />
          ))}
        </g>
        {/* Pink glow over the central US */}
        <defs>
          <radialGradient id="usGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#E500A4" stopOpacity="0.14" />
            <stop offset="65%" stopColor="#E500A4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="540" fill="url(#usGlow)" />
      </svg>

      {/* The brand US outline — drop-shadow lifts the line off the dark backdrop
          without painting a fill. Slightly inset so the outline doesn't kiss
          the edges of the card. */}
      <Image
        src="/brand/us-outline.png"
        alt=""
        aria-hidden
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 720px"
        className="object-contain object-center select-none"
        style={{
          filter: "drop-shadow(0 0 24px rgba(229,0,164,0.35))",
        }}
        draggable={false}
        priority={false}
      />
    </div>
  );
}

function Pin({ pin, delay }: { pin: Pin; delay: number }) {
  const c = TONE[pin.tone];
  // The outer div has the DOT as its only inline child, so translate(-50%, -50%)
  // centers the dot itself at (pin.x, pin.y). The label is absolutely
  // positioned BELOW the dot via `top-full` and does NOT affect the dot's
  // anchor — fixes the previous bug where the flex-column was centered at
  // (x, y), making the dot appear well above the intended city.
  return (
    <motion.div
      initial={{ opacity: 0, y: -28, scale: 0.6 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{
        duration: dur.med,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        delay,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
    >
      <div className="relative">
        {/* Pulsing halo — anchored to the dot's center */}
        <motion.span
          aria-hidden
          animate={{ scale: [1, 2.4, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity, delay }}
          className="absolute -inset-1 rounded-full"
          style={{ background: c, opacity: 0.5, filter: "blur(8px)" }}
        />
        {/* Pin dot — sits exactly at (pin.x, pin.y) */}
        <span
          className="relative block h-3 w-3 rounded-full ring-2 ring-[#0a2440]"
          style={{ background: c, boxShadow: `0 0 14px ${c}` }}
        />
        {/* Label — absolute below the dot, doesn't shift the dot's anchor */}
        <span
          className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border bg-[#0D2D4F]/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur"
          style={{ color: c, borderColor: `${c}66` }}
        >
          {pin.label}
        </span>
      </div>
    </motion.div>
  );
}

function Chip({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "pink" }) {
  const color = tone === "pink" ? "#E500A4" : "rgba(255,255,255,0.75)";
  const border = tone === "pink" ? "rgba(229,0,164,0.4)" : "rgba(255,255,255,0.18)";
  return (
    <span
      className="rounded-full border bg-[#0D2D4F]/70 px-3 py-1.5 text-[11px] font-semibold backdrop-blur"
      style={{ color, borderColor: border }}
    >
      {tone === "pink" && (
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#E500A4] align-middle" />
      )}
      {children}
    </span>
  );
}
