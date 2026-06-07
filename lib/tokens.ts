// Motion tokens — keep in sync with globals.css custom easings.
// Used by Framer Motion and inline transitions.

export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  in: [0.64, 0, 0.78, 0] as const,
  inOut: [0.83, 0, 0.17, 1] as const,
  swipe: [0.7, 0, 0.3, 1] as const,
} as const;

export const dur = {
  micro: 0.15,
  short: 0.35,
  med: 0.7,
  long: 1.1,
  scene: 1.6,
} as const;

export const stagger = {
  tight: 0.04,
  normal: 0.07,
  loose: 0.12,
} as const;

// Spacing scale (rems). Use Tailwind for one-offs; this is for choreography
// where consistency between JS-animated translations + layout matters.
export const space = {
  xs: 0.5,
  sm: 1,
  md: 2,
  lg: 4,
  xl: 8,
  scene: 12,
} as const;

// Type ramps. Match in globals.css if you ever need to mirror in CSS.
export const type = {
  display: { weight: 600, tracking: "-0.035em", leading: 0.98 },
  h2: { weight: 600, tracking: "-0.03em", leading: 1.02 },
  h3: { weight: 600, tracking: "-0.02em", leading: 1.15 },
  body: { weight: 400, tracking: "0", leading: 1.55 },
  eyebrow: { weight: 600, tracking: "0.18em", leading: 1.4 },
} as const;
