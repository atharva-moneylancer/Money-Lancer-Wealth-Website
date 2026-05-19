import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/home/Services";
import { ARTICLES } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Short, sharp notes on alternatives, NRI structuring, taxation, and what our investment committee is doing with client money.",
  openGraph: { title: "Insights | Money Lancer Wealth", description: "Expert analysis on PMS, AIF, NRI investing, and HNI tax structuring." },
};

const CATEGORY_STYLES: Record<string, string> = {
  Alternatives:    "bg-gamboge/15 text-gamboge",
  NRI:             "bg-viridian/15 text-viridian",
  "Market Outlook":"bg-flavescent/30 text-graphite",
  Tax:             "bg-gamboge/15 text-gamboge",
  Estate:          "bg-viridian/15 text-viridian",
};

export default function InsightsIndex() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs><linearGradient id="ins-hex" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" /><stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" /></linearGradient></defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#ins-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />
        <Container className="relative z-10 pt-36 pb-20 lg:pt-44 lg:pb-24">
          <Eyebrow><span className="text-flavescent">Insights</span></Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-display font-bold tracking-tight">
            The thinking behind<br />
            <span className="text-gold-grad">the recommendations.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body-l text-white/72">
            Short, sharp notes on alternatives, NRI structuring, taxation, and what our investment
            committee is actually doing with client money right now.
          </p>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Articles grid */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a) => (
              <Link
                key={a.slug}
                href={`/insights/${a.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-ink/[0.06] bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
                  <span className={`rounded-full px-2.5 py-1 ${CATEGORY_STYLES[a.category] ?? "bg-cloud text-slate1"}`}>
                    {a.category}
                  </span>
                  <span className="text-slate2">{a.readMin} min · {a.date}</span>
                </div>
                <h3 className="mt-4 text-title-s font-bold text-ink leading-snug group-hover:text-gamboge transition-colors">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate1">{a.excerpt}</p>
                <div className="mt-auto pt-6 inline-flex items-center text-sm font-semibold text-gamboge">
                  Read article
                  <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
