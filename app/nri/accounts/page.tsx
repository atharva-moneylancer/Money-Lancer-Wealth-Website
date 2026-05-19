import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";
export const metadata: Metadata = {
  title: "NRE / NRO / FCNR Accounts",
  description: "Optimal NRI banking structure — NRE, NRO, and FCNR accounts explained with repatriation rules, tax implications, and setup assistance.",
  openGraph: { title: "NRE / NRO / FCNR Accounts | Money Lancer Wealth", description: "Design the optimal NRI banking structure with Money Lancer Wealth." },
};
export default function NRIAccounts() {
  return <ServicePage
    eyebrow="NRI Corner · Banking"
    title="NRE / NRO /"
    titleGold="FCNR Accounts"
    tagline="The right account structure changes everything."
    desc="Most NRIs hold the wrong mix of accounts — paying unnecessary TDS, missing repatriation opportunities, or keeping money in low-yield instruments. We help you design an optimal NRI banking structure from day one."
    icon="◈"
    backHref="/nri"
    backLabel="Back to NRI Corner"
    features={[
      { title: "NRE Account (Non-Resident External)", desc: "INR account funded from foreign earnings. Interest is tax-free in India. Fully repatriable. Best for parking foreign income in India." },
      { title: "NRO Account (Non-Resident Ordinary)", desc: "INR account for Indian-source income (rent, dividends, pension). Interest taxed at 30%. Repatriation capped at USD 1M/year." },
      { title: "FCNR Account (Foreign Currency NR)", desc: "Fixed deposits in foreign currency (USD, GBP, EUR, etc.). No exchange rate risk. Tax-free interest. Fully repatriable." },
      { title: "NRE vs NRO: Which to Use When", desc: "We map your income sources, investment goals, and repatriation needs to recommend the optimal split between account types." },
      { title: "Joint Account Structuring", desc: "NRE/NRO accounts can be held jointly with resident Indians — we advise on the right structure for family wealth management." },
      { title: "Account Opening Assistance", desc: "End-to-end KYC coordination with leading banks for NRE/NRO/FCNR account opening — without you needing to visit India." },
    ]}
    faqs={[
      { q: "Can I convert my existing savings account to NRO?", a: "Yes. Once you become an NRI, your resident savings account must be redesignated as an NRO account. We help manage this transition." },
      { q: "Is NRE interest really tax-free?", a: "Yes — NRE account interest is fully exempt from Indian income tax under Section 10(4) of the Income Tax Act, as long as you maintain NRI status." },
      { q: "What is the repatriation limit from NRO?", a: "You can repatriate up to USD 1 million per financial year from NRO accounts after paying applicable taxes and submitting Form 15CA/15CB." },
    ]}
  />;
}
