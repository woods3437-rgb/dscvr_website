"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { dur, ease } from "@/lib/tokens";
import { WordStagger } from "@/components/motion/WordStagger";
import { PhoneLogoLoader } from "@/components/motion/PhoneLogoLoader";
import { WaitlistForm } from "@/components/primitives/WaitlistForm";

/**
 * ACT 02 — Hero Claim (white-canvas variant)
 *
 * White hero so brand color shows up further down the page as scroll
 * progresses. Editorial typography (navy headline, Royal Purple italic).
 * Silhouette hand-phone is a transparent PNG sitting ON TOP of the
 * PhoneLogoLoader — the PNG's alpha cutout at the phone-screen area lets
 * the loader show through cleanly with zero visible frame.
 */
export function HeroClaim() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const phoneScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  // Umano-style scroll-driven fold — bottom corners round as user scrolls past hero.
  // 0% scroll: flat (0px). By the time hero leaves the viewport: full curve (48px).
  const cornerRadius = useTransform(scrollYProgress, [0, 0.5, 1], [0, 24, 48]);

  return (
    <motion.section
      ref={ref}
      aria-label="Hero claim"
      className="relative isolate flex min-h-[100vh] flex-col items-center justify-start px-6 pb-0 pt-28 lg:pt-32"
      style={{
        background: "#FFFFFF",
        borderBottomLeftRadius: cornerRadius,
        borderBottomRightRadius: cornerRadius,
      }}
    >
      <CornerMark className="left-6 top-24 lg:left-10" />
      <CornerMark className="right-6 top-24 lg:right-10" />

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur.med, ease: ease.out, delay: 0.15 }}
        className="z-10 mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
        style={{ color: "rgba(13,45,79,0.55)" }}
      >
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: "#E500A4" }}
        />
        <span>Coming soon · iOS first</span>
      </motion.div>

      {/* Headline */}
      <div className="z-10 mx-auto max-w-[1100px] text-center">
        <WordStagger
          text="Every spot has a story."
          className="font-display text-[clamp(54px,11vw,168px)] font-semibold leading-[0.92] tracking-[-0.045em]"
          emphasize={[5]}
          emClassName="font-editorial pr-[0.05em]"
        />
        <style>{`section[aria-label="Hero claim"] h1{color:#0D2D4F}section[aria-label="Hero claim"] h1 .font-editorial{color:#6D4DAD}`}</style>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur.med, ease: ease.out, delay: 0.65 }}
          className="mx-auto mt-7 max-w-[58ch] text-[clamp(16px,1.35vw,20px)] leading-[1.5]"
          style={{ color: "rgba(13,45,79,0.65)" }}
        >
          Real people film real places — so you stop scrolling{" "}
          <strong className="font-semibold" style={{ color: "#0D2D4F" }}>
            and start living.
          </strong>
        </motion.p>
      </div>

      {/* Waitlist signup — sits between subheadline and the hand/phone so users
          can join without scrolling. Dark variant flips to navy on white hero. */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: dur.med, ease: ease.out, delay: 0.8 }}
        className="z-10 mt-10 flex w-full max-w-[460px] justify-center"
      >
        <WaitlistForm
          variant="pill"
          source="landing-hero"
          dark
          buttonLabel="Get early access"
        />
      </motion.div>

      {/* Hand+phone centerpiece — large, anchored to the BOTTOM of the hero,
          and pulled DOWN past the hero's bottom edge so the hand appears to
          rise from the pink section below. */}
      {/* Push the silhouette PAST the section's bottom edge so its wrist
          extends visibly into the pink Discover section below. This:
          (a) guarantees no white gap regardless of pixel rounding / vw math
          (b) restores the "hand rising from the pink" composition intent
          The PNG's silhouette ends at 96.67% of image height per PIL, so a
          generous -7vw/-9vw negative margin puts ~4-6vw of actual silhouette
          into the pink section — wrist visibly against pink, zero gap. */}
      <motion.div
        style={{ y: phoneY, scale: phoneScale }}
        className="relative z-20 mt-auto -mb-[9vw] lg:-mb-[7vw]"
      >
        <HandPhone />
      </motion.div>
    </motion.section>
  );
}

function HandPhone() {
  return (
    <div
      className="relative mx-auto"
      style={{ width: "min(98vw, 1500px)", aspectRatio: "2100 / 1500" }}
    >
      {/*
       *  ╔══════════════════════════════════════════════════════════════════╗
       *  ║  🔒 LOCKED — DO NOT TOUCH                                        ║
       *  ║                                                                  ║
       *  ║  These loader-overlay coordinates are user-approved. They went   ║
       *  ║  through ~20 iterations to balance:                              ║
       *  ║    • no white bleed at the bezel inner curve                     ║
       *  ║    • no gradient leak past the bezel outer edge                  ║
       *  ║    • no visible black border inside the screen                   ║
       *  ║                                                                  ║
       *  ║  Reference values (PIL row-scan of /images/hand-phone.png):      ║
       *  ║    Screen cutout: top=10.67% bottom=84% L=34.48% R=57.38%        ║
       *  ║    Bezel outer:   x=33.43-35.52% (varies by y at top corners)    ║
       *  ║                                                                  ║
       *  ║  Final approved values:                                          ║
       *  ║    top: 10%      — just inside the bezel top edge                ║
       *  ║    left: 34%     — inside bezel outer edge at every y            ║
       *  ║    width: 23.9%  — extends right to bezel inner edge             ║
       *  ║    height: 74.7% — to the bottom bezel curve                     ║
       *  ║    borderRadius: 10% — matches the iPhone screen corner curve    ║
       *  ║    background: #000000 — matches bezel color, kills any AA seam  ║
       *  ║                                                                  ║
       *  ║  Do not "improve" or "tune" these. If a future change is needed, ║
       *  ║  re-PIL-measure the source PNG first.                            ║
       *  ╚══════════════════════════════════════════════════════════════════╝
       */}
      <div
        className="absolute overflow-hidden"
        style={{
          top: "10%",
          left: "34.0%",
          width: "23.9%",
          height: "74.7%",
          borderRadius: "10%",
          background: "#000000",
          zIndex: 1,
        }}
      >
        <PhoneLogoLoader />
      </div>

      {/* Transparent silhouette on top — screen cutout reveals the loader.
          next/image auto-optimizes to AVIF/WebP + serves responsive sizes. */}
      <Image
        src="/images/hand-phone.png"
        alt=""
        aria-hidden
        width={2100}
        height={1500}
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1550px"
        className="pointer-events-none absolute inset-0 block h-full w-full select-none"
        style={{ zIndex: 2 }}
        draggable={false}
      />
    </div>
  );
}

function CornerMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute z-10 ${className ?? ""}`}>
      <span className="block h-2 w-2 rounded-full border" style={{ borderColor: "rgba(13,45,79,0.30)" }} />
    </span>
  );
}
