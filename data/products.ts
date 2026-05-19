export interface FeeStructure {
  entryLoad?: string;
  exitLoad?: string;
  expenseRatio?: string;
  managementFee?: string;
  performanceFee?: string;
  otherCharges?: string;
}

export interface PerformanceData {
  oneYear?: string;
  threeYear?: string;
  fiveYear?: string;
  sinceInception?: string;
  benchmark?: string;
  benchmarkReturn?: string;
  aum?: string;
  inceptionDate?: string;
  fundManager?: string;
  fundManagerExp?: string;
}

export interface RegulatoryInfo {
  registrationNumber?: string;
  regulator?: string;
  custodian?: string;
  auditor?: string;
  rta?: string;
  kycRequirement?: string;
  eligibility?: string;
  lockIn?: string;
  redemption?: string;
}

export interface Product {
  slug: string;
  name: string;
  provider: string;
  providerLogo?: string;
  category: "Mutual Fund" | "PMS" | "AIF" | "SIF" | "Structured Product" | "Global Platform" | "Bonds" | "Startup";
  layer: "Foundation" | "Growth" | "Opportunity";
  tagline: string;
  description: string;
  highlights: string[];
  minInvestment: string;
  targetReturn: string;
  riskLevel: "Low" | "Low-Moderate" | "Moderate" | "Moderate-High" | "High" | "Very High";
  horizon: string;
  taxNote?: string;
  sebiReg?: string;
  bestFor: string;
  /* ── Extended fields ── */
  fees?: FeeStructure;
  performance?: PerformanceData;
  regulatory?: RegulatoryInfo;
  investmentProcess?: string[];
  riskFactors?: string[];
  documents?: { label: string; note: string }[];
}

export const PRODUCTS: Product[] = [
  /* ────── FOUNDATION LAYER ────── */
  {
    slug: "icici-equity-savings",
    name: "ICICI Prudential Equity Savings Fund",
    provider: "ICICI Prudential AMC",
    providerLogo: "icici-pru.png",
    category: "Mutual Fund",
    layer: "Foundation",
    tagline: "Conservative equity exposure with stability",
    description:
      "A hybrid fund that balances three strategies — equity (~20%), arbitrage (~30-35%), and debt (~30-35%) — to deliver equity-like returns with lower volatility. Ranked #1 out of 12 funds in the equity savings category.",
    highlights: [
      "Three-pillar strategy: equity + arbitrage + debt",
      "Ranked #1 in equity savings category",
      "Taxed like equity (better than FD taxation)",
      "Lower volatility than pure equity funds",
    ],
    minInvestment: "₹5,000",
    targetReturn: "7-9% p.a.",
    riskLevel: "Low-Moderate",
    horizon: "1-3 years",
    taxNote: "Taxed as equity — LTCG 12.5% above ₹1.25L",
    bestFor: "Investors seeking FD-beating returns with equity taxation benefits",
    fees: {
      entryLoad: "Nil",
      exitLoad: "1% if redeemed within 6 months",
    },
    regulatory: {
      regulator: "SEBI",
      kycRequirement: "KYC-compliant with PAN, Aadhaar linkage",
      eligibility: "Resident Indians, NRIs (on repatriation & non-repatriation basis), HUFs, Corporates",
      lockIn: "No lock-in (open-ended fund)",
      redemption: "T+3 business days",
    },
    investmentProcess: [
      "Complete KYC through CAMS / KFintech or your existing mutual fund account",
      "Choose Direct or Regular plan based on advisory preference",
      "Invest via lump sum or SIP (minimum ₹1,000/month SIP)",
      "Units allotted at applicable NAV on T+1 basis",
      "Track portfolio through AMC app, CAMS, or MF Central",
    ],
    riskFactors: [
      "Equity component subject to market volatility",
      "Arbitrage spreads may compress in low-volatility markets",
      "Debt component carries credit risk on underlying bonds",
    ],
    documents: [
      { label: "Scheme Information Document (SID)", note: "Full fund details, asset allocation, and risk factors" },
      { label: "Key Information Memorandum (KIM)", note: "Summary of fund features and charges" },
      { label: "Monthly Factsheet", note: "Latest portfolio, performance, and sector allocation" },
    ],
  },
  {
    slug: "bondbazar",
    name: "BondBazar — Curated Bond Platform",
    provider: "BondBazar",
    providerLogo: "bondbazar.png",
    category: "Bonds",
    layer: "Foundation",
    tagline: "Direct access to quality corporate bonds",
    description:
      "A digital platform giving you direct access to AAA and AA-rated corporate bonds — normally available only to large institutions. Access both primary issues and secondary market bonds with transparent pricing.",
    highlights: [
      "AAA / AA-rated corporate bond issuers",
      "Both primary and secondary market access",
      "Transparent pricing, custody in your name",
      "Yields of 7.5-9.5%+ depending on credit and tenor",
    ],
    minInvestment: "₹1 Lakh",
    targetReturn: "7.5-9.5% p.a.",
    riskLevel: "Low-Moderate",
    horizon: "1-5 years",
    taxNote: "Interest taxed at income slab rate",
    bestFor: "Investors seeking stable, transparent fixed income above FD rates",
    fees: {
      entryLoad: "Nil",
      exitLoad: "Nil (hold to maturity) — secondary sale at market price",
      managementFee: "No recurring management fee",
    },
    regulatory: {
      regulator: "SEBI (bonds listed on NSE/BSE)",
      custodian: "Bonds held in your demat account (NSDL/CDSL)",
      kycRequirement: "Demat account + KYC with PAN verification",
      eligibility: "Resident Indians, HUFs, Corporates, Trusts with demat account",
      lockIn: "No lock-in — tradeable on exchange (liquidity varies by issue)",
      redemption: "Maturity proceeds auto-credited; secondary sale at T+1",
    },
    investmentProcess: [
      "Browse available bonds on BondBazar platform — filter by rating, yield, and tenure",
      "Select bond issue and quantity (minimum varies by issue, typically ₹1 Lakh)",
      "Place order through platform — settlement in your demat account",
      "Receive periodic interest (coupon) payments directly to bank account",
      "Principal returned at maturity or sell on secondary market before maturity",
    ],
    riskFactors: [
      "Credit risk — issuer default (mitigated by AAA/AA selection)",
      "Interest rate risk — bond prices fall when rates rise (hold-to-maturity eliminates this)",
      "Liquidity risk — some bonds may have thin secondary market",
      "Reinvestment risk — coupon proceeds may be reinvested at lower rates",
    ],
    documents: [
      { label: "Bond Offer Document", note: "Issuer details, coupon, maturity, and covenants" },
      { label: "Credit Rating Report", note: "Rating rationale from CRISIL / ICRA / CARE" },
      { label: "Demat Holding Statement", note: "Proof of bond ownership in your demat account" },
    ],
  },

  /* ────── GROWTH LAYER ────── */
  {
    slug: "iti-diviniti-sif",
    name: "ITI Diviniti Equity Long-Short Fund (SIF)",
    provider: "ITI Mutual Fund",
    providerLogo: "iti-mf.png",
    category: "SIF",
    layer: "Growth",
    tagline: "Advanced strategy for a smoother market journey",
    description:
      "A Specialized Investment Fund using a long-short strategy to generate returns in both rising and falling markets. SEBI's new 2025 category bridges the gap between mutual funds and PMS at just ₹10 lakh minimum.",
    highlights: [
      "Long-short strategy — profits in up and down markets",
      "Net market exposure typically 25-60%",
      "7+ year backtested track record",
      "SEBI-regulated like mutual funds",
    ],
    minInvestment: "₹10 Lakh",
    targetReturn: "12-15% p.a.",
    riskLevel: "Moderate-High",
    horizon: "3-5 years",
    bestFor: "Investors who have outgrown mutual funds but find PMS too expensive",
    fees: {
      entryLoad: "Nil",
      exitLoad: "1% if redeemed within 1 year",
    },
    regulatory: {
      regulator: "SEBI (Specialized Investment Fund category)",
      kycRequirement: "Enhanced KYC — income proof, net worth declaration required",
      eligibility: "Resident Indians, NRIs with ₹10 Lakh minimum and income/networth criteria per SEBI SIF norms",
      lockIn: "No mandatory lock-in (SEBI SIF norms apply)",
      redemption: "T+3 to T+6 business days",
    },
    investmentProcess: [
      "Complete enhanced KYC with income proof and net worth declaration",
      "Submit application with ₹10 Lakh minimum investment",
      "Units allotted at applicable NAV",
      "Fund deploys capital in long and short equity positions simultaneously",
      "Monitor via AMC portal — periodic portfolio disclosure as per SEBI norms",
    ],
    riskFactors: [
      "Short positions carry unlimited theoretical loss potential (managed through stop-losses)",
      "Strategy relies on fund manager skill — alpha not guaranteed",
      "New SEBI category — limited live track record at launch",
      "Derivative positions subject to margin requirements and roll-over costs",
    ],
    documents: [
      { label: "Scheme Information Document (SID)", note: "Full strategy details, investment universe, and risk controls" },
      { label: "SEBI SIF Regulations", note: "Framework governing Specialized Investment Funds" },
    ],
  },
  {
    slug: "iti-long-short-aif",
    name: "ITI Long-Short Equity AIF",
    provider: "ITI AMC",
    providerLogo: "iti-mf.png",
    category: "AIF",
    layer: "Growth",
    tagline: "The original hedge fund strategy — 7+ years proven",
    description:
      "A Category III AIF using long-short equity strategies. The fund aims to beat NIFTY over complete market cycles while protecting capital during downturns, with net exposure ranging from -15% to 100%.",
    highlights: [
      "7+ years of live track record across market cycles",
      "Absolute return focus, not index-hugging",
      "Tactical net exposure -15% to 100%",
      "Managed by 15+ year experienced long-short team",
    ],
    minInvestment: "₹1 Crore",
    targetReturn: "15-18% p.a.",
    riskLevel: "High",
    horizon: "3-5 years",
    sebiReg: "Cat III AIF",
    bestFor: "HNIs seeking hedge-fund-style alpha with downside protection",
    fees: {
      managementFee: "2% p.a. on committed capital",
      performanceFee: "20% above 10% hurdle rate (with high-water mark)",
    },
    regulatory: {
      regulator: "SEBI",
      kycRequirement: "Enhanced KYC — PAN, Aadhaar, net worth certificate, bank statements",
      eligibility: "Resident Indians, NRIs, HUFs, Corporates, Family Offices with ₹1 Cr minimum",
      lockIn: "3-year fund life (close-ended tranches) — early exit subject to exit load",
      redemption: "Quarterly redemption windows with 30-day notice period",
    },
    investmentProcess: [
      "Complete investor onboarding — KYC, FATCA, net worth certificate, and contribution agreement",
      "Commit ₹1 Crore minimum — drawdown in 1-2 tranches as per fund requirement",
      "Capital deployed into long-short equity portfolio managed by dedicated team",
      "Receive quarterly NAV statements and performance reports",
      "Distributions / redemptions at quarterly intervals post lock-in period",
    ],
    riskFactors: [
      "Category III AIF — no capital protection guarantee",
      "Leverage through derivatives amplifies both gains and losses",
      "Short positions carry theoretically unlimited loss (managed through hedging)",
      "Illiquid — limited redemption windows, not daily liquid like mutual funds",
      "Performance fee structure means costs rise significantly in good years",
    ],
    documents: [
      { label: "Private Placement Memorandum (PPM)", note: "Legal document with full fund terms, strategy, and risk disclosures" },
      { label: "Contribution Agreement", note: "Investor commitment and drawdown terms" },
      { label: "Quarterly Performance Report", note: "NAV, gross/net returns, attribution analysis" },
    ],
  },
  {
    slug: "philips-capital-pms",
    name: "Philips Capital PMS",
    provider: "Philips Capital",
    providerLogo: "philips-capital.png",
    category: "PMS",
    layer: "Growth",
    tagline: "Your personal portfolio, professionally managed",
    description:
      "Customised equity portfolios held directly in your demat account. Unlike mutual funds, PMS creates a bespoke portfolio tailored to your risk profile with concentrated high-conviction positions of 15-30 stocks.",
    highlights: [
      "Direct stock ownership in your demat account",
      "Concentrated 15-30 stock portfolio",
      "Both equity and debt PMS strategies available",
      "Real-time transparency on all holdings",
    ],
    minInvestment: "₹50 Lakh",
    targetReturn: "Beat market over 3-5 years",
    riskLevel: "High",
    horizon: "3-5 years",
    taxNote: "Same as direct equity — LTCG 12.5% above ₹1.25L",
    bestFor: "Investors wanting personalised, concentrated equity portfolios",
    fees: {
      managementFee: "1.5-2.5% p.a. on portfolio value (strategy-dependent)",
      performanceFee: "10-20% above benchmark hurdle (varies by strategy)",
      otherCharges: "Brokerage, demat charges, STT — borne by investor",
    },
    regulatory: {
      regulator: "SEBI",
      custodian: "Stocks held directly in investor's demat account",
      kycRequirement: "PAN, Aadhaar, address proof, bank details, demat account, net worth certificate",
      eligibility: "Resident Indians, NRIs, HUFs, Corporates with ₹50 Lakh minimum",
      lockIn: "No regulatory lock-in — contractual exit load may apply in Year 1",
      redemption: "Typically 5-7 business days for equity liquidation and payout",
    },
    investmentProcess: [
      "Complete PMS onboarding — KYC, risk profiling, and investment agreement",
      "Open dedicated PMS demat and bank account (if required by strategy)",
      "Transfer ₹50 Lakh minimum to PMS pool account",
      "Portfolio manager constructs personalised 15-30 stock portfolio",
      "Real-time access to holdings via PMS reporting portal — monthly performance reports",
    ],
    riskFactors: [
      "Concentrated portfolio — fewer stocks means higher single-stock risk",
      "No diversification benefit of pooled vehicles like mutual funds",
      "Manager discretion — investment decisions made without prior consent",
      "Market risk — equity investments subject to significant volatility",
      "Higher cost structure than mutual funds (management + performance fees)",
    ],
    documents: [
      { label: "PMS Disclosure Document", note: "SEBI-mandated document with strategy, fees, and past performance" },
      { label: "Investment Agreement", note: "Terms between investor and portfolio manager" },
      { label: "Monthly Portfolio Statement", note: "Holdings, transactions, and performance attribution" },
    ],
  },
  {
    slug: "ckredence-pms",
    name: "Ckredence Wealth PMS",
    provider: "Ckredence Wealth",
    providerLogo: "ckredence.png",
    category: "PMS",
    layer: "Growth",
    tagline: "Strategic rotations across market cycles",
    description:
      "Three distinct strategies — All-Weather, Business Cycle, and ICE Growth (Investment-Consumption-Exports) — that rotate positioning based on which economic pillars are in their growth phase.",
    highlights: [
      "Three strategies: All-Weather, Business Cycle, ICE Growth",
      "Tactical rotation across economic pillars",
      "Formerly Chirag Investment, est. 1987 (35+ years)",
      "Monthly market landscape research reports",
    ],
    minInvestment: "₹50 Lakh",
    targetReturn: "Beat market over 3-5 years",
    riskLevel: "High",
    horizon: "3-5 years",
    sebiReg: "INP000007164",
    bestFor: "Investors seeking active cycle-based strategies with experienced management",
    fees: {
      managementFee: "2-2.5% p.a. on portfolio value",
      performanceFee: "15-20% above benchmark hurdle with high-water mark",
      otherCharges: "Brokerage, demat charges, audit fee — borne by investor",
    },
    regulatory: {
      registrationNumber: "INP000007164",
      regulator: "SEBI",
      custodian: "Stocks in investor's demat account",
      kycRequirement: "PAN, Aadhaar, bank details, demat account, net worth declaration",
      eligibility: "Resident Indians, NRIs, HUFs, Corporates, Family Offices with ₹50 Lakh minimum",
      lockIn: "No regulatory lock-in — exit load applies in first 2 years",
      redemption: "7-10 business days for portfolio liquidation and payout",
    },
    investmentProcess: [
      "Initial consultation to determine strategy fit (All-Weather / Business Cycle / ICE Growth)",
      "Complete PMS onboarding documentation and risk profiling",
      "Transfer ₹50 Lakh minimum — portfolio constructed within 15-20 business days",
      "Receive monthly market landscape reports and quarterly portfolio reviews",
      "Annual strategy review meeting with portfolio management team",
    ],
    riskFactors: [
      "Cyclical strategy — wrong cycle call can lead to underperformance",
      "Concentrated positions — typically 15-25 stocks per strategy",
      "Tactical rotation involves higher portfolio turnover and transaction costs",
      "Manager discretion on sector and stock rotation timing",
    ],
    documents: [
      { label: "PMS Disclosure Document", note: "SEBI-mandated strategy, fees, and performance history" },
      { label: "Investment Management Agreement", note: "Legal terms between investor and portfolio manager" },
      { label: "Monthly Market Landscape Report", note: "Proprietary research on economic cycles and sector rotation" },
    ],
  },
  {
    slug: "uti-sdof-iv",
    name: "UTI Structured Debt Opportunities Fund IV",
    provider: "UTI AMC",
    providerLogo: "uti.png",
    category: "AIF",
    layer: "Growth",
    tagline: "Private credit — earn 12.75-14.45% through secured lending",
    description:
      "A Category II AIF that lends directly to mid-sized Indian companies (₹100-500 Cr revenue) with strong fundamentals. Every loan is backed by tangible collateral with 1.3-2.2x security cover.",
    highlights: [
      "Secured lending with 1.3-2.2x collateral cover",
      "Target yield 12.75-14.45% p.a.",
      "Lending to positive-cashflow mid-market companies",
      "Monthly/quarterly interest distributions",
    ],
    minInvestment: "₹1 Crore",
    targetReturn: "12.75-14.45% p.a.",
    riskLevel: "Moderate",
    horizon: "4 years (close-ended)",
    sebiReg: "Cat II AIF",
    bestFor: "HNIs seeking 3-5% premium over traditional fixed income with institutional risk management",
    fees: {
      managementFee: "1.5-2% p.a. on committed capital",
    },
    regulatory: {
      regulator: "SEBI",
      kycRequirement: "Enhanced KYC — PAN, net worth certificate, source of funds declaration, FATCA",
      eligibility: "Resident Indians, NRIs, HUFs, Corporates, Family Offices, Trusts with ₹1 Cr minimum",
      lockIn: "4-year fund term (close-ended) — no early redemption",
      redemption: "Principal returned at loan maturity; interest distributed monthly/quarterly",
    },
    investmentProcess: [
      "Investor onboarding — KYC, FATCA declaration, contribution agreement signing",
      "Commit ₹1 Crore — capital drawn down in 2-3 tranches over 6-9 months",
      "Fund deploys capital as secured loans to vetted mid-market borrowers",
      "Receive monthly/quarterly interest distributions directly to bank account",
      "Principal returned progressively as underlying loans mature (within 4-year fund life)",
    ],
    riskFactors: [
      "Credit risk — borrower default despite collateral (mitigated by 1.3-2.2x security cover)",
      "Illiquidity — 4-year lock-in with no secondary market for AIF units",
      "Concentration risk — limited number of borrowers in portfolio",
      "Collateral valuation risk — asset values may decline in stress scenarios",
    ],
    documents: [
      { label: "Private Placement Memorandum (PPM)", note: "Full fund terms, credit strategy, and risk disclosures" },
      { label: "Contribution Agreement", note: "Investor commitment, drawdown schedule, and distribution waterfall" },
      { label: "Quarterly Investor Report", note: "Portfolio composition, yield, borrower health, and distributions" },
    ],
  },
  {
    slug: "tata-dynamic-equity",
    name: "Tata India Dynamic Equity Fund",
    provider: "Tata AMC",
    providerLogo: "tata-mf.png",
    category: "Mutual Fund",
    layer: "Growth",
    tagline: "Active rotation across opportunities — ideal for NRIs",
    description:
      "Unlike regular funds that stick to one strategy, this fund actively rotates across large, mid, small-cap, banking, and gold based on market conditions. Particularly suited for NRI investors through GIFT City.",
    highlights: [
      "Multi-cap flexibility: shifts allocation based on value",
      "Built-in 10% gold allocation for portfolio protection",
      "Ideal inbound fund for NRI investors",
      "Active professional allocation management",
    ],
    minInvestment: "₹5,000",
    targetReturn: "12-16% p.a.",
    riskLevel: "Moderate-High",
    horizon: "5+ years",
    bestFor: "NRI investors wanting actively managed India exposure with built-in diversification",
    fees: {
      entryLoad: "Nil",
      exitLoad: "1% if redeemed within 365 days",
    },
    regulatory: {
      regulator: "SEBI",
      kycRequirement: "KYC-compliant — PAN, Aadhaar (for residents); passport, overseas address proof (for NRIs)",
      eligibility: "Resident Indians, NRIs (repatriation & non-repatriation), HUFs, Corporates",
      lockIn: "No lock-in (open-ended fund)",
      redemption: "T+3 business days",
    },
    investmentProcess: [
      "Complete KYC — NRIs can do via GIFT City or through NRE/NRO bank accounts",
      "Choose Direct or Regular plan; lump sum or SIP (₹1,000/month minimum)",
      "Fund manager dynamically allocates across equity, gold, and cash based on valuations",
      "Units allotted at applicable NAV; track via AMC app or MF Central",
      "Dividends reinvested (Growth option) or paid out (IDCW option) per your choice",
    ],
    riskFactors: [
      "Multi-cap flexibility means fund can be heavily tilted to one segment",
      "Dynamic allocation relies on fund manager's macro calls",
      "Gold allocation may drag returns in equity bull runs",
      "NRI investors subject to TDS on redemption proceeds",
      "Currency risk for NRIs — INR depreciation affects USD-equivalent returns",
    ],
    documents: [
      { label: "Scheme Information Document (SID)", note: "Strategy, asset allocation ranges, and risk factors" },
      { label: "Key Information Memorandum (KIM)", note: "Summary of fund features for quick reference" },
      { label: "Monthly Factsheet", note: "Current allocation, top holdings, and performance vs benchmark" },
    ],
  },
  {
    slug: "dsp-global-equity",
    name: "DSP Global Equity Fund",
    provider: "DSP AMC",
    providerLogo: "dsp.png",
    category: "Mutual Fund",
    layer: "Growth",
    tagline: "India + World = Complete portfolio",
    description:
      "Portfolio of 30-50 carefully selected global companies across the US, Europe, Japan, South Korea, and Taiwan. Focus on large-cap leaders in AI, semiconductors, EVs, and biotech.",
    highlights: [
      "Exposure to Apple, Microsoft, Google, Tesla & more",
      "Geographic spread: US, Europe, Japan, South Korea, Taiwan",
      "Captures AI, semiconductor, EV megatrends",
      "Outbound fund — complements India portfolio",
    ],
    minInvestment: "₹5,000",
    targetReturn: "10-14% p.a. (INR terms)",
    riskLevel: "Moderate-High",
    horizon: "5+ years",
    bestFor: "Investors seeking global diversification beyond India with 10-15% portfolio allocation",
    fees: {
      entryLoad: "Nil",
      exitLoad: "1% if redeemed within 30 days",
    },
    regulatory: {
      regulator: "SEBI",
      kycRequirement: "Standard KYC — PAN, Aadhaar linkage",
      eligibility: "Resident Indians, NRIs, HUFs — subject to RBI LRS limits for outbound investment",
      lockIn: "No lock-in (open-ended fund)",
      redemption: "T+3 to T+5 business days (international settlement cycle)",
    },
    investmentProcess: [
      "Complete standard mutual fund KYC through CAMS or KFintech",
      "Invest via lump sum or SIP (₹500/month minimum)",
      "Fund invests in global equities directly or through underlying international fund",
      "Subject to RBI Liberalised Remittance Scheme (LRS) limits of $250,000/year per individual",
      "Track portfolio via DSP AMC app — NAV updated with 1-day lag due to time zone difference",
    ],
    riskFactors: [
      "Currency risk — USD/INR movements directly impact returns",
      "Country risk — exposure to US and global regulatory/political events",
      "SEBI may restrict fresh inflows if industry-wide overseas investment limit is breached",
      "Time zone lag — NAV reflects previous day's international market close",
    ],
    documents: [
      { label: "Scheme Information Document (SID)", note: "Investment universe, geographic allocation, and sub-advisor details" },
      { label: "Key Information Memorandum (KIM)", note: "Summary including expense ratio, load structure, and tax treatment" },
      { label: "Monthly Factsheet", note: "Top global holdings, country allocation, and sector breakdown" },
    ],
  },

  /* ────── OPPORTUNITY LAYER ────── */
  {
    slug: "kristal-ai",
    name: "Kristal.AI — Global Wealth Platform",
    provider: "Kristal.AI",
    providerLogo: "kristal.png",
    category: "Global Platform",
    layer: "Opportunity",
    tagline: "World-class investing, made accessible",
    description:
      "A global digital wealth platform regulated in Singapore, Hong Kong, India, and UAE. Access global stocks, bonds, ETFs, structured products, and private market deals in multiple currencies.",
    highlights: [
      "Regulated in 4 jurisdictions: SG, HK, IN, UAE",
      "Global stocks, bonds, ETFs, private deals",
      "Multi-currency investing (USD, SGD, EUR)",
      "Institutional-quality products for HNIs and NRIs",
    ],
    minInvestment: "$10,000",
    targetReturn: "12-13% p.a. (USD terms)",
    riskLevel: "Moderate-High",
    horizon: "3-5 years",
    bestFor: "HNIs and NRIs wanting global institutional-quality diversification",
    regulatory: {
      regulator: "MAS (Singapore), SFC (Hong Kong), SEBI (India), DFSA (UAE)",
      kycRequirement: "International KYC — passport, overseas address proof, source of wealth declaration",
      eligibility: "Accredited investors — varies by jurisdiction",
      lockIn: "Varies by product — ETFs are daily liquid; private deals may have 2-5 year lock-in",
      redemption: "ETFs/stocks: T+2; structured products: at maturity; private deals: per fund terms",
    },
    investmentProcess: [
      "Open Kristal.AI account — digital onboarding with international KYC",
      "Fund account via wire transfer in USD, SGD, or local currency",
      "Choose from curated investment options: model portfolios, individual securities, or private deals",
      "Receive AI-powered portfolio recommendations based on risk profile and goals",
      "Monitor and rebalance through Kristal.AI app — consolidated multi-currency reporting",
    ],
    riskFactors: [
      "Multi-jurisdiction complexity — different regulatory protections in each country",
      "Currency risk — investments denominated in USD/SGD, returns affected by FX movements",
      "Platform risk — digital platform dependency for custody and execution",
      "Private market investments are illiquid and carry loss-of-capital risk",
    ],
    documents: [
      { label: "Platform Terms & Conditions", note: "Legal agreement governing account operations" },
      { label: "Product Fact Sheets", note: "Individual product terms, fees, and risk disclosures" },
      { label: "Quarterly Portfolio Review", note: "Consolidated performance across all investments" },
    ],
  },
  {
    slug: "nuvama-structured-products",
    name: "Nuvama / Edelweiss Structured Products",
    provider: "Nuvama Wealth (Edelweiss)",
    providerLogo: "nuvama.png",
    category: "Structured Product",
    layer: "Opportunity",
    tagline: "Principal protection with market upside potential",
    description:
      "Market-Linked Debentures (MLDs) and structured products linked to NIFTY 50 or Gold. Products include NIFTY AWE (62% absolute return if NIFTY rises 15% in 3 years), NIFTY Beta (145% participation), and All Weather Gold Plus.",
    highlights: [
      "NIFTY AWE: 62% absolute if NIFTY ≥15% in 3.5 years",
      "NIFTY Beta: 145% participation on positive returns",
      "All Weather Gold Plus: up to 50% if gold rises 25%",
      "Principal protection on select structures",
    ],
    minInvestment: "₹5 Lakh",
    targetReturn: "Structure-dependent (15-62% absolute over tenor)",
    riskLevel: "Low-Moderate",
    horizon: "3-3.5 years",
    taxNote: "Taxed at income slab rate (post-2023 budget)",
    bestFor: "Conservative investors wanting market participation with capital protection",
    fees: {
      entryLoad: "Nil (pricing embedded in product structure)",
      exitLoad: "Not applicable — hold to maturity product",
      managementFee: "No ongoing management fee",
    },
    regulatory: {
      regulator: "RBI (issuer) / SEBI (if listed on exchange)",
      custodian: "Debentures held in investor's demat account (NSDL/CDSL)",
      kycRequirement: "Demat account + KYC with PAN verification",
      eligibility: "Resident Indians, NRIs, HUFs, Corporates with demat account — ₹5 Lakh minimum per structure",
      lockIn: "Hold to maturity (3-3.5 years typical tenor) — secondary sale at market price if listed",
      redemption: "Auto-redemption at maturity — proceeds credited to bank account within 5 business days",
    },
    investmentProcess: [
      "Review available structures — each has a unique payoff formula linked to NIFTY or Gold",
      "Understand payoff scenarios: best case, base case, and worst case for your chosen structure",
      "Subscribe during issuance window (typically 1-2 weeks) with minimum ₹5 Lakh",
      "MLDs credited to your demat account — track underlying index performance during tenor",
      "At maturity, payoff calculated per formula and credited automatically to your bank account",
    ],
    riskFactors: [
      "Credit risk of issuer (Nuvama/Edelweiss) — not a bank deposit or government-guaranteed",
      "Market risk — payoff depends on index/gold performance; worst case may return only principal",
      "Liquidity risk — limited secondary market for MLDs before maturity",
      "Tax treatment changed post-2023 budget — now taxed at slab rate instead of LTCG",
      "Complex payoff formulas — investors must fully understand scenarios before investing",
    ],
    documents: [
      { label: "Term Sheet", note: "Payoff formula, scenarios, and key terms for each structure" },
      { label: "Information Memorandum", note: "Issuer details, credit rating, and use of proceeds" },
      { label: "Scenario Analysis", note: "Detailed payoff under bull, base, and bear market scenarios" },
    ],
  },
  {
    slug: "finvolve-startups",
    name: "Finvolve — Startup Investments",
    provider: "Finvolve",
    providerLogo: "finvolve.png",
    category: "Startup",
    layer: "Opportunity",
    tagline: "Early-stage innovation: high risk, high reward",
    description:
      "Access to vetted early-stage and growth-stage startups in India's booming ecosystem. Power-law distribution: most investments may not return capital, but 1-2 big winners can generate 20-100x returns.",
    highlights: [
      "Professionally screened startup deal flow",
      "Power-law returns: few big winners drive portfolio",
      "Exposure to disruptive technologies",
      "Uncorrelated with public market returns",
    ],
    minInvestment: "₹10 Lakh",
    targetReturn: "Power-law (20-100x on winners)",
    riskLevel: "Very High",
    horizon: "7-10 years",
    bestFor: "Aggressive investors with risk capital seeking exponential returns (max 2-3% of portfolio)",
    regulatory: {
      kycRequirement: "PAN, Aadhaar, source of funds declaration, accredited investor self-certification",
      eligibility: "Accredited / sophisticated investors comfortable with total loss of invested capital",
      lockIn: "7-10 years typical (startup lifecycle from investment to exit)",
      redemption: "No redemption — returns only upon startup exit (IPO, acquisition, or secondary sale)",
    },
    investmentProcess: [
      "Register on Finvolve platform and complete investor accreditation",
      "Review curated deal flow — each startup with detailed pitch deck, financials, and diligence report",
      "Commit to selected deals (₹10 Lakh minimum per investment or per fund)",
      "Legal documentation — SAFE notes, convertible notes, or equity subscription agreement",
      "Hold for 5-10 years — receive periodic updates on company milestones and valuations",
    ],
    riskFactors: [
      "Very high risk of total capital loss — majority of startups fail within 5 years",
      "Extreme illiquidity — no secondary market for startup shares until exit event",
      "Valuation uncertainty — startup valuations are subjective and may not reflect realizable value",
      "Concentration risk — small number of investments with binary outcomes",
      "Long holding period — 7-10 years with no interim cash flows",
    ],
    documents: [
      { label: "Deal Memo / Investment Thesis", note: "Why this startup was selected and growth projections" },
      { label: "SAFE / Convertible Note Agreement", note: "Legal terms of your investment" },
      { label: "Quarterly Startup Updates", note: "Revenue, user metrics, fundraising, and milestone progress" },
    ],
  },
];
