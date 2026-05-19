import type { Metadata } from "next";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "Concierge Services",
  description: "Your personal financial command centre — KYC coordination, cross-border tax filing, document management, and lifestyle services.",
  openGraph: { title: "Concierge Services | Money Lancer Wealth", description: "Family-office concierge services from Money Lancer Wealth." },
};

const FEATURES = [
  { title: "Global Account Setup", desc: "Assistance with opening NRE/NRO/FCNR accounts, international brokerage accounts, and global banking relationships." },
  { title: "Cross-Border Tax Filing", desc: "Coordinated tax filing in India and your country of residence — ITR, FBAR, foreign income disclosures, and more." },
  { title: "FEMA & RBI Compliance", desc: "Expert guidance on repatriation, LRS transfers, ODI, and all FEMA/RBI regulations affecting NRI wealth." },
  { title: "Document & KYC Management", desc: "End-to-end KYC coordination across banks, AMCs, and brokers so you never chase paperwork again." },
  { title: "Premium Lifestyle Services", desc: "Introductions to premium lifestyle networks — airport concierge, priority banking relationships, and private event access." },
  { title: "Dedicated Relationship Manager", desc: "A single point of contact for every financial query, coordination task, and advisory need — available on your schedule." }
];

export default function Page() {
  return (
    <ServicePage
      eyebrow="Concierge Services"
      title="Concierge Services"
      titleGold="Your personal financial command centre."
      tagline="Beyond advice — we handle the complexity."
      desc="We eliminate the paperwork, coordination burden, and regulatory complexity that comes with managing wealth across borders and institutions. You focus on your goals; we handle everything else."
      icon="◎"
      backHref="/"
      backLabel="Back to home"
      features={FEATURES}
      ctaText="Enquire About Concierge"
      accentColor="teal"
    />
  );
}
