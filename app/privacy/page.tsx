import type { Metadata } from "next";
import { EditorialPage, H2, P } from "@/components/primitives/EditorialPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How dscvr handles your data. Plain English, no fine print games.",
};

export default function PrivacyPage() {
  return (
    <EditorialPage
      eyebrow="Privacy"
      title={
        <>
          Your data,{" "}
          <span className="font-editorial italic" style={{ color: "#E500A4" }}>
            in plain English.
          </span>
        </>
      }
      intro={
        <>
          This page describes how dscvr collects, uses, and protects your information,
          and it matches the policy shown inside the app. We&apos;ve tried to write it
          like a human.
        </>
      }
    >
      <P><em>Last updated · June 2026</em></P>

      <H2>What we collect</H2>
      <P>
        • Your email, display name, username, and optional profile photo when you sign up
        (or just your email if you join the waitlist).<br />
        • The content you create: videos, photos, reviews, check-ins, comments, saved
        spots, and follows.<br />
        • Your device location while you&apos;re using the app, to show nearby places and
        events. We store the locations of venues you tag, not a history of your personal
        GPS coordinates.<br />
        • Crash reports and performance data (via Sentry) and basic device info needed to
        run the service (via Firebase).<br />
        • Ticket purchases are processed by Stripe. We never see or store your card number.
      </P>

      <H2>What we never do</H2>
      <P>
        • Sell, rent, or license your personal data to third parties.<br />
        • Track you across other companies&apos; apps or websites.<br />
        • Show third-party ads.<br />
        • Read your camera roll or contacts without explicit permission.
      </P>

      <H2>Recommendations (our AI)</H2>
      <P>
        Recommendations are personalized using your own activity, like the places you
        save and check into. Some recommendation requests are processed by Google&apos;s
        Gemini API to generate suggestions. Your data isn&apos;t shared with other users
        or with advertisers, and we don&apos;t use it to train external models.
      </P>

      <H2>How your content is shared</H2>
      <P>
        Videos, reviews, and public check-ins are visible to other users. That is the
        point of dscvr. Check-ins are private by default and only shared if you mark
        them public. Messages are visible only to participants.
      </P>

      <H2>Service providers</H2>
      <P>
        We use Google Firebase (authentication, database, storage, notifications),
        Stripe (payments), Sentry (crash reporting), and Google Maps/Places (venue
        data). Each receives only what it needs to do its job.
      </P>

      <H2>Your rights</H2>
      <P>
        You can edit your profile in the app, control check-in visibility, and delete
        your account entirely in-app (Settings → Delete Account). Deletion is permanent
        and removes your profile, content, social graph, and stored media.
      </P>
      <P>
        For California (CCPA), EU/UK (GDPR), and similar jurisdictions, you have the
        right to access, correct, delete, and port your data. Email{" "}
        <a href="mailto:privacy@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>
          privacy@dscvrapp.co
        </a>
        {" "}with any request and we&apos;ll respond within 30 days.
      </P>

      <H2>Security</H2>
      <P>
        Data is encrypted in transit (TLS) and at rest. Access is controlled and logged.
        We disclose breaches within 72 hours of discovery, regardless of jurisdiction.
      </P>

      <H2>Children</H2>
      <P>
        dscvr is not directed at children under 13, and we do not knowingly collect
        data from them.
      </P>

      <H2>Changes to this policy</H2>
      <P>
        If we materially change this policy, we&apos;ll notify you in the app before
        the change takes effect. Minor changes (typo fixes, link updates) get a quiet
        update with the &ldquo;Last updated&rdquo; date above.
      </P>

      <H2>Contact</H2>
      <P>
        <a href="mailto:privacy@dscvrapp.co" className="font-semibold underline" style={{ color: "#E500A4" }}>privacy@dscvrapp.co</a>{" "}
        for any privacy question. A human reads it, usually within one business day.
      </P>
    </EditorialPage>
  );
}
