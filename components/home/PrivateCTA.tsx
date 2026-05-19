"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PrivateCTA() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-white md:px-16 md:py-20">
          <div className="absolute inset-0 opacity-90" style={{ backgroundImage: "radial-gradient(at 90% 0%, rgba(230,157,19,0.30) 0%, transparent 35%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)" }} />
          <div className="noise-overlay" />
          <svg className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-50" viewBox="0 0 200 200">
            <defs><linearGradient id="cta-hex" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FAE899" stopOpacity="0.6" /><stop offset="100%" stopColor="#E69D13" stopOpacity="0.2" /></linearGradient></defs>
            <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#cta-hex)" />
          </svg>
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent"><span className="h-px w-6 bg-flavescent/40" />Schedule a meeting</div>
            <h2 className="mt-4 font-display text-headline font-bold tracking-tight">A conversation, not a sales pitch.</h2>
            <p className="mt-5 max-w-xl text-body-l text-white/72">45 minutes with a senior advisor. We&apos;ll understand your goals, current allocation and constraints — then send you a written assessment of what we&apos;d actually recommend. No fees, no obligations, no follow-up calls unless you ask for them.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" href="/contact">Book a private consultation →</Button>
              <Button variant="outline-gold" size="lg" href="https://wa.me/917447414307">WhatsApp us</Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
