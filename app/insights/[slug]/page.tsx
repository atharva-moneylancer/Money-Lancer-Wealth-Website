import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/content/insights";
import { ARTICLE_BODIES } from "@/content/insights/bodies";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: `${article.title} | Money Lancer Wealth`,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Money Lancer Wealth`,
      description: article.excerpt,
    },
  };
}

const CATEGORY_COLORS: Record<string, string> = {
  "Alternatives":    "border-gamboge/30 bg-gamboge/10 text-gamboge",
  "NRI":             "border-beau/30 bg-beau/10 text-beau",
  "Tax":             "border-flavescent/30 bg-flavescent/10 text-flavescent",
  "Market Outlook":  "border-viridian/30 bg-viridian/10 text-viridian",
  "Estate":          "border-gamboge/30 bg-gamboge/10 text-gamboge",
};

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const body = ARTICLE_BODIES[params.slug];
  const related = ARTICLES.filter((a) => a.slug !== params.slug && a.category === article.category).slice(0, 3);
  const catCls = CATEGORY_COLORS[article.category] ?? "border-white/10 bg-white/5 text-white/50";

  return (
    <div className="min-h-screen bg-ink text-cloud">

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(230,157,19,0.08),transparent)]" />
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          <Link href="/insights" className="text-sm font-semibold text-flavescent hover:text-gamboge">
            ← Back to Insights
          </Link>
          <span className={`mt-6 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${catCls}`}>
            {article.category}
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight leading-tight lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-body-l text-white/55 leading-relaxed">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/35 border-t border-white/[0.07] pt-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gamboge/20 border border-gamboge/20 text-xs font-bold text-gamboge">
                {article.author.split(" ").map((w: string) => w[0]).join("")}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{article.author}</div>
                <div className="text-xs text-white/35">{article.date}</div>
              </div>
            </div>
            <span className="text-white/15">·</span>
            <span>{article.readMin} min read</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          {body ? (
            <div
              className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:text-white/60 prose-p:leading-relaxed prose-li:text-white/60 prose-strong:text-white prose-a:text-gamboge prose-a:no-underline hover:prose-a:underline prose-hr:border-white/10"
              dangerouslySetInnerHTML={{ __html: body }}
            />
          ) : (
            <div className="space-y-6 text-white/55 leading-relaxed text-[15px]">
              <p>{article.excerpt}</p>
              <p>This article is being expanded by our research team. Check back shortly for the full analysis, or{" "}
                <Link href="/contact" className="text-gamboge hover:underline">get in touch</Link>{" "}
                to speak with one of our advisors directly.</p>
            </div>
          )}

          {/* Inline CTA */}
          <div className="mt-16 relative overflow-hidden rounded-2xl border border-gamboge/20 bg-gradient-to-br from-gamboge/10 to-viridian/5 p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_0%_50%,rgba(230,157,19,0.10),transparent)]" />
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex-1">
                <h3 className="text-title-s font-bold text-white">Want personalised advice on this topic?</h3>
                <p className="mt-2 text-body-m text-white/50">Our advisors specialise in exactly these areas. Book a 30-minute call — no commitment required.</p>
              </div>
              <Link href="/contact" className="shrink-0 rounded-xl bg-gamboge px-6 py-3 text-sm font-bold text-ink shadow-gold hover:bg-flavescent transition-all duration-200 whitespace-nowrap">
                Book a Call →
              </Link>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35 mb-6">
                <span className="h-px w-6 bg-white/15" />Related articles
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((rel) => (
                  <Link key={rel.slug} href={`/insights/${rel.slug}`}
                    className="group rounded-xl border border-white/[0.07] bg-white/[0.03] p-5 hover:border-gamboge/25 hover:bg-white/[0.05] transition-all">
                    <p className="text-xs text-white/30 mb-2">{rel.readMin} min</p>
                    <h4 className="text-sm font-bold text-white leading-snug group-hover:text-gamboge transition-colors">{rel.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
