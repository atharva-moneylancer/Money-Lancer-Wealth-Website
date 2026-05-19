import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const CRITERIA = [
  { label: "₹2 Cr+ annual income", sub: "in each of the last 3 years" },
  { label: "₹7.5 Cr+ net worth", sub: "with ₹3.75 Cr in financial assets" },
  { label: "₹50 Cr+ corporate net worth", sub: "for body corporates" },
];

const UNLOCKS = [
  "Access to PMS & AIF products",
  "Preferential fee structures",
  "Exclusive fund launches & pre-IPO deals",
  "Relaxed SEBI compliance requirements",
];

export function AccreditedCTA() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-ink/[0.06] bg-cloud shadow-soft">
          {/* Decorative accent */}
          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gamboge via-flavescent to-gamboge/0" />

          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left — content */}
            <div className="p-10 lg:p-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-gamboge/20 bg-gamboge/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gamboge mb-5">
                Accredited Investor
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
                Are you{" "}
                <span className="text-gold-grad">accredited</span> yet?
              </h2>

              <p className="mt-4 text-body-m text-slate1 leading-relaxed max-w-lg">
                India&apos;s most sophisticated investment products are built for
                qualified investors. The SEBI Accredited Investor certificate is
                your key to the full product universe — and we handle the entire
                process for you.
              </p>

              {/* What it unlocks */}
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate2 mb-3">
                  What accreditation unlocks
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {UNLOCKS.map((u) => (
                    <div key={u} className="flex items-start gap-2">
                      <svg className="h-4 w-4 mt-0.5 shrink-0 text-viridian" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-ink">{u}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button variant="primary" href="/contact">
                  Check my eligibility →
                </Button>
                <Link
                  href="/accredited-investor"
                  className="text-sm font-semibold text-gamboge hover:text-ink transition-colors"
                >
                  Learn more →
                </Link>
              </div>
            </div>

            {/* Right — criteria card */}
            <div className="bg-ink p-10 lg:p-14 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-flavescent/70 mb-6">
                SEBI eligibility criteria
              </p>

              <div className="space-y-4">
                {CRITERIA.map((c, i) => (
                  <div key={c.label} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gamboge/15 text-xs font-black text-gamboge">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{c.label}</p>
                      <p className="text-xs text-white/40">{c.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-xs text-white/30 leading-relaxed">
                Meet any one criterion to qualify. We assess your eligibility,
                compile documentation, file with BSE/NSE subsidiaries, and get
                your certificate issued — typically within 2–3 weeks.
              </p>

              <div className="mt-6">
                <a
                  href="https://wa.me/917447414307"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-viridian hover:text-beau transition-colors"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Quick eligibility check on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
