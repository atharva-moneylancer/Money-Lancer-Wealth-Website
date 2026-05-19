import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "NRI Taxation in India",
  description: "Residency determination, TDS on investments, DTAA benefits, ITR filing, and capital gains — NRI taxation simplified.",
  openGraph: { title: "NRI Taxation | Money Lancer Wealth", description: "Navigate NRI taxation in India — TDS, DTAA, ITR, and capital gains." },
};
export default function NRITaxation() {
  return <ServicePage
    eyebrow="NRI Corner · Taxation"
    title="NRI Taxation"
    titleGold="in India"
    tagline="Know exactly what you owe — and what you don't."
    desc="NRI taxation in India is complex — residency determination, TDS on investments, DTAA benefits, ITR filing obligations, and foreign asset disclosures. Our team ensures you're compliant, optimised, and never overpaying."
    icon="◉"
    backHref="/nri"
    backLabel="Back to NRI Corner"
    features={[
      { title: "Residency Determination", desc: "Your tax residency in India depends on days of physical presence. We determine your status (NRI / RNOR / Resident) each year accurately." },
      { title: "TDS on NRI Investments", desc: "Banks and companies deduct TDS on NRO interest, dividends, and capital gains. We help claim refunds and apply DTAA rates to reduce TDS." },
      { title: "Double Taxation Avoidance (DTAA)", desc: "India has DTAAs with 90+ countries. We apply the right treaty provisions so you're not taxed twice on the same income." },
      { title: "ITR Filing for NRIs", desc: "NRIs must file ITR in India if Indian income exceeds ₹2.5L or if they want to claim TDS refunds. We handle end-to-end filing." },
      { title: "Capital Gains on Investments", desc: "Different rates apply to equity (10%/15%), debt (20% with indexation), property, and unlisted shares. We optimise your gains structuring." },
      { title: "Foreign Asset Disclosure", desc: "If you're a resident Indian for tax purposes, foreign assets must be disclosed in Schedule FA. Non-disclosure attracts severe penalties." },
    ]}
    faqs={[
      { q: "Do NRIs need to file ITR in India?", a: "NRIs must file if Indian-source income exceeds ₹2.5 lakh, or if they want to claim refund of TDS deducted on investments." },
      { q: "What rate is TDS deducted on NRO interest?", a: "TDS on NRO interest is 30% + surcharge + cess. Under DTAA, this may be reduced to 10–15% for residents of treaty countries." },
      { q: "I returned to India last year — what's my tax status?", a: "Returning NRIs may qualify as RNOR (Resident but Not Ordinarily Resident) for up to 3 years, exempting certain foreign income. We assess your specific situation." },
    ]}
  />;
}
