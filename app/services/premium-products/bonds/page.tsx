import type { Metadata } from "next";
import { ProductShelf } from "@/components/ProductShelf";
import { PRODUCTS } from "@/data/products";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Bonds & NCDs",
  description: "Carefully screened corporate bonds, tax-free bonds, and non-convertible debentures for stable income generation.",
  openGraph: { title: "Bonds & NCDs | Money Lancer Wealth", description: "Curated bond and NCD investment opportunities." },
};
export default function Bonds() {
  return (
    <ServicePage
      eyebrow="Premium Products · Fixed Income"
      title="Bonds &"
      titleGold="NCDs"
      tagline="Better yields. Better structure."
      desc="Move beyond FDs. Corporate bonds and non-convertible debentures from quality issuers offer higher post-tax yields, defined cash flows, and better credit structures than traditional savings instruments."
      icon="◆"
      backHref="/services/premium-products"
      backLabel="Back to Premium Products"
      features={[
        { title: "AAA to A-rated Corporate Bonds", desc: "Carefully screened bonds from banks, NBFCs, and corporates across credit ratings — with full transparency on issuer financials." },
        { title: "Secured NCDs", desc: "Asset-backed non-convertible debentures from quality real estate and infrastructure issuers offering 10–14% yields." },
        { title: "Tax-Free Bonds", desc: "Government-backed infrastructure bonds with tax-free interest — ideal for high-income earners in the 30% tax bracket." },
        { title: "Bond Laddering Strategy", desc: "We build staggered maturity portfolios to ensure regular liquidity while maximising yield across the interest rate cycle." },
        { title: "Secondary Market Bonds", desc: "Access bonds on secondary markets at discounts to face value — enhancing yield-to-maturity without taking credit risk." },
        { title: "STRIPS & Zero-Coupon Bonds", desc: "Deep discount instruments ideal for long-term goals — accumulate at a fraction of face value and receive full value at maturity." },
      ]}
      faqs={[
        { q: "What is the minimum investment?", a: "Listed bonds can be purchased for as low as ₹10,000. Unlisted/private placement NCDs typically require ₹10 lakh minimum." },
        { q: "How is bond interest taxed?", a: "Interest income is taxed at your income slab rate. Capital gains on listed bonds held for over 12 months are taxed at 10% (LTCG)." },
        { q: "What is the risk of corporate bonds?", a: "Credit risk (issuer default) is the primary risk. We mitigate this by focusing on secured, investment-grade bonds from financially strong issuers." },
      ]}
    >
      <ProductShelf
        products={PRODUCTS.filter((p) => p.category === "Bonds")}
        title="Featured Bond Products"
        subtitle="Curated fixed-income solutions for stable returns."
      />
    </ServicePage>
  );
}
