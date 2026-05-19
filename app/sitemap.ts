import type { MetadataRoute } from "next";

const BASE = "https://www.moneylancerwealth.com";

import { PRODUCTS } from "@/data/products";
import { COUNTRY_GUIDES } from "@/data/country-guides";
const ARTICLE_SLUGS = [
  "pms-vs-mutual-funds-2026",
  "nri-returning-to-india-financial-checklist",
  "aif-cat3-what-investors-should-know",
  "gift-city-for-nris-complete-guide",
  "estate-planning-hni-india-2026",
  "unlisted-shares-pre-ipo-risks-rewards",
  "nri-taxation-india-2026-budget-changes",
  "building-fixed-income-portfolio-hni",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/contact",
    "/insights",
    "/nri",
    "/nri/accounts",
    "/nri/investments",
    "/nri/repatriation",
    "/nri/taxation",
    "/gift-city",
    "/services",
    "/services/alternatives",
    "/services/alternatives/pms",
    "/services/alternatives/reits",
    "/services/alternatives/structured",
    "/services/alternatives/unlisted",
    "/services/premium-products",
    "/services/premium-products/bonds",
    "/services/premium-products/sgb",
    "/services/premium-products/structured-notes",
    "/services/credit-advisory",
    "/services/alternatives/aif",
    "/services/alternatives/ckredence",
    "/services/products",
    "/services/concierge",
    "/services/will-planning",
    "/accredited-investor",
    "/disclosures",
    "/privacy",
  ];

  const now = new Date().toISOString();

  const entries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path.startsWith("/services") ? 0.8 : 0.7,
  }));

  ARTICLE_SLUGS.forEach((slug) => {
    entries.push({
      url: `${BASE}/insights/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });

  });

  PRODUCTS.forEach((p) => {
    entries.push({
      url: `${BASE}/services/products/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    });
  });

  COUNTRY_GUIDES.forEach((g) => {
    entries.push({
      url: `${BASE}/nri/country/${g.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    });
  });
  return entries;
}
