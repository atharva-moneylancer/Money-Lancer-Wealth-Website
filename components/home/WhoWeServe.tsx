"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const AUDIENCES = [
  { title: "NRIs", accent: "from-beau to-viridian/40", accentText: "text-viridian", blurb: "Global Indians managing portfolios across geographies, currencies and tax regimes.", points: ["FATCA-compliant onboarding", "PIS / NRE / NRO account structuring", "Repatriation & forex-efficient withdrawals", "GIFT City for USD-denominated investing"], href: "/nri", cta: "NRI Hub" },
  { title: "HNIs", accent: "from-flavescent to-gamboge/30", accentText: "text-gamboge", blurb: "₹2 Cr+ portfolios that need bespoke allocation across listed and alternative assets.", points: ["PMS, AIF and SIF access", "Structured notes & private credit", "Tax-efficient allocation modelling", "Estate & succession structuring"], href: "/services", cta: "HNI solutions" },
  { title: "Corporations", accent: "from-viridian/60 to-beau/40", accentText: "text-viridian", blurb: "Treasury, founder wealth, ESOP structuring and balance-sheet liquidity — handled.", points: ["Corporate treasury management", "ESOP & founder-share liquidity", "Surplus-cash deployment", "Group-level retirement schemes"], href: "/contact", cta: "Talk to corporate desk" },
];

export function WhoWeServe() {
  return (
    <section id="who-we-serve" className="py-24 lg:py-32 bg-white">
      <Container>
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge"><span className="h-px w-6 bg-gamboge/40" />Who we serve</div>
        <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">Three audiences. One white-glove practice.</h2>
        <p className="mt-4 max-w-2xl text-body-l text-slate1">Our advisory desks are organised around how you live your financial life, not by product category. Pick the one closest to where you are today.</p>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {AUDIENCES.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: i * 0.08 }}>
              <Link href={a.href} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.06] bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift">
                <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${a.accent}`} />
                <div className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${a.accentText}`}>{a.title === "NRIs" ? "Non-resident Indians" : a.title === "HNIs" ? "High net-worth" : "Corporate desk"}</div>
                <h3 className="mt-3 text-title-l font-bold text-ink">{a.title}</h3>
                <p className="mt-3 text-body-m text-slate1">{a.blurb}</p>
                <ul className="mt-6 space-y-2 text-sm text-graphite">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gamboge/10 text-gamboge"><svg viewBox="0 0 24 24" className="h-3 w-3" fill="none"><path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8 inline-flex items-center text-sm font-semibold text-gamboge">{a.cta}
                  <svg className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
