/* ──────────────────────────────────────────────────────────────
   data/country-guides.ts
   Country-wise NRI investing guides — researched rules,
   regulations and procedures for NRIs investing back into India.
   ────────────────────────────────────────────────────────────── */

export interface TaxRule {
  income: string;
  indiaTax: string;
  dtaaBenefit: string;
}

export interface DocumentReq {
  name: string;
  purpose: string;
}

export interface InvestmentOption {
  category: string;
  allowed: boolean;
  notes: string;
}


export interface PficClassification {
  product: string;
  isPfic: boolean;
  explanation: string;
  taxTreatment: string;
  recommendation: string;
}

export interface Section {
  title: string;
  content: string[];
}

export interface CountryGuide {
  slug: string;
  country: string;
  flag: string;
  heroSubtitle: string;
  dtaaYear: string;
  dtaaArticle: string;

  /* Overview */
  overview: string[];

  /* Residency & FEMA */
  residency: Section;
  femaCompliance: Section;

  /* Accounts */
  accounts: Section;

  /* DTAA specifics */
  dtaaDetails: Section;
  taxRules: TaxRule[];

  /* Investment landscape */
  investmentOptions: InvestmentOption[];
  investmentNotes: Section;

  /* Repatriation */
  repatriation: Section;

  /* Country-specific wrappers / considerations */
  countrySpecific: Section;

  /* Documents needed */
  documents: DocumentReq[];

  /* Key procedures / steps */
  procedures: string[];

  /* PFIC guide (US-specific) */
  pficGuide?: {
    overview: string[];
    classifications: PficClassification[];
    elections: { name: string; description: string; pros: string; cons: string }[];
    formRequirements: string[];
    strategies: string[];
  };

  /* Common pitfalls */
  pitfalls: string[];
}

export const COUNTRY_GUIDES: CountryGuide[] = [
  /* ─────────────────────────────── USA ─────────────────────────────── */
  {
    slug: "usa",
    country: "United States",
    flag: "🇺🇸",
    heroSubtitle: "FEMA, FATCA, FBAR — navigating the India–US investment corridor",
    dtaaYear: "1990 (amended 2006)",
    dtaaArticle: "India–US DTAA",

    overview: [
      "The US is home to the largest NRI diaspora, with over 4.4 million Indian-origin residents. US-based NRIs face unique complexity due to the intersection of FEMA regulations, IRS reporting requirements (FATCA, FBAR), and the India–US DTAA.",
      "The US taxes its residents on worldwide income, making DTAA relief critical. India typically acts as the source country, deducting TDS which can then be claimed as Foreign Tax Credits on the US return (Form 1116).",
    ],

    residency: {
      title: "Residency & NRI Status",
      content: [
        "Under FEMA, an Indian citizen who stays outside India for 182+ days in a financial year qualifies as an NRI (Non-Resident Indian).",
        "Under the Income Tax Act, residential status is determined separately — you can be an NRI under FEMA but a Resident under IT Act if you meet the 60-day + 365-day threshold, or fall under the deemed-resident rule (Indian income > ₹15 lakh, tax liability in no other country).",
        "US tax residency is determined by the Substantial Presence Test (31 days in current year + weighted 183-day formula) or Green Card status. US residents/citizens must report worldwide income to the IRS regardless of NRI status in India.",
      ],
    },

    femaCompliance: {
      title: "FEMA Compliance",
      content: [
        "All investments in India must be routed through NRE or NRO accounts. Resident savings accounts must be redesignated upon acquiring NRI status.",
        "NRIs cannot invest in small savings schemes (PPF, NSC, KVP) or agricultural/plantation property.",
        "Portfolio Investment Scheme (PIS) permission from a designated bank is required for direct equity trading. Only one PIS account per NRI is allowed.",
        "Foreign Direct Investment (FDI) in most sectors is allowed under the automatic route, subject to sectoral caps.",
      ],
    },

    accounts: {
      title: "NRE / NRO / FCNR Accounts",
      content: [
        "NRE Account — for parking overseas earnings in INR. Interest is tax-free in India. Fully repatriable (both principal and interest). Can be held jointly only with another NRI/PIO.",
        "NRO Account — for managing India-source income (rent, dividends, pension). Interest is taxable in India at 30% (reducible via DTAA to 15% with TRC). Repatriation capped at USD 1 million per financial year after tax clearance.",
        "FCNR Account — fixed deposits in foreign currency (USD, GBP, EUR, etc.). Interest is tax-free in India. Fully repatriable. Hedges against INR depreciation.",
      ],
    },

    dtaaDetails: {
      title: "India–US DTAA Benefits",
      content: [
        "The DTAA was signed in 1990 and amended via protocol in 2006. It follows the tax credit method — income may be taxed in both countries, but the country of residence provides a credit for tax paid in the source country.",
        "US taxpayers claim Foreign Tax Credit (FTC) on IRS Form 1116 for Indian taxes paid. This avoids double taxation but requires careful calculation as credits are limited to the US tax attributable to foreign-source income.",
        "To claim reduced TDS rates in India under DTAA, NRIs must submit a Tax Residency Certificate (TRC) from the IRS and Form 10F on the Indian income-tax portal.",
        "Form 15CA (online remittance declaration) and Form 15CB (CA certificate) are required for outward remittances exceeding specified thresholds.",
      ],
    },

    taxRules: [
      { income: "Interest (NRO FD)", indiaTax: "30% TDS (default)", dtaaBenefit: "Reducible to 15% with TRC + Form 10F" },
      { income: "Dividends", indiaTax: "20% TDS", dtaaBenefit: "Reducible to 15% under DTAA Article 10" },
      { income: "LTCG (Equity, >1yr)", indiaTax: "12.5% above ₹1.25 lakh", dtaaBenefit: "Taxable in India; FTC available in US" },
      { income: "STCG (Equity, <1yr)", indiaTax: "20%", dtaaBenefit: "Taxable in India; FTC available in US" },
      { income: "LTCG (Debt funds)", indiaTax: "12.5%", dtaaBenefit: "Taxable in India; FTC available in US" },
      { income: "Rental income", indiaTax: "Slab rates, 30% TDS", dtaaBenefit: "FTC in US for Indian tax paid" },
      { income: "Capital gains (property)", indiaTax: "12.5% LTCG (>2 yrs)", dtaaBenefit: "FTC in US; Section 54/54EC exemptions available" },
    ],

    investmentOptions: [
      { category: "Mutual Funds", allowed: true, notes: "Allowed via NRE/NRO. Some AMCs restrict US/Canada NRIs due to FATCA compliance burden." },
      { category: "Direct Equity", allowed: true, notes: "Requires PIS account from a designated bank. Only on delivery basis (no intra-day)." },
      { category: "PMS", allowed: true, notes: "Minimum ₹50 lakh investment. Allowed for NRIs via NRE/NRO routing." },
      { category: "AIF", allowed: true, notes: "Category I, II, III permitted. Minimum ₹1 crore (Cat III: ₹1 crore)." },
      { category: "Fixed Deposits", allowed: true, notes: "NRE FDs: tax-free interest. NRO FDs: taxable at 30% (15% via DTAA)." },
      { category: "Real Estate", allowed: true, notes: "Residential and commercial allowed. Agricultural/plantation land prohibited." },
      { category: "Government Securities", allowed: true, notes: "G-Secs and T-Bills allowed via NRO route." },
      { category: "PPF / Small Savings", allowed: false, notes: "Not permitted for NRIs. Existing PPF can continue till maturity but no fresh contributions." },
    ],

    investmentNotes: {
      title: "US-Specific Investment Considerations",
      content: [
        "PFIC (Passive Foreign Investment Company) rules apply to Indian mutual funds held by US taxpayers. Mutual fund units may trigger punitive PFIC taxation unless a QEF or Mark-to-Market election is made. Many US-based NRIs prefer direct equity or PMS structures to avoid PFIC complications.",
        "FATCA (Foreign Account Tax Compliance Act) requires US persons to report foreign financial accounts exceeding USD 50,000 (single) / USD 100,000 (married filing jointly) on Form 8938.",
        "FBAR (FinCEN Form 114) must be filed if aggregate foreign accounts exceed USD 10,000 at any point during the year. This includes NRE, NRO, FCNR, and demat accounts.",
        "Several major Indian AMCs (e.g., HDFC, ICICI Prudential) have stopped accepting investments from US/Canada-based NRIs due to FATCA compliance costs. Check AMC acceptance before investing.",
      ],
    },

    repatriation: {
      title: "Repatriation of Funds",
      content: [
        "NRE/FCNR accounts: Fully repatriable without any limit or documentation.",
        "NRO account: Up to USD 1 million per financial year, net of applicable taxes. Requires Form 15CA/15CB and a CA certificate.",
        "Sale proceeds of property: Repatriable up to USD 1 million/year from NRO, subject to tax clearance. If purchased from NRE funds, the original investment amount (up to 2 properties) can be repatriated via NRE.",
        "Wire transfers to US banks typically take 2–5 business days. Use purpose code S0012 (Sale of Investments) for investment-related remittances.",
      ],
    },

    countrySpecific: {
      title: "US-Specific Tax Wrappers & Considerations",
      content: [
        "401(k) and IRA: These US retirement accounts have no interaction with Indian investments. However, distributions from Indian retirement-like instruments may need to be reported as foreign income.",
        "Social Security Totalization Agreement: India and the US have a totalization agreement to avoid dual social security taxation. Workers posted abroad for up to 5 years can remain in their home country's system.",
        "Estate tax: US estate tax may apply to worldwide assets of US domiciliaries, including Indian property and investments. Consult a cross-border estate planning specialist.",
        "State-level taxes vary — states like California, New York, and New Jersey tax worldwide income, while Texas, Florida, and Nevada have no state income tax.",
      ],
    },

    documents: [
      { name: "Tax Residency Certificate (TRC)", purpose: "Issued by IRS to claim DTAA benefits in India. Required for reduced TDS rates." },
      { name: "Form 10F", purpose: "Self-declaration on Indian IT portal confirming DTAA eligibility details." },
      { name: "Form 15CA / 15CB", purpose: "Required for outward remittances from India. 15CB is a CA certificate; 15CA is an online declaration." },
      { name: "PAN Card", purpose: "Mandatory for all Indian investments and ITR filing." },
      { name: "FBAR (FinCEN 114)", purpose: "US filing requirement if aggregate foreign accounts exceed USD 10,000." },
      { name: "Form 8938 (FATCA)", purpose: "IRS form reporting specified foreign financial assets above thresholds." },
      { name: "PIS Permission Letter", purpose: "Required for direct equity trading on Indian exchanges." },
      { name: "KYC Documents", purpose: "Passport, visa, overseas address proof, and PAN for account opening and investments." },
    ],

    procedures: [
      "Establish NRI status — confirm 182+ days outside India under FEMA; convert resident accounts to NRO.",
      "Open NRE and NRO accounts with a bank that services US-based NRIs (check FATCA acceptance).",
      "Complete KYC with CAMS/KFintech using overseas address proof and PAN.",
      "Obtain PIS permission from designated bank if investing in direct equities.",
      "Verify AMC acceptance — confirm the mutual fund house accepts US-based investors before committing.",
      "Obtain TRC from the IRS and file Form 10F on the Indian portal for DTAA benefits.",
      "Route all investments through NRE or NRO accounts. Never invest from a resident savings account.",
      "File Indian ITR annually if Indian income exceeds the basic exemption limit.",
      "File FBAR (FinCEN 114) and Form 8938 in the US if thresholds are met.",
      "For repatriation: obtain Form 15CB from a CA, file Form 15CA online, and initiate wire transfer.",
    ],


    pficGuide: {
      overview: [
        "A Passive Foreign Investment Company (PFIC) is any foreign corporation where 75%+ of gross income is passive (interest, dividends, rents, royalties) OR 50%+ of assets produce passive income. Nearly all Indian mutual funds — equity, debt, hybrid, and ETFs — qualify as PFICs under IRC Section 1297.",
        "Without a proper election, gains on PFIC shares are taxed under the punitive 'excess distribution' regime: the gain is spread over the holding period, taxed at the highest marginal rate for each year, and an interest charge is added. This can result in effective tax rates exceeding 50%.",
        "US-based NRIs must file IRS Form 8621 for EACH PFIC they hold, even if there is no disposition or distribution in that year (once triggered). Failure to file can keep the statute of limitations open indefinitely.",
      ],
      classifications: [
        { product: "Indian Equity Mutual Funds", isPfic: true, explanation: "Pooled investment vehicle with 75%+ passive income from dividends, capital gains. Clearly a PFIC.", taxTreatment: "Excess distribution regime unless QEF or MTM election made. Gains taxed at highest ordinary rates + interest charge.", recommendation: "Avoid for US taxpayers. Use direct equity or PMS instead." },
        { product: "Indian Debt Mutual Funds", isPfic: true, explanation: "Interest income constitutes passive income. 100% of income is passive.", taxTreatment: "Same punitive PFIC treatment. No capital gains benefit.", recommendation: "Avoid. Consider NRE/FCNR fixed deposits or direct bonds." },
        { product: "Indian Hybrid / Balanced Funds", isPfic: true, explanation: "Mix of equity and debt — both components generate passive income for PFIC purposes.", taxTreatment: "Full PFIC treatment regardless of equity/debt split.", recommendation: "Avoid entirely. No hybrid structure escapes PFIC." },
        { product: "Indian ETFs (Nifty, Sensex)", isPfic: true, explanation: "ETFs are structured as pooled vehicles — same PFIC classification as mutual funds.", taxTreatment: "PFIC excess distribution regime applies.", recommendation: "Avoid. Buy individual Indian stocks directly instead." },
        { product: "Direct Indian Equities", isPfic: false, explanation: "Individual stocks of operating companies (e.g., Reliance, TCS, Infosys) are NOT PFICs — they are operating businesses, not passive investment vehicles.", taxTreatment: "Standard US capital gains treatment. LTCG (>1 year): 0/15/20%. STCG: ordinary rates. FTC available for Indian TDS.", recommendation: "Preferred route for US NRIs. Use PIS account for Indian exchange trading." },
        { product: "PMS (Portfolio Management Services)", isPfic: false, explanation: "PMS holds individual stocks in a segregated account in the investor's name — it is a managed account, not a pooled fund. The investor directly owns the shares.", taxTreatment: "Each stock is treated individually for US tax. Standard capital gains rates apply. Management fees may be deductible.", recommendation: "Excellent alternative to mutual funds for US NRIs. Minimum ₹50 lakh." },
        { product: "AIF Category I & II", isPfic: true, explanation: "AIFs are pooled vehicles. Even Category I (venture, SME, social) generates passive income through portfolio returns.", taxTreatment: "PFIC treatment likely applies. Complex structure may have pass-through elements depending on AIF agreement.", recommendation: "Seek specialist US tax advice before investing. Structure-dependent." },
        { product: "AIF Category III", isPfic: true, explanation: "Cat III AIFs trade actively but are still pooled vehicles generating passive income.", taxTreatment: "PFIC treatment applies. Additionally, may trigger CFC (Controlled Foreign Corporation) rules if US persons hold 50%+.", recommendation: "Generally avoid unless tax advisor confirms favorable treatment." },
        { product: "NRE / NRO Fixed Deposits", isPfic: false, explanation: "Bank deposits are NOT corporations — PFIC rules only apply to foreign corporations. Bank FDs are simple interest-bearing accounts.", taxTreatment: "Interest taxed as ordinary income in the US. NRE interest: tax-free in India, taxable in US. NRO: Indian TDS claimable as FTC.", recommendation: "Safe for US NRIs. No PFIC complexity." },
        { product: "FCNR Deposits", isPfic: false, explanation: "Same as FDs — bank deposits, not foreign corporations.", taxTreatment: "Interest is ordinary income in the US. Tax-free in India.", recommendation: "Safe. Good for currency hedging." },
        { product: "Indian Real Estate", isPfic: false, explanation: "Direct property ownership is not a corporation. No PFIC issue.", taxTreatment: "Rental income: ordinary rates in both countries with FTC. Capital gains: standard treatment. FIRPTA does not apply (that is US real estate held by foreigners).", recommendation: "Allowed. Residential and commercial. No agricultural land." },
        { product: "Indian Government Bonds / G-Secs", isPfic: false, explanation: "Direct bond holdings are debt instruments, not foreign corporations.", taxTreatment: "Interest taxed as ordinary income. FTC for Indian TDS.", recommendation: "Safe for US NRIs via NRO route." },
        { product: "Indian REITs / InvITs", isPfic: true, explanation: "Listed REITs and InvITs are structured as trusts with primarily passive income from rents and infrastructure tolls.", taxTreatment: "Likely PFIC. Distributions may be split between income and return of capital — complex reporting.", recommendation: "Consult US tax advisor. Reporting is complex." },
      ],
      elections: [
        { name: "QEF (Qualified Electing Fund) Election", description: "Report your pro-rata share of the fund's ordinary earnings and net capital gains annually, even if not distributed. Requires the fund to provide an annual PFIC Annual Information Statement.", pros: "Converts PFIC income to ordinary income + capital gains (avoiding the punitive excess distribution regime). Capital gains portion gets favorable long-term rates.", cons: "Indian mutual funds almost never provide the required Annual Information Statement. Practically impossible for most Indian MF investments." },
        { name: "Mark-to-Market (MTM) Election", description: "Mark PFIC shares to fair market value at year-end. Recognize gains as ordinary income; losses are ordinary (limited to prior MTM gains). Only available for PFICs traded on a 'qualified exchange.'", pros: "Avoids the punitive excess distribution regime. Indian mutual funds with published NAVs may qualify. Simpler than QEF.", cons: "All gains are ordinary income (no capital gains rates). Must be elected in the first year of ownership. Indian MFs may not meet the 'qualified exchange' requirement." },
        { name: "No Election (Default)", description: "The 'excess distribution' regime applies automatically. Gains are allocated ratably over the holding period, taxed at the highest marginal rate for each year, plus an interest charge.", pros: "No annual reporting of unrealized gains.", cons: "Punitive taxation — effective rates can exceed 50%. Interest charge compounds. No capital gains rates available. This is the worst outcome." },
      ],
      formRequirements: [
        "Form 8621 must be filed for each PFIC held during the tax year — one form per fund.",
        "Filing is required even if you made no dispositions or received no distributions (once the filing obligation is triggered).",
        "Form 8621 is attached to your annual Form 1040. It is NOT a standalone filing.",
        "If you hold 10+ PFICs, each requires a separate Form 8621 — compliance costs add up quickly.",
        "Failure to file Form 8621 can keep the statute of limitations open indefinitely for that year's entire return.",
        "If you acquired PFICs before making an election, a 'purging election' (deemed sale) may be needed to start clean.",
      ],
      strategies: [
        "Direct equity via PIS: Buy individual Indian stocks through a Portfolio Investment Scheme account. Each stock is a direct holding in an operating company — no PFIC issue. Full access to US long-term capital gains rates.",
        "PMS (Portfolio Management Services): A managed account holding individual stocks in your name. The PMS manager handles stock selection, but you directly own each security. No pooled vehicle = no PFIC. Minimum ₹50 lakh.",
        "NRE/NRO Fixed Deposits: For the debt allocation of your India portfolio, use bank fixed deposits instead of debt mutual funds. No PFIC complexity. NRE interest is India-tax-free.",
        "FCNR Deposits: Park USD/GBP in foreign currency deposits for stable returns with no PFIC reporting. Tax-free in India.",
        "Direct bonds: Buy Indian G-Secs, corporate bonds, or RBI bonds directly through your NRO account. No PFIC issue.",
        "Indian real estate: For alternative allocation, direct property avoids all PFIC complications. Rental yield + appreciation with standard tax treatment.",
        "If you already hold Indian mutual funds: Consult a cross-border tax specialist about making a Mark-to-Market election or purging election to limit future PFIC damage. Do not sell without understanding the tax consequences first.",
      ],
    },

    pitfalls: [
      "PFIC trap: Indian mutual funds are classified as PFICs under US tax law, potentially triggering punitive taxation. Consider direct equity or PMS instead.",
      "FBAR non-filing: Penalties for not filing FBAR can be up to USD 12,500 per violation (non-willful) or greater for willful non-compliance.",
      "AMC rejection: Many Indian AMCs refuse US/Canada NRIs due to FATCA costs. Always confirm acceptance before investing.",
      "Resident account usage: Investing from a resident savings account after becoming NRI violates FEMA and can attract penalties.",
      "TDS over-deduction: Without TRC and Form 10F, India will deduct TDS at full rates. Filing for refund is possible but slow.",
      "Currency timing: INR/USD fluctuation can significantly impact returns. Consider FCNR deposits for currency hedging.",
    ],
  },

  /* ─────────────────────────────── CANADA ─────────────────────────────── */
  {
    slug: "canada",
    country: "Canada",
    flag: "🇨🇦",
    heroSubtitle: "DTAA, TFSA, RRSP — the Canada–India investment playbook for NRIs",
    dtaaYear: "1996",
    dtaaArticle: "India–Canada DTAA",

    overview: [
      "Canada has over 1.8 million people of Indian origin, making it the second-largest NRI corridor. Canadian tax residents face worldwide taxation, and the India–Canada DTAA provides relief through both exemption and tax credit methods.",
      "Canadian NRIs benefit from well-defined DTAA provisions but must navigate FEMA account rules, Canadian reporting of foreign property (Form T1135), and the interaction of Canadian tax wrappers (TFSA, RRSP) with Indian investments.",
    ],

    residency: {
      title: "Residency & NRI Status",
      content: [
        "Under FEMA, an Indian citizen staying outside India for 182+ days in a financial year is classified as an NRI.",
        "Canadian tax residency is based on significant residential ties (home, spouse/dependents, personal property, social ties) rather than a strict day count. CRA considers the totality of facts.",
        "Dual-status situations are common — you may be a Canadian tax resident while being an NRI under Indian FEMA law.",
      ],
    },

    femaCompliance: {
      title: "FEMA Compliance",
      content: [
        "Identical to all NRIs — investments must route through NRE/NRO accounts. Resident accounts must be redesignated.",
        "PIS permission required for direct equity. No small savings schemes. No agricultural land purchase.",
        "RBI's LRS (Liberalised Remittance Scheme) does not apply to NRIs — it is for Indian residents remitting outward. NRIs have separate FEMA provisions.",
      ],
    },

    accounts: {
      title: "NRE / NRO / FCNR Accounts",
      content: [
        "NRE Account — tax-free interest in India, fully repatriable. Ideal for parking Canadian Dollar earnings converted to INR.",
        "NRO Account — for Indian-source income. Interest taxable at 30% in India, reducible to 15% with TRC under DTAA. Repatriation up to USD 1 million/year.",
        "FCNR Account — foreign currency (CAD accepted) term deposits. Tax-free in India. Protects against INR fluctuation.",
      ],
    },

    dtaaDetails: {
      title: "India–Canada DTAA Benefits",
      content: [
        "The DTAA, in force since 1996, provides both exemption and tax credit methods for different income types.",
        "Interest income: India can tax at source, but DTAA caps the rate at 15% (vs. 30% default). Canada provides FTC for Indian tax paid.",
        "Dividends: DTAA caps Indian withholding at 15% (for companies) / 25% (for individuals in certain cases). In practice, India applies 20% TDS on dividends to NRIs.",
        "Capital gains on shares/securities: Generally taxable in the country of residence (Canada) under DTAA, but India retains right to tax under domestic law. FTC is available.",
        "To claim reduced rates, submit TRC (from CRA) and Form 10F in India.",
      ],
    },

    taxRules: [
      { income: "Interest (NRO FD)", indiaTax: "30% TDS", dtaaBenefit: "Reducible to 15% with TRC + Form 10F" },
      { income: "Dividends", indiaTax: "20% TDS", dtaaBenefit: "Capped at 15%/25% under DTAA; FTC in Canada" },
      { income: "LTCG (Equity)", indiaTax: "12.5% above ₹1.25 lakh", dtaaBenefit: "50% taxable in Canada (inclusion rate); FTC for Indian tax" },
      { income: "STCG (Equity)", indiaTax: "20%", dtaaBenefit: "Fully taxable in Canada; FTC available" },
      { income: "Rental income", indiaTax: "Slab rates, 30% TDS", dtaaBenefit: "Taxable in both countries; Canada provides FTC" },
      { income: "Capital gains (property)", indiaTax: "12.5% LTCG", dtaaBenefit: "FTC in Canada for Indian tax paid" },
    ],

    investmentOptions: [
      { category: "Mutual Funds", allowed: true, notes: "Some AMCs restrict Canada-based NRIs due to FATCA-like requirements. Verify acceptance." },
      { category: "Direct Equity", allowed: true, notes: "PIS account required. Delivery-only trades." },
      { category: "PMS", allowed: true, notes: "Minimum ₹50 lakh. No specific Canada restrictions." },
      { category: "AIF", allowed: true, notes: "All categories permitted subject to minimum investment." },
      { category: "Fixed Deposits", allowed: true, notes: "NRE: tax-free. NRO: 30% TDS (15% via DTAA)." },
      { category: "Real Estate", allowed: true, notes: "Residential and commercial allowed. No agricultural land." },
      { category: "PPF / Small Savings", allowed: false, notes: "Not permitted for NRIs." },
    ],

    investmentNotes: {
      title: "Canada-Specific Investment Considerations",
      content: [
        "Foreign Property Reporting (T1135): Canadian tax residents must file Form T1135 if the total cost of specified foreign property exceeds CAD 100,000 at any time in the year. This includes Indian bank accounts, real estate, and investment portfolios.",
        "TFSA (Tax-Free Savings Account): Canadian non-residents cannot contribute to a TFSA. Existing TFSA investments continue to grow tax-free, but any contribution while non-resident attracts a 1% per-month penalty tax. Indian investments cannot be held inside a TFSA.",
        "RRSP (Registered Retirement Savings Plan): Contributions require earned Canadian income. Non-residents who withdraw face 25% Canadian withholding, reducible to 15% for periodic pension payments under India–Canada DTAA via Form NR301.",
        "Capital gains inclusion rate in Canada is 50% for individuals (on the first CAD 250,000 annually as of 2024), meaning only half the gain is added to taxable income.",
      ],
    },

    repatriation: {
      title: "Repatriation of Funds",
      content: [
        "NRE/FCNR: Fully repatriable without limit.",
        "NRO: Up to USD 1 million per financial year, net of taxes. Form 15CA/15CB required.",
        "Wire transfers to Canadian banks in CAD typically process in 3–5 business days.",
        "For property sale proceeds: repatriation subject to TDS clearance and CA certification.",
      ],
    },

    countrySpecific: {
      title: "Canada-Specific Considerations",
      content: [
        "Departure tax: Canada imposes a deemed disposition on departure (emigration tax) on most assets when you become a non-resident. Indian assets held at the time of becoming a Canadian non-resident may trigger capital gains.",
        "OAS/CPP coordination: Canada has no Social Security Totalization Agreement with India (unlike the US). CPP and OAS benefits may be subject to non-resident withholding when paid to Indian residents.",
        "Provincial taxes: Each province adds its own tax on top of federal rates. Ontario, BC, and Quebec have higher combined rates affecting the FTC calculation.",
        "Returning to India: If you become an Indian resident (RNOR status for 2–3 years), foreign income is not taxable during RNOR period, providing a window for tax-efficient repatriation of Canadian assets.",
      ],
    },

    documents: [
      { name: "Tax Residency Certificate (TRC)", purpose: "Issued by CRA to claim DTAA benefits in India." },
      { name: "Form 10F", purpose: "Self-declaration on Indian IT portal for DTAA eligibility." },
      { name: "Form 15CA / 15CB", purpose: "Required for outward remittances from India." },
      { name: "Form T1135", purpose: "Canadian foreign property reporting if foreign assets exceed CAD 100,000." },
      { name: "Form NR301", purpose: "Treaty-based reduction of Canadian withholding on RRSP/pension distributions." },
      { name: "PAN Card", purpose: "Mandatory for all Indian investments and ITR filing." },
      { name: "PIS Permission Letter", purpose: "Required for direct equity trading." },
      { name: "KYC Documents", purpose: "Passport, visa/PR card, overseas address proof, PAN." },
    ],

    procedures: [
      "Confirm NRI status — 182+ days outside India under FEMA; redesignate resident accounts.",
      "Open NRE and NRO accounts — verify the bank accepts Canada-based NRIs.",
      "Complete KYC with CAMS/KFintech using Canadian address proof and PAN.",
      "Check AMC acceptance — some funds restrict Canada-based NRIs similar to US restrictions.",
      "Obtain TRC from CRA and file Form 10F on Indian IT portal for DTAA benefits.",
      "File Form T1135 in Canada if total foreign property cost exceeds CAD 100,000.",
      "Route investments through NRE/NRO only. Obtain PIS permission for direct equity.",
      "File Indian ITR if Indian income exceeds basic exemption limit.",
      "Report Indian investment income on Canadian T1 return; claim FTC for Indian taxes paid.",
      "For repatriation: CA certification (15CB), online 15CA filing, bank wire in CAD.",
    ],

    pitfalls: [
      "T1135 non-filing: Penalties up to CAD 2,500/year for late filing, and potential gross negligence penalties.",
      "TFSA contributions while non-resident: 1% per month penalty tax on the excess. Suspend contributions if you leave Canada.",
      "AMC restrictions: Similar to US NRIs, some AMCs may refuse Canadian residents.",
      "Departure tax surprise: Deemed disposition on emigration from Canada can trigger unexpected capital gains.",
      "NRO over-limit repatriation: Attempting to repatriate more than USD 1 million/year from NRO can be blocked by the bank.",
      "Provincial tax differences: FTC calculations vary by province, affecting net returns.",
    ],
  },

  /* ──────────────────────────── UNITED KINGDOM ──────────────────────────── */
  {
    slug: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    heroSubtitle: "DTAA, ISAs, pensions — the UK–India corridor for NRI investors",
    dtaaYear: "1993 (revised 2013)",
    dtaaArticle: "India–UK DTAA",

    overview: [
      "The UK has approximately 1.6 million people of Indian origin. The India–UK DTAA (revised in 2013) is one of the most comprehensive, covering income from employment, business, dividends, interest, capital gains, and pensions.",
      "UK tax residents are taxed on worldwide income and gains, with HMRC providing double taxation relief through Foreign Tax Credit for Indian taxes paid. The abolition of the Non-Dom (non-domicile) regime from April 2025 significantly impacts NRIs with Indian assets.",
    ],

    residency: {
      title: "Residency & NRI Status",
      content: [
        "Under FEMA: 182+ days outside India = NRI status. Same threshold globally.",
        "UK tax residency is determined by the Statutory Residence Test (SRT): based on the number of days spent in the UK and connection factors (home, work, family, accommodation).",
        "The Non-Domicile (Non-Dom) regime, which allowed UK tax residents of foreign domicile to use the remittance basis of taxation, was abolished from April 6, 2025. A transitional 4-year FIG (Foreign Income and Gains) relief regime is available for new arrivals.",
      ],
    },

    femaCompliance: {
      title: "FEMA Compliance",
      content: [
        "Standard FEMA rules apply — NRE/NRO routing mandatory, PIS for equities, no small savings.",
        "UK NRIs generally face fewer AMC restrictions than US/Canada NRIs, as the UK does not have FATCA-equivalent reporting requirements imposed on foreign financial institutions.",
        "FEMA compliance is the same regardless of UK immigration status (Tier 2, ILR, British Citizen with OCI, etc.).",
      ],
    },

    accounts: {
      title: "NRE / NRO / FCNR Accounts",
      content: [
        "NRE Account — tax-free in India, fully repatriable. Interest is however taxable in the UK as worldwide income.",
        "NRO Account — Indian-source income. 30% Indian TDS, reducible to 15% via DTAA. Repatriation up to USD 1M/year.",
        "FCNR Account — GBP deposits available. Tax-free in India. Interest taxable in UK. Good for hedging INR/GBP risk.",
      ],
    },

    dtaaDetails: {
      title: "India–UK DTAA Benefits",
      content: [
        "The revised 2013 treaty provides comprehensive coverage. Interest income is capped at 15% in the source country under DTAA.",
        "Dividends: India can tax at source. UK provides FTC for Indian tax paid.",
        "Capital gains on shares: Generally taxable in the country of residence. India retains domestic taxing rights but UK provides credit.",
        "Pension income: Taxable only in the country of residence if the individual is a resident and national of that country. Complex rules apply for NRIs receiving UK pensions while resident in India.",
        "TRC from HMRC and Form 10F required for reduced TDS in India.",
      ],
    },

    taxRules: [
      { income: "Interest (NRO FD)", indiaTax: "30% TDS", dtaaBenefit: "Reducible to 15% under DTAA" },
      { income: "Dividends", indiaTax: "20% TDS", dtaaBenefit: "UK FTC for Indian tax; UK dividend allowance (£500)" },
      { income: "LTCG (Equity)", indiaTax: "12.5%", dtaaBenefit: "UK CGT applies with FTC; UK annual exempt amount applies" },
      { income: "STCG (Equity)", indiaTax: "20%", dtaaBenefit: "Taxable in UK as income/short-term gain; FTC available" },
      { income: "Rental income", indiaTax: "Slab rates, 30% TDS", dtaaBenefit: "Taxable in both; UK FTC for Indian tax" },
      { income: "Pension (UK source)", indiaTax: "Varies by residency", dtaaBenefit: "Generally taxable in country of residence" },
    ],

    investmentOptions: [
      { category: "Mutual Funds", allowed: true, notes: "Most Indian AMCs accept UK-based NRIs. Wider acceptance than US/Canada." },
      { category: "Direct Equity", allowed: true, notes: "PIS account required. Delivery basis only." },
      { category: "PMS", allowed: true, notes: "Minimum ₹50 lakh. No UK-specific restrictions." },
      { category: "AIF", allowed: true, notes: "All categories permitted." },
      { category: "Fixed Deposits", allowed: true, notes: "NRE: India tax-free (UK taxable). NRO: 30% TDS (15% DTAA)." },
      { category: "Real Estate", allowed: true, notes: "Residential and commercial. No agricultural land." },
      { category: "PPF / Small Savings", allowed: false, notes: "Not permitted for NRIs." },
    ],

    investmentNotes: {
      title: "UK-Specific Investment Considerations",
      content: [
        "ISA (Individual Savings Account): ISAs are not recognized by India for tax purposes. Income earned in Indian investments held outside an ISA is taxable in India regardless. UK NRIs cannot open new ISAs while non-resident, but existing ISAs continue to shelter UK investments.",
        "Non-Dom regime ended April 2025: Previously, non-domiciled UK residents could use the remittance basis to avoid UK tax on foreign income/gains not brought into the UK. This is no longer available. The new 4-year FIG regime is only for new arrivals to the UK.",
        "UK Capital Gains Tax: Annual exempt amount is £3,000. CGT rates are 18% (basic rate) and 24% (higher rate) for most assets. FTC for Indian LTCG/STCG paid can offset UK CGT liability.",
        "Self-Assessment: UK taxpayers with foreign income must file Self-Assessment tax returns. Indian investment income and gains must be reported even if FTC eliminates the UK liability.",
        "Offshore reporting funds: Indian mutual funds are not classified as UK reporting funds, meaning gains may be taxed as income (at higher marginal rates) rather than as capital gains in the UK.",
      ],
    },

    repatriation: {
      title: "Repatriation of Funds",
      content: [
        "NRE/FCNR: Fully repatriable. GBP wire transfers to UK banks take 2–4 business days.",
        "NRO: USD 1 million per year, net of taxes. Form 15CA/15CB required.",
        "HMRC may want to see the source of funds for large remittances under anti-money laundering regulations.",
      ],
    },

    countrySpecific: {
      title: "UK-Specific Considerations",
      content: [
        "SIPP/Personal Pension: UK pensions can continue to grow while you are an NRI in India. Drawdown is subject to UK withholding (reducible under DTAA). QROPS transfers to Indian schemes are generally not available.",
        "National Insurance: The UK–India Social Security Agreement (in force since 2020) prevents dual NI/provident fund contributions for workers posted between the two countries for up to 5 years.",
        "Inheritance Tax: UK domiciliaries (even if tax-resident in India) may be subject to UK IHT on worldwide assets. The domicile status for IHT purposes differs from tax residence.",
        "Returning to India: UK pension lump sums may be tax-free in the UK (25% pension commencement lump sum) but could be taxable in India if you are Indian-resident at the time of receipt.",
      ],
    },

    documents: [
      { name: "Tax Residency Certificate (TRC)", purpose: "Issued by HMRC to claim DTAA benefits in India." },
      { name: "Form 10F", purpose: "Self-declaration on Indian IT portal." },
      { name: "Form 15CA / 15CB", purpose: "Required for outward remittances from India." },
      { name: "Self-Assessment Tax Return", purpose: "UK tax return reporting worldwide income including Indian investments." },
      { name: "PAN Card", purpose: "Mandatory for Indian investments and ITR." },
      { name: "PIS Permission Letter", purpose: "For direct equity trading." },
      { name: "KYC Documents", purpose: "Passport, BRP/visa, UK address proof, PAN." },
    ],

    procedures: [
      "Confirm NRI status — 182+ days outside India under FEMA.",
      "Open NRE/NRO/FCNR accounts — most Indian banks readily service UK NRIs.",
      "Complete KYC with CAMS/KFintech using UK address proof.",
      "Most AMCs accept UK NRIs — confirm acceptance and complete additional KYC if needed.",
      "Obtain TRC from HMRC and file Form 10F for DTAA benefits.",
      "Invest via NRE/NRO routing. Obtain PIS permission for direct equity.",
      "Report Indian income on UK Self-Assessment return; claim FTC for Indian taxes.",
      "File Indian ITR if Indian income exceeds basic exemption limit.",
      "Understand Non-Dom regime changes — post April 2025, all foreign income is taxable in UK.",
      "For repatriation: 15CB from CA, 15CA online, GBP wire transfer.",
    ],

    pitfalls: [
      "Non-Dom abolition: Post April 2025, the remittance basis is gone. All Indian income is taxable in the UK from day one (except under the 4-year FIG regime for new arrivals).",
      "ISA misconception: ISAs do not shelter Indian investments from Indian tax. They only apply to UK-based investments.",
      "Offshore fund rules: Indian mutual fund gains may be taxed as income (not capital gains) in the UK, resulting in higher tax rates.",
      "NRE interest: While tax-free in India, NRE interest IS taxable in the UK as foreign savings income.",
      "Pension timing: Withdrawing UK pension while Indian-resident could trigger Indian tax on the full amount.",
      "IHT exposure: UK-domiciled NRIs may face 40% IHT on worldwide assets above the nil-rate band.",
    ],
  },

  /* ──────────────────────────── AUSTRALIA ──────────────────────────── */
  {
    slug: "australia",
    country: "Australia",
    flag: "🇦🇺",
    heroSubtitle: "DTAA, superannuation, CGT — the Australia–India corridor for NRI investors",
    dtaaYear: "1991 (amended 2013)",
    dtaaArticle: "India–Australia DTAA",

    overview: [
      "Australia is home to over 900,000 people of Indian origin, making it the fourth-largest NRI corridor. The India–Australia DTAA (originally 1991, comprehensively revised in 2013) provides clear rules for avoiding double taxation.",
      "Australia taxes residents on worldwide income with a progressive rate structure. The ATO (Australian Taxation Office) provides Foreign Income Tax Offsets (FITO) for taxes paid in India, preventing double taxation on Indian investment returns.",
    ],

    residency: {
      title: "Residency & NRI Status",
      content: [
        "Under FEMA: Standard 182-day rule applies. Indian citizens abroad for 182+ days in a financial year are NRIs.",
        "Australian tax residency is based on a combination of tests: the resides test (ordinary meaning), the domicile test, the 183-day test, and the Commonwealth superannuation test. The primary test is whether you 'reside' in Australia based on factual circumstances.",
        "An individual can simultaneously be an Australian tax resident and an Indian NRI — this is the most common scenario for the Indian diaspora in Australia.",
      ],
    },

    femaCompliance: {
      title: "FEMA Compliance",
      content: [
        "Standard FEMA rules — NRE/NRO routing, PIS for equities, no small savings or agricultural land.",
        "Australian NRIs generally face fewer AMC restrictions than US/Canada NRIs. Most Indian AMCs accept Australian residents without additional compliance burden.",
        "FEMA status is determined by Indian law regardless of Australian visa type (subclass 482, 189, 190, etc.).",
      ],
    },

    accounts: {
      title: "NRE / NRO / FCNR Accounts",
      content: [
        "NRE Account — tax-free interest in India. Fully repatriable. However, interest is taxable in Australia as foreign income. AUD conversion at RBA rates.",
        "NRO Account — for Indian income. 30% TDS in India, reducible to 15% via DTAA. Up to USD 1M/year repatriable.",
        "FCNR Account — AUD deposits available at some banks. Tax-free in India. Interest taxable in Australia. Shields against INR/AUD fluctuation.",
      ],
    },

    dtaaDetails: {
      title: "India–Australia DTAA Benefits",
      content: [
        "The revised 2013 treaty caps withholding tax on interest and dividends at 15% in the source country.",
        "Interest: India can tax at maximum 15% (vs. 30% domestic rate) with TRC. Australia provides FITO for Indian tax paid.",
        "Dividends: Capped at 15% Indian withholding. Australia includes the gross dividend in assessable income and provides FITO.",
        "Capital gains on movable property (shares, securities): Under the DTAA, gains on shares (other than those deriving value principally from immovable property) are generally taxable only in the country of residence. India retains domestic taxing rights, and Australia provides FITO.",
        "Royalties and fees for technical services: Capped at 15% in the source country.",
      ],
    },

    taxRules: [
      { income: "Interest (NRO FD)", indiaTax: "30% TDS", dtaaBenefit: "Reducible to 15% under DTAA; FITO in Australia" },
      { income: "Dividends", indiaTax: "20% TDS", dtaaBenefit: "Capped at 15% under DTAA; FITO in Australia" },
      { income: "LTCG (Equity)", indiaTax: "12.5%", dtaaBenefit: "50% CGT discount in Australia (assets held >1yr); FITO for Indian tax" },
      { income: "STCG (Equity)", indiaTax: "20%", dtaaBenefit: "No CGT discount in Australia; FITO available" },
      { income: "Rental income", indiaTax: "Slab rates, 30% TDS", dtaaBenefit: "Assessable in Australia; FITO for Indian tax paid" },
      { income: "Capital gains (property)", indiaTax: "12.5% LTCG", dtaaBenefit: "50% CGT discount in Australia if held >1yr; FITO" },
    ],

    investmentOptions: [
      { category: "Mutual Funds", allowed: true, notes: "Most Indian AMCs accept Australian NRIs without restrictions." },
      { category: "Direct Equity", allowed: true, notes: "PIS account required. Delivery basis only." },
      { category: "PMS", allowed: true, notes: "Minimum ₹50 lakh. Generally unrestricted for Australian NRIs." },
      { category: "AIF", allowed: true, notes: "All categories permitted." },
      { category: "Fixed Deposits", allowed: true, notes: "NRE: India tax-free (Australia taxable). NRO: 30% TDS (15% DTAA)." },
      { category: "Real Estate", allowed: true, notes: "Residential and commercial allowed. No agricultural land." },
      { category: "PPF / Small Savings", allowed: false, notes: "Not permitted for NRIs." },
    ],

    investmentNotes: {
      title: "Australia-Specific Investment Considerations",
      content: [
        "Superannuation: SMSF (Self-Managed Super Fund) trustees who are OCIs can invest in Indian assets, but direct investment faces regulatory hurdles. Any income from Indian investments within super is taxed at 15% in accumulation phase or 0% in pension phase. Foreign taxes paid can be claimed as credits.",
        "CGT discount: Australian residents get a 50% CGT discount on assets held longer than 12 months. This applies to Indian shares and property, significantly reducing the effective Australian tax on Indian capital gains.",
        "Foreign Income Tax Offset (FITO): Australia provides a non-refundable credit for Indian taxes paid. The offset is limited to the lesser of: (a) foreign tax paid, or (b) Australian tax payable on the foreign income.",
        "Controlled Foreign Company (CFC) rules: Generally not applicable to passive personal investments, but NRIs with interests in unlisted Indian companies should be aware of potential CFC implications.",
        "No FATCA equivalent: Australia does not impose FATCA-like reporting requirements on foreign financial institutions, resulting in wider AMC acceptance for Australian NRIs.",
      ],
    },

    repatriation: {
      title: "Repatriation of Funds",
      content: [
        "NRE/FCNR: Fully repatriable. AUD transfers to Australian banks take 3–5 business days.",
        "NRO: USD 1 million per year, net of taxes. Form 15CA/15CB required.",
        "AUSTRAC (Australian Transaction Reports and Analysis Centre) monitors large inward transfers. Keep documentation of source of funds.",
      ],
    },

    countrySpecific: {
      title: "Australia-Specific Considerations",
      content: [
        "Superannuation preservation: Super contributions are generally preserved until age 60 (increasing to 67 for certain conditions). Indian investments within super must comply with SMSF investment strategy and in-house asset rules.",
        "CGT event I1: Becoming an Australian tax resident triggers a CGT cost-base reset for pre-arrival assets, meaning you only pay Australian CGT on gains accrued after arrival.",
        "No Social Security Agreement: Australia and India do not have a social security totalization agreement. Workers may face dual contributions to super and EPF/NPS.",
        "Returning to India: The RNOR (Resident but Not Ordinarily Resident) status for 2–3 years upon return shelters foreign income from Indian tax, allowing tax-efficient liquidation of Australian assets.",
        "Medicare Levy: The 2% Medicare levy applies to taxable income including foreign-source income, but the FITO offsets only income tax, not the Medicare levy.",
      ],
    },

    documents: [
      { name: "Tax Residency Certificate (TRC)", purpose: "Issued by ATO to claim DTAA benefits in India." },
      { name: "Form 10F", purpose: "Self-declaration on Indian IT portal." },
      { name: "Form 15CA / 15CB", purpose: "For outward remittances from India." },
      { name: "Australian Tax Return", purpose: "Report worldwide income including Indian investments." },
      { name: "PAN Card", purpose: "Mandatory for Indian investments and ITR." },
      { name: "PIS Permission Letter", purpose: "For direct equity trading." },
      { name: "KYC Documents", purpose: "Passport, Australian visa/PR, address proof, PAN." },
    ],

    procedures: [
      "Confirm NRI status — 182+ days outside India under FEMA.",
      "Open NRE/NRO accounts — most banks service Australian NRIs readily.",
      "Complete KYC with CAMS/KFintech using Australian address proof.",
      "Most AMCs accept Australian NRIs — confirm and invest via NRE/NRO.",
      "Obtain TRC from ATO and file Form 10F for DTAA benefits in India.",
      "Invest through NRE/NRO accounts. Obtain PIS permission for direct equity.",
      "Report Indian income on Australian tax return; claim FITO for Indian taxes.",
      "Track cost base in AUD for CGT purposes — use RBA exchange rates on transaction dates.",
      "File Indian ITR if Indian income exceeds basic exemption limit.",
      "For repatriation: 15CB from CA, 15CA online, AUD wire transfer.",
    ],

    pitfalls: [
      "FITO limitation: Australian tax credit is limited to Australian tax on the foreign income — excess Indian tax cannot be refunded or carried forward.",
      "Medicare levy: FITO does not offset the 2% Medicare levy, which applies to worldwide income including Indian investments.",
      "Superannuation complexity: Direct Indian investment via SMSF has regulatory challenges and requires specialist advice.",
      "No totalization agreement: Potential for dual social security contributions (super + EPF) with no offset mechanism.",
      "CGT record-keeping: Must maintain cost-base records in AUD using exchange rates on the date of each transaction.",
      "NRE interest taxation: While tax-free in India, NRE interest is assessable income in Australia.",
    ],
  },

  /* ─────────────────────────────── UAE ─────────────────────────────── */
  {
    slug: "uae",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    heroSubtitle: "Zero-tax advantage, DTAA benefits — the UAE–India corridor for NRI investors",
    dtaaYear: "1992 (amended 2007)",
    dtaaArticle: "India–UAE DTAA",

    overview: [
      "The UAE is home to over 3.5 million Indians — the largest overseas Indian community in a single country. The zero personal income tax environment in the UAE, combined with the India–UAE DTAA, creates a uniquely advantageous corridor for Indian investments.",
      "Recent ITAT (Income Tax Appellate Tribunal) rulings have confirmed that capital gains on Indian mutual funds can be effectively tax-free for UAE residents, making the UAE potentially the most tax-efficient base for NRI investing in India.",
    ],

    residency: {
      title: "Residency & NRI Status",
      content: [
        "Under FEMA: Standard 182-day rule. Most UAE-based Indians easily qualify as NRIs given their work-visa residency.",
        "UAE tax residency: The UAE introduced a tax residency framework. Individuals can obtain a UAE Tax Residency Certificate (TRC) from the Ministry of Finance if they have a valid UAE residence visa and have been present in the UAE for 183+ days or have their center of financial/personal interests in the UAE.",
        "The UAE introduced a 9% corporate tax from June 2023, but personal income, including investment income, capital gains, and dividends, remains tax-free for individuals.",
      ],
    },

    femaCompliance: {
      title: "FEMA Compliance",
      content: [
        "Standard FEMA rules apply — NRE/NRO routing, PIS for equities, no small savings or agricultural land.",
        "UAE NRIs face virtually no AMC restrictions — all Indian AMCs accept UAE-based investors.",
        "AED (UAE Dirham) is pegged to USD, providing stability for NRE/FCNR deposits.",
      ],
    },

    accounts: {
      title: "NRE / NRO / FCNR Accounts",
      content: [
        "NRE Account — tax-free interest in India. Fully repatriable. Interest is also effectively tax-free in the UAE (no personal income tax).",
        "NRO Account — for Indian income. 30% TDS default, reducible to 15% via DTAA. Key opportunity for DTAA-based capital gains exemption.",
        "FCNR Account — USD deposits (AED pegged to USD at fixed rate, so USD deposits are natural). Tax-free in both India and UAE.",
      ],
    },

    dtaaDetails: {
      title: "India–UAE DTAA Benefits",
      content: [
        "The India–UAE DTAA (1992, amended 2007) provides the most significant tax advantages of any NRI corridor due to the UAE's zero personal tax.",
        "Capital gains (Article 13): The Delhi ITAT has held that capital gains on Indian mutual fund units fall under the residuary clause (Article 13(5)), which assigns taxing rights only to the country of residence. Since the UAE has zero capital gains tax, the gain becomes effectively tax-free in both jurisdictions.",
        "Interest income: DTAA caps Indian withholding at 12.5% (one of the lowest DTAA rates). With no UAE income tax, the effective tax is just the Indian withholding.",
        "Dividends: India taxes at 20% TDS. Under DTAA provisions, this may be capped at 10%-15% depending on shareholding. No additional UAE tax.",
        "IMPORTANT: DTAA benefits are NOT automatic. NRIs must actively claim them by submitting TRC and Form 10F, filing ITR, and potentially appealing TDS over-deductions.",
      ],
    },

    taxRules: [
      { income: "Interest (NRO FD)", indiaTax: "30% TDS", dtaaBenefit: "Reducible to 12.5% under DTAA; 0% in UAE = 12.5% total" },
      { income: "Dividends", indiaTax: "20% TDS", dtaaBenefit: "10-15% under DTAA; 0% in UAE" },
      { income: "LTCG (Equity MF)", indiaTax: "12.5% (domestic law)", dtaaBenefit: "Potentially 0% under Article 13(5) — ITAT rulings support exemption" },
      { income: "STCG (Equity)", indiaTax: "20% (domestic law)", dtaaBenefit: "Potentially 0% under Article 13(5) — requires DTAA claim" },
      { income: "LTCG (Debt MF)", indiaTax: "12.5%", dtaaBenefit: "Potentially 0% under Article 13(5)" },
      { income: "Rental income", indiaTax: "Slab rates, 30% TDS", dtaaBenefit: "Taxable in India; 0% in UAE" },
      { income: "Capital gains (property)", indiaTax: "12.5% LTCG", dtaaBenefit: "Taxable in India (immovable property clause); 0% in UAE" },
    ],

    investmentOptions: [
      { category: "Mutual Funds", allowed: true, notes: "All Indian AMCs accept UAE NRIs. Potential 0% capital gains tax via DTAA claim." },
      { category: "Direct Equity", allowed: true, notes: "PIS account required. Delivery basis only. DTAA capital gains exemption may apply." },
      { category: "PMS", allowed: true, notes: "Minimum ₹50 lakh. No UAE-specific restrictions." },
      { category: "AIF", allowed: true, notes: "All categories permitted." },
      { category: "Fixed Deposits", allowed: true, notes: "NRE: tax-free in both countries. NRO: 12.5% via DTAA (0% UAE)." },
      { category: "Real Estate", allowed: true, notes: "Residential and commercial. Capital gains on property taxable in India under DTAA." },
      { category: "PPF / Small Savings", allowed: false, notes: "Not permitted for NRIs." },
    ],

    investmentNotes: {
      title: "UAE-Specific Investment Considerations",
      content: [
        "Zero-tax advantage: The UAE does not levy personal income tax, capital gains tax, or wealth tax on individuals. Combined with DTAA provisions, this can result in effective 0% taxation on Indian mutual fund capital gains (per ITAT rulings on Article 13(5)).",
        "TRC is essential: The zero-tax benefit is ONLY available if you obtain a UAE Tax Residency Certificate from the Ministry of Finance and submit it along with Form 10F to the Indian tax authorities. Without this, India will deduct TDS at full domestic rates.",
        "ITAT precedents: The Delhi ITAT (and supporting Mumbai ITAT rulings) have held that mutual fund unit gains fall under Article 13(5) (residuary clause) not Article 13(4) (shares clause), making them taxable only in the residence country. However, these rulings can be challenged and the tax department may appeal.",
        "Corporate tax (9%): The UAE's corporate tax applies to business income above AED 375,000 but does NOT apply to personal investment income, employment income, or real estate income earned by individuals.",
        "End-of-service gratuity: UAE labor law provides end-of-service gratuity (21 days per year for first 5 years, 30 days thereafter). This is not taxed in the UAE and is not taxable in India if received while NRI.",
      ],
    },

    repatriation: {
      title: "Repatriation of Funds",
      content: [
        "NRE/FCNR: Fully repatriable without limit. USD/AED transfers are seamless due to the currency peg.",
        "NRO: USD 1 million per year, net of taxes. Form 15CA/15CB required.",
        "UAE banks (Emirates NBD, ADCB, Mashreq) offer INR transfer facilities with competitive rates.",
        "No inward remittance restrictions in the UAE — funds can be received without limit or reporting.",
      ],
    },

    countrySpecific: {
      title: "UAE-Specific Considerations",
      content: [
        "No tax return filing: There is no personal income tax return filing requirement in the UAE. However, you should maintain records of your UAE residency and tax status for DTAA claims.",
        "Golden Visa: The UAE 10-year Golden Visa (for investors, professionals, etc.) strengthens your UAE tax residency claim and simplifies TRC procurement.",
        "VAT only: The UAE levies 5% VAT on goods and services but no income tax, capital gains tax, or inheritance tax on individuals.",
        "Returning to India: The RNOR status (2–3 years) upon return allows continued tax-efficient management of UAE income and assets during transition.",
        "Hawala/informal transfers: Avoid informal remittance channels. Use only banking channels for FEMA compliance. Informal transfers can attract FEMA penalties and jeopardize DTAA benefits.",
      ],
    },

    documents: [
      { name: "UAE Tax Residency Certificate (TRC)", purpose: "Issued by UAE Ministry of Finance. Essential for claiming DTAA benefits, especially the capital gains exemption." },
      { name: "Form 10F", purpose: "Self-declaration on Indian IT portal confirming DTAA eligibility." },
      { name: "Form 15CA / 15CB", purpose: "Required for outward remittances from India." },
      { name: "PAN Card", purpose: "Mandatory for all Indian investments and ITR filing." },
      { name: "PIS Permission Letter", purpose: "For direct equity trading." },
      { name: "UAE Residence Visa Copy", purpose: "Supports NRI status and DTAA eligibility." },
      { name: "Emirates ID", purpose: "UAE identity document supporting residency claim." },
      { name: "KYC Documents", purpose: "Passport, UAE visa, Emirates ID, address proof, PAN." },
    ],

    procedures: [
      "Confirm NRI status — 182+ days outside India (easily met on UAE work visa).",
      "Open NRE/NRO accounts — all Indian banks service UAE NRIs extensively.",
      "Complete KYC with CAMS/KFintech using UAE address proof (utility bill, tenancy contract).",
      "All AMCs accept UAE NRIs — invest in any mutual fund scheme via NRE/NRO.",
      "Obtain TRC from UAE Ministry of Finance — this is CRITICAL for the zero-tax advantage.",
      "File Form 10F on the Indian income-tax portal to complete DTAA documentation.",
      "Invest via NRE/NRO accounts. For equity, obtain PIS permission.",
      "File Indian ITR to claim DTAA benefits and request refund of excess TDS.",
      "Keep records of UAE residency (visa stamps, Emirates ID, utility bills) for at least 7 years.",
      "For repatriation: 15CB from CA, 15CA online, wire transfer in USD/AED.",
    ],

    pitfalls: [
      "Not obtaining TRC: Without the UAE TRC, you CANNOT claim DTAA benefits. India will deduct TDS at full domestic rates with no offset.",
      "Assuming automatic exemption: DTAA capital gains exemption requires active claiming — filing ITR, attaching TRC, and potentially going through assessment.",
      "Tax department challenges: While ITAT has ruled favorably, the Income Tax Department can (and does) challenge DTAA claims. Be prepared for scrutiny and keep documentation robust.",
      "FEMA non-compliance: Using informal transfer channels or failing to maintain proper NRE/NRO routing can attract FEMA penalties up to three times the amount involved.",
      "Property gains not exempt: Capital gains on Indian immovable property are taxable in India under the DTAA (Article 13(1)), unlike mutual fund gains.",
      "Visa expiry risk: Losing UAE residency (e.g., job loss, visa cancellation) can retroactively affect your NRI status and DTAA eligibility for that year.",
    ],
  },
];
