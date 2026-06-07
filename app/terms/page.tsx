import type { Metadata } from "next";
import { EditorialPage, H2, P } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "The dscvr Terms of Service. Short, readable, and human.",
};

export default function TermsPage() {
  return (
    <EditorialPage
      eyebrow="Terms"
      title={
        <>
          The rules,{" "}
          <span className="font-editorial italic" style={{ color: "#E500A4" }}>
            without the fog.
          </span>
        </>
      }
      intro={
        <>
          These are the Terms of Service for the dscvr app and website. By creating an
          account or using dscvr, you agree to them. They&apos;re short on purpose.
        </>
      }
    >
      <P><em>Last updated · June 2026</em></P>

      <H2>Your account</H2>
      <P>
        You must be at least 13 to use dscvr. You&apos;re responsible for your account
        and credentials. You can delete your account at any time in the app
        (Settings → Delete Account). Deletion permanently removes your profile,
        videos, reviews, check-ins, and media.
      </P>

      <H2>Your content</H2>
      <P>
        You own what you post. By posting, you give dscvr a non-exclusive, worldwide,
        royalty-free license to host and display that content inside the service:
        feeds, place pages, search. Delete a post and the license for it ends; delete
        your account and it all ends.
      </P>

      <H2>Zero tolerance</H2>
      <P>
        No illegal, hateful, harassing, sexually explicit, violent, or deceptive
        content. No fake reviews, spam, or impersonation. We review reports within
        24 hours and will remove content and suspend or terminate accounts that cross
        the line, without prior notice. Every video can be reported and every user
        can be blocked from inside the app.
      </P>

      <H2>Purchases</H2>
      <P>
        Event tickets are processed by Stripe. Prices and fees are shown at checkout.
        dscvr isn&apos;t the organizer of third-party events and isn&apos;t responsible
        for their delivery or quality. Refund questions:{" "}
        <a href="mailto:support@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>
          support@dscvrapp.co
        </a>
        .
      </P>

      <H2>Places &amp; recommendations</H2>
      <P>
        Venue info comes from third-party sources and the community. It can be wrong
        or stale, so confirm hours, prices, and availability with the venue before you go.
      </P>

      <H2>Disclaimers</H2>
      <P>
        dscvr is provided &ldquo;as is,&rdquo; without warranties. To the maximum
        extent the law allows, our liability for any claim related to the service is
        limited to what you paid us in the 12 months before the claim.
      </P>

      <H2>Changes</H2>
      <P>
        We may update these terms as dscvr evolves. Material changes get an in-app
        notice; continuing to use dscvr after they take effect means you accept them.
      </P>

      <H2>Contact</H2>
      <P>
        <a href="mailto:support@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>
          support@dscvrapp.co
        </a>. A human reads it.
      </P>
    </EditorialPage>
  );
}
