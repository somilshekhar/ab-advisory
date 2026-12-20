export const BLOG_CATEGORIES = [
  "All",
  "Transfer Pricing",
  "Pillar Two & OECD",
  "Pre-IPO & IB",
  "UAE & Singapore",
];

export const blogPosts = [
  {
    slug: "uae-corporate-tax-transfer-pricing-documentation-guide",
    title: "UAE Corporate Tax & Transfer Pricing: What Multinationals Need in Place",
    excerpt:
      "A practical breakdown of Federal Tax Authority (FTA) connected-person rules, Master File & Local File thresholds, and arm's-length benchmarking for UAE groups.",
    keyTakeaway:
      "Under UAE Federal Decree-Law No. 47 of 2022, businesses with revenue of AED 200M+ or MNE groups with AED 3.15B+ consolidated revenue must maintain Master File and Local File documentation, while all related-party and connected-person dealings must meet the arm's-length standard.",
    category: "UAE & Singapore",
    date: "October 2026",
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: true,
    tags: ["UAE FTA", "Local File", "Connected Persons"],
    sources: [
      {
        label: "UAE Federal Tax Authority — Corporate Tax & Transfer Pricing Guide",
        url: "https://tax.gov.ae/en/taxes/corporate.tax",
      },
      {
        label: "OECD Transfer Pricing Guidelines for Multinational Enterprises",
        url: "https://www.oecd.org/en/topics/sub-issues/transfer-pricing.html",
      },
    ],
    sections: [
      {
        heading: "Why Transfer Pricing Is Now Central to UAE Corporate Tax",
        paragraphs: [
          "With the UAE Corporate Tax regime firmly in effect, intercompany and connected-person transactions are no longer peripheral compliance items. Under the Federal Tax Authority (FTA) framework, related-party arrangements—including management fees, IP licensing, treasury funding, and shared services—must satisfy the arm's-length principle.",
          "Groups operating across Free Zones and Mainland entities face heightened scrutiny, particularly where Qualifying Free Zone Person (QFZP) 0% status depends on maintaining substance and arm's-length pricing on intercompany dealings.",
        ],
      },
      {
        heading: "Master File, Local File & Disclosure Form Thresholds",
        paragraphs: [
          "Taxable persons meeting the revenue threshold (AED 200 million) or belonging to a multinational enterprise group with consolidated revenues of AED 3.15 billion or more are required to maintain contemporaneous Master File and Local File documentation.",
          "Even where formal Master/Local File thresholds are not triggered, every taxpayer with related-party or connected-person transactions above materiality limits must substantiate pricing through the Transfer Pricing Disclosure Form filed alongside the corporate tax return.",
        ],
      },
      {
        heading: "Practical Steps for Finance & Tax Teams",
        paragraphs: [
          "Start by mapping all cross-border and domestic intercompany flows, including director remuneration and shareholder loans. Ensure intercompany agreements reflect actual conduct (DEMPE functions for intangibles and risk control for financing), and refresh regional benchmarking studies ahead of year-end close.",
        ],
      },
    ],
  },
  {
    slug: "oecd-pillar-two-beps-impact-cross-border-groups",
    title: "OECD Pillar Two (BEPS 2.0): Transfer Pricing & Effective Tax Rate Implications",
    excerpt:
      "How the 15% global minimum tax interacts with existing transfer pricing policies, GloBE income adjustments, and CbCR safe harbours across EU, UK, and APAC.",
    keyTakeaway:
      "OECD Pillar Two enforces a 15% global minimum effective tax rate for MNE groups with EUR 750M+ consolidated revenue. Year-end transfer pricing true-ups and intercompany pricing adjustments directly affect GloBE income and Transitional CbCR Safe Harbour eligibility.",
    category: "Pillar Two & OECD",
    date: "September 2026",
    publishedAt: "2026-09-18",
    updatedAt: "2026-12-20",
    readTime: "7 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: false,
    tags: ["Pillar Two", "BEPS 2.0", "GloBE"],
    sources: [
      {
        label: "OECD Global Minimum Tax (Pillar Two / GloBE Rules)",
        url: "https://www.oecd.org/en/topics/sub-issues/global-minimum-tax.html",
      },
      {
        label: "HMRC — Multinational Top-up Tax & Domestic Top-up Tax",
        url: "https://www.gov.uk/guidance/multinational-top-up-tax",
      },
    ],
    sections: [
      {
        heading: "The Convergence of GloBE Rules and Transfer Pricing",
        paragraphs: [
          "Pillar Two introduces a 15% global minimum effective tax rate (ETR) for MNE groups with consolidated revenues of EUR 750 million or more. Because GloBE income is computed starting from financial accounting net income, transfer pricing adjustments—especially year-end true-ups and post-closing adjustments—directly affect jurisdictional ETR calculations.",
          "Jurisdictions across the EU, UK, and Singapore have enacted or scheduled Income Inclusion Rules (IIR) and Domestic Minimum Top-up Taxes (DMTT), making alignment between TP policy and tax provisioning essential.",
        ],
      },
      {
        heading: "Transitional CbCR Safe Harbour Readiness",
        paragraphs: [
          "Many groups rely on the Transitional Country-by-Country Reporting (CbCR) Safe Harbour to simplify compliance during initial years. However, the safe harbour requires 'Qualified Financial Statements' and consistent CbCR data—meaning inconsistent intercompany pricing or unrecorded TP adjustments can disqualify an entire jurisdiction.",
        ],
      },
      {
        heading: "Actionable Governance Checklist",
        paragraphs: [
          "Align year-end transfer pricing true-up timelines with statutory audit cutoffs, review whether intercompany pricing policies create artificial ETR volatility in low-taxed jurisdictions, and document arm's-length support for any cross-border restructuring.",
        ],
      },
    ],
  },
  {
    slug: "pre-ipo-financial-governance-transfer-pricing-readiness",
    title: "Pre-IPO Readiness: Why Related-Party & Transfer Pricing Hygiene Matters Before Bankers Arrive",
    excerpt:
      "Growth companies preparing for an IPO or institutional fundraise often stumble on undocumented related-party transactions. Here is how to clean up early.",
    keyTakeaway:
      "Pre-IPO diligence teams scrutinize related-party transactions (RPTs), cross-border subsidiary margins, and FEMA compliance early. Formalizing intercompany agreements and arm's-length benchmarking 12–18 months before DRHP filing prevents valuation haircuts and listing delays.",
    category: "Pre-IPO & IB",
    date: "August 2026",
    publishedAt: "2026-08-14",
    updatedAt: "2026-12-20",
    readTime: "5 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: false,
    tags: ["Pre-IPO", "Governance", "Structuring"],
    sources: [
      {
        label: "SEBI (Issue of Capital and Disclosure Requirements) Regulations",
        url: "https://www.sebi.gov.in/",
      },
      {
        label: "Income Tax Department India — Transfer Pricing (Section 92)",
        url: "https://www.incometax.gov.in/",
      },
    ],
    sections: [
      {
        heading: "What Merchant Bankers & Diligence Teams Flag First",
        paragraphs: [
          "During pre-IPO and growth-equity diligence, legal and financial advisors scrutinize related-party transactions (RPTs), promoter-group entities, and cross-border subsidiary arrangements. Unexplained margin shifts, informal cost-sharing, or missing benchmarking studies routinely delay DRHP timelines and trigger valuation haircuts.",
        ],
      },
      {
        heading: "Building Investor-Grade Documentation 12–18 Months Out",
        paragraphs: [
          "Before engaging merchant bankers, companies should formalize intercompany agreements, establish arm's-length pricing policies for shared services and IP, and reconcile tax filings with statutory financials across all group entities.",
          "Clean transfer pricing hygiene not only protects against tax contingencies during due diligence—it demonstrates institutional governance to incoming PE, VC, and public-market investors.",
        ],
      },
    ],
  },
  {
    slug: "singapore-iras-transfer-pricing-guidelines-gcc-hubs",
    title: "Singapore IRAS TP Guidelines: Structuring APAC Hubs & Global Capability Centres",
    excerpt:
      "Key documentation expectations, cost-plus markups, and APA considerations for regional headquarters and tech hubs operating between Singapore and India.",
    keyTakeaway:
      "Under Singapore IRAS rules, entities with gross revenue above SGD 10 million must maintain contemporaneous TP documentation. For Singapore–India GCC corridors, aligning DEMPE functions, cost-plus markups, and bilateral APAs mitigates double-taxation risk.",
    category: "UAE & Singapore",
    date: "July 2026",
    publishedAt: "2026-07-22",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: false,
    tags: ["Singapore IRAS", "GCC", "APA"],
    sources: [
      {
        label: "IRAS — Transfer Pricing Guidelines",
        url: "https://www.iras.gov.sg/taxes/corporate-income-tax/specific-topics/transfer-pricing",
      },
      {
        label: "OECD Transfer Pricing Guidelines",
        url: "https://www.oecd.org/en/topics/sub-issues/transfer-pricing.html",
      },
    ],
    sections: [
      {
        heading: "The Singapore–India Corridor",
        paragraphs: [
          "Singapore remains the premier regional headquarters hub for APAC operations, often paired with engineering, R&D, or Global Capability Centres (GCCs) in India. Under IRAS Transfer Pricing Guidelines, contemporaneous TP documentation is mandatory where gross revenue exceeds SGD 10 million or prior-year documentation thresholds apply.",
        ],
      },
      {
        heading: "Defending Routine vs. Entrepreneurial Returns",
        paragraphs: [
          "Tax authorities in both Singapore and India closely examine whether an Indian GCC performs routine contract R&D or contributes unique DEMPE functions warranting profit-split returns. Clear functional analysis, contemporaneous benchmarking, and—where materiality warrants—bilateral Advance Pricing Agreements (APAs) provide multi-year certainty.",
        ],
      },
    ],
  },
  {
    slug: "white-label-transfer-pricing-delivery-for-ca-firms",
    title: "How CA & Tax Advisory Firms Scale Transfer Pricing Without Fixed Partner Overhead",
    excerpt:
      "A look at white-label TP execution models that let accounting and advisory practices deliver OECD-compliant studies under their own brand.",
    keyTakeaway:
      "White-label transfer pricing allows CA and tax advisory firms to retain full client ownership while outsourcing functional analysis, database benchmarking, and OECD Local/Master File drafting to partner-led specialists under their own brand.",
    category: "Transfer Pricing",
    date: "June 2026",
    publishedAt: "2026-06-15",
    updatedAt: "2026-12-20",
    readTime: "5 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: false,
    tags: ["White-Label TP", "CA Firms", "OECD"],
    sources: [
      {
        label: "OECD BEPS Action 13 — Transfer Pricing Documentation",
        url: "https://www.oecd.org/en/topics/sub-issues/transfer-pricing.html",
      },
    ],
    sections: [
      {
        heading: "The Capacity Bottleneck in Mid-Tier Advisory",
        paragraphs: [
          "Many chartered accountancy and boutique tax firms win cross-border clients but face seasonal bottlenecks when preparing OECD Local Files, Master Files, and multi-jurisdiction benchmarking studies. Hiring a dedicated senior TP partner full-time is often uneconomical for fluctuating mandate volumes.",
        ],
      },
      {
        heading: "Partner-Led White-Label Execution",
        paragraphs: [
          "Through a structured white-label partnership, advisory firms retain full client ownership while leveraging specialized TP execution—from functional interviews and economic analysis to partner-reviewed final reports—delivered seamlessly under their own letterhead and quality standards.",
        ],
      },
    ],
  },
  {
    slug: "advance-pricing-agreements-apa-when-it-makes-sense",
    title: "Advance Pricing Agreements (APA): When Certainty Outweighs Litigation",
    excerpt:
      "Evaluating unilateral vs. bilateral APAs, rollback provisions, and cost-benefit triggers for high-value intercompany transactions.",
    keyTakeaway:
      "An Advance Pricing Agreement (APA) establishes transfer pricing methodology in advance for up to 5 prospective years—plus up to 4 rollback years in India—eliminating recurring audit disputes for captive R&D, IP, and intragroup financing.",
    category: "Transfer Pricing",
    date: "May 2026",
    publishedAt: "2026-05-10",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    author: "CA Abhiishhek Bhavsar",
    authorRole: "Founder & Transfer Pricing Advisor",
    featured: false,
    tags: ["APA", "TP Litigation", "Certainty"],
    sources: [
      {
        label: "Income Tax Department India — Advance Pricing Agreement (APA) Program",
        url: "https://www.incometax.gov.in/",
      },
      {
        label: "IRAS — Advance Pricing Arrangements",
        url: "https://www.iras.gov.sg/taxes/corporate-income-tax/specific-topics/transfer-pricing",
      },
    ],
    sections: [
      {
        heading: "Escaping Multi-Year Audit Cycles",
        paragraphs: [
          "Protracted transfer pricing litigation ties up management bandwidth, creates contingent tax liabilities on balance sheets, and complicates M&A or IPO exits. An Advance Pricing Agreement (APA) locks in the transfer pricing methodology with tax authorities prospectively—often for 5 years, plus up to 4 rollback years in jurisdictions like India.",
        ],
      },
      {
        heading: "Unilateral vs. Bilateral APAs",
        paragraphs: [
          "While unilateral APAs are faster to conclude, bilateral APAs eliminate double taxation risk across both treaty jurisdictions. High-volume captive service centers, complex IP licensing, and intragroup financing structures are prime candidates for bilateral APA protection.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
