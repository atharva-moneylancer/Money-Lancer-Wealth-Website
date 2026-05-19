import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | Money Lancer Wealth",
  description:
    "How Money Lancer Wealth collects, uses, and protects your personal information.",
  openGraph: {
    title: "Privacy Policy | Money Lancer Wealth",
    description:
      "How Money Lancer Wealth collects, uses, and protects your personal information.",
  },
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-body-l text-white/60">
            Your privacy is important to us. This policy explains how we handle
            your personal data.
          </p>
        </Container>
        <svg className="absolute bottom-[-1px] left-0 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
          <path d="M0 60 L1440 60 L1440 20 Q720 60 0 20 Z" fill="currentColor" />
        </svg>
      </section>

      <Container className="py-20 max-w-3xl">
        <div className="prose prose-slate max-w-none [&_h2]:font-display [&_h2]:text-title-s [&_h2]:font-bold [&_h2]:text-ink [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-body-m [&_p]:leading-relaxed [&_p]:text-slate-600 [&_ul]:text-body-m [&_ul]:text-slate-600 [&_li]:mb-2">
          <h2>Information We Collect</h2>
          <p>
            When you use our website or contact us through our consultation form,
            we may collect the following information: your name, email address,
            phone number, investment preferences, and approximate investable
            amount. This information is collected solely for the purpose of
            providing wealth advisory services and responding to your enquiries.
          </p>

          <h2>How We Use Your Information</h2>
          <p>
            We use the information you provide to respond to your consultation
            requests, connect you with appropriate investment solutions,
            send relevant market updates and insights (only with your consent),
            and improve our website and services. We do not sell, rent, or trade
            your personal information to third parties for marketing purposes.
          </p>

          <h2>Information Sharing</h2>
          <p>
            We may share your information with SEBI-registered portfolio managers
            or fund houses solely to facilitate introductions you have requested.
            We may also share information when required by law, regulation, or
            legal process, or with service providers who assist in operating our
            website (subject to strict confidentiality agreements).
          </p>

          <h2>Data Security</h2>
          <p>
            We implement reasonable administrative, technical, and physical
            safeguards to protect your personal information from unauthorized
            access, disclosure, alteration, or destruction. However, no method
            of transmission over the Internet or electronic storage is completely
            secure, and we cannot guarantee absolute security.
          </p>

          <h2>Cookies and Analytics</h2>
          <p>
            Our website may use cookies and similar tracking technologies to
            improve user experience and analyse website traffic. You can control
            cookie preferences through your browser settings. We do not use
            cookies for targeted advertising.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites such as AMC
            portals, AMFI, and SEBI. We are not responsible for the privacy
            practices of these external sites and encourage you to review their
            respective privacy policies.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access, correct, or request deletion of your
            personal information held by us. To exercise these rights, please
            contact us at{" "}
            <a
              href="mailto:wealth@mymoneylancer.com"
              className="text-gamboge hover:text-ink transition-colors"
            >
              wealth@mymoneylancer.com
            </a>.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with a revised &ldquo;last updated&rdquo; date.
            Continued use of the website after changes constitutes acceptance
            of the updated policy.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, contact us at:{" "}
            <a
              href="mailto:wealth@mymoneylancer.com"
              className="text-gamboge hover:text-ink transition-colors"
            >
              wealth@mymoneylancer.com
            </a>
          </p>

          <p className="mt-12 text-xs text-slate-400">
            Last updated: May 2026
          </p>
        </div>
      </Container>
    </main>
  );
}
