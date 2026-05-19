import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Market-Linked Structured Notes",
  description: "Capital-protected and market-linked structures designed to optimise risk-return for your investment horizon.",
  openGraph: { title: "Structured Notes | Money Lancer Wealth", description: "Bespoke structured notes for sophisticated investors." },
};
export default function StructuredNotes() {
  return <ServicePage
    eyebrow="Premium Products · Structured"
    title="Market-Linked"
    titleGold="Structured Notes"
    tagline="Defined outcomes. Engineered for you."
    desc="Market-linked structured notes offer predefined payoff profiles tied to equity indices, interest rates, or commodities. For clients who want equity participation with a measure of capital comfort — or enhanced yield in specific market conditions."
    icon="◉"
    backHref="/services/premium-products"
    backLabel="Back to Premium Products"
    features={[
      { title: "Index-Linked Notes", desc: "Participate in Nifty 50 or Sensex upside with 80–100% capital protection. Ideal for conservative equity allocations." },
      { title: "Autocallable Structures", desc: "Earn above-market coupons that are paid and the note is called early if the index stays above a barrier level on observation dates." },
      { title: "Dual Currency Notes", desc: "USD/INR-linked notes for NRIs seeking currency-enhanced returns on short-to-medium term holdings." },
      { title: "Commodity-Linked Notes", desc: "Gold, silver, or crude-linked payoffs with capital protection — express commodity views with a safety net." },
      { title: "Tenor Flexibility", desc: "Notes available from 1 to 5 year tenors, aligned to specific financial goals like education, property purchase, or retirement." },
      { title: "Transparent Pricing", desc: "Full term sheet disclosure — underlying, participation rate, barriers, coupon triggers, and early redemption terms — before you invest." },
    ]}
    faqs={[
      { q: "What is the minimum investment?", a: "Typically ₹25 lakh to ₹1 crore depending on the issuer and complexity of the structure." },
      { q: "Who issues these notes?", a: "Leading Indian and international banks — scheduled commercial banks and Category I FPIs — act as issuers. We only work with investment-grade issuers." },
    ]}
  />;
}
