"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRODUCTS, type Product } from "@/data/products";

const LAYERS: Product["layer"][] = ["Foundation", "Growth", "Opportunity"];

const LAYER_STYLE: Record<Product["layer"], { color: string; bg: string; activeBg: string; desc: string }> = {
  Foundation: {
    color: "text-viridian",
    bg: "bg-viridian/8",
    activeBg: "bg-viridian text-white",
    desc: "Stability & income",
  },
  Growth: {
    color: "text-gamboge",
    bg: "bg-gamboge/8",
    activeBg: "bg-gamboge text-white",
    desc: "Alpha generation",
  },
  Opportunity: {
    color: "text-ink",
    bg: "bg-ink/5",
    activeBg: "bg-ink text-white",
    desc: "High-conviction bets",
  },
};

const RISK_COLORS: Record<Product["riskLevel"], string> = {
  Low: "text-viridian",
  "Low-Moderate": "text-viridian",
  Moderate: "text-gamboge",
  "Moderate-High": "text-gamboge",
  High: "text-critical",
  "Very High": "text-critical",
};

export function ProductShowcase() {
  const [activeLayer, setActiveLayer] = useState<Product["layer"]>("Foundation");
  const filtered = PRODUCTS.filter((p) => p.layer === activeLayer);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <span className="mb-3 inline-block rounded-full border border-gamboge/20 bg-gamboge/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gamboge">
            Curated Product Shelf
          </span>
          <h2 className="text-headline font-extrabold text-ink">
            Products That <span className="text-gold-grad">Earn Their Place</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-body-m text-graphite">
            {PRODUCTS.length} vetted products across three layers — each selected for
            quality, track record, and regulatory compliance.
          </p>
        </div>

        {/* Layer tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          {LAYERS.map((l) => {
            const s = LAYER_STYLE[l];
            const isActive = activeLayer === l;
            const count = PRODUCTS.filter((p) => p.layer === l).length;
            return (
              <button
                key={l}
                onClick={() => setActiveLayer(l)}
                className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                  isActive ? s.activeBg + " shadow-md" : s.bg + " " + s.color + " hover:opacity-80"
                }`}
              >
                {l} &middot; {count}
              </button>
            );
          })}
        </div>

        {/* Product grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              href={`/services/products/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-5 shadow-soft transition-all hover:shadow-lift hover:border-gamboge/25 hover:-translate-y-1"
            >
              {/* Provider */}
              <div className="mb-3 flex items-center gap-2">
                {p.providerLogo && (
                  <div className="flex h-12 shrink-0 items-center justify-center rounded-xl bg-cloud px-3 py-1.5">
                    <Image src={`/brand/partners/${p.providerLogo}`} alt={p.provider} width={160} height={48} className="h-10 w-auto object-contain" unoptimized />
                  </div>
                )}
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate2 line-clamp-1">{p.provider}</span>
              </div>

              {/* Name */}
              <h3 className="mb-1 text-sm font-bold text-ink leading-snug group-hover:text-gamboge transition-colors line-clamp-2">
                {p.name}
              </h3>
              <p className="mb-4 text-xs text-graphite line-clamp-2">{p.tagline}</p>

              {/* Key metrics */}
              <div className="mt-auto grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-cloud px-3 py-2">
                  <p className="text-[9px] uppercase tracking-wider text-slate2">Min.</p>
                  <p className="text-xs font-extrabold text-ink tabular-nums">{p.minInvestment}</p>
                </div>
                <div className="rounded-lg bg-cloud px-3 py-2">
                  <p className="text-[9px] uppercase tracking-wider text-slate2">Return</p>
                  <p className="text-xs font-extrabold text-viridian tabular-nums">{p.targetReturn}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className={`text-xs font-semibold ${RISK_COLORS[p.riskLevel]}`}>{p.riskLevel} risk</span>
                <span className="text-xs font-semibold text-gamboge opacity-0 group-hover:opacity-100 transition-opacity">
                  Details &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button variant="primary" size="lg" href="/services/products">
            Explore All {PRODUCTS.length} Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
