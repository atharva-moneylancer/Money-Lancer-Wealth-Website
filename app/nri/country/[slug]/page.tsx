import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { COUNTRY_GUIDES, type CountryGuide, type TaxRule, type InvestmentOption, type DocumentReq } from "@/data/country-guides";

/* ── Static params ── */
export function generateStaticParams() {
  return COUNTRY_GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = COUNTRY_GUIDES.find((x) => x.slug === params.slug);
  if (!g) return {};
  return {
    title: `NRI Investing from ${g.country} · Money Lancer Wealth`,
    description: `Complete guide for NRIs in ${g.country} investing in India — FEMA, DTAA, accounts, taxation, repatriation and procedures.`,
    openGraph: {
      title: `NRI Investing from ${g.country}`,
      description: g.heroSubtitle,
    },
  };
}

/* ── Reusable components ── */
function SectionCard({ title, icon, children, className = "" }: { title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-sm ${className}`}>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gamboge/10">
          {icon}
        </div>
        <h2 className="text-title-m font-bold text-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function ContentList({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <p key={i} className="text-body-m leading-relaxed text-slate1">{item}</p>
      ))}
    </div>
  );
}

function TaxTable({ rules }: { rules: TaxRule[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink/10">
            <th className="py-3 pr-4 text-left font-semibold text-ink">Income Type</th>
            <th className="py-3 pr-4 text-left font-semibold text-ink">India Tax</th>
            <th className="py-3 text-left font-semibold text-ink">DTAA Benefit</th>
          </tr>
        </thead>
        <tbody>
          {rules.map((r, i) => (
            <tr key={i} className="border-b border-ink/5 last:border-0">
              <td className="py-3 pr-4 font-medium text-ink">{r.income}</td>
              <td className="py-3 pr-4 text-slate1">{r.indiaTax}</td>
              <td className="py-3 text-viridian font-medium">{r.dtaaBenefit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InvestmentGrid({ options }: { options: InvestmentOption[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <div key={opt.category} className={`rounded-xl border p-4 ${opt.allowed ? "border-viridian/20 bg-viridian/[0.03]" : "border-critical/20 bg-critical/[0.03]"}`}>
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white ${opt.allowed ? "bg-viridian" : "bg-critical"}`}>
              {opt.allowed ? "✓" : "✗"}
            </span>
            <span className="font-semibold text-ink text-sm">{opt.category}</span>
          </div>
          <p className="text-xs text-slate1 leading-relaxed">{opt.notes}</p>
        </div>
      ))}
    </div>
  );
}

function DocumentList({ docs }: { docs: DocumentReq[] }) {
  return (
    <div className="space-y-3">
      {docs.map((d, i) => (
        <div key={i} className="flex items-start gap-3 rounded-xl bg-cloud p-4">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gamboge/15 text-xs font-bold text-gamboge">{i + 1}</div>
          <div>
            <div className="text-sm font-semibold text-ink">{d.name}</div>
            <div className="text-xs text-slate1 mt-0.5">{d.purpose}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Icons ── */
function IconGlobe(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>; }
function IconBank(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M4 21V8h16v13M4 8l8-5 8 5M9 21v-6h6v6M9 12h2M13 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>; }
function IconShield(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M12 3l8 4v5c0 5.5-3.8 8.7-8 10-4.2-1.3-8-4.5-8-10V7l8-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function IconDoc(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M7 3h7l5 5v13H7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconChart(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M3 20h18M5 16l4-4 3 3 7-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function IconMoney(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M12 7v10M9 9.5c0-1.1 1.3-2 3-2s3 .9 3 2-1.3 2-3 2-3 .9-3 2 1.3 2 3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconFlag(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M4 21V4M4 4l12 4-12 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 15l12-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconWarn(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-critical" {...p}><path d="M12 3L2 21h20L12 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M12 10v4M12 17h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconSteps(p: any) { return <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-gamboge" {...p}><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="1.6" /><rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.6" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }

/* ── Page ── */
export default function CountryGuidePage({ params }: { params: { slug: string } }) {
  const g = COUNTRY_GUIDES.find((x) => x.slug === params.slug);
  if (!g) return notFound();

  const otherGuides = COUNTRY_GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-28">
          <Link href="/nri" className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white/90 transition-colors mb-6">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            NRI Hub
          </Link>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-flavescent/30 bg-white/[0.07] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-flavescent/90 backdrop-blur-sm">
            <span className="h-1 w-4 rounded-full bg-gamboge/70" />
            Country Guide
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-display font-bold tracking-tight">
            <span className="mr-3 text-4xl lg:text-5xl">{g.flag}</span>
            NRI Investing from{" "}
            <span className="text-gold-grad">{g.country}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-body-l text-white/72">{g.heroSubtitle}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-xl border border-flavescent/15 bg-white/[0.05] px-5 py-3 backdrop-blur">
              <div className="text-xs text-white/50 uppercase tracking-wider">DTAA</div>
              <div className="mt-0.5 text-sm font-semibold text-flavescent">{g.dtaaArticle} ({g.dtaaYear})</div>
            </div>
            <div className="rounded-xl border border-flavescent/15 bg-white/[0.05] px-5 py-3 backdrop-blur">
              <div className="text-xs text-white/50 uppercase tracking-wider">Account Types</div>
              <div className="mt-0.5 text-sm font-semibold text-white">NRE · NRO · FCNR</div>
            </div>
            <div className="rounded-xl border border-flavescent/15 bg-white/[0.05] px-5 py-3 backdrop-blur">
              <div className="text-xs text-white/50 uppercase tracking-wider">Repatriation</div>
              <div className="mt-0.5 text-sm font-semibold text-white">NRE: Unlimited · NRO: $1M/yr</div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" href="/contact">Speak with an NRI specialist →</Button>
            <Button size="lg" variant="outline-gold" href="/nri">Explore NRI Hub</Button>
          </div>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-cloud" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* ── Content ── */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#faf7f0] via-cloud to-[#f5f0e8]" />
        <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: "radial-gradient(circle, #e69d1310 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <Container className="relative z-10">
          {/* Overview */}
          <div className="mb-12 max-w-4xl">
            <h2 className="text-title-l font-extrabold text-ink mb-6">Overview</h2>
            {g.overview.map((p, i) => (
              <p key={i} className="text-body-m leading-relaxed text-slate1 mb-4 last:mb-0">{p}</p>
            ))}
          </div>

          {/* Two-column layout */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left column — main content */}
            <div className="space-y-8 lg:col-span-2">
              {/* Residency */}
              <SectionCard title={g.residency.title} icon={<IconGlobe />}>
                <ContentList items={g.residency.content} />
              </SectionCard>

              {/* DTAA Details */}
              <SectionCard title={g.dtaaDetails.title} icon={<IconShield />}>
                <ContentList items={g.dtaaDetails.content} />
              </SectionCard>

              {/* Tax Table */}
              <SectionCard title="Withholding Tax Rates & DTAA Benefits" icon={<IconMoney />}>
                <TaxTable rules={g.taxRules} />
              </SectionCard>

              {/* Investment Options */}
              <SectionCard title="Investment Options for NRIs" icon={<IconChart />}>
                <InvestmentGrid options={g.investmentOptions} />
                {g.investmentNotes && (
                  <div className="mt-6 rounded-xl bg-gamboge/[0.04] border border-gamboge/10 p-5">
                    <h3 className="text-sm font-bold text-ink mb-3">{g.investmentNotes.title}</h3>
                    <div className="space-y-3">
                      {g.investmentNotes.content.map((c, i) => (
                        <p key={i} className="text-sm leading-relaxed text-slate1">{c}</p>
                      ))}
                    </div>
                  </div>
                )}
              </SectionCard>

              {/* Step-by-step Procedures */}
              <SectionCard title="Step-by-Step Investment Procedure" icon={<IconSteps />}>
                <div className="space-y-0">
                  {g.procedures.map((step, i) => (
                    <div key={i} className="flex gap-4 py-3 border-b border-ink/5 last:border-0">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gamboge text-xs font-bold text-white">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate1 leading-relaxed pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>


              {/* PFIC Guide (US-specific) */}
              {g.pficGuide && (
                <div className="space-y-6">
                  {/* PFIC Overview */}
                  <SectionCard title="PFIC Guide for US-Based NRIs" icon={<IconShield />}>
                    <ContentList items={g.pficGuide.overview} />
                  </SectionCard>

                  {/* PFIC Classification Table */}
                  <div className="rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-sm">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gamboge/10">
                        <IconChart />
                      </div>
                      <h2 className="text-title-m font-bold text-ink">PFIC vs Non-PFIC Classification</h2>
                    </div>
                    <p className="text-sm text-slate1 mb-5">Which Indian investment products are classified as PFICs under US tax law — and which ones are safe.</p>
                    <div className="space-y-3">
                      {g.pficGuide.classifications.map((c, i) => (
                        <div key={i} className={`rounded-xl border p-5 ${c.isPfic ? "border-critical/15 bg-critical/[0.02]" : "border-viridian/15 bg-viridian/[0.02]"}`}>
                          <div className="flex items-start gap-3 mb-3">
                            <span className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white shrink-0 ${c.isPfic ? "bg-critical" : "bg-viridian"}`}>
                              {c.isPfic ? "✗" : "✓"}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-ink">{c.product}</span>
                                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${c.isPfic ? "bg-critical/10 text-critical" : "bg-viridian/10 text-viridian"}`}>
                                  {c.isPfic ? "PFIC" : "Non-PFIC"}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="ml-9 space-y-2 text-sm text-slate1">
                            <p><span className="font-medium text-graphite">Why:</span> {c.explanation}</p>
                            <p><span className="font-medium text-graphite">Tax treatment:</span> {c.taxTreatment}</p>
                            <p className={`font-medium ${c.isPfic ? "text-critical/80" : "text-viridian/80"}`}>→ {c.recommendation}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PFIC Elections */}
                  <SectionCard title="PFIC Tax Elections" icon={<IconDoc />}>
                    <p className="text-sm text-slate1 mb-5">If you do hold PFICs (e.g., existing Indian mutual fund investments), you have three options for how they are taxed:</p>
                    <div className="space-y-4">
                      {g.pficGuide.elections.map((e, i) => (
                        <div key={i} className="rounded-xl border border-ink/[0.06] bg-cloud p-5">
                          <h4 className="font-bold text-ink mb-2">{e.name}</h4>
                          <p className="text-sm text-slate1 mb-3">{e.description}</p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-lg bg-viridian/[0.04] border border-viridian/10 p-3">
                              <div className="text-xs font-bold text-viridian uppercase tracking-wider mb-1">Pros</div>
                              <p className="text-xs text-slate1">{e.pros}</p>
                            </div>
                            <div className="rounded-lg bg-critical/[0.04] border border-critical/10 p-3">
                              <div className="text-xs font-bold text-critical uppercase tracking-wider mb-1">Cons</div>
                              <p className="text-xs text-slate1">{e.cons}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SectionCard>

                  {/* Form 8621 Requirements */}
                  <SectionCard title="Form 8621 Filing Requirements" icon={<IconDoc />}>
                    <div className="space-y-0">
                      {g.pficGuide.formRequirements.map((req, i) => (
                        <div key={i} className="flex gap-3 py-3 border-b border-ink/5 last:border-0">
                          <span className="mt-0.5 text-gamboge font-bold text-sm shrink-0">§</span>
                          <p className="text-sm text-slate1 leading-relaxed">{req}</p>
                        </div>
                      ))}
                    </div>
                  </SectionCard>

                  {/* PFIC Avoidance Strategies */}
                  <div className="rounded-2xl border border-viridian/15 bg-viridian/[0.02] p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-viridian/10">
                        <IconShield />
                      </div>
                      <h2 className="text-title-m font-bold text-ink">PFIC-Free Investment Strategies</h2>
                    </div>
                    <p className="text-sm text-slate1 mb-5">How US-based NRIs can invest in India without triggering PFIC complications:</p>
                    <div className="space-y-3">
                      {g.pficGuide.strategies.map((s, i) => (
                        <div key={i} className="flex items-start gap-3 rounded-xl bg-white/80 p-4">
                          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-viridian text-xs font-bold text-white">{i + 1}</div>
                          <p className="text-sm text-slate1 leading-relaxed">{s}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Common Pitfalls */}
              <div className="rounded-2xl border border-critical/15 bg-critical/[0.02] p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-critical/10">
                    <IconWarn />
                  </div>
                  <h2 className="text-title-m font-bold text-ink">Common Pitfalls to Avoid</h2>
                </div>
                <div className="space-y-3">
                  {g.pitfalls.map((p, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-xl bg-white/60 p-4">
                      <span className="mt-0.5 text-critical text-sm">⚠</span>
                      <p className="text-sm text-slate1 leading-relaxed">{p}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column — sidebar */}
            <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              {/* Accounts */}
              <SectionCard title={g.accounts.title} icon={<IconBank />} className="!p-5">
                <div className="space-y-3">
                  {g.accounts.content.map((c, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate1">{c}</p>
                  ))}
                </div>
              </SectionCard>

              {/* FEMA */}
              <SectionCard title={g.femaCompliance.title} icon={<IconShield />} className="!p-5">
                <div className="space-y-3">
                  {g.femaCompliance.content.map((c, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate1">{c}</p>
                  ))}
                </div>
              </SectionCard>

              {/* Documents */}
              <SectionCard title="Required Documents" icon={<IconDoc />} className="!p-5">
                <DocumentList docs={g.documents} />
              </SectionCard>

              {/* Repatriation */}
              <SectionCard title={g.repatriation.title} icon={<IconMoney />} className="!p-5">
                <div className="space-y-3">
                  {g.repatriation.content.map((c, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate1">{c}</p>
                  ))}
                </div>
              </SectionCard>

              {/* Country-specific */}
              <SectionCard title={g.countrySpecific.title} icon={<IconFlag />} className="!p-5">
                <div className="space-y-3">
                  {g.countrySpecific.content.map((c, i) => (
                    <p key={i} className="text-sm leading-relaxed text-slate1">{c}</p>
                  ))}
                </div>
              </SectionCard>

              {/* CTA Card */}
              <div className="rounded-2xl bg-ink p-6 text-white">
                <div className="absolute inset-0 opacity-0" />
                <h3 className="font-display text-lg font-bold">Need help investing from {g.country}?</h3>
                <p className="mt-2 text-sm text-white/65">Our NRI desk handles end-to-end onboarding — KYC, account setup, DTAA documentation, and your first investment.</p>
                <div className="mt-5 flex flex-col gap-2">
                  <Button variant="primary" size="sm" href="/contact" className="w-full justify-center">Book a consultation →</Button>
                  <Button variant="outline-gold" size="sm" href="https://wa.me/917447414307" className="w-full justify-center">WhatsApp us</Button>
                </div>
              </div>
            </div>
          </div>

          {/* Other guides */}
          <div className="mt-20">
            <h2 className="text-title-l font-extrabold text-ink mb-8">Explore Other Country Guides</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherGuides.map((og) => (
                <Link
                  key={og.slug}
                  href={`/nri/country/${og.slug}`}
                  className="group rounded-2xl border border-ink/[0.06] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift"
                >
                  <div className="text-3xl mb-3">{og.flag}</div>
                  <h3 className="font-bold text-ink group-hover:text-gamboge transition-colors">{og.country}</h3>
                  <p className="mt-1 text-xs text-slate1 line-clamp-2">{og.heroSubtitle}</p>
                  <div className="mt-3 text-xs font-semibold text-gamboge">Read guide →</div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink p-10 text-white md:p-14">
            <div className="absolute inset-0 opacity-90" style={{ backgroundImage: "radial-gradient(at 100% 0%, rgba(230,157,19,0.30) 0%, transparent 40%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)" }} />
            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-flavescent/30 bg-white/[0.07] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-flavescent/90 backdrop-blur-sm mb-4">
                <span className="h-1 w-4 rounded-full bg-gamboge/70" />
                NRI Onboarding
              </div>
              <h3 className="font-display text-title-l font-bold tracking-tight">
                Start investing in India from {g.country} — in under 48 hours.
              </h3>
              <p className="mt-3 max-w-xl text-white/72">
                Our NRI desk coordinates everything — KYC verification, NRE/NRO setup, PIS permission,
                DTAA documentation, and your first investment. Available in your timezone.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Start onboarding →</Button>
                <Button variant="outline-gold" href="https://wa.me/917447414307">WhatsApp us</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-cloud">
        <Container>
          <p className="text-xs text-slate2 leading-relaxed max-w-4xl">
            <strong>Disclaimer:</strong> This guide is for informational purposes only and does not constitute tax, legal, or investment advice.
            Tax laws and DTAA provisions are subject to change and interpretation. NRIs should consult qualified tax professionals
            in both India and {g.country} before making investment decisions. Money Lancer Wealth (ARN-189009) is a mutual fund distributor
            and does not provide tax advisory services. Past regulatory rulings cited here may not apply to your specific situation.
          </p>
        </Container>
      </section>
    </>
  );
}
