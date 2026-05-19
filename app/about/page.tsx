import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/home/Services";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the Pardeshi family behind Money Lancer Wealth — trusted since 1999 with over ₹500 Cr in assets under advisory.",
  openGraph: { title: "About Money Lancer Wealth", description: "The Pardeshi family's 25-year journey in wealth management." },
};

const VALUES = [
  { title: "Trust",        body: "Independent, fee-transparent advisory. Your interests come first, always." },
  { title: "Discipline",   body: "Goal-based portfolios that survive market cycles instead of chasing fads." },
  { title: "Partnership",  body: "Long-term relationships, not one-off transactions. We grow with you." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — dark mesh */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="ab-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#ab-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <Container className="relative z-10 pt-36 pb-28 lg:pt-44 lg:pb-32">
          <Eyebrow>About Money Lancer Wealth</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-display font-bold tracking-tight">
            25 years of helping Indian families<br />
            <span className="text-gold-grad">build wealth — globally.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            Money Lancer was founded in Pune in 1999. The Wealth division was launched to bring the
            same advisor-first approach to the more complex needs of NRIs, HNIs and corporate
            clients — alternatives, cross-border structuring, succession, and concierge.
          </p>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <Eyebrow>What we stand for</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Three values, applied stubbornly.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="relative overflow-hidden rounded-2xl border border-ink/[0.06] bg-cloud p-7 hover:bg-white hover:border-gamboge/30 hover:shadow-lift transition-all">
                <div className="text-gold-grad tabular text-2xl font-bold">{v.title}</div>
                <p className="mt-3 text-body-m leading-relaxed text-slate1">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="relative overflow-hidden py-24 lg:py-32 bg-cloud">
        <div className="hex-pattern-light absolute inset-0 opacity-50 pointer-events-none" />
        <Container className="relative">
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            The people behind your portfolio.
          </h2>

          {/* Santosh — feature row */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[5fr,6fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <svg className="pointer-events-none absolute -left-8 -top-8 z-0 h-36 w-36 opacity-60" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="leader-hex-1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FAE899" />
                    <stop offset="100%" stopColor="#E69D13" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#leader-hex-1)" />
              </svg>
              <svg className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-28 w-28 opacity-70" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="leader-hex-2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E69D13" />
                    <stop offset="100%" stopColor="#0D1321" />
                  </linearGradient>
                </defs>
                <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#leader-hex-2)" />
              </svg>
              <div className="relative z-10 overflow-hidden rounded-3xl border border-ink/[0.06] bg-white shadow-lift">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/people/santosh.jpg"
                    alt="Santosh Pardeshi, Founder of Money Lancer Wealth"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white/90">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent">Founder</div>
                    <div className="mt-1 font-display text-2xl font-bold">Santosh Pardeshi</div>
                    <div className="mt-1 text-sm text-white/70">25+ years in wealth management</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">Founder</div>
              <h3 className="mt-3 font-display text-title-l font-bold tracking-tight text-ink">Santosh Pardeshi</h3>
              <p className="mt-2 text-sm text-slate2">Founder · 25+ years in wealth management</p>
              <blockquote className="relative mt-6 max-w-xl">
                <svg viewBox="0 0 32 32" className="h-8 w-8 text-gamboge/30" aria-hidden>
                  <path d="M10 8c-3 0-6 3-6 7v9h9V14h-5c0-2 1-3 4-3V8h-2Zm14 0c-3 0-6 3-6 7v9h9V14h-5c0-2 1-3 4-3V8h-2Z" fill="currentColor" />
                </svg>
                <p className="mt-3 text-body-l leading-relaxed text-graphite">
                  If your clients are happy and satisfied, you are successful. Everything else — AUM,
                  awards, recognition — follows from that one principle.
                </p>
              </blockquote>
              <p className="mt-6 max-w-xl text-body-m leading-relaxed text-slate1">
                Mr. Pardeshi founded Money Lancer in Pune in 1999. He has personally guided
                portfolios for hundreds of families across India through every market cycle since
                the dotcom era — recessions, rallies, demonetisation, and the pandemic. His
                approach has remained the same throughout: goal-based investing, long-horizon
                discipline, and complete transparency.
              </p>
            </div>
          </div>

          {/* Sarthak — flipped row */}
          <div className="mt-24 grid items-center gap-12 lg:grid-cols-[6fr,5fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">Next generation</div>
              <h3 className="mt-3 font-display text-title-l font-bold tracking-tight text-ink">Sarthak Pardeshi</h3>
              <p className="mt-2 text-sm text-slate2">Wealth Advisor · Heads the Wealth division</p>
              <p className="mt-6 max-w-xl text-body-m leading-relaxed text-slate1">
                Sarthak represents the next generation of Money Lancer — bringing technology,
                modern asset classes (PMS, AIF, SIF, GIFT City) and a digital-first client experience
                to the firm&apos;s 25-year foundation. He leads the Wealth division&apos;s NRI, HNI and
                corporate desks.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/contact">Schedule a meeting</Button>
                <Button variant="secondary" href="/services">Explore solutions</Button>
              </div>
            </div>
            <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
              <svg className="pointer-events-none absolute -right-6 -top-6 z-0 h-28 w-28 opacity-60" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="leader-hex-3" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FAE899" />
                    <stop offset="100%" stopColor="#119DA4" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#leader-hex-3)" />
              </svg>
              <svg className="pointer-events-none absolute -bottom-8 -left-6 z-0 h-32 w-32 opacity-50" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="leader-hex-4" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E69D13" />
                    <stop offset="100%" stopColor="#0D1321" />
                  </linearGradient>
                </defs>
                <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#leader-hex-4)" />
              </svg>
              <div className="relative z-10 overflow-hidden rounded-3xl border border-ink/[0.06] bg-white shadow-lift">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/people/sarthak.jpg"
                    alt="Sarthak Pardeshi, Wealth Advisor heading the Wealth division"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 35vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white/90">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent">Wealth Advisor</div>
                    <div className="mt-1 font-display text-2xl font-bold">Sarthak Pardeshi</div>
                    <div className="mt-1 text-sm text-white/70">Heads the Wealth division</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink p-10 text-white md:p-14">
            <div className="absolute inset-0 opacity-80" style={{ backgroundImage: "radial-gradient(at 100% 0%, rgba(230,157,19,0.25) 0%, transparent 40%)" }} />
            <div className="relative">
              <h3 className="font-display text-title-l font-bold">Want to work with us?</h3>
              <p className="mt-3 max-w-xl text-white/72">
                A 45-minute conversation with a senior advisor — no fees, no obligations, written assessment to take away.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Book a private consultation</Button>
                <Button variant="outline-gold" href="/services">Explore solutions</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
