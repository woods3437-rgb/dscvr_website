import type { Metadata } from "next";
import { EditorialPage, H2, P, Pull } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "Manifesto",
  description: "Why dscvr exists. Every spot has a story.",
};

export default function ManifestoPage() {
  return (
    <EditorialPage
      eyebrow="Manifesto"
      title={
        <>
          We built dscvr because{" "}
          <span className="font-editorial italic" style={{ color: "#E500A4" }}>
            the algorithm stopped working.
          </span>
        </>
      }
      intro={
        <>
          The feeds got optimized for engagement. The reviews got optimized for SEO. The maps
          got optimized for ads. None of them got optimized for the only question that
          matters: <strong style={{ color: "#0D2D4F" }}>where should I go tonight?</strong>
        </>
      }
    >
      <H2>The problem</H2>
      <P>
        You have five apps on your phone that are supposed to help you decide where to go.
        Yelp gives you walls of text from 2019. TikTok shows you a rooftop in Tokyo when
        you live in Atlanta. Google Maps tells you a place is &ldquo;4.2 stars&rdquo; with no
        sense of vibe. By the time you make a choice, you&apos;ve burned forty-five minutes
        and your friends are bored.
      </P>
      <P>
        We&apos;ve normalized this. We&apos;ve decided that wasting an hour deciding what
        to do tonight is just what life is now.
      </P>

      <Pull>
        Every great night I&apos;ve had started with someone who knew the place no one else did.
      </Pull>

      <H2>The shift</H2>
      <P>
        dscvr replaces guesswork with real video. Every spot on dscvr has someone who was
        actually there, filmed what it&apos;s actually like, and put it on the map.
        Fifteen seconds to know if you want to go. One tap to know how to get there.
      </P>
      <P>
        We don&apos;t take placements. We don&apos;t sell your taste back to advertisers.
        We don&apos;t reward virality. We reward the quiet creator who knows where the
        good ramen is, even if their feed has 28 followers.
      </P>

      <H2>The thing we&apos;re trying to fix</H2>
      <P>
        Cities lose their character when the only places that show up are the ones with
        marketing budgets. The hidden bar with twelve seats disappears because nobody
        knows it exists. The neighborhood diner closes because nobody under thirty has
        ever heard of it. The local musician plays to an empty room because the algorithm
        only surfaces sponsored shows.
      </P>
      <P>
        We think there&apos;s a better version of this. Where the discovery layer is
        owned by the people who actually go places — not by the people who optimize for
        them.
      </P>

      <H2>What we&apos;re not</H2>
      <P>
        We&apos;re not building a social network. We&apos;re not building another review site.
        We&apos;re not gamifying nightlife. We&apos;re not asking you to post about your
        meal. We&apos;re asking you to stop scrolling and start living.
      </P>

      <H2>What&apos;s next</H2>
      <P>
        We&apos;re rolling out city by city. Atlanta, Minneapolis, New York, and San Diego
        lead. We&apos;re inviting a small set of creators
        first — hosts, sommeliers, hike obsessives, after-hours regulars — the people who
        actually know the city. If that&apos;s you, we want to talk.
      </P>
      <P>
        Get on the waitlist. The first few cities will be small, fast, and ours.
      </P>
    </EditorialPage>
  );
}
