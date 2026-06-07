"use client";

import Link from "next/link";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { motion } from "framer-motion";
import { dur, ease } from "@/lib/tokens";

/**
 * Floating pill nav — sits centered near the top, drifts in on load.
 * Style cue: umanodesign.studio (white pill on bold color background).
 *
 * The icon mark (d + cursor) anchors the left of the pill.
 * Center: section links. Right: dark CTA pill.
 */
export function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.med, ease: ease.out, delay: 0.15 }}
      className="fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      <div className="flex items-center gap-1 rounded-full bg-white px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
        {/* Brand mark — the d-with-cursor icon */}
        <Link
          href="/"
          aria-label="dscvr — home"
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
        >
          {/* Wordmark only — Logo-10 has blue letters + pink cursor, reads
              clean on the floating pill's light backdrop. No square app icons. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/dscvr_Logo-10.svg"
            alt="dscvr"
            className="block"
            style={{ height: 22, width: "auto" }}
          />
        </Link>

        {/* Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {[
            { href: "#feed", label: "The Feed" },
            { href: "#map", label: "The Map" },
            { href: "#recs", label: "Recs" },
            { href: "/manifesto", label: "Manifesto" },
          ].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors"
                style={{ color: "rgba(13,45,79,0.65)" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <MagneticButton
          asLink={{ href: "#join" }}
          strength={0.18}
          className="ml-1 inline-flex items-center rounded-full bg-[#0D2D4F] px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:bg-[#081e38]"
        >
          Join the waitlist
        </MagneticButton>
      </div>
    </motion.nav>
  );
}
