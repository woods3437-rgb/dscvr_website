import type { Metadata } from "next";
import { EditorialPage, H2, P } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "Press",
  description: "Press kit, brand assets, contact for dscvr.",
};

export default function PressPage() {
  return (
    <EditorialPage
      eyebrow="Press"
      title={
        <>
          Press &amp;{" "}
          <span className="font-editorial italic" style={{ color: "#E500A4" }}>
            brand kit.
          </span>
        </>
      }
      intro={
        <>
          Everything you need to write about dscvr. For interviews, embargoed previews,
          or asset requests, reach out below — we&apos;ll get back within one business day.
        </>
      }
    >
      <H2>The one-liner</H2>
      <P>
        dscvr is a location-based discovery platform. Real people film real places so you
        stop scrolling and start living. Every spot has a story.
      </P>

      <H2>The longer one</H2>
      <P>
        dscvr is the discovery layer for urban culture. TikTok-style vertical video meets
        Airbnb-style exploration meets Yelp-style reviews meets Google Maps utility —
        rebuilt around the single question that matters: <em>where should I actually go
        tonight?</em>
      </P>
      <P>
        Founded in 2026. Currently pre-launch. iOS targeted for 2026 across four planned
        US cities — Atlanta, Minneapolis, New York, and San Diego. Android is on the
        roadmap, not committed. Roadmap subject to change.
      </P>

      <H2>Brand assets</H2>
      <P>
        Logo lockups, brand colors, typography, and photography are available at{" "}
        <a href="mailto:press@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>
          press@dscvrapp.co
        </a>
        . Request the full press kit and we&apos;ll send a download link.
      </P>

      <H2>Brand colors</H2>
      <P>
        Electric Magenta · #E500A4 (Primary)<br />
        Vivid Blue · #375BDD (Primary)<br />
        Royal Purple · #6D4DAD (Secondary)<br />
        Seafoam Teal · #66B8BC (Secondary)<br />
        Midnight Navy · #0D2D4F (Supporting)<br />
        Pure White · #FFFFFF (Supporting)
      </P>

      <H2>Contact</H2>
      <P>
        Media inquiries · <a href="mailto:press@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>press@dscvrapp.co</a><br />
        Partnerships · <a href="mailto:partners@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>partners@dscvrapp.co</a><br />
        Investors · <a href="mailto:invest@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>invest@dscvrapp.co</a>
      </P>
    </EditorialPage>
  );
}
