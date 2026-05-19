"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface Ticker {
  label: string;
  value: string;
  delta: string;
  up: boolean;
}

const FALLBACK_TICKERS: Ticker[] = [
  { label: "NIFTY 50",    value: "—", delta: "—", up: true },
  { label: "SENSEX",      value: "—", delta: "—", up: true },
  { label: "GOLD ₹/10g",  value: "—", delta: "—", up: true },
  { label: "USD / INR",   value: "—", delta: "—", up: true },
];

export function Hero() {
  const [tickers, setTickers] = useState<Ticker[]>(FALLBACK_TICKERS);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/tickers", { next: { revalidate: 300 } });
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled && data.tickers) {
          setTickers(data.tickers);
          setLive(!data.stale);
        }
      } catch {
        // Keep fallback — dashes are better than stale numbers
      }
    }
    load();
    // Refresh every 5 minutes
    const interval = setInterval(load, 5 * 60 * 1000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
      <div className="noise-overlay" />
      <FloatingHexes />

      <Container className="relative z-10 pt-36 pb-32 lg:pt-44 lg:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-flavescent/25 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-flavescent backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gamboge animate-pulse-soft" />
          EXCLUSIVE WEALTH MANAGEMENT · NRI · HNI · CORPORATE
        </motion.div>

        <motion.h1
          initial="hidden" animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
          className="mt-7 max-w-5xl font-display text-display font-bold leading-[1.02] tracking-tight"
        >
          {["Wealth,", "tailored for the", "global"].map((line, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              className="block"
            >{line}</motion.span>
          ))}
          <motion.span
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
            className="block"
          >
            <span className="text-gold-grad">Indian investor.</span>
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-7 max-w-2xl text-body-l text-white/72"
        >
          PMS, AIF, GIFT City, NRI structuring, structured products and family-office concierge —
          delivered by a team that&apos;s been managing Indian family wealth since 1999.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button size="lg" variant="primary" href="/contact">Book a private consultation →</Button>
          <Button size="lg" variant="outline-gold" href="/services">Explore solutions</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.6 }}
          className="mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6"
        >
          {tickers.map((m) => (
            <div key={m.label} className="rounded-xl border border-flavescent/15 bg-white/[0.04] px-4 py-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-flavescent/70">
                {live && <span className="h-1 w-1 rounded-full bg-viridian animate-pulse" />}
                {m.label}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="tabular text-lg font-semibold">{m.value}</span>
                <span className={`text-xs tabular ${m.up ? "text-viridian" : "text-critical"}`}>{m.delta}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>

      <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

function FloatingHexes() {
  return (
    <>
      <svg className="pointer-events-none absolute -right-32 -top-20 z-0 animate-float-slower opacity-70" width="720" height="720" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="wealth-hex-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#E69D13" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#B17B0E" stopOpacity="0.10" />
          </linearGradient>
        </defs>
        <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#wealth-hex-a)" />
      </svg>
      <svg className="pointer-events-none absolute right-[12%] top-[16%] z-0 animate-float-slow opacity-90" width="220" height="220" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="wealth-hex-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAE899" />
            <stop offset="60%" stopColor="#E69D13" />
            <stop offset="100%" stopColor="#8C5F08" />
          </linearGradient>
        </defs>
        <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#wealth-hex-b)" />
      </svg>
      <svg className="pointer-events-none absolute left-[-60px] bottom-[-100px] z-0 animate-float-slower opacity-40" width="320" height="320" viewBox="0 0 200 200">
        <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="#119DA4" opacity="0.55" />
      </svg>
      <div className="hex-pattern absolute inset-0 z-0 opacity-[0.05]" />
    </>
  );
}
