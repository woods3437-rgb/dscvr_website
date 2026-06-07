"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

type Ctx = { reduced: boolean; lenis: Lenis | null };
const MotionCtx = createContext<Ctx>({ reduced: false, lenis: null });

export const useMotion = () => useContext(MotionCtx);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mql.matches);
    apply();
    mql.addEventListener("change", apply);

    if (mql.matches) return () => mql.removeEventListener("change", apply);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      mql.removeEventListener("change", apply);
    };
  }, []);

  return (
    <MotionCtx.Provider value={{ reduced, lenis: lenisRef.current }}>
      {children}
    </MotionCtx.Provider>
  );
}
