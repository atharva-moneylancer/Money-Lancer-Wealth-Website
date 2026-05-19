"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/data/products";

const RISK_COLORS: Record<Product["riskLevel"], string> = {
  Low: "bg-viridian/15 text-viridian",
  "Low-Moderate": "bg-viridian/10 text-viridian",
  Moderate: "bg-gamboge/15 text-gamboge",
  "Moderate-High": "bg-gamboge/20 text-gamboge",
  High: "bg-critical/10 text-critical",
  "Very High": "bg-critical/15 text-critical",
};

export function ProductShelf({
  products,
  title = "Featured Products",
  subtitle,
}: {
  products: Product[];
  title?: string;
  subtitle?: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="border-t border-ink/8 bg-cloud py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-10">
          <h2 className="text-title-l font-extrabold text-ink">{title}</h2>
          {subtitle && (
            <p className="mt-2 max-w-xl text-body-m text-graphite">{subtitle}</p>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/services/products/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-6 shadow-soft transition-all hover:shadow-lift hover:border-gamboge/25 hover:-translate-y-0.5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate1">
                  {p.category}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${RISK_COLORS[p.riskLevel]}`}>
                  {p.riskLevel}
                </span>
              </div>

              {/* Provider with logo */}
              <div className="mb-2 flex items-center gap-2.5">
                {p.providerLogo && (
                  <div className="flex h-12 shrink-0 items-center justify-center rounded-xl bg-cloud px-3 py-1.5">
                    <Image src={`/brand/partners/${p.providerLogo}`} alt={p.provider} width={160} height={48} className="h-10 w-auto object-contain" unoptimized />
                  </div>
                )}
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate2">{p.provider}</p>
              </div>

              <h3 className="mb-2 text-title-s font-bold text-ink leading-snug group-hover:text-gamboge transition-colors">
                {p.name}
              </h3>
              <p className="mb-4 text-sm text-graphite line-clamp-2 leading-relaxed">{p.description}</p>

              {/* Stats */}
              <div className="mb-4 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-cloud px-2.5 py-2 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-slate2">Min</p>
                  <p className="text-xs font-bold text-ink tabular-nums">{p.minInvestment}</p>
                </div>
                <div className="rounded-lg bg-cloud px-2.5 py-2 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-slate2">Return</p>
                  <p className="text-xs font-bold text-viridian tabular-nums">{p.targetReturn}</p>
                </div>
                <div className="rounded-lg bg-cloud px-2.5 py-2 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-slate2">Horizon</p>
                  <p className="text-xs font-bold text-ink">{p.horizon}</p>
                </div>
              </div>

              {/* Highlights */}
              <ul className="mb-4 space-y-1.5 flex-1">
                {p.highlights.slice(0, 2).map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-graphite">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gamboge/60" />
                    <span className="line-clamp-1">{h}</span>
                  </li>
                ))}
              </ul>

              <span className="mt-auto text-sm font-semibold text-gamboge group-hover:underline">
                View Details &rarr;
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="secondary" size="md" href="/services/products">
            View All {PRODUCTS.length} Products &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}

// Need the full array for the count
import { PRODUCTS } from "@/data/products";
