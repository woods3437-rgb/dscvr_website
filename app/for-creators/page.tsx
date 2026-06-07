import type { Metadata } from "next";
import { EditorialPage, H2, P, Pull } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "For creators",
  description: "Get paid to show people where to go. dscvr's invite-only creator program.",
};

export default function ForCreatorsPage() {
  return (
    <EditorialPage
      eyebrow="For creators"
      title={
        <>
          You already know{" "}
          <span className="font-editorial italic" style={{ color: "#0D2D4F" }}>
            the good places.
          </span>{" "}
          Get paid to show them.
        </>
      }
      intro={
        <>
          dscvr&apos;s creator program is invite-only for v1. We&apos;re starting with
          people who actually go places — not influencers chasing growth, not brands
          chasing reach. Hosts, sommeliers, regulars, hikers, late-night DJs. If you
          know the spot, we want to talk.
        </>
      }
      bg="#E500A4"
      textColor="#FFFFFF"
      mutedColor="rgba(255,255,255,0.85)"
      accentColor="#FFFFFF"
    >
      <H2 color="#FFFFFF">How it works</H2>
      <P>
        You film 15-second videos of real places — a bar, a coffee counter, a hike, a
        backstage moment. We surface them in the dscvr feed for people in your city. When
        your clip drives a real visit to a partnered venue, you earn a share of the
        partnership revenue.
      </P>
      <P>
        Our north star: your taste is yours. Any future sponsored content will be clearly
        labeled, and creators will share in what their work creates. We&apos;ll publish the
        details before launch.
      </P>

      <Pull color="#FFFFFF">
        One clip. The right person. A spot they would have missed.
      </Pull>

      <H2 color="#FFFFFF">What you get</H2>
      <P>
        — Revenue share on every visit your clip drives to a partnered venue.<br />
        — Your own creator page with all your saved spots and clips.<br />
        — Early access to features (live shows, group itineraries, group lists).<br />
        — A small monthly retainer once you hit creator tier 2.<br />
        — Direct line to the dscvr team — your ideas shape the product.
      </P>

      <H2 color="#FFFFFF">Who we&apos;re looking for</H2>
      <P>
        Anyone who knows their city better than the algorithm. You don&apos;t need a
        following. You don&apos;t need to be good at filming. You need to know where to
        go and be willing to film it.
      </P>
      <P>
        Bartenders, hosts, sommeliers, DJs, baristas, hikers, runners, photographers,
        chefs, music geeks, food regulars, party kids, people who just live their city
        out loud. If your friends ask you for recommendations, you&apos;re a fit.
      </P>

      <H2 color="#FFFFFF">Cities planned for v1</H2>
      <P>
        Atlanta · Minneapolis · New York · San Diego. More cities planned over time.
      </P>

      <div className="mt-12">
        <a
          href="mailto:creators@dscvrapp.co?subject=Creator%20application"
          className="inline-flex items-center gap-2 rounded-full bg-[#0D2D4F] px-7 py-4 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Apply → creators@dscvrapp.co
        </a>
      </div>
    </EditorialPage>
  );
}
