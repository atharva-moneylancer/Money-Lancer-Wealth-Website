import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ServicePage } from "@/components/shared/ServicePage";

export const metadata: Metadata = {
  title: "GIFT City Investments | Money Lancer Wealth",
  description:
    "Invest globally from India through GIFT City's IFSC — USD-denominated products, zero capital gains tax, and access to international markets under Indian jurisdiction.",
  openGraph: {
    title: "GIFT City Investments | Money Lancer Wealth",
    description:
      "USD-denominated investing through India's International Financial Services Centre. Zero capital gains tax, global access.",
  },
};

const FEATURES = [
  { title: "IFSC AIFs", desc: "Category I, II, and III AIFs domiciled in GIFT City — invest in global assets through regulated fund structures with IFSCA oversight." },
  { title: "Global ETFs via NSE IFSC", desc: "Buy ETFs tracking S&P 500, Nasdaq 100, Hang Seng, and other global indices directly in USD through NSE IFSC." },
  { title: "Foreign Currency Bonds", desc: "USD and EUR-denominated bonds from Indian and global corporates — earn foreign currency yields without leaving India." },
  { title: "Offshore PMS", desc: "Portfolio management services operating from GIFT City, investing in global equities and fixed income in foreign currency." },
  { title: "Insurance Products (IFSC)", desc: "Life and annuity products from GIFT City-based insurers — often with better terms and USD denomination for NRIs." },
  { title: "GIFT City FDs", desc: "Foreign currency fixed deposits with banks operating in IFSC — no TDS, USD denomination, competitive rates." },
];

const FAQS = [
  { q: "Is GIFT City only for NRIs?", a: "No. Resident Indians, HNIs, family offices, and corporates can all invest through GIFT City's IFSC. It is designed to make global investing accessible from India." },
  { q: "What tax advantages does GIFT City offer?", a: "Zero long-term and short-term capital gains tax on securities traded within IFSC, no STT, no CTT, and no GST on financial services — making it one of the most tax-efficient jurisdictions in India." },
  { q: "How is GIFT City different from investing via LRS?", a: "LRS involves remitting money abroad and investing under foreign jurisdiction. GIFT City lets you invest in global products within Indian jurisdiction, with Indian legal protections and simpler compliance." },
];

const ADVANTAGES = [
  { title: "Zero capital gains", desc: "No LTCG or STCG tax on securities traded within IFSC." },
  { title: "USD denomination", desc: "Invest and earn in USD — natural hedge for NRIs and global investors." },
  { title: "Global products", desc: "Access international ETFs, global equities, and offshore bonds from India." },
  { title: "No STT / CTT", desc: "Securities Transaction Tax and Commodity Transaction Tax are exempt." },
];

const AUDIENCES = [
  { title: "NRIs returning to India", desc: "Maintain foreign currency exposure post-return through GIFT City products without losing global diversification." },
  { title: "HNIs seeking global diversification", desc: "Access international markets from India without the complexity of LRS remittances for every investment." },
  { title: "Family offices", desc: "Structure multi-generation, multi-currency portfolios within a regulated, tax-efficient Indian jurisdiction." },
];

export default function GIFTCity() {
  return (
    <ServicePage
      eyebrow="GIFT City · IFSC"
      title="GIFT City"
      titleGold="Investments"
      subtitle="Gujarat International Finance Tec-City — India's answer to Singapore and Dubai. Invest globally from India with USD-denominated products, zero capital gains tax, and access to international markets — all under Indian jurisdiction."
      backHref="/services"
      backLabel="All solutions"
      features={FEATURES}
      faqs={FAQS}
      ctaPrimary={{ label: "Book a GIFT City consultation", href: "/contact" }}
      ctaSecondary={{ label: "NRI Corner", href: "/nri" }}
      ctaTitle="Ready to explore GIFT City?"
      ctaBody="Our IFSC specialists will walk you through the right products for your profile and goals."
    >
      {/* Why GIFT City — advantages strip */}
      <section className="py-24 lg:py-32 bg-cloud">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            Why GIFT City
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Structural advantages{" "}
            <span className="text-gold-grad">unavailable anywhere else.</span>
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-ink/[0.06] bg-white p-7 text-center shadow-soft"
              >
                <div className="text-gold-grad text-2xl font-bold tabular mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-title-s font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate1">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Who should invest */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            Who it is for
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Who should explore{" "}
            <span className="text-gold-grad">GIFT City?</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {AUDIENCES.map((w) => (
              <div key={w.title} className="rounded-2xl border border-ink/[0.06] bg-cloud p-7 shadow-soft">
                <h3 className="text-title-s font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate1">{w.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </ServicePage>
  );
}
