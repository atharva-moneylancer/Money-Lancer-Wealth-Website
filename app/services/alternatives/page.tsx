import type { Metadata } from "next";
import { ProductShelf } from "@/components/ProductShelf";
import { PRODUCTS } from "@/data/products";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Alternatives | Money Lancer Wealth",
  description:
    "PMS, AIF, unlisted equities, REITs, and structured products — access the investment universe available to India's wealthiest families.",
  openGraph: {
    title: "Alternatives | Money Lancer Wealth",
    description:
      "Curated access to PMS, AIF, unlisted equities, REITs, and structured products from Money Lancer Wealth.",
  },
};

const CATEGORIES = [
  { title: "Portfolio Management Services (PMS)", desc: "Professionally managed equity portfolios with direct stock ownership and personalised strategies tailored to your risk profile.", href: "/services/alternatives/pms", live: true, liveLabel: "27 PMS strategies tracked" },
  { title: "Alternative Investment Funds (AIFs)", desc: "Category I, II & III AIFs — venture capital, private equity, hedge funds, and real estate funds for qualified investors.", href: "/services/alternatives/aif", live: true, liveLabel: "12 Cat III AIFs tracked" },
  { title: "Unlisted Equities", desc: "Pre-IPO and unlisted shares in high-growth companies before they go public — access deals typically reserved for institutions.", href: "/services/alternatives/unlisted" },
  { title: "REITs & InvITs", desc: "Earn stable income through Real Estate Investment Trusts and Infrastructure Investment Trusts with professional management.", href: "/services/alternatives/reits" },
  { title: "Structured Products", desc: "Capital-protected and market-linked structures designed to optimise risk-return for your specific investment horizon.", href: "/services/alternatives/structured" },
  { title: "Global Funds", desc: "Gain exposure to international markets through feeder funds and global ETFs, with currency and geo-diversification.", href: "/gift-city" },
];

export default function Page() {
  return (
    <>
      {/* Hero — dark gold-mesh */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="alt-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#alt-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <Link href="/services" className="text-sm font-semibold text-flavescent hover:text-gamboge">
            ← All solutions
          </Link>
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-flavescent/30 bg-white/[0.07] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-flavescent/90 backdrop-blur-sm">
            <span className="h-1 w-4 rounded-full bg-gamboge/70" />
            Alternatives
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-headline font-bold tracking-tight">
            Beyond stocks and mutual funds.
            <br className="hidden md:block" />
            <span className="text-gold-grad">Access the full universe.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            Alternatives provide returns uncorrelated with public markets, real portfolio diversification, and access to deals not available through conventional mutual funds. We give you curated access to the best opportunities across PMS, AIF, unlisted equities, and global funds.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" href="/contact">Book a consultation →</Button>
            <Button size="lg" variant="outline-gold" href="/services/alternatives/pms">Explore PMS</Button>
          </div>
        </Container>

        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      <ProductShelf
        products={PRODUCTS.filter((p) => ["PMS","AIF","SIF","Structured Product"].includes(p.category))}
        title="Our Curated Alternatives Shelf"
        subtitle="Vetted products across PMS, AIF, SIF, and structured products."
      />

      {/* Categories grid */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            Alternative categories
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Six categories.{" "}
            <span className="text-gold-grad">One curated shelf.</span>
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((f, i) => (
              <Link
                key={f.title}
                href={f.href}
                className="group relative overflow-hidden rounded-2xl border border-ink/[0.06] bg-cloud p-7 transition-all hover:-translate-y-1 hover:border-gamboge/30 hover:bg-white hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <div className="text-gold-grad tabular text-2xl font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {f.live && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gamboge/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-gamboge">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gamboge opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gamboge" />
                      </span>
                      LIVE DATA
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-title-s font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate1">{f.desc}</p>
                {f.live && (
                  <p className="mt-3 text-xs text-gamboge/70">{f.liveLabel}</p>
                )}
                <div className="mt-5 inline-flex items-center text-sm font-semibold text-gamboge">
                  Explore
                  <svg className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Partner */}
      <section className="py-16 lg:py-20 bg-white border-t border-ink/[0.04]">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            Featured Partner PMS
          </div>
          <div className="mt-6 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h3 className="font-display text-title-l font-bold tracking-tight text-ink">
                Ckredence Wealth <span className="text-gold-grad">PMS</span>
              </h3>
              <p className="mt-3 text-body-m text-slate1 leading-relaxed">
                Formerly Chirag Investment since 1987 — over 35 years of active portfolio management.
                SEBI Registration No. INP000007164. Access their monthly market landscape reports and
                invest through Money Lancer Wealth.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/services/alternatives/ckredence" className="inline-flex items-center gap-1.5 rounded-xl bg-gamboge px-5 py-2.5 text-sm font-bold text-ink shadow-gold hover:bg-flavescent transition-all">
                  View Ckredence PMS →
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-xl border border-ink/[0.06] bg-cloud px-5 py-4 text-center">
                <div className="text-2xl font-bold text-ink">35+</div>
                <div className="text-xs text-slate2 mt-1">Years Track Record</div>
              </div>
              <div className="rounded-xl border border-ink/[0.06] bg-cloud px-5 py-4 text-center">
                <div className="text-2xl font-bold text-ink">SEBI</div>
                <div className="text-xs text-slate2 mt-1">Registered PMS</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 lg:py-28 bg-cloud">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white md:px-14 md:py-16">
            <div
              className="absolute inset-0 opacity-90"
              style={{ backgroundImage: "radial-gradient(at 90% 0%, rgba(230,157,19,0.30) 0%, transparent 35%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)" }}
            />
            <div className="relative max-w-2xl">
              <h3 className="font-display text-title-l font-bold tracking-tight">Ready to explore alternatives?</h3>
              <p className="mt-3 max-w-xl text-white/72">We will assess your portfolio and identify which alternatives fit your goals and risk profile.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Book a private consultation →</Button>
                <Button variant="outline-gold" href="https://wa.me/917447414307">WhatsApp us</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
