import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRODUCTS, type Product } from "@/data/products";

export const metadata: Metadata = {
  title: "Curated Products",
  description:
    "Explore Money Lancer Wealth’s curated product shelf — Foundation, Growth, and Opportunity layers designed for HNIs, NRIs, and corporations.",
  openGraph: {
    title: "Curated Products · Money Lancer Wealth",
    description: "Foundation, Growth, and Opportunity — a layered product shelf built for sophisticated investors.",
  },
};

const LAYER_META: Record<
  Product["layer"],
  { label: string; color: string; bg: string; border: string; desc: string; accent: string }
> = {
  Foundation: {
    label: "Foundation",
    color: "text-viridian",
    bg: "bg-viridian/8",
    border: "border-viridian/20",
    accent: "from-viridian/10 to-transparent",
    desc: "Stability first — capital preservation, steady income, and tax-efficient compounding.",
  },
  Growth: {
    label: "Growth",
    color: "text-gamboge",
    bg: "bg-gamboge/8",
    border: "border-gamboge/20",
    accent: "from-gamboge/10 to-transparent",
    desc: "Alpha-seeking strategies — PMS, SIFs, and AIF structures for long-term wealth creation.",
  },
  Opportunity: {
    label: "Opportunity",
    color: "text-ink",
    bg: "bg-ink/5",
    border: "border-ink/15",
    accent: "from-ink/5 to-transparent",
    desc: "High-conviction bets — global platforms, structured products, and pre-IPO access.",
  },
};

const RISK_COLORS: Record<Product["riskLevel"], string> = {
  Low: "bg-viridian/15 text-viridian",
  "Low-Moderate": "bg-viridian/10 text-viridian",
  Moderate: "bg-gamboge/15 text-gamboge",
  "Moderate-High": "bg-gamboge/20 text-gamboge",
  High: "bg-critical/10 text-critical",
  "Very High": "bg-critical/15 text-critical",
};

function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/services/products/${p.slug}`}
      className="group relative flex flex-col rounded-2xl border border-ink/8 bg-white shadow-soft transition-all duration-300 hover:shadow-lift hover:border-gamboge/30 hover:-translate-y-1"
    >
      {/* Top accent bar */}
      <div className={`h-1.5 rounded-t-2xl ${LAYER_META[p.layer].bg}`} />

      <div className="flex flex-1 flex-col p-6">
        {/* Header: badges */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${LAYER_META[p.layer].bg} ${LAYER_META[p.layer].color}`}>
              {p.layer}
            </span>
            <span className="rounded-full bg-ink/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate1">
              {p.category}
            </span>
          </div>
          <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${RISK_COLORS[p.riskLevel]}`}>
            {p.riskLevel}
          </span>
        </div>

        {/* Provider logo + name */}
        <div className="mb-3 flex items-center gap-3">
          {p.providerLogo && (
            <div className="flex h-14 shrink-0 items-center justify-center rounded-xl bg-cloud px-3 py-2">
              <Image
                src={`/brand/partners/${p.providerLogo}`}
                alt={p.provider}
                width={160}
                height={48}
                className="h-12 w-auto object-contain"
                unoptimized
              />
            </div>
          )}
          <span className="text-xs font-semibold uppercase tracking-wider text-slate2">
            {p.provider}
          </span>
        </div>

        {/* Name & description */}
        <h3 className="mb-2 text-title-s font-bold text-ink leading-snug group-hover:text-gamboge transition-colors">
          {p.name}
        </h3>
        <p className="mb-5 text-body-m text-graphite leading-relaxed line-clamp-3">
          {p.description}
        </p>

        {/* Stats grid */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-cloud p-3 text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate2">Min. Investment</p>
            <p className="mt-1 text-sm font-extrabold text-ink tabular-nums">{p.minInvestment}</p>
          </div>
          <div className="rounded-xl bg-cloud p-3 text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate2">Target Return</p>
            <p className="mt-1 text-sm font-extrabold text-viridian tabular-nums">{p.targetReturn}</p>
          </div>
          <div className="rounded-xl bg-cloud p-3 text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate2">Horizon</p>
            <p className="mt-1 text-sm font-extrabold text-ink">{p.horizon}</p>
          </div>
        </div>

        {/* Highlights preview */}
        <ul className="mb-5 space-y-2 flex-1">
          {p.highlights.slice(0, 3).map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-graphite">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gamboge/60" />
              <span className="line-clamp-1">{h}</span>
            </li>
          ))}
        </ul>

        {/* Best for */}
        <div className="mb-4 rounded-lg bg-gamboge/5 border border-gamboge/10 px-4 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gamboge mb-0.5">Best For</p>
          <p className="text-xs text-graphite line-clamp-2">{p.bestFor}</p>
        </div>

        {/* CTA */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-sm font-semibold text-gamboge group-hover:underline">
            View Details &rarr;
          </span>
          {p.sebiReg && (
            <span className="text-[9px] text-slate2 max-w-[140px] text-right line-clamp-1">
              {p.sebiReg}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function ProductsPage() {
  const layers: Product["layer"][] = ["Foundation", "Growth", "Opportunity"];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-mesh-hero pb-20 pt-36">
        <div className="noise-overlay" />
        <Container className="relative z-10 text-center">
          <span className="mb-4 inline-block rounded-full border border-gamboge/30 bg-gamboge/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-flavescent">
            Curated Product Shelf
          </span>
          <h1 className="mx-auto max-w-3xl text-headline font-extrabold text-white sm:text-display">
            Products That{" "}
            <span className="text-gold-grad">Earn Their Place</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-body-l text-beau/80">
            Every product on this shelf is vetted for quality, track record, and
            regulatory compliance. Organised across three layers to match your
            risk appetite and goals.
          </p>

          {/* Layer summary cards */}
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            {layers.map((l) => {
              const m = LAYER_META[l];
              const count = PRODUCTS.filter((p) => p.layer === l).length;
              return (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm text-left hover:bg-white/10 transition-colors"
                >
                  <span className={`text-xs font-bold uppercase tracking-wider ${m.color}`}>
                    {m.label}
                  </span>
                  <p className="mt-1 text-sm text-beau/60">{m.desc}</p>
                  <p className="mt-2 text-lg font-extrabold text-white">{count} products</p>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Sticky nav */}
      <section className="sticky top-16 z-30 border-b border-ink/8 bg-white/90 backdrop-blur-md">
        <Container>
          <nav className="flex items-center gap-1 overflow-x-auto py-3">
            {layers.map((l) => {
              const m = LAYER_META[l];
              return (
                <a key={l} href={`#${l.toLowerCase()}`} className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${m.bg} ${m.color} hover:opacity-80`}>
                  {m.label} Layer
                </a>
              );
            })}
            <span className="ml-auto text-xs text-slate2 hidden sm:block">
              {PRODUCTS.length} products &middot; ARN-189009
            </span>
          </nav>
        </Container>
      </section>

      {/* Product layers */}
      {layers.map((layer) => {
        const meta = LAYER_META[layer];
        const products = PRODUCTS.filter((p) => p.layer === layer);
        if (products.length === 0) return null;

        return (
          <section key={layer} id={layer.toLowerCase()} className="scroll-mt-32 border-b border-ink/5 py-20 last:border-b-0">
            <Container>
              <div className="mb-12 max-w-2xl">
                <span className={`mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${meta.bg} ${meta.color}`}>
                  {meta.label} Layer &middot; {products.length} product{products.length > 1 ? "s" : ""}
                </span>
                <h2 className="text-headline font-extrabold text-ink">{meta.label}</h2>
                <p className="mt-2 text-body-l text-graphite">{meta.desc}</p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {products.map((p) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section className="bg-ink py-20">
        <Container className="text-center">
          <h2 className="text-headline font-extrabold text-white">Not Sure Which Product Fits?</h2>
          <p className="mx-auto mt-4 max-w-xl text-body-l text-beau/70">
            Share your investment profile and we&apos;ll recommend the right mix across layers &mdash; no cost, no obligation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/contact">Book a Consultation</Button>
            <Button variant="outline-gold" size="lg" href="https://wa.me/917447414307?text=Hi%2C%20I%27d%20like%20help%20choosing%20the%20right%20product%20mix">
              WhatsApp Us
            </Button>
          </div>
          <p className="mt-6 text-xs text-slate2">
            ARN-189009 &middot; AMFI-registered Mutual Fund Distributor &middot; Investments are subject to market risks. Past performance is not indicative of future returns.
          </p>
        </Container>
      </section>
    </>
  );
}
