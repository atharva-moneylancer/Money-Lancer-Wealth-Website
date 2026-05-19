import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/home/Services";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Ckredence PMS",
  description: "Ckredence Wealth (formerly Chirag Investment since 1987) — SEBI-registered Portfolio Management Services with a 35+ year track record.",
  openGraph: {
    title: "Ckredence PMS | Money Lancer Wealth",
    description: "Access Ckredence Wealth PMS strategies through Money Lancer Wealth. Monthly market landscape reports and professional portfolio management.",
  },
};

/* ── Market data from Apr 2025 report ── */
const INDICES = [
  { name: "NIFTY 50",           close: "23,519.35", open: "24,334.20", m1: "+3.46%", y1: "+7.65%", up1m: true },
  { name: "BSE 500",            close: "33,579.22", open: "34,640.35", m1: "+3.16%", y1: "+4.52%", up1m: true },
  { name: "Nifty Mid Cap 100",  close: "51,672.25", open: "54,124.90", m1: "+4.75%", y1: "+6.40%", up1m: true },
  { name: "Nifty Small Cap 100",close: "16,095.70", open: "16,448.85", m1: "+2.19%", y1: "-3.31%", up1m: true },
];

const SECTORS = [
  { name: "Metal",              ret: "+6.83%" },
  { name: "Oil & Gas",          ret: "+5.97%" },
  { name: "Pharma",             ret: "+5.33%" },
  { name: "FMCG",               ret: "+4.76%" },
  { name: "Auto",               ret: "+4.14%" },
  { name: "Consumer Durables",  ret: "+4.06%" },
  { name: "Media",              ret: "+3.00%" },
  { name: "IT",                 ret: "+2.62%" },
  { name: "Financial Services", ret: "-2.96%" },
  { name: "Bank",               ret: "-5.62%" },
];

const FII_DII = [
  { type: "FIIs", mtd: "₹2,735 Cr",   qtd: "-₹54,239 Cr",  ytd: "-₹3,61,512 Cr" },
  { type: "DIIs", mtd: "₹28,228 Cr",  qtd: "₹1,30,667 Cr", ytd: "₹5,92,077 Cr" },
];

const GLOBAL = [
  { name: "Nasdaq 100",  close: "19,571.20", m1: "+1.52%", y1: "+12.22%", up1m: true },
  { name: "Dow Jones",   close: "40,669.36", m1: "-3.17%", y1: "+7.55%",  up1m: false },
  { name: "Hang Seng",   close: "22,119.41", m1: "-4.33%", y1: "+24.52%", up1m: false },
  { name: "Nikkei 225",  close: "36,199.00", m1: "+1.63%", y1: "-5.75%",  up1m: true },
];

const COMMODITIES = [
  { name: "USD / INR",   current: "84.55",   m1: "85.42",   m3: "86.51",   y1: "83.45" },
  { name: "Crude ($/bbl)", current: "58.17", m1: "71.32",   m3: "73.75",   y1: "81.43" },
  { name: "Gold (₹/gm)", current: "94,702",  m1: "90,717",  m3: "82,830",  y1: "73,859" },
];

const ECON = [
  { name: "CPI (Apr 25)",  current: "3.34%",  prev: "4.85%" },
  { name: "IIP (Mar 25)",  current: "3.0%",   prev: "4.9%" },
  { name: "GDP (Q3 FY25)", current: "6.2%",   prev: "5.4%" },
  { name: "WPI (Mar 25)",  current: "2.05%",  prev: "0.53%" },
];

export default function CkredencePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <Container className="relative z-10 pt-36 pb-20 lg:pt-44 lg:pb-24">
          <Link href="/services/alternatives" className="text-sm font-semibold text-flavescent hover:text-gamboge transition-colors">
            ← Alternatives
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <Eyebrow>
              <span className="text-flavescent">Partner PMS</span>
            </Eyebrow>
            <span className="rounded-full border border-viridian/30 bg-viridian/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-viridian">
              SEBI Registered
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-display font-bold tracking-tight">
            Ckredence Wealth<br />
            <span className="text-gold-grad">Portfolio Management.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            Formerly Chirag Investment since 1987 — over 35 years of active portfolio management.
            SEBI Registration No. INP000007164. Distributed through Money Lancer Wealth (ARN-189009).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" href="/contact">Invest in Ckredence PMS →</Button>
            <Button variant="outline-gold" href="/services/alternatives/pms">Explore PMS →</Button>
          </div>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Market Landscape */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-2 w-2 rounded-full bg-viridian animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate2">Ckredence Monthly Report</span>
          </div>
          <h2 className="font-display text-headline font-bold tracking-tight text-ink">
            Market Landscape — April 2025
          </h2>
          <p className="mt-3 max-w-2xl text-body-m text-slate1">
            Key indices performance, sector returns, FII/DII flows, global markets, and economic indicators
            from Ckredence Wealth&apos;s monthly research desk.
          </p>

          {/* Key Indices */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">Key Indices Performance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink/10 text-left text-xs font-bold uppercase tracking-wider text-slate2">
                    <th className="pb-3 pr-6">Index</th>
                    <th className="pb-3 pr-6 text-right">Closing</th>
                    <th className="pb-3 pr-6 text-right">1M Change</th>
                    <th className="pb-3 text-right">1Y Change</th>
                  </tr>
                </thead>
                <tbody>
                  {INDICES.map((idx) => (
                    <tr key={idx.name} className="border-b border-ink/[0.04]">
                      <td className="py-3 pr-6 font-semibold text-ink">{idx.name}</td>
                      <td className="py-3 pr-6 text-right tabular-nums text-slate1">{idx.close}</td>
                      <td className={`py-3 pr-6 text-right tabular-nums font-semibold ${idx.up1m ? "text-viridian" : "text-red-600"}`}>{idx.m1}</td>
                      <td className={`py-3 text-right tabular-nums font-semibold ${idx.y1.startsWith("-") ? "text-red-600" : "text-viridian"}`}>{idx.y1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sector Returns */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">NSE Sector Returns (April 2025)</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {SECTORS.map((s) => {
                const isNeg = s.ret.startsWith("-");
                return (
                  <div key={s.name} className={`rounded-xl border p-4 ${isNeg ? "border-red-200 bg-red-50" : "border-viridian/20 bg-viridian/5"}`}>
                    <div className="text-xs font-medium text-slate2">{s.name}</div>
                    <div className={`mt-1 text-lg font-bold tabular-nums ${isNeg ? "text-red-600" : "text-viridian"}`}>{s.ret}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FII/DII */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">FII & DII Activity (₹ Crore)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink/10 text-left text-xs font-bold uppercase tracking-wider text-slate2">
                    <th className="pb-3 pr-6">Type</th>
                    <th className="pb-3 pr-6 text-right">MTD</th>
                    <th className="pb-3 pr-6 text-right">QTD</th>
                    <th className="pb-3 text-right">YTD</th>
                  </tr>
                </thead>
                <tbody>
                  {FII_DII.map((row) => (
                    <tr key={row.type} className="border-b border-ink/[0.04]">
                      <td className="py-3 pr-6 font-semibold text-ink">{row.type}</td>
                      <td className={`py-3 pr-6 text-right tabular-nums font-semibold ${row.mtd.includes("-") ? "text-red-600" : "text-viridian"}`}>{row.mtd}</td>
                      <td className={`py-3 pr-6 text-right tabular-nums font-semibold ${row.qtd.includes("-") ? "text-red-600" : "text-viridian"}`}>{row.qtd}</td>
                      <td className={`py-3 text-right tabular-nums font-semibold ${row.ytd.includes("-") ? "text-red-600" : "text-viridian"}`}>{row.ytd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Global Markets */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">Global Markets</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink/10 text-left text-xs font-bold uppercase tracking-wider text-slate2">
                    <th className="pb-3 pr-6">Index</th>
                    <th className="pb-3 pr-6 text-right">Closing</th>
                    <th className="pb-3 pr-6 text-right">1M Change</th>
                    <th className="pb-3 text-right">1Y Change</th>
                  </tr>
                </thead>
                <tbody>
                  {GLOBAL.map((idx) => (
                    <tr key={idx.name} className="border-b border-ink/[0.04]">
                      <td className="py-3 pr-6 font-semibold text-ink">{idx.name}</td>
                      <td className="py-3 pr-6 text-right tabular-nums text-slate1">{idx.close}</td>
                      <td className={`py-3 pr-6 text-right tabular-nums font-semibold ${idx.up1m ? "text-viridian" : "text-red-600"}`}>{idx.m1}</td>
                      <td className={`py-3 text-right tabular-nums font-semibold ${idx.y1.startsWith("-") ? "text-red-600" : "text-viridian"}`}>{idx.y1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Currency & Commodities */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">Currency & Commodities</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink/10 text-left text-xs font-bold uppercase tracking-wider text-slate2">
                    <th className="pb-3 pr-6">Commodity</th>
                    <th className="pb-3 pr-6 text-right">Current</th>
                    <th className="pb-3 pr-6 text-right">1M Ago</th>
                    <th className="pb-3 pr-6 text-right">3M Ago</th>
                    <th className="pb-3 text-right">1Y Ago</th>
                  </tr>
                </thead>
                <tbody>
                  {COMMODITIES.map((c) => (
                    <tr key={c.name} className="border-b border-ink/[0.04]">
                      <td className="py-3 pr-6 font-semibold text-ink">{c.name}</td>
                      <td className="py-3 pr-6 text-right tabular-nums font-semibold text-ink">{c.current}</td>
                      <td className="py-3 pr-6 text-right tabular-nums text-slate1">{c.m1}</td>
                      <td className="py-3 pr-6 text-right tabular-nums text-slate1">{c.m3}</td>
                      <td className="py-3 text-right tabular-nums text-slate1">{c.y1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Economic Indicators */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-ink mb-4">Economic Indicators</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ECON.map((e) => (
                <div key={e.name} className="rounded-xl border border-ink/[0.06] bg-cloud p-5">
                  <div className="text-xs font-medium text-slate2">{e.name}</div>
                  <div className="mt-2 text-2xl font-bold text-ink tabular-nums">{e.current}</div>
                  <div className="mt-1 text-xs text-slate2">
                    vs {e.prev} <span className="text-slate2/50">prev</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bharat Bulletin */}
          <div className="mt-12 rounded-2xl border border-ink/[0.06] bg-cloud p-8">
            <h3 className="text-lg font-bold text-ink mb-4">Bharat Bulletin</h3>
            <div className="space-y-4 text-sm text-slate1 leading-relaxed">
              <p>India&apos;s industrial activity continued its recovery momentum with the IIP growing 3% YoY in March 2025, marking a recovery from the six-month low of 2.9% in February. Manufacturing rose 3%, electricity generation expanded 6.3%, and infrastructure and construction goods grew 8.8%.</p>
              <p>India recorded a trade deficit of $21.54 bn in March 2025, widening from the $15.6 bn gap a year ago. Imports surged by 11.4%, while exports rose marginally by 0.7%.</p>
              <p>Retail inflation eased to a 67-month low of 3.34% in March, as food inflation remained subdued.</p>
              <p>China&apos;s economy grew 5.4% YoY in Q1 CY25, maintaining momentum amid Beijing&apos;s ongoing stimulus. Industrial production rose 7.7% YoY in March 2025, beating expectations of 5.6%.</p>
            </div>
            <p className="mt-4 text-[10px] text-slate2">Source: S&amp;P Global, Economic Times, Business Standard, RBI via Ckredence Wealth Research</p>
          </div>

          {/* Source attribution */}
          <p className="mt-6 text-[10px] text-slate2">
            Data sourced from Ckredence Wealth Market Landscape report (April 2025). Ckredence Wealth (formerly Chirag Investment, est. 1987). SEBI PMS Registration: INP000007164.
            Distributed through Money Lancer Wealth, AMFI ARN-189009. Past performance is not indicative of future results.
          </p>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-ink text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-headline font-bold tracking-tight">
              Interested in <span className="text-gold-grad">Ckredence PMS?</span>
            </h2>
            <p className="mt-4 text-body-l text-white/55">
              Get a personalised portfolio recommendation based on your risk profile, investment horizon,
              and financial goals. Our advisors have direct access to Ckredence&apos;s investment team.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" href="/contact">Book a Consultation →</Button>
              <a
                href="https://wa.me/917447414307?text=Hi%2C%20I%27m%20interested%20in%20Ckredence%20PMS.%20Please%20share%20more%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-gamboge/40 bg-gamboge/10 px-6 py-3 text-sm font-semibold text-gamboge hover:bg-gamboge/20 transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 0 0 .917.918l4.458-1.495A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.336 0-4.512-.757-6.278-2.04l-.438-.332-3.156 1.058 1.058-3.156-.332-.438A9.956 9.956 0 0 1 2 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
