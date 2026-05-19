import type { Metadata } from "next";
import { ProductShelf } from "@/components/ProductShelf";
import { PRODUCTS } from "@/data/products";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Portfolio Management Services (PMS)",
  description: "Discretionary equity management by SEBI-registered portfolio managers. Direct stock ownership, personalised strategies. Minimum ₹50 lakh.",
  openGraph: { title: "PMS | Money Lancer Wealth", description: "Institutional-grade equity management, personalised to you." },
};

export default function PMS() {
  return (
    <ServicePage
      eyebrow="Alternatives · PMS"
      title="Portfolio Management Services"
      tagline="Institutional-grade equity management, personalised to you."
      desc="PMS gives you direct ownership of stocks managed by SEBI-registered portfolio managers. Unlike mutual funds, PMS portfolios are customised, transparent, and tailored to your risk and return goals. Minimum investment ₹50 lakh."
      icon="◈"
      backHref="/services/alternatives"
      backLabel="Back to Alternatives"
      features={[
        { title: "Direct Stock Ownership", desc: "Stocks are held in your own demat account — full transparency, no pooled structures, and clear attribution of returns." },
        { title: "Customised Portfolios", desc: "Your portfolio is built around your tax situation, existing holdings, risk appetite, and investment horizon." },
        { title: "SEBI-Registered Managers", desc: "We partner only with top-rated, SEBI-registered portfolio managers with proven long-term track records." },
        { title: "Concentrated High-Conviction", desc: "PMS managers typically hold 15–25 high-conviction stocks, not 80+ — resulting in more meaningful alpha generation." },
        { title: "Detailed Reporting", desc: "Monthly statements, trade rationale, and performance attribution reports keep you fully informed at all times." },
        { title: "Manager Comparison & Selection", desc: "We compare 50+ PMS managers across strategy, style, AUM, drawdowns, and long-term CAGR to find the right fit." },
      ]}
      faqs={[
        { q: "What is the minimum investment for PMS?", a: "SEBI mandates a minimum investment of ₹50 lakh per PMS. Some managers have higher minimums for specific strategies." },
        { q: "How is PMS different from a mutual fund?", a: "In a mutual fund, you own units of a pooled vehicle. In PMS, you own the actual stocks directly in your demat account, with a customised portfolio." },
        { q: "What fees do PMS managers charge?", a: "Fee structures vary — fixed management fees (typically 1–2.5% p.a.), profit-sharing (15–20% above a hurdle), or a combination. We help you evaluate the total cost." },
        { q: "Can NRIs invest in PMS?", a: "Yes. NRIs can invest in PMS through their NRE or NRO accounts, subject to repatriation rules and FEMA guidelines." },
      ]}
      ctaText="Explore PMS strategies"
    >
      <ProductShelf
        products={PRODUCTS.filter((p) => p.category === "PMS")}
        title="Featured PMS Strategies"
        subtitle="Vetted, SEBI-registered portfolio managers we work with."
      />
    </ServicePage>
  );
}
