"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/home/Services";

const STEPS = [
  { n: "01", title: "Discovery", body: "A 90-minute deep dive into your goals, family, taxes, existing investments, and risk appetite. No products, no pitches." },
  { n: "02", title: "Investment thesis", body: "A written allocation framework — public equity, debt, alternatives, gold, real estate — tied to specific goals and tax handles." },
  { n: "03", title: "Curated selection", body: "Specific PMS, AIF, mutual fund and structured-product picks from our committee shelf. Direct manager access where required." },
  { n: "04", title: "Ongoing stewardship", body: "Quarterly portfolio reviews, annual rebalancing, manager meetings, tax-loss harvesting and proactive notifications on regulation." },
];

export function Process() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <Eyebrow>How we work</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">Four steps to a portfolio<br /><span className="text-gold-grad">that finally compounds.</span></h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: i * 0.06 }} className="relative rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-soft hover:shadow-lift transition-all">
              <div className="text-gold-grad tabular text-3xl font-bold">{s.n}</div>
              <h3 className="mt-4 text-title-s font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate1">{s.body}</p>
              {i < STEPS.length - 1 && (
                <div className="absolute right-[-22px] top-1/2 hidden -translate-y-1/2 text-gamboge/40 lg:block">
                  <svg width="40" height="14" viewBox="0 0 40 14" fill="none"><path d="M2 7 H 30 M 26 3 L 30 7 L 26 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
