import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoLockup } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="gold-divider" />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <LogoLockup inverted />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              An exclusive wealth practice for NRIs, HNIs and corporations.
              Tailored portfolios, alternatives access, and global structuring —
              from a team that&apos;s been managing Indian family wealth since 1999.
            </p>
          </div>

          <Col title="Solutions" links={[
            { href: "/services/alternatives/pms", label: "PMS" },
            { href: "/services/alternatives/aif", label: "AIF" },
            { href: "/services/premium-products", label: "Premium Products" },
            { href: "/services/credit-advisory", label: "Credit Advisory" },
            { href: "/services/concierge", label: "Concierge" },
            { href: "/accredited-investor", label: "Get Accredited" },
          ]} />

          <Col title="Audiences" links={[
            { href: "/nri", label: "NRI Hub" },
            { href: "/nri/country/usa", label: "NRI Guide: USA" },
            { href: "/nri/country/uae", label: "NRI Guide: UAE" },
            { href: "/nri/country/uk", label: "NRI Guide: UK" },
            { href: "/gift-city", label: "GIFT City" },
            { href: "/services", label: "All services" },
            { href: "/insights", label: "Insights" },
          ]} />

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent/80">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li><a href="tel:+917447414307" className="hover:text-gamboge transition-colors">+91 74474 14307</a></li>
              <li><a href="mailto:wealth@mymoneylancer.com" className="hover:text-gamboge transition-colors">wealth@mymoneylancer.com</a></li>
              <li>Pune, Maharashtra, India</li>
              <li className="pt-3">
                <Link href="/contact" className="inline-flex items-center text-gamboge hover:text-flavescent transition-colors">
                  Book a private consultation →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-white/10" />

        <div className="grid gap-4 text-xs text-white/55 md:grid-cols-2">
          <p>
            <strong className="text-white/80">AMFI Reg. No.:</strong> ARN-189009  ·{" "}
            <br />
            Money Lancer Wealth is the premium division of Money Lancer Investments — an
            AMFI-registered Mutual Fund Distributor.
          </p>
          <div className="md:text-right">
            <Link href="/about" className="underline hover:text-gamboge transition-colors">About</Link>{" · "}
            <Link href="/contact" className="underline hover:text-gamboge transition-colors">Contact</Link>{" · "}
            <Link href="/disclosures" className="underline hover:text-gamboge transition-colors">Disclosures</Link>{" · "}
            <Link href="/privacy" className="underline hover:text-gamboge transition-colors">Privacy</Link>
          </div>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-white/35">
          Mutual fund and alternative investments are subject to market risks. Read all scheme-related
          documents carefully. Past performance is not indicative of future returns. The information
          shown on this website is for general informational purposes only and does not constitute
          investment advice.
        </p>

        <p className="mt-8 text-xs text-white/40">© {new Date().getFullYear()} Money Lancer Wealth. All rights reserved.</p>
      </Container>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flavescent/80">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-white/80">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="hover:text-gamboge transition-colors">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
