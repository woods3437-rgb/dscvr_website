"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { dur, ease } from "@/lib/tokens";

/**
 * Act 10 — Events & Nightlife
 * Pulse Pink field with a moody overlay (vignette toward navy) to push the
 * "night" mood. Editorial event list + a marquee of tonight's lineup.
 */

type Evt = {
  time: string;
  name: string;
  venue: string;
  city: string;
  kind: "live" | "set" | "open" | "pop-up";
};

// Pre-launch: presented as the *kind* of thing dscvr will surface — not actual
// listings happening tonight. Time column shows the format, not a real schedule.
const EVENTS: Evt[] = [
  { time: "Example", name: "Live jazz sextet",         venue: "Smuggler's Cove", city: "Atlanta",     kind: "live"   },
  { time: "Example", name: "Vinyl set — Soul 45s",     venue: "Sunday Vinyl",    city: "Minneapolis", kind: "set"    },
  { time: "Example", name: "Late-night ramen pop-up",  venue: "Underground",     city: "New York",    kind: "pop-up" },
  // Was "venue: Wythe, city: San Diego" — Wythe is a Brooklyn rooftop. Replaced
  // with a coherent San-Diego rooftop name so the venue/city pair makes sense.
  { time: "Example", name: "Rooftop opens for season", venue: "The Pearl",       city: "San Diego",   kind: "open"   },
];

const KIND_COLOR: Record<Evt["kind"], string> = {
  live: "#E500A4",
  set: "#6D4DAD",
  open: "#66B8BC",
  "pop-up": "#FFFFFF",
};

export function EventsNightlife() {
  return (
    <section
      id="events"
      aria-label="Events and nightlife"
      data-cursor-tone="purple"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#E500A4" /* Pulse Pink */ }}
    >
      {/* Night vignette — pulls the bottom toward navy for the nightlife feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,45,79,0.0) 0%, rgba(13,45,79,0.0) 35%, rgba(13,45,79,0.65) 100%)",
        }}
      />
      {/* Soft pattern overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "url(/brand/patterns/dscvr_pattern-21.svg)",
          backgroundSize: "640px auto",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <ScrollReveal>
          <p
            className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
            <span>Act 10 · Events &amp; nightlife</span>
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <ScrollReveal speed="long">
            <h2 className="font-display text-[clamp(40px,7vw,104px)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
              Tonight is a{" "}
              <span className="font-editorial italic" style={{ color: "#0D2D4F" }}>
                lineup.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15} speed="med">
            <p
              className="max-w-[44ch] text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Live shows, vinyl sets, late-night pop-ups, openings. dscvr is built to surface what&apos;s
              actually on in your city — sorted by who&apos;s filming it.
            </p>
          </ScrollReveal>
        </div>

        {/* Event list */}
        <ScrollReveal stagger="normal" delay={0.2}>
          <div className="mt-16 divide-y divide-white/15 border-y border-white/20">
            {EVENTS.map((e) => (
              <EventRow key={e.name} evt={e} />
            ))}
          </div>
        </ScrollReveal>

        {/* Marquee */}
        <div
          className="relative mt-14 overflow-hidden"
          aria-hidden
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 42, ease: "linear", repeat: Infinity }}
            className="flex w-max gap-12 whitespace-nowrap"
          >
            {Array.from({ length: 3 }).map((_, dup) => (
              <span key={dup} className="flex items-center gap-12">
                {EVENTS.map((e) => (
                  <span
                    key={e.name + dup}
                    className="font-display text-[clamp(24px,3vw,42px)] font-medium tracking-tight"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    {e.name}
                    <span
                      className="mx-8 inline-block h-2 w-2 rounded-full align-middle"
                      style={{ background: KIND_COLOR[e.kind] }}
                    />
                  </span>
                ))}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function EventRow({ evt }: { evt: Evt }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: dur.med, ease: ease.out } },
      }}
      className="grid grid-cols-[110px_1fr_auto] items-center gap-6 py-5 text-white sm:grid-cols-[160px_1fr_auto] sm:py-6"
    >
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.16em]"
        style={{ color: "rgba(255,255,255,0.7)" }}
      >
        {evt.time}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="font-display text-[clamp(18px,2vw,26px)] font-semibold leading-tight tracking-[-0.01em]">
          {evt.name}
        </span>
        <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>
          {evt.venue} · {evt.city}
        </span>
      </div>
      <span
        className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
        style={{ color: KIND_COLOR[evt.kind], borderColor: `${KIND_COLOR[evt.kind]}88` }}
      >
        {evt.kind}
      </span>
    </motion.div>
  );
}
