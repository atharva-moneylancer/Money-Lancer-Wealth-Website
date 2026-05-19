import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Are You Accredited Yet? | Money Lancer Wealth",
  description:
    "Understand accredited investor eligibility in India, why it matters for PMS and AIF access, and how Money Lancer Wealth can help you get certified.",
  openGraph: {
    title: "Are You Accredited Yet? | Money Lancer Wealth",
    description:
      "Unlock access to PMS, AIF, and sophisticated investment products with an Accredited Investor certificate.",
  },
};

const BENEFITS = [
  {
    title: "Access to PMS & AIF",
    desc: "Accredited investors can access Portfolio Management Services, Category III AIFs, and other sophisticated products that are off-limits to retail investors.",
    icon: "🔓",
  },
  {
    title: "Relaxed Regulatory Requirements",
    desc: "SEBI offers lighter compliance requirements for accredited investors — fewer disclosure mandates, flexible ticket sizes, and broader product access.",
    icon: "📋",
  },
  {
    title: "Customised Investment Terms",
    desc: "Fund managers can offer bespoke fee structures, co-investment opportunities, and custom mandates to accredited investors.",
    icon: "⚙️",
  },
  {
    title: "Early Access to Opportunities",
    desc: "Many pre-IPO deals, structured products, and exclusive fund launches are only available to investors with accredited status.",
    icon: "⚡",
  },
];

const CRITERIA = [
  {
    title: "Individual — Income Route",
    requirement: "Annual income of ₹2 crore or more in each of the preceding three financial years.",
  },
  {
    title: "Individual — Net Worth Route",
    requirement: "Net worth of ₹7.5 crore or more, of which at least ₹3.75 crore is in financial assets.",
  },
  {
    title: "Family Trust",
    requirement: "Net worth of ₹7.5 crore or more, of which at least ₹3.75 crore is in financial assets.",
  },
  {
    title: "Body Corporate",
    requirement: "Net worth of ₹50 crore or more.",
  },
  {
    title: "Partnership Firm",
    requirement: "Each partner independently meets the individual accredited investor criteria.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Eligibility Assessment",
    desc: "We review your income, net worth, and financial assets to determine which accreditation route fits best.",
  },
  {
    step: "02",
    title: "Documentation",
    desc: "We help compile the required documents — income certificates, CA net worth statements, demat holdings, and property valuations.",
  },
  {
    step: "03",
    title: "Application Filing",
    desc: "We file your application with a SEBI-recognised stock exchange or subsidiary that issues accredited investor certificates.",
  },
  {
    step: "04",
    title: "Certificate Issued",
    desc: "Once approved, you receive your Accredited Investor certificate — valid for one year, renewable. You're now ready to access the full product universe.",
  },
];

const FAQS = [
  {
    q: "What is an Accredited Investor?",
    a: "An Accredited Investor is a person, family trust, or entity that meets SEBI-defined income or net-worth thresholds, granting them access to a broader range of investment products with relaxed regulatory requirements.",
  },
  {
    q: "Who issues the Accredited Investor certificate?",
    a: "The certificate is issued by subsidiaries of recognised stock exchanges (BSE, NSE) after verifying your eligibility. The process is defined under SEBI's Accredited Investor framework.",
  },
  {
    q: "How long is the certificate valid?",
    a: "The Accredited Investor certificate is valid for one year from the date of issue and can be renewed by submitting updated financial documents.",
  },
  {
    q: "Is the accreditation process complicated?",
    a: "The documentation can be involved — CA-certified net worth statements, income proofs, and asset valuations. That's exactly why we handle the entire process for our clients end-to-end.",
  },
  {
    q: "Do I need accreditation to invest in PMS?",
    a: "No — PMS is available to all investors meeting the ₹50 lakh minimum. However, accredited investors may get access to preferential terms, lower fees, and exclusive strategies.",
  },
  {
    q: "Can NRIs get accredited?",
    a: "Yes. NRIs who meet the income or net worth thresholds can obtain accredited investor status in India, unlocking the same product access as resident HNIs.",
  },
];

export default function AccreditedInvestorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-[500px] w-[500px] opacity-40" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="ai-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#ai-hex)" />
        </svg>

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-flavescent transition-colors mb-8"
          >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Services
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-flavescent/25 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-flavescent backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gamboge animate-pulse-soft" />
            Accredited Investor
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold tracking-tight lg:text-5xl xl:text-6xl">
            Are you{" "}
            <span className="text-gold-grad">accredited</span> yet?
          </h1>

          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            India&apos;s most sophisticated investment products — PMS, AIF, structured
            notes, pre-IPO deals — are built for qualified investors. The
            Accredited Investor certificate is your key to the full product
            universe. We help you get it.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button size="lg" variant="primary" href="/contact">
              Check my eligibility →
            </Button>
            <Button size="lg" variant="outline-gold" href="#criteria">
              View criteria
            </Button>
          </div>
        </Container>

        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Why it matters */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gamboge mb-3">
              Why it matters
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              What accreditation <span className="text-gold-grad">unlocks</span>
            </h2>
            <p className="mt-4 text-body-m text-slate1">
              SEBI introduced the Accredited Investor framework to give qualified
              investors access to a wider range of products with greater flexibility.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-ink/[0.06] bg-cloud p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift hover:border-gamboge/20"
              >
                <div className="text-2xl mb-4">{b.icon}</div>
                <h3 className="text-title-s font-bold text-ink mb-2">{b.title}</h3>
                <p className="text-body-m text-slate1 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Eligibility criteria */}
      <section id="criteria" className="py-24 bg-cloud scroll-mt-20">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gamboge mb-3">
              SEBI eligibility
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              Do you qualify?
            </h2>
            <p className="mt-4 text-body-m text-slate1">
              You need to meet at least one of the following criteria defined by
              SEBI to be classified as an Accredited Investor.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {CRITERIA.map((c, i) => (
              <div
                key={c.title}
                className="flex gap-5 rounded-2xl border border-ink/[0.06] bg-white p-6 shadow-soft"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gamboge/10 text-sm font-black text-gamboge">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink">{c.title}</h3>
                  <p className="mt-1 text-body-m text-slate1">{c.requirement}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-slate2 mb-4">
              Not sure if you qualify? We&apos;ll assess your eligibility in a
              confidential 15-minute call.
            </p>
            <Button variant="primary" href="/contact">
              Check my eligibility →
            </Button>
          </div>
        </Container>
      </section>

      {/* How Money Lancer helps */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gamboge mb-3">
              Our process
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              How Money Lancer gets you{" "}
              <span className="text-gold-grad">accredited</span>
            </h2>
            <p className="mt-4 text-body-m text-slate1">
              The documentation and filing process can be involved. We handle
              it end-to-end so you don&apos;t have to.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {STEPS.map((s) => (
              <div key={s.step} className="relative">
                <div className="text-4xl font-black text-gamboge/15 mb-3">
                  {s.step}
                </div>
                <h3 className="text-sm font-bold text-ink mb-2">{s.title}</h3>
                <p className="text-sm text-slate1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-cloud">
        <Container className="max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gamboge mb-3">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Common questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-ink/[0.06] bg-white shadow-soft"
              >
                <summary className="flex cursor-pointer items-center justify-between p-6 text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <svg
                    className="h-4 w-4 shrink-0 text-slate2 transition-transform group-open:rotate-45"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-body-m text-slate1 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-mesh-hero py-28 text-white">
        <div className="noise-overlay" />
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <Container className="relative z-10 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
            Ready to unlock the{" "}
            <span className="text-gold-grad">full product universe?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-l text-white/60">
            Let us handle the paperwork. Book a call and we&apos;ll assess your
            eligibility, compile your documents, and file your application.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" variant="primary" href="/contact">
              Get accredited →
            </Button>
            <Button size="lg" variant="outline-gold" href="https://wa.me/917447414307">
              WhatsApp us
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
