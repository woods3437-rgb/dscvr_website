"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 06 — Hidden Gems
 * Royal Purple field. Editorial cards reveal with clip-path masks.
 * Each card pairs a cinematic photograph with editorial text — the
 * photos are AI-generated placeholders that map to the gem brief
 * (city + type + vibe) and will be swapped for real cinematography
 * once original photography is captured.
 */

type Gem = {
  city: string;
  type: string;
  vibe: string;
  image: string;
  accent: string;
};

const GEMS: Gem[] = [
  { city: "Atlanta",      type: "After-hours speakeasy", vibe: "Behind an unmarked door on Edgewood. Live jazz, low light.",            image: "/images/gems/atlanta-speakeasy.jpeg",   accent: "#E500A4" },
  { city: "Minneapolis",  type: "Lake-edge wine bar",    vibe: "Twenty-five seats, no reservations. Sit at the bar, order anything.",   image: "/images/gems/minneapolis-winebar.jpeg", accent: "#66B8BC" },
  { city: "New York",     type: "Chinatown dumplings",   vibe: "Steamers on the counter, neon through the window. Open until 3am.",      image: "/images/gems/newyork-dumplings.jpeg",   accent: "#6D4DAD" },
  { city: "San Diego",    type: "Beachside taco shack",  vibe: "Fish tacos, golden-hour Pacific, string lights and a surfboard.",        image: "/images/gems/sandiego-tacos.jpeg",      accent: "#375BDD" },
];

export function HiddenGems() {
  return (
    <section
      id="gems"
      aria-label="Hidden gems"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#6D4DAD" /* Royal Purple */ }}
    >
      {/* Subtle pattern overlay — using the brand's mint topo pattern at low opacity */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "url(/brand/patterns/dscvr_pattern-35.png)",
          backgroundSize: "560px auto",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <ScrollReveal>
          <p
            className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
            <span>Act 06 · Hidden gems</span>
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <ScrollReveal speed="long">
              <h2 className="font-display text-[clamp(40px,6.5vw,96px)] font-semibold leading-[0.98] tracking-[-0.035em] text-white">
                The places{" "}
                <span className="font-editorial italic" style={{ color: "#66B8BC" }}>
                  only locals
                </span>{" "}
                know.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.12} speed="med">
              <p
                className="mt-8 max-w-[44ch] text-[clamp(17px,1.35vw,20px)] leading-[1.55]"
                style={{ color: "rgba(255,255,255,0.78)" }}
              >
                The spots that don't have menus. The bars with twelve seats. The places where
                the chef will text you back. We surface the ones worth your night.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.18}>
            <blockquote
              className="font-editorial italic text-[clamp(22px,2vw,28px)] leading-[1.35]"
              style={{ color: "rgba(255,255,255,0.92)" }}
            >
              &ldquo;Every great night I&apos;ve had started with someone who knew the place no one
              else did.&rdquo;
              <footer
                className="mt-5 not-italic font-body text-[12px] uppercase tracking-[0.18em]"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                — dscvr ethos
              </footer>
            </blockquote>
          </ScrollReveal>
        </div>

        {/* Gem cards — 4 gems in one row at lg so the city set reads as a
            complete v1 launch slate; collapses to 2x2 at sm, single column on
            mobile. */}
        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/20 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {GEMS.map((gem, i) => (
            <GemCard key={gem.city + i} gem={gem} index={i} />
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p
            className="mt-12 text-[13px]"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Example spots — the kinds of places dscvr is built to surface. Never paid placement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

function GemCard({ gem, index }: { gem: Gem; index: number }) {
  // Lightweight stagger-in instead of clip-path MaskReveal — the previous
  // implementation relied on `whileInView` with a -15% margin, which could
  // silently fail for the leftmost card if the section was already past
  // that trigger threshold on first paint (the Atlanta card was rendering
  // empty as a result). This always-on motion.article ensures every card
  // becomes visible regardless of scroll state.
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: dur.short, ease: ease.out }}
        className="group relative flex h-full flex-col overflow-hidden bg-[#5b3f96] transition-colors hover:bg-[#5d419a]"
      >
        {/* Photo — cinematic 4:3 documentary shot of the gem */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#4a3380]">
          <Image
            src={gem.image}
            alt={`${gem.type} in ${gem.city}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Slight bottom fade so the city chip overlay reads on darker shots */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
            style={{
              background:
                "linear-gradient(180deg, rgba(91,63,150,0) 0%, rgba(91,63,150,0.55) 100%)",
            }}
          />
          {/* Accent pin — picks up the gem's accent color */}
          <span
            aria-hidden
            className="absolute left-4 top-4 inline-block h-2 w-2 rounded-full"
            style={{ background: gem.accent, boxShadow: `0 0 0 4px ${gem.accent}33` }}
          />
        </div>

        {/* Editorial text */}
        <div className="flex flex-1 flex-col gap-3 p-7 sm:p-9">
          <span
            className="text-[12px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: gem.accent }}
          >
            {gem.city}
          </span>
          <h3 className="font-display text-[clamp(20px,2vw,26px)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
            {gem.type}
          </h3>
          <p
            className="text-[15px] leading-[1.55]"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            {gem.vibe}
          </p>
          <span
            className="mt-auto pt-6 text-[11px] uppercase tracking-[0.18em] transition-colors group-hover:text-white"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            See on dscvr →
          </span>
        </div>
      </motion.article>
    </motion.div>
  );
}
