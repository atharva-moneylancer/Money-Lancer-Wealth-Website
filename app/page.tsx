import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { StatsStrip } from "@/components/home/StatsStrip";
import { WhoWeServe } from "@/components/home/WhoWeServe";
import { Services } from "@/components/home/Services";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { FeaturedFunds } from "@/components/home/FeaturedFunds";
import { AccreditedCTA } from "@/components/home/AccreditedCTA";
import { NriStrip } from "@/components/home/NriStrip";
import { Process } from "@/components/home/Process";
import { FounderSpotlight } from "@/components/home/FounderSpotlight";
import { InsightsTeaser } from "@/components/home/InsightsTeaser";
import { PrivateCTA } from "@/components/home/PrivateCTA";

export const metadata: Metadata = {
  title: "Money Lancer Wealth — Premium Wealth Management for NRIs, HNIs & Corporates",
  description:
    "PMS, AIF, GIFT City, NRI structuring, structured products and family-office concierge — delivered by a team managing Indian family wealth since 1999.",
  openGraph: {
    title: "Money Lancer Wealth — Premium Wealth Management",
    description:
      "PMS, AIF, GIFT City, NRI structuring, structured products and family-office concierge.",
  },
};

export const revalidate = 600;

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <WhoWeServe />
      <Services />
      <ProductShowcase />
      <FeaturedFunds />
      <AccreditedCTA />
      <NriStrip />
      <Process />
      <FounderSpotlight />
      <InsightsTeaser />
      <PrivateCTA />
    </>
  );
}
