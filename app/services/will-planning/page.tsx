import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Estate Structuring | Money Lancer Wealth",
  description:
    "Wills, trusts, succession structuring, and NRI estate advisory — protect what you have built, transfer it exactly as you intend.",
  openGraph: {
    title: "Estate Structuring | Money Lancer Wealth",
    description:
      "Wills, trusts, succession structuring, and cross-border estate advisory from Money Lancer Wealth.",
  },
};

const FEATURES = [
  { title: "Will Drafting & Review", desc: "Legally sound, clearly worded will preparation with the help of experienced legal professionals — covering all assets." },
  { title: "Asset Mapping", desc: "Comprehensive cataloguing of all financial and physical assets including bank accounts, investments, property, and digital assets." },
  { title: "Nominee Alignment", desc: "Ensuring all financial instruments have correct nominees, and that nominees are aligned with your overall estate structure." },
  { title: "Trust Structuring", desc: "Private family trusts for seamless wealth transfer, asset protection, and avoiding lengthy probate proceedings." },
  { title: "NRI Estate Advisory", desc: "Cross-border estate structuring covering assets in India and abroad — navigating FEMA, inheritance laws, and tax treaties." },
  { title: "Succession Advisory", desc: "Business succession structuring for promoters and entrepreneurs — structured buyouts, family settlements, and continuity frameworks." },
];

const FAQS = [
  { q: "Do I need a will if I have nominees on all my accounts?", a: "Yes. Nominees are trustees, not beneficiaries — they hold assets until the legal heir is determined. Without a will, the actual distribution follows inheritance law, which may not reflect your wishes." },
  { q: "How is a private family trust different from a will?", a: "A trust transfers assets during your lifetime and avoids probate entirely. It offers stronger asset protection, confidentiality, and continuity of management — ideal for complex or high-value estates." },
  { q: "I'm an NRI. Which country's laws apply to my Indian assets?", a: "Indian law governs assets situated in India, regardless of your residential status. However, tax implications in your country of residence depend on your domicile and applicable tax treaties — we coordinate both." },
];

export default function Page() {
  return (
    <ServicePage
      eyebrow="Wills & Trusts"
      title="Estate Structuring"
      titleGold="Protect what you've built."
      tagline="Wills, trusts, succession — done properly."
      desc="Most HNIs have no will, misaligned nominees, and no succession framework. We help you build a robust estate structure so your wealth transfers exactly as you intend — swiftly, privately, and without disputes."
      backHref="/services"
      backLabel="All solutions"
      features={FEATURES}
      faqs={FAQS}
      ctaPrimary={{ label: "Start your estate structure", href: "/contact" }}
    />
  );
}
