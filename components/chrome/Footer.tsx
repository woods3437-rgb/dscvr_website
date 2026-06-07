import Link from "next/link";

export function Footer() {
  return (
    <footer
      className="border-t border-white/10 px-6 pb-10 pt-16 lg:px-10"
      style={{ background: "#081e38" /* --color-deep — matches the FinalCTA bg so the footer reads as a continuation, not a Pulse-Pink bleed through from the body. With this dark surface the Logo-09 cursor (Pulse Pink) pops cleanly against the wordmark white. */ }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/dscvr_Logo-09.svg" alt="dscvr" className="block" style={{ width: 90, height: 28 }} />
            <p className="mt-4 text-[13px] leading-relaxed text-white/40">
              Every spot has a story. Built by people who go places.
            </p>
          </div>
          <FooterCol title="Product" links={[
            { href: "#feed", label: "The Feed" },
            { href: "#map", label: "The Map" },
            { href: "#recs", label: "Recs" },
            { href: "#join", label: "Waitlist" },
          ]}/>
          <FooterCol title="Company" links={[
            { href: "/manifesto", label: "Manifesto" },
            { href: "/for-creators", label: "For creators" },
            { href: "/for-venues", label: "For venues" },
            { href: "/press", label: "Press" },
          ]}/>
          <FooterCol title="Legal" links={[
            { href: "/privacy", label: "Privacy" },
            { href: "/terms", label: "Terms" },
          ]}/>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/30">
          <span>© {new Date().getFullYear()} dscvr · All rights reserved.</span>
          <div className="flex gap-5">
            <a href="https://x.com/dscvrapp" rel="noopener noreferrer" target="_blank" className="hover:text-[color:var(--color-pink)]">X</a>
            <a href="https://instagram.com/dscvrapp" rel="noopener noreferrer" target="_blank" className="hover:text-[color:var(--color-pink)]">Instagram</a>
            <a href="https://tiktok.com/@dscvrapp" rel="noopener noreferrer" target="_blank" className="hover:text-[color:var(--color-pink)]">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/40">{title}</h4>
      <ul className="space-y-2.5 text-[14px] text-white/55">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="hover:text-[color:var(--color-pink)]">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
