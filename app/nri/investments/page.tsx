import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "NRI Investment Options in India",
  description: "Mutual funds, PMS, AIF, direct equity, real estate, and bonds — a complete guide to what NRIs can invest in from abroad.",
  openGraph: { title: "NRI Investment Options | Money Lancer Wealth", description: "Complete guide to NRI investment options in India." },
};
export default function NRIInvestments() {
  return <ServicePage
    eyebrow="NRI Corner · Investments"
    title="NRI Investment"
    titleGold="Options in India"
    tagline="India's growth story — from anywhere in the world."
    desc="NRIs can invest across most Indian asset classes — equities, mutual funds, PMS, AIFs, bonds, real estate, and more. Each has its own account, compliance, and tax requirements. We simplify the entire landscape."
    icon="◇"
    backHref="/nri"
    backLabel="Back to NRI Corner"
    features={[
      { title: "Mutual Funds (NRI-Compliant)", desc: "Most Indian AMCs accept NRI investments via NRE/NRO accounts. Certain US/Canada-based NRIs have restrictions — we navigate these for you." },
      { title: "Direct Equity (PIS Route)", desc: "NRIs can buy Indian stocks through a Portfolio Investment Scheme (PIS) account linked to their NRE/NRO bank account." },
      { title: "PMS for NRIs", desc: "NRIs can invest in SEBI-registered PMS through NRE/NRO accounts, with full transparency and professional management." },
      { title: "AIFs for NRIs", desc: "Category I, II, and III AIFs are open to NRI investors, subject to fund-level restrictions and FEMA compliance." },
      { title: "Real Estate Investment", desc: "NRIs can purchase residential and commercial property in India (except agricultural land). We advise on financing, TDS, and repatriation of sale proceeds." },
      { title: "Fixed Income & Bonds", desc: "NRIs can invest in government securities, corporate bonds, and NCDs through designated accounts. We identify the highest-yielding, tax-efficient options." },
    ]}
    faqs={[
      { q: "Can US-based NRIs invest in Indian mutual funds?", a: "Many AMCs don't accept investments from US/Canada-based NRIs due to FATCA/FBAR compliance. A few do — we identify which funds and AMCs are accessible to you." },
      { q: "What is a PIS account?", a: "Portfolio Investment Scheme (PIS) is an RBI permission that allows NRIs to buy and sell shares on Indian stock exchanges through a designated bank account." },
      { q: "Can NRIs invest in IPOs?", a: "Yes. NRIs can apply for Indian IPOs through the ASBA process using their NRE/NRO accounts and PIS permission." },
    ]}
  />;
}
