import type { Metadata } from "next";
import { EditorialPage, H2, P, Pull } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "For venues",
  description: "Own your dscvr page. Talk back to your guests. Drive visits, not impressions.",
};

export default function ForVenuesPage() {
  return (
    <EditorialPage
      eyebrow="For venues"
      title={
        <>
          Own your page.{" "}
          <span className="font-editorial italic" style={{ color: "#66B8BC" }}>
            Talk back.
          </span>
        </>
      }
      intro={
        <>
          Every spot on dscvr has a page. The menu, the hours, who&apos;s there tonight,
          every clip ever filmed inside. Verified venues get to manage it directly —
          and reach the people filming there.
        </>
      }
      bg="#6D4DAD"
      textColor="#FFFFFF"
      mutedColor="rgba(255,255,255,0.8)"
      accentColor="#66B8BC"
    >
      <H2 color="#FFFFFF">What you get</H2>
      <P>
        — A verified page with control over menu, hours, photos, &ldquo;live tonight&rdquo; status.<br />
        — Every clip filmed inside your venue, surfaced in one feed.<br />
        — Direct line to creators who&apos;ve filmed there — collab with them, host them.<br />
        — Insights: how many people opened your page tonight, where they came from, what they saved.<br />
        — Optional: event ticketing + reservations, with no per-cover fee.
      </P>

      <Pull color="#FFFFFF">
        Moved to Brooklyn three weeks ago. Opened dscvr, found a rooftop bar that wasn&apos;t
        on any other app. We go every Friday now.
      </Pull>

      <H2 color="#FFFFFF">How partnerships work</H2>
      <P>
        We don&apos;t take a cut of your business. We don&apos;t charge for the page. The
        only thing we monetize is optional placements — a small share of revenue from
        partnered &ldquo;featured tonight&rdquo; slots, which you fully control, including
        whether they exist at all on your page.
      </P>
      <P>
        Creators who drive real visits to your venue earn a share. You see who they are.
        You can hire them, host them, or just thank them.
      </P>

      <H2 color="#FFFFFF">Who&apos;s eligible</H2>
      <P>
        Bars, restaurants, cafés, music venues, galleries, shops, hotels, gyms, pop-ups.
        Independent or chain. We verify ownership and review every page before it
        publishes.
      </P>

      <H2 color="#FFFFFF">Cities planned for v1</H2>
      <P>
        Atlanta · Minneapolis · New York · San Diego. More cities planned over time.
      </P>

      <div className="mt-12">
        <a
          href="mailto:venues@dscvrapp.co?subject=Venue%20partnership"
          className="inline-flex items-center gap-2 rounded-full bg-[#0D2D4F] px-7 py-4 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Get verified → venues@dscvrapp.co
        </a>
      </div>
    </EditorialPage>
  );
}
