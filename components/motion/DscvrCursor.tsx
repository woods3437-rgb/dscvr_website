"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionProvider";

const HOT_TARGETS = "a, button, input, textarea, [data-magnetic], [data-cursor-hot]";

// Brand fill colors keyed by the `data-cursor-tone` attribute closest to the
// element under the pointer. Default is pink — but on pink sections we switch
// to Royal Purple so the cursor never disappears into the background.
const TONES: Record<string, string> = {
  pink: "#E500A4",
  purple: "#6D4DAD",
  blue: "#375BDD",
  mint: "#66B8BC",
  white: "#FFFFFF",
};

/**
 * Custom cursor that uses the official dscvr brand cursor mark.
 * Native cursor is hidden globally on hover-capable, fine-pointer devices.
 * On touch devices and reduced-motion: native cursor remains, this component renders nothing.
 *
 * The cursor SVG path is extracted from the official Logo-04 (cls-1 fill #E500A4).
 */
export function DscvrCursor() {
  const { reduced } = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hot, setHot] = useState(false);
  const [tone, setTone] = useState<string>("pink");

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Hide the native cursor app-wide once we render
    document.documentElement.classList.add("dscvr-cursor-on");

    let tx = -100, ty = -100, bx = -100, by = -100;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) setActive(true);
      const t = e.target as Element | null;
      setHot(!!(t && (t.matches(HOT_TARGETS) || t.closest(HOT_TARGETS))));
      // Walk up for the nearest [data-cursor-tone]; default to pink.
      const toneEl = t?.closest?.("[data-cursor-tone]") as HTMLElement | null;
      const next = toneEl?.dataset.cursorTone ?? "pink";
      setTone((prev) => (prev === next ? prev : next));
    };
    const onLeave = () => setActive(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseout", (e) => {
      if (!e.relatedTarget) onLeave();
    });

    let raf = 0;
    const tick = () => {
      bx += (tx - bx) * 0.22;
      by += (ty - by) * 0.22;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${bx}px, ${by}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("dscvr-cursor-on");
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced, active]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[80] -translate-x-0 -translate-y-0"
      style={{ opacity: active ? 1 : 0, transition: "opacity 200ms ease, filter 200ms ease, scale 200ms ease" }}
    >
      {/* The brand cursor mark — extracted path from dscvr_Logo-04.svg (cls-1) */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 90 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transformOrigin: "8px 14px",
          transform: hot ? "scale(1.35) rotate(-4deg)" : "scale(1) rotate(0deg)",
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), filter 220ms ease",
          filter: hot
            ? `drop-shadow(0 0 14px ${TONES[tone] ?? TONES.pink}99)`
            : "drop-shadow(0 4px 10px rgba(0,0,0,0.4))",
        }}
      >
        <path
          d="M0.51 13.32c.15-.22.66-.72.89-.88C13.27 8.2 25.41 4.61 37.38 0.62c2.01-.56 4.14.71 4.6 2.73.25 1.11-.14 2.04-.48 3.07-3.68 11.1-8.72 22.04-12.44 33.17-1 2.92-4.98 3.4-6.65.83-2-4.46-3.13-9.58-5.07-14.02-.47-1.08-.94-1.61-1.98-2.15-3.59-1.85-8.17-3.2-11.95-4.88-1.05-.46-2.28-.82-2.92-1.86-.78-1.25-.81-2.96.02-4.2"
          fill={TONES[tone] ?? TONES.pink}
          style={{ transition: "fill 200ms ease" }}
        />
      </svg>
    </div>
  );
}
