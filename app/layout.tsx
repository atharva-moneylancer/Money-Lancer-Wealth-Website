import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL = "https://www.moneylancerwealth.com";

export const metadata: Metadata = {
  title: { default: "Money Lancer Wealth", template: "%s · Money Lancer Wealth" },
  description: "Exclusive wealth management for NRIs, HNIs, and corporations. Alternatives, premium products, concierge financial services.",
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Money Lancer Wealth",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Money Lancer Wealth" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-default.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} scroll-smooth`}>
      <body className="antialiased bg-ink text-cloud" style={{ fontFamily: "var(--font-manrope), sans-serif" }}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
