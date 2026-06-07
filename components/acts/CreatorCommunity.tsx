"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 07 — Creator & Community
 * Seafoam Teal field. Portrait wall — each creator is a 3:4 editorial
 * photograph of their beat (rooftop, ramen counter, trail, etc.) with a
 * graded overlay for handle + city + niche. Staggered in via ScrollReveal.
 */

type Creator = {
  niche: string;
  city: string;
  image: string;
};

// Pre-launch: cards present the *beats* dscvr is building for — not actual
// creators. No fake handles, no claims of an existing roster.
const CREATORS: Creator[] = [
  { niche: "Rooftop nights",    city: "Brooklyn",     image: "/images/creators/maya.jpeg" },     // NY
  { niche: "Hidden ramen",      city: "New York",     image: "/images/creators/miranda.jpeg" },  // NY
  { niche: "Beach bars",        city: "San Diego",    image: "/images/creators/aisha.jpeg" },    // SD
  { niche: "Trail finds",       city: "San Diego",    image: "/images/creators/priya.jpeg" },    // SD
  { niche: "Speakeasies",       city: "Atlanta",      image: "/images/creators/kev.jpeg" },      // ATL
  { niche: "Live music",        city: "Atlanta",      image: "/images/creators/james.jpeg" },    // ATL
  { niche: "Single-origin",     city: "Minneapolis",  image: "/images/creators/oren.jpeg" },     // MSP
  { niche: "Late-night diners", city: "Minneapolis",  image: "/images/creators/dani.jpeg" },     // MSP
];

export function CreatorCommunity() {
  return (
    <section
      id="creators"
      aria-label="Creators and community"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#66B8BC" /* Seafoam Teal */ }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <ScrollReveal>
              <p
                className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "rgba(13,45,79,0.65)" }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0D2D4F]" />
                <span>Act 07 · Creators</span>
              </p>
            </ScrollReveal>

            <ScrollReveal speed="long">
              <h2
                className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em]"
                style={{ color: "#0D2D4F" }}
              >
                The people who{" "}
                <span className="font-editorial italic" style={{ color: "#E500A4" }}>
                  know the spot.
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.12} speed="med">
              <p
                className="mt-8 max-w-[44ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
                style={{ color: "rgba(13,45,79,0.7)" }}
              >
                dscvr is for people who actually go places. Hosts, sommeliers,
                hike obsessives, after-hours regulars. The kind of feed we&apos;re building
                is the city&apos;s pulse, not the algorithm&apos;s.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="/for-creators"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D2D4F] px-5 py-2.5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Become a creator →
                </a>
                <span className="text-[12px] uppercase tracking-[0.18em]" style={{ color: "rgba(13,45,79,0.55)" }}>
                  Apply · Invite-only for v1
                </span>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal stagger="normal">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {CREATORS.map((c) => (
                <CreatorTile key={`${c.city}-${c.niche}`} creator={c} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function CreatorTile({ creator }: { creator: Creator }) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: dur.short, ease: ease.out }}
      className="group relative overflow-hidden rounded-2xl bg-[#0D2D4F]"
      style={{ aspectRatio: "3 / 4" }}
    >
      <Image
        src={creator.image}
        alt={`${creator.niche} — ${creator.city}`}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      {/* Bottom gradient for legibility */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: "linear-gradient(180deg, rgba(13,45,79,0) 0%, rgba(13,45,79,0.85) 100%)" }}
      />
      {/* Bottom info bar */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4">
        <span className="font-display text-[15px] font-semibold leading-tight text-white">{creator.niche}</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: "rgba(255,255,255,0.85)" }}>
          {creator.city}
        </span>
      </div>
    </motion.article>
  );
}
