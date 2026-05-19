"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const SERVICES = [
  { title: "PMS", desc: "Discretionary Portfolio Management Services from top-rated managers. Direct stock ownership.", href: "/services/alternatives/pms", span: "lg:col-span-2", accent: "from-flavescent/15 via-transparent to-transparent", Icon: IconChart },
  { title: "AIF", desc: "Category I, II and III Alternative Investment Funds. Pre-IPO, private credit, long-short.", href: "/services/alternatives/aif", Icon: IconLayers },
  { title: "GIFT City", desc: "USD-denominated investing through India's IFSC. No LRS cap on many structures.", href: "/gift-city", Icon: IconGlobe },
  { title: "Premium Products", desc: "Structured notes, sovereign gold bonds, tax-free bonds, unlisted equity.", href: "/services/premium-products", Icon: IconDoc },
  { title: "Credit Advisory", desc: "Loan-against-portfolio, LRD, structured credit and HNI lending solutions.", href: "/services/credit-advisory", Icon: IconLink },
  { title: "Concierge", desc: "Family-office services — succession, philanthropy, lifestyle, taxation coordination.", href: "/services/concierge", span: "lg:col-span-2", accent: "from-viridian/15 via-transparent to-transparent", Icon: IconConcierge, badge: "FAMILY OFFICE" },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-cloud">
      <Container>
        <Eyebrow>Solutions</Eyebrow>
        <h2 className="mt-4 max-w-3xl font-display text-headline font-bold tracking-tight text-ink">
          Every product the wealthy need,<br className="hidden md:block" />{" "}
          <span className="text-gold-grad">curated, not pushed.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-body-l text-slate1">
          A strictly invitation-only product universe. Every PMS manager, every AIF, every structured note on our shelf has been through our investment committee — and we have skin in the game alongside you.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: i * 0.04 }} className={s.span ?? ""}>
              <Link href={s.href} className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/[0.06] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gamboge/30 hover:shadow-lift">
                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${s.accent ?? "from-flavescent/10 via-transparent to-transparent"}`} />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gamboge/10 text-gamboge"><s.Icon className="h-5 w-5" /></div>
                    {s.badge && <span className="rounded-full bg-viridian/15 px-2 py-0.5 text-[10px] font-bold tracking-[0.16em] text-viridian">{s.badge}</span>}
                  </div>
                  <h3 className="mt-5 text-title-s font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate1 leading-relaxed">{s.desc}</p>
                </div>
                <div className="relative mt-6 inline-flex items-center text-sm font-semibold text-gamboge">
                  Explore
                  <svg className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gamboge"><span className="h-px w-6 bg-gamboge/40" />{children}</div>;
}

function IconChart(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M3 20h18M5 16l4-4 3 3 7-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function IconLayers(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M12 3l9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M3 13l9 5 9-5M3 17l9 5 9-5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>; }
function IconGlobe(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>; }
function IconDoc(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M7 3h7l5 5v13H7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconLink(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M10 14a4 4 0 0 1 0-6l3-3a4 4 0 1 1 6 6l-2 2M14 10a4 4 0 0 1 0 6l-3 3a4 4 0 1 1-6-6l2-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>; }
function IconConcierge(p: any) { return <svg viewBox="0 0 24 24" fill="none" {...p}><path d="M4 18h16M5 14h14a3 3 0 0 0-3-3h-8a3 3 0 0 0-3 3ZM12 11V5M12 5l3 2M12 5L9 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
