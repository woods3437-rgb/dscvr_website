"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotion } from "./MotionProvider";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  strength?: number;
  asLink?: { href: string };
};

export function MagneticButton({
  children,
  className,
  strength = 0.22,
  asLink,
  ...rest
}: Props) {
  const { reduced } = useMotion();
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const common = {
    className,
    "data-magnetic": true,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    style: { x: sx, y: sy },
  } as const;

  if (asLink) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={asLink.href}
        {...common}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      {...common}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
