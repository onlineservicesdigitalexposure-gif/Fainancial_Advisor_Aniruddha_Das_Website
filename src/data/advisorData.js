import bannerRetirementImg from '../assets/Banner1.jpeg';
import bannerEarlyBirdImg from '../assets/Banner2.jpeg';
import bannerSipRoadImg from '../assets/banner3.jpeg';
import prudentPlaqueImg from '../assets/certificate1.jpeg';
import nismCertImg from '../assets/certificate2.jpeg';
import amfiIdCardImg from '../assets/image.jpeg';
import starAchieverTrophyImg from '../assets/troffi.jpeg';
import visitingCardImg from '../assets/VisitingCard.jpeg';
import servicePmsImg from '../assets/service-pms.jpg';
import serviceAifGiftImg from '../assets/service-aif-gift.jpg';
import serviceMutualFundsImg from '../assets/service-mutual-funds.jpg';
import serviceOtherWealthImg from '../assets/service-other-wealth.jpg';

export const ADVISOR_DATA = {
  brandName: 'Aniruddha Das',
  advisorName: 'Aniruddha Das',
  subtitle: 'Financial Advisor & Wealth Consultant',
  fullTitle: 'Aniruddha Das | Financial Advisor & Wealth Consultant',
  tagline: 'Plan Today... Prosper Tomorrow...',
  secondaryTagline: 'Secure Your Future with Smart Financial Planning',
  website: 'https://aniruddhadas.in/',
  domain: 'https://aniruddhadas.in/',
  establishedYear: '2011',
  foundedLabel: 'April 2011',
  experienceYears: '15+ Years',
  arnNumber: 'ARN-84224',
  euinNumber: 'E069712',
  arnValidity: '01-Oct-2026 to 30-Sep-2029',
  arnAllottedYear: '2012',
  arnYear: '2012',
  arnAuthority: 'National Institute of Securities Markets (NISM)',
  udyamNumber: 'UDYAM-WB-14-0051435',
  msmeDesignation: 'MSME Registered Enterprise',
  phoneDisplay: '+91 9804316879',
  phoneRaw: '9804316879',
  phoneHref: 'tel:+919804316879',
  email: 'dasaniruddha.1968@gmail.com',
  emailHref: 'mailto:dasaniruddha.1968@gmail.com',
  whatsappHref:
    'https://wa.me/919804316879?text=Hello%20Aniruddha%20Sir,%20I%20would%20like%20to%20discuss%20investment%20planning.',
  whatsappBaseHref: 'https://wa.me/919804316879',
  facebookUrl: 'https://www.facebook.com/aniruddha.das.3344',
  facebookHref: 'https://www.facebook.com/aniruddha.das.3344',
  googleMapsDirectUrl: 'https://www.google.com/maps?q=22.5993088,88.4289142&z=17&hl=en',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=22.5993088,88.4289142&z=16&output=embed',
  address: {
    line1: 'AD-151, First Floor, Rabindrapally',
    line2: 'Near Lal Bari, Prafulla Kanan, Kestopur',
    cityStatePin: 'Kolkata - 700101, West Bengal',
    full: 'AD-151, First Floor, Rabindrapally, Near Lal Bari, Prafulla Kanan, Kestopur, Kolkata - 700101, West Bengal',
  },
  coordinates: {
    lat: 22.5993088,
    lng: 88.4289142,
  },
  regulatoryDisclaimer:
    'Mutual Fund investments are subject to market risks, read all scheme related documents carefully.',
  extendedComplianceNote:
    'Past performance is not indicative of future returns. Portfolio Management Services (PMS) and Alternative Investment Funds (AIF) are subject to SEBI eligibility norms, lock-in terms, and market risks. Aniruddha Das acts as an AMFI-registered Mutual Fund Distributor (ARN allotted in 2012 via National Institute of Securities Markets - NISM) and MSME Registered Enterprise (UDYAM-WB-14-0051435).',
};

export const TRUST_METRICS = [
  {
    id: 'experience',
    value: 'Since 2011',
    label: '15+ Years of Advisory Practice',
    detail:
      'Operating since April 2011—guiding families across Indian equity and fixed-income cycles with disciplined asset allocation.',
  },
  {
    id: 'amfi',
    value: 'ARN-84224 (2012)',
    label: 'National Institute of Securities Markets (NISM)',
    detail:
      'AMFI-registered Mutual Fund Distributor (EUIN: E069712) adhering to SEBI & AMFI investor-first compliance standards.',
  },
  {
    id: 'msme',
    value: 'UDYAM-WB-14-0051435',
    label: 'MSME Registered Enterprise',
    detail:
      'Government-recognized enterprise anchored in Kestopur, Kolkata with transparent record-keeping.',
  },
];

export const SOLUTIONS = [
  {
    id: 'pms',
    category: 'Bespoke HNI Equity & Debt',
    title: 'Portfolio Management Services (PMS)',
    image: servicePmsImg,
    imageAlt:
      'Institutional crystalline equity growth bars and gold portfolio structure representing Portfolio Management Services (PMS)',
    shortDesc:
      'Concentrated, actively managed equity and debt portfolios tailored for High Net-Worth Individuals (HNIs) seeking alpha generation and direct stock ownership.',
    minimumInvestment: '₹50 Lakhs (SEBI Statutory Minimum)',
    recommendedHorizon: '5+ Years',
    riskProfile: 'High (Concentrated Equity / Tactical Debt)',
    keyObjective: 'Alpha generation, direct demat stock ownership & bespoke HNI wealth compounding',
    suitability:
      'High Net-Worth Individuals (HNIs), business owners, and professionals with established core portfolios seeking direct security ownership and institutional conviction.',
    highlights: [
      'Direct demat holding of underlying equity and debt securities in your own name',
      'Concentrated high-conviction strategies curated for long-term alpha generation',
      'Access to boutique, multi-cap, and mid/small-cap institutional portfolio managers',
      'Transparent fee reporting, manager commentary, and risk review against existing mutual funds',
    ],
  },
  {
    id: 'aif-gift',
    category: 'Alternatives & Global IFSC',
    title: 'Alternative Investment Funds (AIF) & GIFT City Solutions',
    image: serviceAifGiftImg,
    imageAlt:
      'Golden faceted globe connected to institutional financial towers representing AIF and GIFT City global IFSC wealth solutions',
    shortDesc:
      'Category I, II, and III AIFs alongside GIFT City (IFSC) outbound and inbound fund opportunities for global diversification, NRI wealth structuring, and institutional-grade strategies.',
    minimumInvestment: '₹1 Crore (Domestic SEBI AIF) • USD $150,000 (GIFT City IFSC)',
    recommendedHorizon: '3 to 7+ Years (Tenure / Lock-in Dependent)',
    riskProfile: 'High / Sophisticated Investor Mandate',
    keyObjective: 'Global diversification, NRI wealth structuring & institutional-grade alternative alpha',
    suitability:
      'Ultra-HNIs, NRIs, OCIs, family offices, and accredited investors seeking private credit, pre-IPO, long-short strategies, or GIFT City cross-border structures.',
    highlights: [
      'Category I & II AIFs: Private credit, structured debt, real estate, and late-stage growth equity',
      'Category III AIFs: Long-short and absolute-return mandates for volatility-managed returns',
      'GIFT City (IFSC) inbound & outbound funds enabling USD-denominated global diversification and streamlined NRI repatriation',
      'Dedicated KYC, FEMA/NRE/NRO alignment, and institutional onboarding coordination',
    ],
  },
  {
    id: 'mutual-funds',
    category: 'Core Goal-Based Investing',
    title: 'Mutual Funds & SIPs',
    image: serviceMutualFundsImg,
    imageAlt:
      'Ascending gold coin columns, compounding growth arc, and frosted glass capsules representing Mutual Funds and SIPs',
    shortDesc:
      'Goal-based Systematic Investment Plans (SIP), Systematic Transfer Plans (STP), SWP for retirement cashflow, and tax-saving ELSS funds across top AMCs.',
    minimumInvestment: '₹500 / month (SIP) or ₹5,000 (Lumpsum)',
    recommendedHorizon: '3 to 10+ Years (Equity) • 1 to 3 Years (Debt / STP)',
    riskProfile: 'Moderate to High (Scheme-Dependent)',
    keyObjective: 'Long-term goal compounding, retirement cashflow (SWP) & Section 80C tax efficiency',
    suitability:
      'Salaried professionals, families, retirees, and first-time to seasoned investors building liquid, transparent multi-cap portfolios across leading AMCs.',
    highlights: [
      'Goal-based SIP & Step-Up SIP planning for retirement, education, and wealth creation',
      'Systematic Transfer Plans (STP) for disciplined phased deployment of lumpsum capital',
      'Systematic Withdrawal Plans (SWP) engineered for predictable monthly retirement cashflow',
      'Tax-saving ELSS funds (Section 80C) and periodic rebalancing across top Indian AMCs',
    ],
  },
  {
    id: 'other-wealth',
    category: 'Fixed Income, Gold & Allocation',
    title: 'Other Investment Products',
    image: serviceOtherWealthImg,
    imageAlt:
      'Gold bullion bars, brass-and-glass protection shield, and treasury blocks representing fixed-income bonds, gold, and capital preservation products',
    shortDesc:
      'Fixed-income bonds, capital gain bonds, sovereign gold bonds/ETFs, and holistic asset-allocation instruments designed to anchor portfolio stability.',
    minimumInvestment: '₹1,000 to ₹10,000+ (Instrument Dependent)',
    recommendedHorizon: '1 to 8+ Years',
    riskProfile: 'Low to Moderate',
    keyObjective: 'Capital preservation, 54EC capital-gains relief, gold allocation & steady yield',
    suitability:
      'Conservative investors, retirees seeking predictable interest income, property sellers utilizing 54EC exemptions, and investors hedging inflation with gold.',
    highlights: [
      'Fixed-Income & RBI Floating Rate Savings Bonds alongside AAA-rated Corporate FDs',
      'Section 54EC Capital Gain Bonds for long-term property capital-gains tax exemption',
      'Sovereign Gold Bonds (SGB) / Gold ETFs for non-physical, portfolio-level inflation hedging',
      'Holistic asset-allocation and family protection instruments aligned with long-term liabilities',
    ],
  },
];

export const LEGACY_MILESTONES = [
  {
    year: '2011',
    badge: 'Inception',
    title: 'Inception of Financial Advisory Practice',
    description:
      'Began delivering independent financial services in Kolkata in April 2011, establishing a relationship-driven practice centered on clarity, family protection, and long-term wealth discipline.',
    focus: 'Retail savings structuring, disciplined financial planning & client trust foundation',
  },
  {
    year: '2012',
    badge: 'NISM Certification & ARN Allotment',
    title: 'NISM Qualification & AMFI Registration',
    description:
      'Earned AMFI Registration Number (ARN) allotment through the National Institute of Securities Markets (NISM) in 2012, formalizing SEBI/AMFI-compliant Mutual Fund advisory and distribution.',
    focus: 'Regulatory compliance, SIP methodology & multi-AMC equity/debt research',
  },
  {
    year: '2022',
    badge: 'MSME Udyam Registration',
    title: 'Formalized MSME Udyam Enterprise Standing',
    description:
      'Registered under the Government of India MSME Udyam framework (UDYAM-WB-14-0051435), strengthening institutional governance, record-keeping, and operational continuity in Kestopur, Kolkata.',
    focus: 'Institutional governance, digital portfolio tracking & expanding HNI mandates',
  },
  {
    year: 'Present',
    badge: 'Multi-Asset Wealth Advisory',
    title: 'PMS, AIF & GIFT City Wealth Architecture',
    description:
      'With 15+ years of continuous equity and debt market analysis, the practice delivers holistic multi-asset advisory spanning Mutual Funds, ₹50L+ PMS, ₹1Cr+ AIFs, and GIFT City inbound/outbound solutions.',
    focus: 'HNI & NRI cross-border structuring, asset allocation & goal-based compounding',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    title: 'Goals Before Products',
    description:
      'Every rupee is mapped to a concrete life milestone—retirement independence, children’s higher education, or wealth preservation—before selecting an asset class.',
  },
  {
    title: 'Cycle-Tested Discipline',
    description:
      'Operating since 2011 has proven that staying invested through volatility matters more than chasing short-term market noise.',
  },
  {
    title: 'Suitability & Risk Clarity',
    description:
      'From ₹500 SIPs to ₹50L PMS and ₹1Cr AIFs or GIFT City mandates, product recommendations strictly respect liquidity needs, horizon, and risk capacity.',
  },
  {
    title: 'Privacy & Fiduciary Respect',
    description:
      'Client documentation, KYC records, and financial disclosures are handled with strict confidentiality and transparent regulatory compliance.',
  },
];

export const CREDENTIAL_DOCUMENTS = [
  {
    id: 'amfi-card',
    image: amfiIdCardImg,
    badge: 'AMFI Registration',
    title: 'AMFI Mutual Fund Distributor Identity Card (ARN-84224)',
    subtitle: 'EUIN: E069712 • Valid: 01-Oct-2026 to 30-Sep-2029',
    description:
      'Official Association of Mutual Funds in India (AMFI) registration card confirming active ARN-84224 and EUIN E069712 standing.',
    alt: 'Official AMFI Registration Card for Aniruddha Das showing ARN-84224 and EUIN E069712',
  },
  {
    id: 'nism-cert',
    image: nismCertImg,
    badge: 'NISM Series V-A',
    title: 'NISM Mutual Fund Distributors Certification',
    subtitle: 'CPE Kolkata • Enrollment No. 2603024167 • Valid till 30-Sep-2029',
    description:
      'National Institute of Securities Markets (NISM) Series V-A Continuing Professional Education certificate compliant with SEBI 2007 regulations.',
    alt: 'NISM Series V-A Mutual Fund Distributors Certificate issued to Aniruddha Das',
  },
];

export const RECOGNITION_AWARDS = [
  {
    id: 'prudent-loyalty-2018',
    image: prudentPlaqueImg,
    badge: 'Annual Convention • Mumbai 2018',
    title: 'Prudent Loyalty Club — Certificate of Appreciation',
    subtitle: 'Kolkata Branch • 2017–18 Qualification',
    description:
      'Awarded at the Prudent Annual Convention in Mumbai (2018) for outstanding contribution and qualification in the Prudent Loyalty Club 2017–18.',
    alt: 'Prudent Loyalty Club 2017-18 Certification of Appreciation wooden plaque presented to Aniruddha Das',
  },
  {
    id: 'star-achievers-2024',
    image: starAchieverTrophyImg,
    badge: 'Star of the Month • July 2024',
    title: 'Prudent & FundzBazar Star Achievers Trophy (MF)',
    subtitle: 'Kolkata-Mudiyali Branch • July 2024',
    description:
      'Recognized as Star Achievers – Mutual Funds (Star of the Month, July 2024) by Prudent & FundzBazar for consistent investor servicing.',
    alt: 'Prudent FundzBazar Star Achievers MF July 2024 trophy awarded to Aniruddha Das',
  },
];

export const SIP_CAMPAIGN_BANNERS = [
  {
    id: 'retirement-sip',
    image: bannerRetirementImg,
    eyebrow: 'Retirement Readiness',
    title: 'Retirement Is a Goal You Can’t Take a Loan For',
    description:
      'Build an independent retirement corpus early through disciplined monthly SIPs so your post-retirement lifestyle stays financially secure.',
    ctaLabel: 'Plan Retirement Goal',
    ctaTo: '/calculators',
    alt: 'Retirement is a goal for which you cannot take a loan - Start Your SIP Today poster by Aniruddha Das ARN-84224',
  },
  {
    id: 'early-bird-sip',
    image: bannerEarlyBirdImg,
    eyebrow: 'Power of Compounding',
    title: 'Be an Early Bird — Start Your SIP Early',
    description:
      'Time in the market beats timing the market. Starting SIPs early harnesses exponential compounding across equity market cycles.',
    ctaLabel: 'Model SIP Compounding',
    ctaTo: '/calculators',
    alt: 'Be an Early Bird by starting SIP at an early age compounding poster by Aniruddha Das ARN-84224',
  },
  {
    id: 'sip-road-to-wealth',
    image: bannerSipRoadImg,
    eyebrow: 'Life-Stage Roadmap',
    title: 'Your SIP: The Road to Structured Wealth',
    description:
      'Align systematic monthly investing with every major milestone—Emergency Fund, Home, Marriage, Travel, and Retirement.',
    ctaLabel: 'Explore Mutual Funds & SIPs',
    ctaTo: '/services#mutual-funds',
    alt: 'Your SIP The Road to Wealth life goals poster by Aniruddha Das ARN-84224',
  },
];

export const VISITING_CARD_ASSET = {
  id: 'visiting-card',
  image: visitingCardImg,
  badge: 'Official Business Card',
  title: 'Aniruddha Das — Official Visiting Card',
  subtitle: 'Kestopur, Kolkata • +91 9804316879 • dasaniruddha.1968@gmail.com',
  description:
    'Save or inspect our official advisory desk card with direct phone, email, and Kestopur Rabindrapally office address.',
  downloadName: 'Aniruddha-Das-Financial-Advisor-Visiting-Card.jpeg',
  alt: 'Official Visiting Card for Aniruddha Das Financial Advisor in Kestopur Kolkata',
};
