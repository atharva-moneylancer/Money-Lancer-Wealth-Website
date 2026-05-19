"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/home/Services";

export function FounderSpotlight() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-cloud">
      <div className="hex-pattern-light absolute inset-0 opacity-50 pointer-events-none" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr,6fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <svg className="pointer-events-none absolute -left-8 -top-8 z-0 h-36 w-36 opacity-60" viewBox="0 0 200 200">
              <defs><linearGradient id="founder-w-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FAE899" /><stop offset="100%" stopColor="#E69D13" stopOpacity="0.3" /></linearGradient></defs>
              <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#founder-w-a)" />
            </svg>
            <svg className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-28 w-28 opacity-70" viewBox="0 0 200 200">
              <defs><linearGradient id="founder-w-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#E69D13" /><stop offset="100%" stopColor="#0D1321" /></linearGradient></defs>
              <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#founder-w-b)" />
            </svg>
            <div className="relative z-10 overflow-hidden rounded-3xl border border-ink/[0.06] bg-white shadow-lift">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/people/santosh.jpg"
                  alt="Santosh Pardeshi, Founder of Money Lancer Wealth"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 text-white/90">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent">Founder</div>
                  <div className="mt-1 font-display text-2xl font-bold">Santosh Pardeshi</div>
                  <div className="mt-1 text-sm text-white/70">25+ years in wealth management</div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <Eyebrow>From the founder</Eyebrow>
            <h2 className="mt-4 font-display text-headline font-bold tracking-tight text-ink">We treat your wealth the way<br /><span className="text-gold-grad">we treat our own.</span></h2>
            <blockquote className="relative mt-7 max-w-xl">
              <svg viewBox="0 0 32 32" className="h-10 w-10 text-gamboge/30" aria-hidden><path d="M10 8c-3 0-6 3-6 7v9h9V14h-5c0-2 1-3 4-3V8h-2Zm14 0c-3 0-6 3-6 7v9h9V14h-5c0-2 1-3 4-3V8h-2Z" fill="currentColor" /></svg>
              <p className="mt-3 text-body-l leading-relaxed text-graphite">If your clients are happy and satisfied, you are successful. Everything else — AUM, awards, recognition — follows from that one principle. Twenty-five years in, that&apos;s still the only KPI we measure ourselves on.</p>
              <footer className="mt-5 text-sm text-slate2">— Santosh Pardeshi, Founder</footer>
            </blockquote>
            <p className="mt-6 max-w-xl text-body-m leading-relaxed text-slate1">Money Lancer was founded in Pune in 1999. The Wealth division was launched to bring the same advisor-first approach to the more complex needs of NRIs, HNIs and corporate clients — alternatives, cross-border structuring, succession, and concierge.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about">More about us</Button>
              <Button variant="secondary" href="/contact">Book a meeting</Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
