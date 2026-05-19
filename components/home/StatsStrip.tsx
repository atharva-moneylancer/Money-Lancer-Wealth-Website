"use client";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";

const STATS = [
  { label: "AUM Managed", value: 500, suffix: " Cr+", caption: "across listed & alternatives" },
  { label: "Families served", value: 2500, suffix: "+", caption: "NRI · HNI · corporate" },
  { label: "Years of trust", value: 25, suffix: " yrs", caption: "since 1999" },
  { label: "Countries", value: 18, suffix: "+", caption: "of global Indians" },
];

export function StatsStrip() {
  return (
    <section className="relative -mt-12 z-20">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-flavescent/15 bg-ink/85 shadow-elevate backdrop-blur-xl md:grid-cols-4">
          {STATS.map((s) => <Tile key={s.label} {...s} />)}
        </div>
      </Container>
    </section>
  );
}

function Tile({ label, value, suffix, caption }: { label: string; value: number; suffix: string; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString("en-IN"));
  useEffect(() => { if (inView) { const c = animate(mv, value, { duration: 1.8, ease: "easeOut" }); return () => c.stop(); } }, [inView, mv, value]);
  return (
    <div ref={ref} className="relative bg-ink p-7 md:p-9">
      <div className="text-[10px] uppercase tracking-[0.18em] text-flavescent/65">{label}</div>
      <div className="mt-3 flex items-baseline gap-1">
        <motion.span className="tabular text-3xl md:text-4xl font-bold text-gold-grad">{rounded}</motion.span>
        <span className="text-xl font-semibold text-flavescent">{suffix}</span>
      </div>
      <div className="mt-1 text-xs text-white/55">{caption}</div>
    </div>
  );
}
