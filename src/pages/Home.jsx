import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Briefcase,
  Globe,
  TrendingUp,
  Landmark,
  BarChart3,
  Layers,
  Scale,
  RefreshCw,
  Calculator,
  Award,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { ADVISOR_DATA, TRUST_METRICS, SOLUTIONS } from '../data/advisorData';
import { calculateSIP, formatINR, formatINRCompact } from '../utils/finance';
import { SectionHeader } from '../components/ui/SectionPrimitives';
import { WealthSlider, CorpusDonutChart } from '../components/calculators/CalculatorWidgets';
import CredentialsShowcase from '../components/ui/CredentialsShowcase';
import SipCampaignGallery from '../components/ui/SipCampaignGallery';
import { BrandMark } from '../components/ui/BrandLogo';

const PILLAR_CARDS = [
  {
    id: 'pms',
    order: '01',
    title: 'Portfolio Management Services (PMS)',
    tag: 'Bespoke HNI Equity',
    summary:
      'Concentrated, actively managed direct-equity strategies curated for HNIs seeking long-term alpha and direct demat ownership.',
    minimum: '₹50 Lakhs (SEBI Min)',
    horizon: '5+ Years',
    icon: Briefcase,
    to: '/services#pms',
  },
  {
    id: 'aif-gift',
    order: '02',
    title: 'Alternative Investment Funds (AIF & GIFT City)',
    tag: 'Alternatives & NRI Inbound',
    summary:
      'Category I, II & III AIFs alongside IFSC GIFT City USD-denominated inbound opportunities for NRIs, OCIs, and accredited investors.',
    minimum: '₹1 Cr / $150K (GIFT City)',
    horizon: '3 to 7+ Years',
    icon: Globe,
    to: '/services#aif-gift',
  },
  {
    id: 'mutual-funds',
    order: '03',
    title: 'Mutual Funds & Systematic Investment Plans (SIP)',
    tag: 'Core Wealth Building',
    summary:
      'Goal-mapped equity, hybrid, ELSS tax-saving, and debt mutual fund portfolios structured for disciplined long-term compounding.',
    minimum: '₹500/mo SIP • ₹5,000 Lumpsum',
    horizon: '3 to 10+ Years',
    icon: TrendingUp,
    to: '/services#mutual-funds',
  },
  {
    id: 'other-wealth',
    order: '04',
    title: 'Other Tailored Investment Products',
    tag: 'Stability, Yield & Protection',
    summary:
      'RBI Floating Rate Bonds, 54EC Capital Gains Bonds, AAA Corporate FDs, and comprehensive family life & health risk protection.',
    minimum: '₹1,000 – ₹10,000+',
    horizon: '1 to 10+ Years',
    icon: Landmark,
    to: '/services#other-wealth',
  },
];

const PARTNER_REASONS = [
  {
    title: 'Market Analysis Expertise Since 2011',
    description:
      'Over 15+ years of first-hand perspective navigating Indian bull runs, credit cycles, and market drawdowns without panic-driven decisions.',
    icon: BarChart3,
  },
  {
    title: 'Disciplined Asset Allocation',
    description:
      'Structured balancing across equity, debt, alternatives, and liquidity reserves tailored to each family’s cash-flow timeline.',
    icon: Layers,
  },
  {
    title: 'Unbiased Risk Profiling',
    description:
      'Clear suitability checks before recommending retail SIPs, ₹50L+ PMS mandates, ₹1Cr+ AIFs, or GIFT City inbound funds.',
    icon: Scale,
  },
  {
    title: 'Personalized Portfolio Restructuring',
    description:
      'Periodic reviews to eliminate overlapping schemes, rebalance drifted weights, and realign legacy holdings with evolving goals.',
    icon: RefreshCw,
  },
];

const GROWTH_BARS = [
  { year: '2011', label: 'Practice Launch', height: 22 },
  { year: '2014', label: 'Cycle Compounding', height: 36 },
  { year: '2018', label: 'Wealth Scaling', height: 54 },
  { year: '2022', label: 'PMS & AIF Desk', height: 74 },
  { year: '2026', label: 'Multi-Asset Advisory', height: 96 },
];

export default function Home() {
  const [miniSip, setMiniSip] = useState(10000);
  const [miniYears, setMiniYears] = useState(15);
  const [activeBarIdx, setActiveBarIdx] = useState(GROWTH_BARS.length - 1);

  const miniPreview = useMemo(
    () =>
      calculateSIP({
        monthlyAmount: miniSip,
        annualRate: 12,
        years: miniYears,
      }),
    [miniSip, miniYears]
  );

  // Also cross-reference SOLUTIONS count cleanly to avoid unused warning if needed
  const activeBar = GROWTH_BARS[activeBarIdx] || GROWTH_BARS[GROWTH_BARS.length - 1];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="navy-architectural-bg relative overflow-hidden py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.85fr]">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-light">
              <ShieldCheck size={15} className="text-gold-light" />
              <span>Trusted Since 2011 • AMFI {ADVISOR_DATA.arnNumber}</span>
            </div>

            <h1 className="mb-4 font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.55rem]">
              {ADVISOR_DATA.tagline}
            </h1>

            <p className="mb-8 max-w-[58ch] text-base leading-relaxed text-slate-100/85 sm:text-[1.06rem]">
              {ADVISOR_DATA.secondaryTagline} — Bespoke Portfolio Management, AIF, GIFT City &amp;
              Mutual Fund Advisory in Kolkata
            </p>

            <div className="mb-8 flex flex-wrap gap-3.5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-6 py-3.5 text-sm font-semibold text-navy-deep shadow-[0_10px_28px_-10px_rgba(197,155,39,0.55)] transition-all hover:-translate-y-0.5 hover:from-gold-light hover:to-gold"
              >
                <span>Explore Investment Solutions</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href={ADVISOR_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-gold/45 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-gold hover:bg-gold/15"
              >
                <svg viewBox="0 0 32 32" width="18" height="18" fill="#25D366" aria-hidden="true">
                  <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.644 1.78 6.665L2.667 29.333l6.835-1.792A13.277 13.277 0 0 0 16.004 29.33c7.363 0 13.33-5.969 13.33-13.332 0-7.363-5.967-13.331-13.33-13.331zm7.768 18.887c-.326.917-1.908 1.755-2.648 1.86-.683.098-1.547.14-2.495-.162-.575-.183-1.312-.426-2.256-.834-3.968-1.713-6.56-5.714-6.758-5.978-.198-.263-1.613-2.147-1.613-4.095 0-1.947 1.02-2.905 1.383-3.3.362-.396.791-.495 1.054-.495.264 0 .528.003.758.014.243.012.569-.093.89.68.327.79 1.12 2.732 1.219 2.93.099.197.165.428.033.69-.132.264-.198.429-.396.66-.198.23-.416.515-.594.692-.198.198-.404.413-.173.81.23.396 1.024 1.69 2.2 2.739 1.511 1.347 2.784 1.765 3.18 1.963.396.197.627.165.858-.099.23-.263.99-1.154 1.253-1.55.264-.395.528-.33.89-.197.363.132 2.307 1.088 2.703 1.286.396.198.66.297.759.462.098.165.098.956-.228 1.874z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-5 border-t border-white/15 pt-5 text-xs text-slate-100/80 sm:text-[0.82rem]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-gold-light" />
                {SOLUTIONS.length} Core Wealth Pillars
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award size={15} className="text-gold-light" />
                MSME: {ADVISOR_DATA.udyamNumber}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Landmark size={15} className="text-gold-light" />
                Kestopur, Kolkata – 700101
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Stylized Wealth Growth Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative rounded-[20px] border border-gold/40 bg-gradient-to-br from-navy-mid/95 to-navy-deep/95 p-6 shadow-[0_28px_60px_rgba(0,0,0,0.38)] sm:p-7"
          >
            <div className="pointer-events-none absolute top-0 right-8 left-8 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BrandMark className="h-10 w-10 shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]" />
                <div>
                  <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-light">
                    Compounding Architecture
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-white sm:text-xl">
                    {ADVISOR_DATA.brandName} • Advisory Trajectory
                  </h2>
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-gold/35 bg-gold/10 px-2.5 py-1 text-xs font-bold text-gold-light">
                {activeBar.year}
              </span>
            </div>

            {/* Interactive Compounding Curve / Bar Visual */}
            <div className="mb-5 rounded-xl border border-white/10 bg-navy-deep/70 p-4">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="text-slate-300/75">Active Milestone:</span>
                <span className="font-semibold text-gold-light">{activeBar.label}</span>
              </div>

              <div className="flex h-28 items-end gap-2.5">
                {GROWTH_BARS.map((bar, idx) => {
                  const isActive = idx === activeBarIdx;
                  return (
                    <button
                      key={bar.year}
                      type="button"
                      onMouseEnter={() => setActiveBarIdx(idx)}
                      onFocus={() => setActiveBarIdx(idx)}
                      onClick={() => setActiveBarIdx(idx)}
                      aria-label={`${bar.year}: ${bar.label}`}
                      className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 focus:outline-none"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${bar.height}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.07, ease: 'easeOut' }}
                        className={`w-full rounded-t-md transition-colors ${
                          isActive
                            ? 'bg-gradient-to-t from-gold to-gold-light shadow-[0_0_16px_rgba(229,193,88,0.4)]'
                            : 'bg-white/15 group-hover:bg-gold/55'
                        }`}
                      />
                      <span
                        className={`tabular-nums text-[0.68rem] font-semibold ${
                          isActive ? 'text-gold-light' : 'text-slate-300/60'
                        }`}
                      >
                        {bar.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Advisor Milestones */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm">
                <span className="text-slate-200/80">15+ Years Market Experience</span>
                <span className="font-semibold text-gold-light">Since 2011</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm">
                <span className="text-slate-200/80">ARN Certified Since 2012</span>
                <span className="font-semibold text-gold-light">NISM / AMFI</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm">
                <span className="text-slate-200/80">Goal-Oriented Portfolio Architecture</span>
                <span className="font-semibold text-gold-light">PMS • AIF • MF</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Metrics Strip */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="relative z-10 mt-6 grid grid-cols-1 gap-5 lg:-mt-9 lg:grid-cols-3">
          {TRUST_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-xl border border-slate-200 border-t-[3px] border-t-gold bg-white p-6 shadow-[0_10px_30px_-10px_rgba(11,25,44,0.1)]"
            >
              <div className="mb-1 font-serif text-2xl font-bold text-navy">{metric.value}</div>
              <div className="mb-2 text-sm font-bold text-gold">{metric.label}</div>
              <p className="text-sm leading-relaxed text-slate-600">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. Core Pillars / Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Core Wealth Pillars"
            title="Four Institutional Avenues for Structured Wealth"
            description="Every asset class serves a distinct purpose—from ₹500 systematic mutual fund SIPs to ₹50L+ PMS mandates, ₹1Cr+ AIFs, and USD-denominated GIFT City opportunities."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLAR_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const matchedSolution = SOLUTIONS.find((sol) => sol.id === card.id);
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:border-gold/60 hover:shadow-[0_16px_36px_-12px_rgba(11,25,44,0.14)]"
                >
                  {matchedSolution?.image && (
                    <Link
                      to={card.to}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-navy-deep"
                      aria-label={`View ${card.title}`}
                    >
                      <img
                        src={matchedSolution.image}
                        alt={matchedSolution.imageAlt || card.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent" />
                      <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-md border border-gold/40 bg-navy/85 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-gold-light backdrop-blur-sm">
                          <span>{card.order}</span>
                          <span>•</span>
                          <span>{card.tag}</span>
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-navy/90 text-gold-light shadow-md backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                          <Icon size={18} />
                        </span>
                      </div>
                    </Link>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                    <div>
                      <h3 className="mb-2 font-serif text-2xl font-semibold text-navy">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">{card.summary}</p>
                    </div>

                    <div>
                      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-background-light p-4 sm:grid-cols-2">
                        <div>
                          <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                            Minimum Ticket
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-navy">
                            {card.minimum}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                            Horizon
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-navy">
                            {card.horizon}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={card.to}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy transition-colors group-hover:text-gold"
                      >
                        <span>Explore Mandate Details</span>
                        <ArrowRight
                          size={15}
                          className="text-gold transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Partner With Aniruddha Das */}
      <section className="navy-architectural-bg border-y border-gold/25 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-12 max-w-[68ch]">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-light before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
              The Advisory Advantage
            </span>
            <h2 className="mt-2.5 mb-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Why Partner With {ADVISOR_DATA.advisorName}
            </h2>
            <p className="text-base leading-relaxed text-slate-100/80">
              Enduring wealth is built when sound market research meets calm, unbiased execution
              across every stage of your financial journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_REASONS.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-xl border border-gold/30 bg-navy-mid/75 p-6 backdrop-blur-sm transition-colors hover:border-gold"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gold/40 bg-gold/10 text-gold-light">
                    <Icon size={21} />
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-200/75">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Investor Education & SIP Perspectives */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Investor Awareness & SIP Desk"
            title="Goal-Driven SIP Perspectives"
            description="Visual reminders for long-term wealth discipline—covering retirement independence, early compounding, and life-stage goal planning."
          />
          <SipCampaignGallery />
        </div>
      </section>

      {/* 5. Interactive Mini SIP Preview Banner */}
      <section className="border-b border-slate-200 bg-slate-100/80 py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 items-center gap-9 rounded-[20px] border border-slate-200 bg-white p-6 shadow-[0_24px_48px_-16px_rgba(11,25,44,0.14)] sm:p-9 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="flex flex-col gap-6">
              <div>
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
                  Interactive Mini SIP Preview
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  If you invest{' '}
                  <span className="tabular-nums text-gold">{formatINR(miniSip)}/month</span> for{' '}
                  <span className="tabular-nums">{miniYears} years</span>...
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  At an illustrative 12% p.a. compounding rate, your disciplined monthly allocation
                  builds an estimated corpus of{' '}
                  <strong className="tabular-nums text-navy">
                    {formatINRCompact(miniPreview.totalValue)}
                  </strong>
                  .
                </p>
              </div>

              <WealthSlider
                label="Monthly SIP Amount"
                value={miniSip}
                min={1000}
                max={150000}
                step={1000}
                onChange={setMiniSip}
                formatValue={(v) => formatINR(v)}
              />

              <WealthSlider
                label="Investment Horizon"
                value={miniYears}
                min={3}
                max={30}
                step={1}
                onChange={setMiniYears}
                unitSuffix=" Years"
                helperText="Assumed 12% p.a."
              />

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-mid"
                >
                  <Calculator size={16} />
                  <span>Open Full SIP, Lumpsum &amp; Goal Calculators</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-100"
                >
                  <PhoneCall size={15} />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-background-light p-6">
              <CorpusDonutChart
                invested={miniPreview.invested}
                returns={miniPreview.estimatedReturns}
                totalLabel="Projected Value"
                totalValue={miniPreview.totalValue}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <div className="text-xs font-semibold text-slate-500">Total Invested</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-navy">
                    {formatINR(miniPreview.invested)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <div className="text-xs font-semibold text-slate-500">Est. Wealth Gain</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-gold">
                    {formatINR(miniPreview.estimatedReturns)}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                *Mathematical illustration at 12% p.a. compounding. Mutual Fund investments are
                subject to market risks, read all scheme related documents carefully.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Verified Credentials & Industry Recognition */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Verified Standing & Honors"
            title="AMFI, NISM & Industry Recognition"
            description={`Backed by active AMFI (${ADVISOR_DATA.arnNumber}) and NISM Series V-A regulatory credentials alongside industry awards earned across a decade of client service.`}
          />
          <CredentialsShowcase variant="home" />
        </div>
      </section>
    </div>
  );
}
