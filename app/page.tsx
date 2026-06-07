import { HeroClaim } from "@/components/acts/HeroClaim";
import { DiscoverYourCity } from "@/components/acts/DiscoverYourCity";
import { TheFeed } from "@/components/acts/TheFeed";
import { TheMap } from "@/components/acts/TheMap";
import { HowItFlows } from "@/components/acts/HowItFlows";
import { HiddenGems } from "@/components/acts/HiddenGems";
import { CreatorCommunity } from "@/components/acts/CreatorCommunity";
import { Recs } from "@/components/acts/Recs";
import { Venues } from "@/components/acts/Venues";
import { EventsNightlife } from "@/components/acts/EventsNightlife";
import { PersonalizedDiscovery } from "@/components/acts/PersonalizedDiscovery";
import { InvestorEcosystem } from "@/components/acts/InvestorEcosystem";
import { FinalCTA } from "@/components/acts/FinalCTA";

export default function Home() {
  return (
    <>
      {/* 01 Hero — white */}
      <HeroClaim />
      {/* 02 Discover Your City — Pulse Pink */}
      <DiscoverYourCity />
      {/* 03 The Feed — Vibe Blue */}
      <TheFeed />
      {/* 04 The Map — Night Drive */}
      <TheMap />
      {/* 05 How it flows — Night Drive (pinned horizontal) */}
      <HowItFlows />
      {/* 06 Hidden Gems — Royal Purple */}
      <HiddenGems />
      {/* 07 Creator & Community — Seafoam Teal */}
      <CreatorCommunity />
      {/* 08 Recs — brand gradient */}
      <Recs />
      {/* No curtain between Recs and Venues — the curtain section was
          reading as empty lavender dead space. Recs ends on its own gradient
          and Venues starts on white; the hard transition is the price for
          eliminating the wasted band. */}
      {/* 09 Venues + Reviews — white */}
      <Venues />
      {/* 10 Events & Nightlife — Pulse Pink → night */}
      <EventsNightlife />
      {/* 11 Personalized Discovery — Royal Purple */}
      <PersonalizedDiscovery />
      {/* 12 Investor / Business — Night Drive */}
      <InvestorEcosystem />
      {/* 13 Final CTA — brand gradient */}
      <FinalCTA />
    </>
  );
}
