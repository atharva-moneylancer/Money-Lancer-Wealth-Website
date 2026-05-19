import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-mesh-hero text-white min-h-[80vh] flex items-center">
      <div className="noise-overlay" />
      <div className="hex-pattern absolute inset-0 opacity-[0.04]" />
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <p className="text-[120px] font-bold leading-none tracking-tighter text-gold-grad opacity-30 select-none">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight lg:text-4xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-4 text-body-l text-white/55 leading-relaxed">
          The page you&apos;re looking for may have been moved or removed.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-xl bg-gamboge px-6 py-3 text-sm font-bold text-ink shadow-gold hover:bg-flavescent transition-all duration-200"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-gamboge/40 bg-gamboge/10 px-6 py-3 text-sm font-semibold text-gamboge hover:bg-gamboge/20 transition-colors"
          >
            Contact Us
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-white/35">
          <Link href="/services" className="hover:text-gamboge transition-colors">Services</Link>
          <Link href="/insights" className="hover:text-gamboge transition-colors">Insights</Link>
          <Link href="/nri" className="hover:text-gamboge transition-colors">NRI Services</Link>
          <Link href="/about" className="hover:text-gamboge transition-colors">About Us</Link>
        </div>
      </div>
    </section>
  );
}
