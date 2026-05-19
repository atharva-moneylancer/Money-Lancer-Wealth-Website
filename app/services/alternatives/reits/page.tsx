import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "REITs & InvITs",
  description: "Earn stable income through Real Estate Investment Trusts and Infrastructure Investment Trusts with professional management.",
  openGraph: { title: "REITs & InvITs | Money Lancer Wealth", description: "Stable income through professionally managed real estate and infrastructure trusts." },
};
export default function REITs() {
  return <ServicePage
    eyebrow="Alternatives · REITs & InvITs"
    title="REITs &"
    titleGold="InvITs"
    tagline="Real assets. Real income. Listed liquidity."
    desc="Real Estate Investment Trusts (REITs) and Infrastructure Investment Trusts (InvITs) let you invest in premium commercial real estate and infrastructure projects with the liquidity of listed securities. Earn stable income distributions while holding institutionally managed assets."
    icon="⬢"
    backHref="/services/alternatives"
    backLabel="Back to Alternatives"
    features={[
      { title: "Commercial Real Estate (REITs)", desc: "Invest in Grade-A office parks, malls, and warehousing facilities managed by professional teams with SEBI oversight." },
      { title: "Infrastructure Assets (InvITs)", desc: "Gain exposure to roads, power transmission lines, pipelines, and renewable energy assets with regulated tariffs and long-term contracts." },
      { title: "Quarterly Income Distributions", desc: "Mandatory 90% distribution of net income ensures regular quarterly cash flows — ideal for wealth preservation." },
      { title: "Listed & Liquid", desc: "Unlike direct real estate, REITs and InvITs trade on stock exchanges, offering daily liquidity at transparent prices." },
      { title: "Inflation Hedge", desc: "Rental escalations and tariff revisions built into underlying contracts provide natural inflation protection over time." },
      { title: "Portfolio Construction", desc: "We build diversified REIT/InvIT portfolios across sectors and geographies for optimal yield and risk balance." },
    ]}
    faqs={[
      { q: "What is the minimum investment?", a: "Listed REITs and InvITs can be purchased for as low as ₹10,000–₹15,000 through stock exchanges, making them very accessible." },
      { q: "How are distributions taxed?", a: "REIT/InvIT distributions have multiple components — interest (taxable at slab), dividend (exempt), and return of capital. Overall tax efficiency is high." },
      { q: "Can NRIs invest in REITs?", a: "Yes. NRIs can invest in listed REITs and InvITs through their NRE/NRO demat accounts on a repatriable or non-repatriable basis." },
    ]}
  />;
}
