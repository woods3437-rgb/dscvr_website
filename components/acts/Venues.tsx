"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 09 — Venues + Reviews
 * White field. Card stack of venue tiles with hover lift.
 * Editorial moment that reads like an Airbnb listing crossed with a magazine.
 */

type Venue = {
  name: string;
  city: string;
  vibe: string;
  tags: string[];
  accent: string;
  image: string;
};

// Pre-launch: cards present the venue *format* on dscvr — no ratings, no review
// counts, no "X clips" claims. These are example pages, labeled as such.
const VENUES: Venue[] = [
  {
    name: "Smuggler's Cove",
    city: "Atlanta",
    vibe: "Tiki bar / hidden basement / late night",
    tags: ["Nightlife", "Cocktails", "Hidden"],
    accent: "#E500A4",
    image: "/images/venues/smugglers-cove.jpeg",
  },
  {
    name: "Tempest Bar & Box Kitchen",
    city: "New York",
    vibe: "Neighborhood favorite / open kitchen / great wine list",
    tags: ["Food", "Wine", "Date"],
    accent: "#66B8BC",
    image: "/images/venues/tempest.jpeg",
  },
  {
    name: "Sunday Vinyl",
    city: "San Diego",
    vibe: "Vinyl bar / hot chicken / open late",
    tags: ["Music", "Food", "Late night"],
    accent: "#375BDD",
    image: "/images/venues/sunday-vinyl.jpeg",
  },
];

export function Venues() {
  return (
    <section
      id="venues"
      aria-label="Venues and reviews"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#FFFFFF" }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="mb-16 flex flex-col items-start gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <ScrollReveal>
              <p
                className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "rgba(13,45,79,0.55)" }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E500A4]" />
                <span>Act 09 · Venues</span>
              </p>
            </ScrollReveal>

            <ScrollReveal speed="long">
              <h2
                className="font-display max-w-[16ch] text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em]"
                style={{ color: "#0D2D4F" }}
              >
                Every spot has{" "}
                <span className="font-editorial italic" style={{ color: "#E500A4" }}>
                  a page.
                </span>
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15}>
            <p
              className="max-w-[42ch] text-[clamp(15px,1.2vw,18px)] leading-[1.55]"
              style={{ color: "rgba(13,45,79,0.65)" }}
            >
              Hours, menu, what&apos;s on this week, every clip ever filmed inside —
              the truth about a place, kept current by the people there.
            </p>
          </ScrollReveal>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VENUES.map((v, i) => (
            <VenueCard key={v.name} venue={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VenueCard({ venue, index }: { venue: Venue; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: dur.long, ease: ease.out, delay: 0.08 * index }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl ring-1 ring-black/5"
    >
      {/* Cover */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D2D4F]">
        <Image
          src={venue.image}
          alt={`${venue.name} — ${venue.vibe}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Top + bottom legibility gradients */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-24"
          style={{ background: "linear-gradient(180deg, rgba(13,45,79,0.55) 0%, rgba(13,45,79,0) 100%)" }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{ background: "linear-gradient(180deg, rgba(13,45,79,0) 0%, rgba(13,45,79,0.85) 100%)" }}
        />

        {/* Top row */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{
              background: "rgba(13,45,79,0.4)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              color: "#fff",
            }}
          >
            {venue.city}
          </span>
          <span
            className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: "#0D2D4F" }}
          >
            Example page
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5">
          <h3 className="font-display text-[clamp(22px,2vw,28px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
            {venue.name}
          </h3>
          <p className="text-[13px] leading-[1.45]" style={{ color: "rgba(255,255,255,0.85)" }}>
            {venue.vibe}
          </p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {venue.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: "rgba(255,255,255,0.92)" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action footer */}
      <div className="flex items-center justify-between bg-white p-4">
        <span className="text-[12px] uppercase tracking-[0.16em]" style={{ color: "rgba(13,45,79,0.55)" }}>
          In the v1 slate
        </span>
        <span
          className="text-[12px] font-semibold transition-colors group-hover:text-[#E500A4]"
          style={{ color: "#0D2D4F" }}
        >
          Preview page →
        </span>
      </div>
    </motion.article>
  );
}
