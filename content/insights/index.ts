export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "Alternatives" | "NRI" | "Tax" | "Market Outlook" | "Estate";
  author: string;
  date: string;
  readMin: number;
  featured?: boolean;
}

export const ARTICLES: Article[] = [
  {
    slug: "pms-vs-mutual-funds-2026",
    title: "PMS vs Mutual Funds in 2026: When Does the Premium Make Sense?",
    excerpt: "With over 300 SEBI-registered portfolio managers and the mutual fund industry crossing ₹60 lakh crore in AUM, the lines between the two are blurring. Here’s a framework for deciding which is right for you.",
    category: "Alternatives",
    author: "Sarthak Pardeshi",
    date: "12 May 2026",
    readMin: 8,
    featured: true,
  },
  {
    slug: "nri-returning-to-india-financial-checklist",
    title: "Returning to India? Your Complete Financial Transition Checklist",
    excerpt: "From RNOR status to converting NRE accounts — the first 24 months after returning to India are critical for your tax and investment structure. A step-by-step guide.",
    category: "NRI",
    author: "Santosh Pardeshi",
    date: "5 May 2026",
    readMin: 12,
    featured: true,
  },
  {
    slug: "aif-cat3-what-investors-should-know",
    title: "What Every HNI Should Know Before Investing in a Cat III AIF",
    excerpt: "Cat III AIFs are among the most sophisticated investment vehicles available in India. But they are not all alike. Understanding strategy types, lock-ins, fee structures and risk is essential before committing.",
    category: "Alternatives",
    author: "Sarthak Pardeshi",
    date: "28 Apr 2026",
    readMin: 10,
  },
  {
    slug: "gift-city-for-nris-complete-guide",
    title: "GIFT City for NRIs: Tax-Free Investing from India’s International Financial Hub",
    excerpt: "GIFT IFSC offers NRIs a rare combination: the convenience of investing from India with the tax treatment of an offshore structure. Here’s everything you need to know.",
    category: "NRI",
    author: "Santosh Pardeshi",
    date: "21 Apr 2026",
    readMin: 9,
  },
  {
    slug: "estate-planning-hni-india-2026",
    title: "Estate Structuring for HNIs in India: Beyond Just Writing a Will",
    excerpt: "A will is the bare minimum. For families with assets above ₹2 Cr, the real questions are about trusts, succession, business continuity and minimising family disputes.",
    category: "Estate",
    author: "Santosh Pardeshi",
    date: "14 Apr 2026",
    readMin: 11,
  },
  {
    slug: "unlisted-shares-pre-ipo-risks-rewards",
    title: "The Real Risks of Unlisted Shares and Pre-IPO Investing",
    excerpt: "The promise of buying a unicorn before it lists is compelling. But illiquidity, valuation opacity and concentration risk make unlisted investing a category where most retail participants lose money.",
    category: "Alternatives",
    author: "Sarthak Pardeshi",
    date: "7 Apr 2026",
    readMin: 7,
  },
  {
    slug: "nri-taxation-india-2026-budget-changes",
    title: "NRI Taxation After the 2026 Budget: Key Changes You Need to Act On",
    excerpt: "The 2026 Union Budget introduced meaningful changes to capital gains taxation for NRIs, TDS on NRO accounts and the DTAA claim process. Here’s what changed and what you should do now.",
    category: "NRI",
    author: "Sarthak Pardeshi",
    date: "31 Mar 2026",
    readMin: 9,
  },
  {
    slug: "building-fixed-income-portfolio-hni",
    title: "Building a Fixed Income Portfolio as an HNI: Beyond FDs and Bonds",
    excerpt: "High-net-worth investors have access to credit structures, market-linked debentures and private credit that can meaningfully improve risk-adjusted returns over traditional fixed income.",
    category: "Alternatives",
    author: "Sarthak Pardeshi",
    date: "24 Mar 2026",
    readMin: 8,
  },
];
