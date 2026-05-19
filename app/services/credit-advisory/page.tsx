import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Credit Advisory | Money Lancer Wealth",
  description:
    "Loan-against-portfolio, LRD, structured credit and HNI lending solutions — unlock liquidity without selling your investments.",
  openGraph: {
    title: "Credit Advisory | Money Lancer Wealth",
    description:
      "Loan-against-portfolio, LRD, structured credit and HNI lending solutions from Money Lancer Wealth.",
  },
};

const FEATURES = [
  { title: "Loan Against Portfolio", desc: "Borrow against your equity, mutual fund, or bond portfolio at competitive rates — without liquidating your positions or triggering capital gains." },
  { title: "Loan Against Property (LRD)", desc: "Leverage residential or commercial property for working capital, business expansion, or new investments. Structured for HNI-scale requirements." },
  { title: "Structured Credit Solutions", desc: "Bespoke lending structures for complex needs — promoter funding, ESOP financing, margin funding, and bridge loans tailored to your situation." },
  { title: "Overdraft Against Securities", desc: "Flexible credit lines backed by your investments. Draw and repay as needed — pay interest only on what you use." },
  { title: "Multi-Lender Rate Negotiation", desc: "We work across banks and NBFCs to secure the most competitive rates and terms for your borrowing profile and collateral." },
  { title: "Tax-Efficient Leverage", desc: "Strategic use of debt to fund new investments while preserving existing positions — optimising for after-tax returns across your portfolio." },
];

const FAQS = [
  { q: "What can I pledge as collateral for a loan against portfolio?", a: "Most listed equities, mutual fund units (equity and debt), bonds, and insurance policies are accepted. We help identify which holdings in your portfolio attract the best loan-to-value ratios." },
  { q: "What loan-to-value (LTV) ratio can I expect?", a: "LTV varies by collateral — typically 50-70% for equities, 70-80% for mutual funds, and 75-85% for bonds and FDs. We negotiate the highest LTV available across our lending partners." },
  { q: "Does a loan against portfolio trigger capital gains tax?", a: "No. Pledging securities as collateral does not constitute a sale and therefore does not trigger any capital gains liability. Your investments continue to earn returns while serving as collateral." },
];

export default function Page() {
  return (
    <ServicePage
      eyebrow="Credit Advisory"
      title="Credit Advisory"
      titleGold="Unlock liquidity, keep your portfolio."
      tagline="Borrow smart — without selling a single share."
      desc="Your portfolio is an asset, not just an investment. We help HNIs and corporates access competitive credit lines backed by their existing holdings — so you can fund new opportunities without triggering capital gains or losing long-term positions."
      backHref="/services"
      backLabel="All solutions"
      features={FEATURES}
      faqs={FAQS}
      ctaPrimary={{ label: "Discuss credit options", href: "/contact" }}
    />
  );
}
