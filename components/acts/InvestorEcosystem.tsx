"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Counter } from "@/components/motion/Counter";

/**
 * Act 12 — Investor / Business
 * Night Drive field. Calm editorial moment — stat counters, partner-rail,
 * three pillars of the business. The breath before the Final CTA.
 */

// Pre-launch: all four stats are product-spec facts. No adoption numbers,
// no monetization commitments, no traction claims.
// `to: null` slots render the label-value as a static span (no count-up).
// Used for stats that aren't a small count (e.g. a target year).
const STATS: Array<
  | { to: number; suffix: string; label: string; staticValue?: undefined }
  | { to: null; staticValue: string; label: string; suffix?: undefined }
> = [
  { to: 4, suffix: "", label: "Cities mapped for v1" },
  { to: null, staticValue: "2026", label: "Target launch year" },
  { to: 4, suffix: "", label: "Core surfaces" },              // Feed · Map · Page · Recs
  { to: 3, suffix: "", label: "Sides of the marketplace" },   // creators · venues · discovery
];

const PILLARS = [
  {
    eyebrow: "Explorers",
    title: "For everyone chasing what's next.",
    body: "Anyone who wants to get out and find something good — no gatekeepers, all welcome. Real places, brought to life by the people who love them.",
    accent: "#E500A4",
  },
  {
    eyebrow: "Venues",
    title: "Own your page. Talk back.",
    body: "Verified venue pages with menu, hours, what's on this week, and a direct line to the people filming there.",
    accent: "#66B8BC",
  },
  {
    eyebrow: "Discovery",
    title: "Discovery that respects your time.",
    body: "Recs is designed to get sharper the more you save — and to keep your taste yours.",
    accent: "#375BDD",
  },
];

export function InvestorEcosystem() {
  return (
    <section
      id="ecosystem"
      aria-label="Investor and ecosystem"
      className="relative isolate overflow-hidden px-6 py-32 lg:px-10 lg:py-44"
      style={{ background: "#0D2D4F" /* Night Drive */ }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <ScrollReveal>
          <p
            className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E500A4]" />
            <span>Act 12 · The ecosystem</span>
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <ScrollReveal speed="long">
            <h2 className="font-display text-[clamp(40px,6vw,88px)] font-semibold leading-[1.0] tracking-[-0.035em] text-white">
              A discovery layer for the{" "}
              <span className="font-editorial italic" style={{ color: "#E500A4" }}>
                whole city.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.15} speed="med">
            <p
              className="text-[clamp(17px,1.35vw,21px)] leading-[1.55]"
              style={{ color: "rgba(255,255,255,0.72)" }}
            >
              dscvr is three businesses braided together. Creators earn. Venues own their
              presence. Discovery stays honest. The three reinforce each other — and the
              city wins.
            </p>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-white/15 pt-12 md:grid-cols-4 lg:mt-28">
          {STATS.map((s) => (
            <ScrollReveal key={s.label}>
              <div className="flex flex-col gap-2">
                {s.to === null ? (
                  <span className="font-display text-[clamp(40px,4vw,72px)] font-semibold leading-none tracking-[-0.04em] text-white">
                    {s.staticValue}
                  </span>
                ) : (
                  <Counter
                    to={s.to}
                    suffix={s.suffix}
                    className="font-display text-[clamp(40px,4vw,72px)] font-semibold leading-none tracking-[-0.04em] text-white"
                  />
                )}
                <span
                  className="text-[12px] uppercase tracking-[0.16em]"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  {s.label}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Pillars */}
        <div className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/15 md:grid-cols-3 lg:mt-32">
          {PILLARS.map((p, i) => (
            <ScrollReveal key={p.eyebrow} delay={i * 0.08}>
              <article className="flex h-full flex-col gap-4 bg-[#0a2440] p-8 sm:p-10">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: p.accent }}
                >
                  {p.eyebrow}
                </span>
                <h3 className="font-display text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-[1.55]" style={{ color: "rgba(255,255,255,0.7)" }}>
                  {p.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Investor strip */}
        <ScrollReveal delay={0.3}>
          <div className="mt-20 flex flex-col items-start gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between">
            <p
              className="text-[clamp(15px,1.2vw,18px)] leading-[1.5]"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Raising the seed. Investing in cities, creators, and culture.
            </p>
            <a
              href="mailto:invest@dscvrapp.co"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0D2D4F]"
            >
              Investor decks → invest@dscvrapp.co
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
