import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRODUCTS, type Product } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} · ${p.provider}`,
    description: p.description,
    openGraph: {
      title: `${p.name} · Money Lancer Wealth`,
      description: p.tagline,
    },
  };
}

const RISK_CFG: Record<Product["riskLevel"], { color: string; bg: string; w: string }> = {
  Low:             { color: "text-viridian", bg: "bg-viridian", w: "w-1/6" },
  "Low-Moderate":  { color: "text-viridian", bg: "bg-viridian", w: "w-2/6" },
  Moderate:        { color: "text-gamboge",  bg: "bg-gamboge",  w: "w-3/6" },
  "Moderate-High": { color: "text-gamboge",  bg: "bg-gamboge",  w: "w-4/6" },
  High:            { color: "text-critical",  bg: "bg-critical", w: "w-5/6" },
  "Very High":     { color: "text-critical",  bg: "bg-critical", w: "w-full" },
};

const LAYER_CLR: Record<Product["layer"], { bg: string; txt: string }> = {
  Foundation:  { bg: "bg-viridian/10", txt: "text-viridian" },
  Growth:      { bg: "bg-gamboge/10",  txt: "text-gamboge" },
  Opportunity: { bg: "bg-ink/8",       txt: "text-ink" },
};

/* ── Section heading ── */
function SectionHead({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gamboge/10">
        {icon}
      </div>
      <h2 className="text-title-l font-extrabold text-ink">{title}</h2>
    </div>
  );
}

/* ── Key-value row ── */
function KVRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-6 border-b border-ink/5 py-3.5 last:border-b-0">
      <span className="text-sm text-graphite">{label}</span>
      <span className="text-sm font-semibold text-ink text-right max-w-[60%]">{value}</span>
    </div>
  );
}

export default function ProductDetail({ params }: { params: { slug: string } }) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const risk = RISK_CFG[p.riskLevel];
  const layer = LAYER_CLR[p.layer];
  const { fees, performance: perf, regulatory: reg } = p;

  /* Collect all fee rows to check if section is worth showing */
  const feeRows = fees ? [
    { l: "Entry Load", v: fees.entryLoad },
    { l: "Exit Load", v: fees.exitLoad },
    { l: "Expense Ratio", v: fees.expenseRatio },
    { l: "Management Fee", v: fees.managementFee },
    { l: "Performance Fee", v: fees.performanceFee },
    { l: "Other Charges", v: fees.otherCharges },
  ].filter((r) => r.v) : [];

  const perfRows = perf ? [
    { l: "1-Year Return", v: perf.oneYear },
    { l: "3-Year CAGR", v: perf.threeYear },
    { l: "5-Year CAGR", v: perf.fiveYear },
    { l: "Since Inception", v: perf.sinceInception },
    { l: "Benchmark", v: perf.benchmark },
    { l: "Benchmark Return", v: perf.benchmarkReturn },
    { l: "Inception Date", v: perf.inceptionDate },
  ].filter((r) => r.v) : [];

  const mgmtRows = perf ? [
    { l: "Fund Manager", v: perf.fundManager },
    { l: "Experience", v: perf.fundManagerExp },
    { l: "AUM Managed", v: perf.aum },
  ].filter((r) => r.v) : [];

  const regRows = reg ? [
    { l: "Registration", v: reg.registrationNumber },
    { l: "Regulator", v: reg.regulator },
    { l: "Custodian", v: reg.custodian },
    { l: "Auditor", v: reg.auditor },
    { l: "RTA", v: reg.rta },
  ].filter((r) => r.v) : [];

  const accessRows = reg ? [
    { l: "KYC Requirement", v: reg.kycRequirement },
    { l: "Eligible Investors", v: reg.eligibility },
    { l: "Lock-in Period", v: reg.lockIn },
    { l: "Redemption", v: reg.redemption },
  ].filter((r) => r.v) : [];

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-mesh-hero pb-16 pt-32">
        <div className="noise-overlay" />
        <Container className="relative z-10">
          <nav className="mb-8 flex items-center gap-2 text-sm text-beau/50">
            <Link href="/services/products" className="hover:text-beau transition-colors">Products</Link>
            <span>/</span>
            <span className="text-beau/80 line-clamp-1">{p.name}</span>
          </nav>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
            <div className="flex-1">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${layer.bg} ${layer.txt}`}>
                  {p.layer} Layer
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-beau/70">
                  {p.category}
                </span>
              </div>

              {p.providerLogo && (
                <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 backdrop-blur-sm">
                  <Image src={`/brand/partners/${p.providerLogo}`} alt={p.provider} width={160} height={48} className="h-7 w-auto object-contain brightness-0 invert" unoptimized />
                </div>
              )}
              {!p.providerLogo && (
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-sm">
                  <span className="text-sm font-semibold tracking-wide text-white/80">{p.provider}</span>
                </div>
              )}

              <h1 className="text-headline font-extrabold text-white sm:text-display leading-tight">{p.name}</h1>
              <p className="mt-3 text-lg text-gold-grad font-semibold">{p.tagline}</p>
              <p className="mt-4 max-w-2xl text-body-l text-beau/70 leading-relaxed">{p.description}</p>
            </div>

            {/* Quick Facts sidebar */}
            <div className="w-full shrink-0 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:w-80">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-beau/50">Quick Facts</h3>
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-beau/40">Minimum Investment</p>
                  <p className="text-2xl font-extrabold text-white tabular-nums">{p.minInvestment}</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-beau/40">Target Return</p>
                  <p className="text-2xl font-extrabold text-viridian tabular-nums">{p.targetReturn}</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-beau/40">Horizon</p>
                  <p className="text-xl font-bold text-white">{p.horizon}</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-beau/40 mb-2">Risk Level</p>
                  <div className="flex items-center gap-3">
                    <div className="h-2.5 flex-1 rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${risk.bg} ${risk.w} transition-all`} />
                    </div>
                    <span className={`text-sm font-bold ${risk.color}`}>{p.riskLevel}</span>
                  </div>
                </div>
              </div>
              <div className="mt-7 space-y-3">
                <Button variant="primary" size="lg" href={`https://wa.me/917447414307?text=${encodeURIComponent(`Hi, I'd like to invest in ${p.name}. Please share details.`)}`} className="w-full">
                  Enquire on WhatsApp
                </Button>
                <Button variant="outline-gold" size="md" href="/contact" className="w-full">
                  Book a Consultation
                </Button>
              </div>
              {p.sebiReg && <p className="mt-4 text-center text-[10px] text-beau/40">{p.sebiReg}</p>}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ MAIN CONTENT — two-column layout ═══ */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        {/* Warm gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#faf7f0] via-white to-[#f5f0e8]" />
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(circle, #e69d1310 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* LEFT COLUMN — 2/3 width */}
            <div className="space-y-10 lg:col-span-2">

              {/* Highlights */}
              <div>
                <SectionHead
                  title="Why This Product"
                  icon={<svg className="h-5 w-5 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>}
                />
                <div className="space-y-3">
                  {p.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gamboge/10 text-xs font-bold text-gamboge">{i + 1}</span>
                      <p className="text-sm text-graphite leading-relaxed pt-0.5">{h}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Process */}
              {p.investmentProcess && p.investmentProcess.length > 0 && (
                <div>
                  <SectionHead
                    title="How to Invest"
                    icon={<svg className="h-5 w-5 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
                  />
                  <div className="relative space-y-0">
                    {p.investmentProcess.map((step, i) => (
                      <div key={i} className="flex gap-4">
                        {/* Vertical timeline line */}
                        <div className="flex flex-col items-center">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gamboge text-white text-xs font-bold">{i + 1}</div>
                          {i < p.investmentProcess!.length - 1 && <div className="w-0.5 flex-1 bg-gamboge/20" />}
                        </div>
                        <div className="pb-6">
                          <p className="text-sm text-graphite leading-relaxed pt-1.5">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Factors */}
              {p.riskFactors && p.riskFactors.length > 0 && (
                <div>
                  <SectionHead
                    title="Risk Factors"
                    icon={<svg className="h-5 w-5 text-critical" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
                  />
                  <div className="rounded-2xl border border-critical/10 bg-critical/[0.03] p-5">
                    <ul className="space-y-3">
                      {p.riskFactors.map((r, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-critical/40" />
                          <p className="text-sm text-graphite leading-relaxed">{r}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Key Documents */}
              {p.documents && p.documents.length > 0 && (
                <div>
                  <SectionHead
                    title="Key Documents"
                    icon={<svg className="h-5 w-5 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>}
                  />
                  <div className="space-y-3">
                    {p.documents.map((doc, i) => (
                      <div key={i} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft">
                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-gamboge/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        <div>
                          <p className="text-sm font-semibold text-ink">{doc.label}</p>
                          <p className="mt-0.5 text-xs text-graphite">{doc.note}</p>
                        </div>
                      </div>
                    ))}
                    <p className="text-[11px] text-slate2 pl-1">
                      Request documents from your advisor or contact us on WhatsApp.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN — 1/3 width, sticky sidebar */}
            <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">

              {/* Fees & Charges */}
              {feeRows.length > 0 && (
                <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                    <svg className="h-4 w-4 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    Fees & Charges
                  </h3>
                  <div>{feeRows.map((r, i) => <KVRow key={i} label={r.l} value={r.v} />)}</div>
                </div>
              )}

              {/* Performance */}
              {perfRows.length > 0 && (
                <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                    <svg className="h-4 w-4 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                    Performance
                  </h3>
                  <div>{perfRows.map((r, i) => <KVRow key={i} label={r.l} value={r.v} />)}</div>
                  <p className="mt-3 text-[10px] text-slate2">Past performance is not indicative of future returns.</p>
                </div>
              )}

              {/* Fund Management */}
              {mgmtRows.length > 0 && (
                <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                    <svg className="h-4 w-4 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    Fund Management
                  </h3>
                  <div>{mgmtRows.map((r, i) => <KVRow key={i} label={r.l} value={r.v} />)}</div>
                </div>
              )}

              {/* Regulatory */}
              {regRows.length > 0 && (
                <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                    <svg className="h-4 w-4 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Regulatory
                  </h3>
                  <div>{regRows.map((r, i) => <KVRow key={i} label={r.l} value={r.v} />)}</div>
                </div>
              )}

              {/* Eligibility */}
              {accessRows.length > 0 && (
                <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink">
                    <svg className="h-4 w-4 text-gamboge" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    Eligibility & Access
                  </h3>
                  <div>{accessRows.map((r, i) => <KVRow key={i} label={r.l} value={r.v} />)}</div>
                </div>
              )}

              {/* Tax & Suitability */}
              {p.taxNote && (
                <div className="rounded-2xl border border-viridian/15 bg-viridian/5 p-5">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-viridian">Tax Treatment</h3>
                  <p className="text-sm text-graphite leading-relaxed">{p.taxNote}</p>
                </div>
              )}
              <div className="rounded-2xl border border-gamboge/15 bg-gamboge/5 p-5">
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-gamboge">Best Suited For</h3>
                <p className="text-sm text-graphite leading-relaxed">{p.bestFor}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="bg-ink py-20">
        <Container className="text-center">
          <h2 className="text-headline font-extrabold text-white">Ready to Explore {p.name}?</h2>
          <p className="mx-auto mt-4 max-w-xl text-body-l text-beau/70">
            Speak with an advisor who can walk you through the details and how this fits your portfolio.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg" href={`https://wa.me/917447414307?text=${encodeURIComponent(`Hi, interested in ${p.name}. Can we discuss?`)}`}>
              WhatsApp Us
            </Button>
            <Button variant="outline-gold" size="lg" href="/services/products">
              Browse All Products
            </Button>
          </div>
          <p className="mt-6 text-xs text-slate2">ARN-189009 · Investments are subject to market risks. Past performance is not indicative of future returns.</p>
        </Container>
      </section>
    </>
  );
}
