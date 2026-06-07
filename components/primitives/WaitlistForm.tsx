"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dur, ease } from "@/lib/tokens";

type State = "idle" | "loading" | "success" | "error";

type Props = {
  source?: string;
  className?: string;
  /** Variant changes the visual treatment.
   *  - `pill`: outline pill with inline submit (hero/footer)
   *  - `editorial`: hairline-underlined input, large submit beneath (final CTA)
   */
  variant?: "pill" | "editorial";
  /** Inverts the pill variant's text + border for use on light backgrounds
   *  (e.g. the white hero). Flips text-white → navy and border-white/20 → navy/20. */
  dark?: boolean;
  successMessage?: string;
  buttonLabel?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({
  source = "landing",
  className,
  variant = "pill",
  dark = false,
  successMessage = "You're in. We'll be in touch the moment we launch.",
  buttonLabel = "Join the waitlist",
}: Props) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setError("Please enter a valid email address.");
      setState("error");
      return;
    }
    setError(null);
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source }),
      });
      if (!res.ok) throw new Error(`status_${res.status}`);
      setState("success");
    } catch {
      setError("Something went wrong. Please try again in a moment.");
      setState("error");
    }
  };

  if (variant === "editorial") {
    return (
      <div className={className}>
        <AnimatePresence mode="wait" initial={false}>
          {state !== "success" ? (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: dur.short, ease: ease.out }}
              className="flex flex-col items-center gap-5"
              aria-label="Join the dscvr waitlist"
            >
              <div className="relative w-full max-w-[460px]">
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
                  placeholder="you@example.com"
                  className="w-full border-b border-white/20 bg-transparent px-2 py-4 text-center font-display text-[clamp(20px,2vw,28px)] text-white outline-none placeholder:text-white/30 focus:border-[color:var(--color-pink)]"
                  disabled={state === "loading"}
                />
              </div>
              <button
                type="submit"
                disabled={state === "loading"}
                data-magnetic
                className="group relative overflow-hidden rounded-full px-8 py-4 text-[14px] font-semibold text-white disabled:opacity-60"
              >
                <span className="absolute inset-0 -z-10" style={{ background: "var(--gradient-brand)" }} />
                <span className="inline-flex items-center gap-2">
                  {state === "loading" ? "Joining…" : buttonLabel}
                  {state !== "loading" && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  )}
                </span>
              </button>
              {error && (
                <p className="text-[13px] text-[color:var(--color-pink)]" role="alert">{error}</p>
              )}
            </motion.form>
          ) : (
            <Success key="success" message={successMessage} />
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Default: pill variant
  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {state !== "success" ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: dur.short, ease: ease.out }}
            className={`flex w-full max-w-[460px] items-center gap-2 rounded-full border p-1.5 ${
              dark
                ? "border-[#0D2D4F]/20 bg-[#0D2D4F]/[0.03]"
                : "border-white/20 bg-white/[0.04]"
            }`}
            aria-label="Join the dscvr waitlist"
          >
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
              placeholder="you@example.com"
              className={`flex-1 bg-transparent px-4 py-2.5 text-[15px] outline-none ${
                dark
                  ? "text-[#0D2D4F] placeholder:text-[#0D2D4F]/40"
                  : "text-white placeholder:text-white/30"
              }`}
              disabled={state === "loading"}
            />
            <button
              type="submit"
              disabled={state === "loading"}
              data-magnetic
              className="rounded-full px-5 py-2.5 text-[13px] font-semibold text-white transition-transform disabled:opacity-60"
              style={{ background: "var(--gradient-brand)" }}
            >
              {state === "loading" ? "…" : buttonLabel}
            </button>
          </motion.form>
        ) : (
          <Success key="success" message={successMessage} />
        )}
      </AnimatePresence>
      {error && (
        <p className="mt-3 text-[13px] text-[color:var(--color-pink)]" role="alert">{error}</p>
      )}
    </div>
  );
}

function Success({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.med, ease: ease.out }}
      className="inline-flex items-center gap-3 rounded-full border px-5 py-3 text-[14px] font-semibold"
      style={{ borderColor: "rgba(102,184,188,0.35)", background: "rgba(102,184,188,0.10)", color: "var(--color-mint)" }}
      role="status"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span>{message}</span>
    </motion.div>
  );
}
