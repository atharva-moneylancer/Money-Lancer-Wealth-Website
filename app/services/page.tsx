import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Solutions | Money Lancer Wealth",
  description:
    "PMS, AIF, premium fixed income, credit advisory, concierge, and GIFT City investing — every product the wealthy need, curated by Money Lancer Wealth.",
  openGraph: {
    title: "Solutions | Money Lancer Wealth",
    description:
      "PMS, AIF, premium fixed income, credit advisory, concierge, and GIFT City investing — curated, not pushed.",
  },
};

const SOLUTIONS = [
  {
    title: "Portfolio Management Services",
    tag: "PMS",
    desc: "Discretionary equity management by SEBI-registered portfolio managers. Direct stock ownership, personalised strategies, full transparency. Minimum ₹50 lakh.",
    href: "/services/alternatives/pms",
    accent: "from-flavescent/15 via-transparent to-transparent",
    span: "lg:col-span-2",
  },
  {
    title: "Alternative Investment Funds",
    tag: "AIF",
    desc: "Category I, II & III funds — private equity, venture capital, long-short equity, multi-strategy. Minimum ₹1 crore.",
    href: "/services/alternatives/aif",
    accent: "from-viridian/10 via-transparent to-transparent",
  },
  {
    title: "GIFT City",
    tag: "IFSC",
    desc: "USD-denominated investing through India's International Financial Services Centre. No LRS cap on many structures.",
    href: "/gift-city",
    accent: "from-beau/10 via-transparent to-transparent",
  },
  {
    title: "Premium Products",
    tag: "FIXED INCOME",
    desc: "Structured notes, sovereign gold bonds, tax-free bonds, NCDs, and unlisted equity — curated for yield and quality.",
    href: "/services/premium-products",
    accent: "from-gamboge/10 via-transparent to-transparent",
  },
  {
    title: "Credit Advisory",
    tag: "LENDING",
    desc: "Loan-against-portfolio, LRD, structured credit — unlock liquidity from your investments without selling.",
    href: "/services/credit-advisory",
    accent: "from-viridian/10 via-transparent to-transparent",
  },
  {
    title: "Concierge",
    tag: "FAMILY OFFICE",
    desc: "Succession structuring, cross-border tax filing, KYC coordination, lifestyle services — a single point of contact for every need.",
    href: "/services/concierge",
    accent: "from-flavescent/10 via-transparent to-transparent",
    span: "lg:col-span-2",
  },
  {
    title: "Curated Product Shelf",
    tag: "ALL PRODUCTS",
    desc: "12 vetted products across Foundation, Growth, and Opportunity layers — mutual funds, PMS, AIF, SIFs, bonds, global platforms, and more.",
    href: "/services/products",
    accent: "from-gamboge/10 via-flavescent/5 to-transparent",
  },
];

export default function ServicesIndex() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg
          className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40"
          viewBox="0 0 200 200"
        >
          <defs>
            <linearGradient id="si-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z"
            fill="url(#si-hex)"
          />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-flavescent/30 bg-white/[0.07] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-flavescent/90 backdrop-blur-sm">
            <span className="h-1 w-4 rounded-full bg-gamboge/70" />
            Solutions
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-headline font-bold tracking-tight">
            Every product the wealthy need,
            <br className="hidden md:block" />
            <span className="text-gold-grad">curated, not pushed.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            A strictly invitation-only product universe. Every manager, every
            fund, every instrument on our shelf has been through our investment
            committee — and we have skin in the game alongside you.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" href="/contact">
              Talk to an advisor →
            </Button>
            <Button size="lg" variant="outline-gold" href="/">
              Back to home
            </Button>
          </div>
        </Container>

        <svg
          className="absolute bottom-[-1px] left-0 w-full text-white"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* Solutions grid */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            What we offer
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Six verticals.{" "}
            <span className="text-gold-grad">One relationship.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-body-l text-slate1">
            Each vertical is led by a specialist team, backed by institutional
            research and compliance infrastructure.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift ${s.span ?? ""}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${s.accent}`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-gold-grad text-2xl font-bold tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-gamboge/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-gamboge">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-title-s font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate1">
                    {s.desc}
                  </p>
                </div>
                <div className="relative mt-6 inline-flex items-center text-sm font-semibold text-gamboge">
                  Explore
                  <svg
                    className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 lg:py-28 bg-cloud">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white md:px-14 md:py-16">
            <div
              className="absolute inset-0 opacity-90"
              style={{
                backgroundImage:
                  "radial-gradient(at 90% 0%, rgba(230,157,19,0.30) 0%, transparent 35%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)",
              }}
            />
            <div className="relative max-w-2xl">
              <h3 className="font-display text-title-l font-bold tracking-tight">
                Not sure where to start?
              </h3>
              <p className="mt-3 max-w-xl text-white/72">
                A 45-minute consultation with a senior advisor. We map your
                situation, identify gaps, and recommend the right products — no
                obligations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">
                  Book a private consultation →
                </Button>
                <Button
                  variant="outline-gold"
                  href="https://wa.me/917447414307"
                >
                  WhatsApp us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
