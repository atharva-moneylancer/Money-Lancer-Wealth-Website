import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Unlisted Equities & Pre-IPO",
  description: "Pre-IPO and unlisted shares in high-growth companies — access deals typically reserved for institutions.",
  openGraph: { title: "Unlisted Equities | Money Lancer Wealth", description: "Pre-IPO access for qualified investors." },
};
export default function Unlisted() {
  return <ServicePage
    eyebrow="Alternatives · Unlisted"
    title="Unlisted Equities"
    titleGold="& Pre-IPO"
    tagline="Get in before the crowd."
    desc="Unlisted shares let you invest in high-growth companies before they list on stock exchanges. These are typically available through ESOPs, promoter secondary sales, or private placements — and offer significant upside when the company eventually IPOs or gets acquired."
    icon="◇"
    backHref="/services/alternatives"
    backLabel="Back to Alternatives"
    features={[
      { title: "Pre-IPO Opportunities", desc: "Access shares of companies 12–36 months before their expected IPO at a fraction of the eventual listing price." },
      { title: "ESOP Liquidity", desc: "Employees with vested ESOPs can sell shares on secondary markets. We facilitate compliant, fair-priced transactions." },
      { title: "Curated Deal Flow", desc: "We source unlisted shares from verified secondary sellers — no grey market risks, all transactions are legally documented." },
      { title: "Promoter Secondary Sales", desc: "Buy directly from promoters or early investors seeking partial liquidity at negotiated prices." },
      { title: "Due Diligence Support", desc: "We provide financial analysis, cap table review, and valuation benchmarking before any unlisted investment recommendation." },
      { title: "Exit Strategy", desc: "We track IPO timelines and strategic sale opportunities to help you time exits and maximise returns." },
    ]}
    faqs={[
      { q: "How are unlisted shares transferred?", a: "Unlisted shares are transferred via off-market transfer (DIS slip or CDSL/NSDL transfer) between demat accounts. All transfers are documented." },
      { q: "What is the tax treatment?", a: "Unlisted shares held for more than 24 months are taxed at 20% with indexation (LTCG). Short-term gains are taxed at your slab rate." },
      { q: "Is there liquidity risk?", a: "Yes — unlisted shares have no guaranteed exit. We recommend investing only what you can hold for 2–5 years until a liquidity event occurs." },
    ]}
  />;
}
