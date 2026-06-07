"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionProvider";

const HOT_TARGETS = "a, button, input, [data-magnetic], [data-blob-hot]";

export function CursorBlob() {
  const { reduced } = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let tx = -200, ty = -200, bx = -200, by = -200;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) setActive(true);
      const t = e.target as Element | null;
      setHot(!!(t && (t.matches(HOT_TARGETS) || t.closest(HOT_TARGETS))));
    };
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    const tick = () => {
      bx += (tx - bx) * 0.14;
      by += (ty - by) * 0.14;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced, active]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] rounded-full transition-[width,height,opacity,background] duration-300"
      style={{
        width: hot ? 480 : 320,
        height: hot ? 480 : 320,
        mixBlendMode: "screen",
        opacity: active ? 1 : 0,
        background: hot
          ? "radial-gradient(circle, rgba(229,0,164,0.28) 0%, rgba(109,77,173,0.16) 40%, rgba(55,91,221,0) 75%)"
          : "radial-gradient(circle, rgba(229,0,164,0.18) 0%, rgba(229,0,164,0) 70%)",
      }}
    />
  );
}
