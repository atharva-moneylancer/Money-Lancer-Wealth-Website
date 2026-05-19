import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Premium Products",
  description: "High-yield NCDs, sovereign gold bonds, corporate bonds, and structured debt — fixed income redefined for HNIs.",
  openGraph: { title: "Premium Products | Money Lancer Wealth", description: "Curated fixed income instruments for high-net-worth investors." },
};

const FEATURES = [
  { title: "High-Yield NCDs", desc: "Carefully screened non-convertible debentures from quality issuers offering superior yields compared to traditional instruments." },
  { title: "Sovereign Gold Bonds", desc: "Government-backed gold bonds with 2.5% annual interest plus gold appreciation — the most tax-efficient way to own gold." },
  { title: "Corporate Bonds", desc: "Curated corporate bond portfolios across credit ratings, maturities, and sectors for stable income generation." },
  { title: "Fixed Maturity Products", desc: "Predictable returns with defined maturity dates — ideal for goal-based investing with tax efficiency." },
  { title: "Perpetual Bonds", desc: "Subordinated perpetual instruments from AAA-rated banks and financial institutions for yield enhancement." },
  { title: "Structured Debt", desc: "Bespoke debt structures with enhanced security, higher yields, and specific risk mitigation features." }
];

export default function Page() {
  return (
    <ServicePage
      eyebrow="Premium Products"
      title="Premium Products"
      titleGold="Fixed income redefined."
      tagline="Yield, quality, and predictability — without compromise."
      desc="India's fixed-income landscape has evolved beyond FDs and government bonds. We give you access to curated high-quality debt instruments that deliver superior risk-adjusted returns while preserving capital."
      icon="◆"
      backHref="/"
      backLabel="Back to home"
      features={FEATURES}
      ctaText="Explore Premium Products"
    />
  );
}
