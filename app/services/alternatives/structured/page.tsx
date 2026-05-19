import type { Metadata } from "next";
import { ProductShelf } from "@/components/ProductShelf";
import { PRODUCTS } from "@/data/products";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Structured Products",
  description: "Capital-protected and market-linked structures designed to optimise risk-return for your specific investment horizon.",
  openGraph: { title: "Structured Products | Money Lancer Wealth", description: "Bespoke structured products for HNI portfolios." },
};
export default function Structured() {
  return (
    <ServicePage
      eyebrow="Alternatives · Structured"
      title="Structured"
      titleGold="Products"
      tagline="Engineered returns. Managed risk."
      desc="Structured products combine fixed income instruments with derivatives to create custom risk-return profiles. Whether you want capital protection with equity upside, leveraged participation, or yield enhancement — we design solutions for your specific goals."
      icon="◉"
      backHref="/services/alternatives"
      backLabel="Back to Alternatives"
      features={[
        { title: "Capital-Protected Notes", desc: "100% principal protection at maturity with market-linked upside participation — suitable for conservative HNIs seeking equity exposure." },
        { title: "Market-Linked Debentures (MLDs)", desc: "Tax-efficient instruments offering returns linked to equity indices, gold, or interest rates with defined tenors." },
        { title: "Yield Enhancement Structures", desc: "Autocallable notes and barrier structures that offer above-market yields in range-bound or mildly bullish markets." },
        { title: "Principal-at-Risk Products", desc: "Higher participation rates and leveraged structures for sophisticated investors comfortable with partial principal risk." },
        { title: "Custom Tenor & Currency", desc: "We structure products in INR or USD with tenors ranging from 6 months to 5 years, aligned to your liquidity needs." },
        { title: "Issuer Due Diligence", desc: "We only work with high-rated bank issuers and NBFCs — evaluating credit quality, liquidity, and early redemption terms." },
      ]}
      faqs={[
        { q: "What is the minimum ticket size?", a: "Most structured products require ₹25 lakh to ₹1 crore minimum, depending on the issuer and structure complexity." },
        { q: "Are structured products liquid?", a: "Some have secondary market liquidity; most are best held to maturity. Early redemption is possible but may incur break costs." },
        { q: "How are MLDs taxed post-2023?", a: "Post the Finance Act 2023 amendments, MLD gains are taxed as short-term capital gains at slab rates, regardless of holding period. We advise on post-tax return comparisons." },
      ]}
    >
      <ProductShelf
        products={PRODUCTS.filter((p) => p.category === "Structured Product")}
        title="Featured Structured Products"
        subtitle="Capital-protected and yield-enhancement structures from top issuers."
      />
    </ServicePage>
  );
}
