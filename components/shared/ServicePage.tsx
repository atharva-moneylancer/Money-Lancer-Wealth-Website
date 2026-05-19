import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type Feature = { title: string; desc: string };
type FAQ = { q: string; a: string };

interface ServicePageProps {
  eyebrow: string;
  title: string;
  /** Optional second half of the title rendered in the gold gradient */
  titleGold?: string;
  /** New simple subtitle */
  subtitle?: string;
  /** Legacy: combined into subtitle if provided */
  tagline?: string;
  desc?: string;
  /** Legacy decorative icon (ignored visually, kept for back-compat) */
  icon?: string;
  /** Back link */
  backHref?: string;
  backLabel?: string;
  features: Feature[];
  faqs?: FAQ[];
  ctaTitle?: string;
  ctaBody?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  /** Legacy CTA text (back-compat) */
  ctaText?: string;
  /** Legacy — ignored, kept so old callers don't error */
  accentColor?: string;
  children?: React.ReactNode;
}

export function ServicePage({
  eyebrow,
  title,
  titleGold,
  subtitle,
  tagline,
  desc,
  backHref = "/services",
  backLabel = "All solutions",
  features,
  faqs = [],
  ctaTitle = "Talk to a senior advisor.",
  ctaBody = "A 45-minute consultation, written assessment, no obligations.",
  ctaPrimary,
  ctaSecondary,
  ctaText,
  children,
}: ServicePageProps) {
  // Merge legacy props
  const finalSubtitle = subtitle ?? [tagline, desc].filter(Boolean).join(" ");
  const primaryCta = ctaPrimary ?? { label: ctaText ?? "Book a meeting", href: "/contact" };
  const secondaryCta = ctaSecondary ?? { label: backLabel, href: backHref };

  return (
    <>
      {/* Hero — dark gold-mesh */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="sp-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#sp-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <Link href={backHref} className="text-sm font-semibold text-flavescent hover:text-gamboge">
            ← {backLabel}
          </Link>
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-flavescent/30 bg-white/[0.07] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-flavescent/90 backdrop-blur-sm">
            <span className="h-1 w-4 rounded-full bg-gamboge/70" />
            {eyebrow}
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-headline font-bold tracking-tight">
            {title}
            {titleGold ? <> <br className="hidden md:block" /><span className="text-gold-grad">{titleGold}</span></> : null}
          </h1>
          {finalSubtitle && <p className="mt-6 max-w-2xl text-body-l text-white/72">{finalSubtitle}</p>}
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" href={primaryCta.href}>{primaryCta.label} →</Button>
            <Button size="lg" variant="outline-gold" href={secondaryCta.href}>{secondaryCta.label}</Button>
          </div>
        </Container>

        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Features grid */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
            <span className="h-px w-6 bg-gamboge/40" />
            What&apos;s included
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
            Built on a <span className="text-gold-grad">considered shelf.</span>
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border border-ink/[0.06] bg-cloud p-7 transition-all hover:-translate-y-1 hover:border-gamboge/30 hover:bg-white hover:shadow-lift"
              >
                <div className="text-gold-grad tabular text-2xl font-bold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-title-s font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate1">{f.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {children}

      {faqs.length > 0 && (
        <section className="py-24 lg:py-32 bg-cloud">
          <Container>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge">
              <span className="h-px w-6 bg-gamboge/40" />
              FAQ
            </div>
            <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
              The questions clients<br className="hidden md:block" /> actually ask.
            </h2>
            <dl className="mt-12 grid gap-4 lg:grid-cols-2">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-soft">
                  <dt className="text-title-s font-bold text-ink">{f.q}</dt>
                  <dd className="mt-3 text-sm leading-relaxed text-slate1">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white md:px-14 md:py-16">
            <div
              className="absolute inset-0 opacity-90"
              style={{ backgroundImage: "radial-gradient(at 90% 0%, rgba(230,157,19,0.30) 0%, transparent 35%), radial-gradient(at 0% 100%, rgba(17,157,164,0.25) 0%, transparent 45%)" }}
            />
            <div className="relative max-w-2xl">
              <h3 className="font-display text-title-l font-bold tracking-tight">{ctaTitle}</h3>
              <p className="mt-3 max-w-xl text-white/72">{ctaBody}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="primary" href="/contact">Book a private consultation →</Button>
                <Button variant="outline-gold" href="https://wa.me/917447414307">WhatsApp us</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
