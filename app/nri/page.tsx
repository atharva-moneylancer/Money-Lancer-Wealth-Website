import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/home/Services";
import { COUNTRY_GUIDES } from "@/data/country-guides";

export const metadata: Metadata = {
  title: "NRI Hub",
  description: "Everything NRIs need — accounts, investments, taxation, and repatriation. Invest in India from 18+ countries with Money Lancer Wealth.",
  openGraph: { title: "NRI Hub | Money Lancer Wealth", description: "Accounts, investments, taxation, and repatriation for NRIs across 18+ countries." },
};

const SECTIONS = [
  { href: "/nri/accounts",     title: "NRE / NRO / FCNR Accounts",  desc: "Which account for what purpose. NRE for repatriable rupee savings, NRO for India-source income, FCNR for foreign-currency deposits — we structure all three based on your situation.", Icon: IconBank },
  { href: "/nri/investments",  title: "NRI Investment Options",     desc: "Mutual funds, PMS, direct equity, AIFs, bonds and real estate — a complete guide to investing in India as an NRI, with country-specific tax notes.", Icon: IconChart },
  { href: "/nri/taxation",     title: "NRI Taxation in India",      desc: "TDS, DTAA, ITR filing obligations, foreign-income declaration, FATCA — everything you need to stay compliant in both jurisdictions.", Icon: IconDoc },
  { href: "/nri/repatriation", title: "Repatriation of Funds",      desc: "Forex-efficient withdrawal of Indian capital. NRE: fully repatriable, NRO: up to USD 1M/year. We handle the paperwork.", Icon: IconGlobe },
];

const STATS = [
  { v: "18+", l: "Countries served" },
  { v: "₹500 Cr+", l: "NRI AUM" },
  { v: "<24h", l: "Onboarding turnaround" },
  { v: "100%", l: "FATCA / FEMA compliant" },
];

export default function NRIPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs><linearGradient id="nri-hex" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" /><stop offset="100%" stopColor="#119DA4" stopOpacity="0.2" /></linearGradient></defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#nri-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <Eyebrow><span className="text-flavescent">For global Indians</span></Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-display font-bold tracking-tight">
            Wherever you live,<br />
            <span className="text-gold-grad">your wealth stays Indian.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            Eighteen+ countries, one team. We handle the cross-border complexity — accounts,
            taxation, repatriation, FATCA, FBAR, DTAA — so your portfolio compounds the way it should.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" href="/contact">Book a meeting (your timezone) →</Button>
            <Button size="lg" variant="outline-gold" href="/gift-city">Explore GIFT City</Button>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="rounded-2xl border border-flavescent/15 bg-white/[0.04] p-5 backdrop-blur">
                <div className="text-gold-grad tabular text-3xl font-bold">{s.v}</div>
                <div className="mt-1 text-xs text-white/65">{s.l}</div>
              </div>
            ))}
          </div>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Sections */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <Eyebrow>NRI knowledge centre</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Everything an NRI investor needs<br />
            <span className="text-gold-grad">to know about Indian markets.</span>
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {SECTIONS.map((s, i) => (
              <Link
                key={s.href}
                href={s.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.06] bg-cloud p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:bg-white hover:shadow-lift"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-grad opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gamboge/10 text-gamboge">
                  <s.Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-title-m font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-body-m leading-relaxed text-slate1">{s.desc}</p>
                <div className="mt-auto pt-6 inline-flex items-center text-sm font-semibold text-gamboge">
                  Read the guide
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>


      {/* Country-wise investing guides */}
      <section className="py-24 lg:py-32 bg-cloud">
        <Container>
          <Eyebrow>Country-wise guides</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Investing in India from<br />
            <span className="text-gold-grad">your country of residence.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-body-m text-slate1">
            Detailed guides covering FEMA compliance, DTAA benefits, tax rules, required documents
            and step-by-step procedures for the top NRI corridors.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {COUNTRY_GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/nri/country/${g.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/[0.06] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gold-grad opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="text-4xl mb-4">{g.flag}</div>
                <h3 className="text-title-m font-bold text-ink group-hover:text-gamboge transition-colors">{g.country}</h3>
                <p className="mt-2 text-sm text-slate1 line-clamp-2 flex-1">{g.heroSubtitle}</p>
                <div className="mt-4 flex items-center gap-1 rounded-lg bg-gamboge/[0.06] px-3 py-1.5 text-xs font-semibold text-gamboge w-fit">
                  {g.dtaaArticle}
                </div>
                <div className="mt-4 inline-flex items-center text-sm font-semibold text-gamboge">
                  Read the guide
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink p-10 text-white md:p-14">
            <div className="absolute inset-0 opacity-90" style={{ backgroundImage: "radial-gradient(at 100% 0%, rgba(230,157,19,0.30) 0%, transparent 40%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)" }} />
            <div className="relative max-w-2xl">
              <Eyebrow><span className="text-flavescent">Bespoke onboarding</span></Eyebrow>
              <h3 className="mt-4 font-display text-title-l font-bold tracking-tight">
                NRI onboarding, end-to-end in under 48 hours.
              </h3>
              <p className="mt-3 max-w-xl text-white/72">
                We coordinate KYC, PIS account opening, FATCA declarations, broker accounts and your
                first investment — across any timezone.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Start onboarding →</Button>
                <Button variant="outline-gold" href="https://wa.me/917447414307">WhatsApp us</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function IconBank(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M4 21V8h16v13M4 8l8-5 8 5M9 21v-6h6v6M9 12h2M13 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>; }
function IconChart(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M3 20h18M5 16l4-4 3 3 7-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function IconDoc(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M7 3h7l5 5v13H7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconGlobe(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>; }
