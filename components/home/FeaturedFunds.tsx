import { readFileSync } from "fs";
import { join } from "path";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface PmsEntry {
  strategy_name: string;
  manager_amc: string;
  category: string;
  returns_1y?: number | null;
  returns_3y?: number | null;
  returns_5y?: number | null;
}

function loadTopPms(count: number): PmsEntry[] {
  try {
    const fp = join(process.cwd(), "data", "pms_bazaar_data.json");
    const raw: PmsEntry[] = JSON.parse(readFileSync(fp, "utf-8"));
    return raw
      .filter((d) => d.returns_1y != null)
      .sort((a, b) => (b.returns_1y ?? 0) - (a.returns_1y ?? 0))
      .slice(0, count);
  } catch {
    return [];
  }
}

function ReturnPill({ value, label }: { value?: number | null; label: string }) {
  if (value == null) return null;
  const color = value >= 20 ? "text-viridian" : value >= 0 ? "text-flavescent" : "text-gamboge";
  return (
    <div className="text-center">
      <div className="text-[10px] uppercase tracking-wider text-white/30">{label}</div>
      <div className={`mt-0.5 text-sm font-bold tabular-nums ${color}`}>
        {value >= 0 ? "+" : ""}{value.toFixed(1)}%
      </div>
    </div>
  );
}

function CategoryTag({ category }: { category: string }) {
  const colorMap: Record<string, string> = {
    "Small Cap": "border-gamboge/25 text-gamboge/80",
    "Mid Cap": "border-viridian/25 text-viridian",
    "Large Cap": "border-flavescent/25 text-flavescent/80",
    "Multi Cap & Flexi Cap": "border-beau/25 text-beau",
    "Multi Asset": "border-gamboge/25 text-gamboge/80",
  };
  const cls = colorMap[category] ?? "border-white/10 text-white/40";
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${cls}`}>
      {category}
    </span>
  );
}

export function FeaturedFunds() {
  const funds = loadTopPms(8);
  if (funds.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-ink py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(230,157,19,0.06),transparent)]" />
      <div className="noise-overlay" />

      <Container className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gamboge/20 bg-gamboge/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gamboge/80 mb-4">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gamboge opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gamboge" />
              </span>
              Live PMS Data
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white lg:text-4xl">
              Top performing <span className="text-gold-grad">PMS strategies</span>
            </h2>
            <p className="mt-3 text-body-m text-white/50 max-w-xl">
              Ranked by 1-year TWRR returns. Data sourced from AMC disclosures via PMSBazaar.
            </p>
          </div>
          <Button variant="outline-gold" href="/services/products" className="shrink-0">
            View all products →
          </Button>
        </div>

        {/* Horizontal scroll */}
        <div className="relative -mx-6 px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {funds.map((fund, i) => (
              <div
                key={`${fund.strategy_name}-${i}`}
                className="group relative min-w-[300px] max-w-[320px] shrink-0 snap-start rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-all duration-200 hover:border-gamboge/25 hover:bg-white/[0.06]"
              >
                {i < 3 && (
                  <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gamboge text-[10px] font-black text-ink shadow-gold">
                    #{i + 1}
                  </div>
                )}

                <div className="mb-3">
                  <p className="text-[11px] text-white/35 truncate">{fund.manager_amc}</p>
                  <h3 className="mt-0.5 text-sm font-bold text-white leading-snug line-clamp-2">
                    {fund.strategy_name}
                  </h3>
                </div>

                <CategoryTag category={fund.category} />

                <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                  <ReturnPill value={fund.returns_1y} label="1Y" />
                  <ReturnPill value={fund.returns_3y} label="3Y" />
                  <ReturnPill value={fund.returns_5y} label="5Y" />
                </div>

                {/* Advisor CTA on hover */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-gamboge/30 bg-gamboge/10 px-4 py-2 text-xs font-semibold text-gamboge hover:bg-gamboge/20 transition-colors"
                  >
                    Talk to advisor →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[11px] text-white/25 text-center">
          Past performance is not indicative of future returns. PMS requires a minimum investment of ₹50 lakhs.
        </p>
      </Container>
    </section>
  );
}
