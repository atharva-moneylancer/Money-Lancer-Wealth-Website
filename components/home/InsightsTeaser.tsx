"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/home/Services";

const POSTS = [
  { tag: "Alternatives", title: "PMS vs Mutual Funds in 2026: When Does the Premium Make Sense?", excerpt: "With over 300 SEBI-registered portfolio managers, the lines between PMS and mutual funds are blurring. Here is a framework for deciding which is right for you.", href: "/insights/pms-vs-mutual-funds-2026", readMins: 8 },
  { tag: "NRI", title: "Returning to India? Your Complete Financial Transition Checklist", excerpt: "From RNOR status to converting NRE accounts — the first 24 months after returning are critical for your tax and investment structure.", href: "/insights/nri-returning-to-india-financial-checklist", readMins: 12 },
  { tag: "Alternatives", title: "What Every HNI Should Know Before Investing in a Cat III AIF", excerpt: "Cat III AIFs are among the most sophisticated vehicles available in India. Understanding strategy types, lock-ins and risk is essential before committing.", href: "/insights/aif-cat3-what-investors-should-know", readMins: 10 },
];

export function InsightsTeaser() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Insights</Eyebrow>
            <h2 className="mt-4 font-display text-headline font-bold tracking-tight text-ink">The thinking behind the recommendations.</h2>
          </div>
          <Link href="/insights" className="text-sm font-semibold text-gamboge hover:translate-x-1 transition-transform">All insights →</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: i * 0.08 }}>
              <Link href={p.href} className="group flex h-full flex-col rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift">
                <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gamboge">{p.tag}<span className="h-1 w-1 rounded-full bg-gamboge/40" /><span className="text-slate2">{p.readMins} min read</span></div>
                <h3 className="mt-4 text-title-s font-bold text-ink leading-snug group-hover:text-gamboge transition-colors">{p.title}</h3>
                <p className="mt-3 text-sm text-slate1 leading-relaxed">{p.excerpt}</p>
                <div className="mt-auto pt-6 inline-flex items-center text-sm font-semibold text-gamboge">Read article
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
