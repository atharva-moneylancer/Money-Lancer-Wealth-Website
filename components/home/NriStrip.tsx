"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const PILLARS = [
  { label: "PIS / NRE / NRO", caption: "Account structuring" },
  { label: "FATCA & FEMA", caption: "Compliance handling" },
  { label: "Repatriation", caption: "Forex-efficient withdrawals" },
  { label: "GIFT City", caption: "USD investing" },
];

export function NriStrip() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 lg:py-32 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(at 80% 20%, rgba(230,157,19,0.18) 0%, transparent 35%), radial-gradient(at 10% 90%, rgba(17,157,164,0.18) 0%, transparent 40%)" }} />
      <div className="noise-overlay" />
      <div className="hex-pattern absolute inset-0 opacity-[0.06]" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr,6fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent"><span className="h-px w-6 bg-flavescent/40" />For Global Indians</div>
            <h2 className="mt-4 font-display text-headline font-bold tracking-tight">Wherever you live,<br /><span className="text-gold-grad">your wealth stays Indian.</span></h2>
            <p className="mt-5 max-w-xl text-body-l text-white/72">Eighteen+ countries, one team. We handle the cross-border complexity — accounts, taxation, repatriation, FATCA, FBAR, DTAA — so your portfolio compounds the way it should.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" href="/nri">Open the NRI Hub →</Button>
              <Button variant="outline-gold" href="/contact">Book a meeting (your timezone)</Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.1 }} className="grid grid-cols-2 gap-3 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <div key={p.label} className="rounded-2xl border border-flavescent/15 bg-white/[0.04] p-5 backdrop-blur transition-all hover:border-gamboge/40">
                <div className="text-title-s font-bold text-flavescent">{p.label}</div>
                <div className="mt-1.5 text-sm text-white/65">{p.caption}</div>
              </div>
            ))}
            <Link href="/nri" className="col-span-2 inline-flex items-center justify-between rounded-2xl border border-flavescent/15 bg-white/[0.04] px-5 py-4 text-sm font-semibold text-flavescent transition-all hover:border-gamboge/40 hover:bg-white/[0.06]">
              See every NRI service we offer
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
