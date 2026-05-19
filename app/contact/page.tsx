import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Money Lancer Wealth",
  description:
    "Start with a 30-minute discovery call — no commitment, no sales pitch. Talk to a senior wealth advisor at Money Lancer Wealth.",
  openGraph: {
    title: "Contact Us | Money Lancer Wealth",
    description:
      "Book a private consultation with Money Lancer Wealth, Pune.",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero — dark gold-mesh */}
      <section className="relative isolate overflow-hidden bg-mesh-hero text-white">
        <div className="noise-overlay" />
        <svg className="pointer-events-none absolute -right-32 -top-20 z-0 h-96 w-96 opacity-40" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="ct-hex" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAE899" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E69D13" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M100 8 L180 52 V148 L100 192 L20 148 V52 Z" fill="url(#ct-hex)" />
        </svg>
        <div className="hex-pattern absolute inset-0 opacity-[0.05]" />

        <Container className="relative z-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <Link href="/" className="text-sm font-semibold text-flavescent hover:text-gamboge">
            ← Back to home
          </Link>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-flavescent/25 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-flavescent backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gamboge animate-pulse-soft" />
            Get in touch
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-headline font-bold tracking-tight">
            Let&apos;s talk about<br className="hidden md:block" />
            <span className="text-gold-grad">your wealth.</span>
          </h1>
          <p className="mt-6 max-w-xl text-body-l text-white/72">
            Start with a 30-minute discovery call — no commitment, no sales pitch.
            We&apos;ll assess your situation and tell you honestly if and how we can help.
          </p>
        </Container>

        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 L1440 80 L1440 30 Q720 80 0 30 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Main content */}
      <section className="py-24 lg:py-32 bg-white">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">

            {/* Form */}
            <div className="rounded-2xl border border-ink/[0.06] bg-cloud p-8 lg:p-10 shadow-soft">
              <h2 className="text-title-l font-bold text-ink mb-2">Send us a message</h2>
              <p className="text-body-m text-slate1 mb-8">We typically respond within 4 hours during business days.</p>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">

              {/* Office card — Pune */}
              <div className="relative overflow-hidden rounded-2xl border border-gamboge/20 bg-gamboge/[0.04] p-6">
                <div className="absolute top-0 left-0 h-px w-32 bg-gradient-to-r from-gamboge/60 to-transparent" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold bg-gamboge text-ink">
                    PUN
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink">Pune</div>
                    <div className="text-xs text-gamboge">Head office</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate1">
                  <div className="flex gap-2">
                    <svg className="h-4 w-4 mt-0.5 shrink-0 text-slate2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    Pune, Maharashtra, India
                  </div>
                  <div className="flex gap-2">
                    <svg className="h-4 w-4 mt-0.5 shrink-0 text-slate2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    <a href="tel:+917447414307" className="hover:text-gamboge transition-colors">+91 74474 14307</a>
                  </div>
                  <div className="flex gap-2">
                    <svg className="h-4 w-4 mt-0.5 shrink-0 text-slate2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    <a href="mailto:wealth@mymoneylancer.com" className="hover:text-gamboge transition-colors">wealth@mymoneylancer.com</a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="rounded-2xl border border-viridian/20 bg-viridian/[0.04] p-6">
                <div className="flex items-center gap-3 mb-3">
                  <svg className="h-5 w-5 text-viridian" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <span className="text-sm font-semibold text-ink">WhatsApp</span>
                </div>
                <p className="text-sm text-slate1 mb-4">For quick questions or to schedule a call instantly.</p>
                <a href="https://wa.me/917447414307" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-viridian/30 bg-viridian/10 px-4 py-2 text-sm font-semibold text-viridian hover:bg-viridian/20 transition-all">
                  Open WhatsApp chat →
                </a>
              </div>

              {/* Hours */}
              <div className="rounded-2xl border border-ink/[0.06] bg-cloud p-6">
                <h3 className="text-sm font-bold text-ink mb-3">Advisory hours</h3>
                <div className="space-y-1.5 text-sm text-slate1">
                  <div className="flex justify-between"><span>Monday – Friday</span><span className="text-ink">9:00 am – 7:00 pm IST</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span className="text-ink">10:00 am – 2:00 pm IST</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span className="text-slate2">Closed</span></div>
                </div>
              </div>

            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
