import type React from "react";

/**
 * Shared layout for sub-pages: /manifesto, /for-creators, /for-venues, /press, /privacy.
 * Provides eyebrow + huge headline + body slot. Sub-pages just supply content.
 */

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  bg?: string;
  textColor?: string;
  mutedColor?: string;
  accentColor?: string;
  children: React.ReactNode;
};

export function EditorialPage({
  eyebrow,
  title,
  intro,
  bg = "#FFFFFF",
  textColor = "#0D2D4F",
  mutedColor = "rgba(13,45,79,0.65)",
  accentColor = "#E500A4",
  children,
}: Props) {
  return (
    <section
      aria-label={eyebrow}
      className="relative px-6 pb-24 pt-32 lg:px-10 lg:pb-32 lg:pt-44"
      style={{ background: bg, color: textColor }}
    >
      <div className="mx-auto max-w-[820px]">
        <p
          className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: mutedColor }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: accentColor }}
          />
          <span>{eyebrow}</span>
        </p>

        <h1
          className="font-display text-[clamp(40px,6vw,84px)] font-semibold leading-[1.0] tracking-[-0.035em]"
          style={{ color: textColor }}
        >
          {title}
        </h1>

        {intro && (
          <div
            className="mt-10 max-w-[60ch] text-[clamp(17px,1.3vw,21px)] leading-[1.55]"
            style={{ color: mutedColor }}
          >
            {intro}
          </div>
        )}

        <div className="mt-14 space-y-8 text-[16px] leading-[1.7] lg:mt-20" style={{ color: mutedColor }}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Section heading for body content. */
export function H2({ children, color = "#0D2D4F" }: { children: React.ReactNode; color?: string }) {
  return (
    <h2
      className="font-display mt-16 text-[clamp(26px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.02em]"
      style={{ color }}
    >
      {children}
    </h2>
  );
}

/** Body paragraph with consistent rhythm. */
export function P({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[64ch]">{children}</p>;
}

/** Italic editorial pull quote. */
export function Pull({ children, color = "#E500A4" }: { children: React.ReactNode; color?: string }) {
  return (
    <blockquote
      className="font-editorial italic text-[clamp(22px,2.4vw,32px)] leading-[1.35]"
      style={{ color }}
    >
      {children}
    </blockquote>
  );
}
