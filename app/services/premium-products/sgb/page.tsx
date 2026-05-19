import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Sovereign Gold Bonds",
  description: "Government-backed gold bonds with 2.5% annual interest plus gold appreciation — the most tax-efficient way to own gold.",
  openGraph: { title: "Sovereign Gold Bonds | Money Lancer Wealth", description: "Tax-efficient gold ownership through Sovereign Gold Bonds." },
};
export default function SGB() {
  return <ServicePage
    eyebrow="Premium Products · Gold"
    title="Sovereign"
    titleGold="Gold Bonds"
    tagline="The most tax-efficient way to own gold."
    desc="Sovereign Gold Bonds (SGBs) are government securities issued by RBI, denominated in grams of gold. They offer gold price appreciation plus 2.5% annual interest — with zero capital gains tax on maturity. The definitive gold investment for long-term wealth preservation."
    icon="◈"
    backHref="/services/premium-products"
    backLabel="Back to Premium Products"
    features={[
      { title: "Zero Capital Gains on Maturity", desc: "Gains on SGBs held to 8-year maturity are completely exempt from capital gains tax — a massive advantage over physical gold and gold ETFs." },
      { title: "2.5% Annual Interest", desc: "Earn 2.5% p.a. on the issue price, paid semi-annually. This is over and above gold price appreciation." },
      { title: "Government Guarantee", desc: "SGBs are sovereign instruments — backed by the Government of India. Zero credit risk, zero storage risk." },
      { title: "No Storage or Making Charges", desc: "Unlike physical gold, there are no lockers, insurance, or making charges. You hold the bond digitally in your demat account." },
      { title: "Secondary Market Liquidity", desc: "SGBs are listed on BSE/NSE. You can exit before maturity through the exchange, though at prevailing market prices." },
      { title: "Strategic Accumulation", desc: "We track SGB tranche issuances and secondary market discounts to help you build a gold allocation at the best entry points." },
    ]}
    faqs={[
      { q: "What is the holding period?", a: "SGBs have an 8-year tenure with early redemption windows at years 5, 6, and 7 on interest payment dates." },
      { q: "Can I pledge SGBs as collateral?", a: "Yes. SGBs can be used as collateral for loans from banks and NBFCs, providing liquidity without selling." },
      { q: "Can NRIs buy SGBs?", a: "No. SGBs are currently not available for fresh purchase by NRIs. However, NRIs can continue to hold SGBs acquired when they were resident Indians." },
    ]}
  />;
}
