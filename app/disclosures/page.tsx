import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Disclosures | Money Lancer Wealth",
  description:
    "Regulatory disclosures, AMFI registration details, and important investor information for Money Lancer Wealth.",
  openGraph: {
    title: "Disclosures | Money Lancer Wealth",
    description:
      "Regulatory disclosures, AMFI registration details, and important investor information.",
  },
};

export default function DisclosuresPage() {
  return (
    <main className="bg-white text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden bg-mesh-hero pt-36 pb-20 text-white">
        <div className="noise-overlay" />
        <Container className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-flavescent transition-colors mb-8"
          >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Home
          </Link>
          <h1 className="font-display text-4xl font-bold tracking-tight lg:text-5xl">
            Disclosures
          </h1>
          <p className="mt-4 max-w-2xl text-body-l text-white/60">
            Important regulatory information about Money Lancer Wealth and our
            distribution services.
          </p>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
          <path d="M0 60 L1440 60 L1440 20 Q720 60 0 20 Z" fill="currentColor" />
        </svg>
      </section>

      <Container className="py-20 max-w-3xl">
        <div className="prose prose-slate max-w-none [&_h2]:font-display [&_h2]:text-title-s [&_h2]:font-bold [&_h2]:text-ink [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-body-m [&_p]:leading-relaxed [&_p]:text-slate-600 [&_ul]:text-body-m [&_ul]:text-slate-600 [&_li]:mb-2">
          <h2>Regulatory Registration</h2>
          <p>
            Money Lancer Wealth is the premium division of <strong>Money Lancer Investments</strong>,
            an AMFI-registered Mutual Fund Distributor.
          </p>
          <p>
            <strong>AMFI Registration No.:</strong> ARN-189009<br />
            <strong>Current Validity:</strong> —
          </p>

          <h2>Nature of Services</h2>
          <p>
            We act as a mutual fund distributor registered with AMFI. For Portfolio Management
            Services (PMS) and Alternative Investment Funds (AIF), we facilitate introductions
            to SEBI-registered portfolio managers and fund houses. We are not a SEBI Registered
            Investment Adviser (RIA) and do not provide investment advice as defined under SEBI
            (Investment Advisers) Regulations, 2013.
          </p>

          <h2>Risk Disclosures</h2>
          <p>
            Investments in mutual funds, PMS, and AIFs are subject to market risks.
            Please read all scheme-related documents carefully before investing.
            Past performance is not indicative of future returns. There is no assurance
            or guarantee that the investment objectives of any scheme will be achieved.
          </p>
          <p>
            Alternative investments (PMS, AIF, structured products) carry higher risk
            and are suitable only for investors who meet minimum eligibility criteria
            set by SEBI. PMS requires a minimum investment of ₹50 lakhs. Category III
            AIFs require a minimum of ₹1 crore.
          </p>

          <h2>Compensation Disclosure</h2>
          <p>
            As a mutual fund distributor, we receive trail commission from Asset
            Management Companies (AMCs) for the mutual fund schemes distributed by us.
            For PMS and AIF products, we may receive upfront or trail-based referral
            fees from the respective fund managers. These commissions are part of
            the expense structure disclosed in scheme documents and do not represent
            additional charges to the investor.
          </p>

          <h2>Investor Grievance</h2>
          <p>
            For any complaints or grievances, investors may contact us at{" "}
            <a href="mailto:wealth@mymoneylancer.com" className="text-gamboge hover:text-ink transition-colors">
              wealth@mymoneylancer.com
            </a>. Unresolved complaints may be escalated to AMFI or SEBI through their
            respective complaint portals.
          </p>
          <p>
            <strong>SEBI SCORES:</strong>{" "}
            <a
              href="https://scores.sebi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gamboge hover:text-ink transition-colors"
            >
              scores.sebi.gov.in
            </a>
            <br />
            <strong>AMFI:</strong>{" "}
            <a
              href="https://www.amfiindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gamboge hover:text-ink transition-colors"
            >
              amfiindia.com
            </a>
          </p>

          <h2>Website Disclaimer</h2>
          <p>
            The information on this website is provided for general informational
            purposes only and does not constitute an offer, solicitation, or
            recommendation to buy or sell any securities or investment products.
            All data shown on trackers and comparison tools is sourced from publicly
            available disclosures and third-party platforms. While we endeavour to
            keep information accurate and up-to-date, we make no warranties about
            the completeness, reliability, or accuracy of this information.
          </p>

          <p className="mt-12 text-xs text-slate-400">
            Last updated: May 2026
          </p>
        </div>
      </Container>
    </main>
  );
}
