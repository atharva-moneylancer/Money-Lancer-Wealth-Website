import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "Repatriation & FEMA Compliance",
  description: "NRE and NRO repatriation rules, Form 15CA/15CB filing, property sale proceeds, and LRS — move money across borders legally and efficiently.",
  openGraph: { title: "Repatriation & FEMA | Money Lancer Wealth", description: "End-to-end repatriation and FEMA compliance for NRIs." },
};
export default function Repatriation() {
  return <ServicePage
    eyebrow="NRI Corner · FEMA"
    title="Repatriation &"
    titleGold="FEMA Compliance"
    tagline="Move money across borders. Legally. Efficiently."
    desc="Repatriating money out of India involves FEMA regulations, RBI compliance, tax clearances, and bank paperwork. We handle the entire process — from sale of assets to final remittance — so nothing gets stuck."
    icon="⊕"
    backHref="/nri"
    backLabel="Back to NRI Corner"
    features={[
      { title: "NRE Repatriation (Unlimited)", desc: "Funds in NRE accounts and NRE FDs are fully and freely repatriable — no limits, no RBI approval needed." },
      { title: "NRO Repatriation (USD 1M/year)", desc: "Up to USD 1 million per year can be repatriated from NRO accounts after tax payment and filing Form 15CA/15CB." },
      { title: "Property Sale Proceeds", desc: "Repatriation of property sale proceeds has specific rules on number of properties, holding period, and TDS compliance. We manage the full process." },
      { title: "Form 15CA / 15CB", desc: "Any foreign remittance requires Form 15CA (self-declaration) and Form 15CB (CA certificate). We file both accurately and efficiently." },
      { title: "LRS (Liberalised Remittance Scheme)", desc: "Resident Indians can remit up to USD 250,000/year under LRS. We advise on the best use of LRS limits for overseas investments." },
      { title: "FEMA Compliance Advisory", desc: "Ongoing compliance for NRIs with Indian assets — ensuring all holdings, remittances, and investments remain FEMA-compliant." },
    ]}
    faqs={[
      { q: "How much can I repatriate from India in a year?", a: "From NRE accounts — unlimited. From NRO accounts — up to USD 1 million per financial year after applicable taxes." },
      { q: "I sold my flat in India. Can I send the money abroad?", a: "Yes, with conditions — repatriation is allowed for up to 2 residential properties, subject to TDS compliance, Form 15CB filing, and FEMA guidelines." },
      { q: "What is Form 15CB?", a: "Form 15CB is a certificate issued by a Chartered Accountant confirming that taxes have been paid or provided for on the amount being remitted abroad." },
    ]}
  />;
}
