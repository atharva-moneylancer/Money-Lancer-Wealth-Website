"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoLockup } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/services", label: "Solutions" },
  { href: "/services/alternatives", label: "Alternatives" },
  { href: "/services/premium-products", label: "Premium Products" },
  { href: "/gift-city", label: "GIFT City" },
  { href: "/nri", label: "NRI" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-xl bg-ink/85 border-b border-flavescent/15"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="shrink-0" aria-label="Money Lancer Wealth">
          <LogoLockup inverted />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="relative transition-colors hover:text-gamboge">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline-gold" size="sm" href="/contact" className="hidden sm:inline-flex">
            Book a meeting
          </Button>
          <Button size="sm" href="/contact">Talk to us</Button>
          <button
            aria-label="Menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white"
            onClick={() => setOpen((s) => !s)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-flavescent/10 bg-ink/95 backdrop-blur-xl">
          <Container className="py-4">
            <ul className="space-y-2 text-sm font-medium text-white/85">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link onClick={() => setOpen(false)} className="block py-2 hover:text-gamboge" href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
