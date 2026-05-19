import type { Metadata } from "next";
import { ProductShelf } from "@/components/ProductShelf";
import { PRODUCTS } from "@/data/products";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Alternative Investment Funds (AIF)",
  description: "Category I, II & III AIFs — private equity, venture capital, long-short equity, multi-strategy. Minimum ₹1 crore.",
  openGraph: { title: "AIF | Money Lancer Wealth", description: "Sophisticated strategies for sophisticated investors." },
};

export default function AIF() {
  return (
    <ServicePage
      eyebrow="Alternatives · AIF"
      title="Alternative Investment"
      titleGold="Funds (AIF)"
      tagline="Sophisticated strategies for sophisticated investors."
      desc="Category III AIFs are SEBI-regulated pooled investment vehicles that employ diverse or complex trading strategies — long-short equity, multi-strategy, event-driven — targeting absolute returns. Minimum investment ₹1 crore."
      icon="◇"
      backHref="/services/alternatives"
      backLabel="Back to Alternatives"
      features={[
        { title: "Long-Short Equity", desc: "Take both long and short positions to generate alpha in any market condition. Lower correlation to traditional equity indices." },
        { title: "Absolute Return Focus", desc: "AIF Cat III managers target positive returns regardless of market direction, with explicit downside protection mandates." },
        { title: "Diverse Strategy Palette", desc: "From quant-driven factor models to fundamental special situations — a breadth of strategies unavailable in public funds." },
        { title: "SEBI-Regulated Vehicles", desc: "All Cat III AIFs are registered with SEBI and comply with AIF Regulations 2012, offering a regulated framework for alternative investing." },
        { title: "Institutional Co-Investors", desc: "Access the same vehicles used by family offices, endowments, and institutional investors — now available to HNIs." },
        { title: "Tax Efficiency at Fund Level", desc: "Pass-through tax treatment at the investor level. Our advisors will help structure your investment to optimise tax outcomes." },
      ]}
      faqs={[
        { q: "What are the three categories of AIF?", a: "Cat I (social/infrastructure), Cat II (PE/VC/debt), Cat III (long-short, hedge fund strategies). We focus on Cat III for HNI investors." },
        { q: "What is the minimum investment for Cat III AIFs?", a: "SEBI mandates ₹1 crore minimum per fund. Some top-tier funds have higher minimums due to capacity constraints." },
        { q: "How liquid are Cat III AIFs?", a: "Liquidity varies by fund. Some offer quarterly or annual redemption windows; others have lock-in periods. We disclose this upfront for every fund we recommend." },
        { q: "How are AIF returns taxed?", a: "Cat III AIFs are pass-through structures. LTCG, STCG, and income are attributed directly to investors based on their proportional interest." },
      ]}
      ctaText="Explore AIF strategies"
      accentColor="teal"
    >
      <ProductShelf
        products={PRODUCTS.filter((p) => p.category === "AIF")}
        title="Featured AIF Funds"
        subtitle="Curated Category II and III funds from institutional managers."
      />
    </ServicePage>
  );
}
