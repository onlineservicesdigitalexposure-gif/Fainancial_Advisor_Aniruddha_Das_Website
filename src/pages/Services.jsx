import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Globe, ShieldAlert, ZoomIn } from 'lucide-react';
import { SOLUTIONS } from '../data/advisorData';
import { PageBanner, SectionHeader } from '../components/ui/SectionPrimitives';
import SipCampaignGallery from '../components/ui/SipCampaignGallery';
import ImageLightbox from '../components/ui/ImageLightbox';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Solutions' },
  { id: 'pms', label: 'PMS' },
  { id: 'aif-gift', label: 'AIF & GIFT City' },
  { id: 'mutual-funds', label: 'Mutual Funds & SIPs' },
  { id: 'other-wealth', label: 'Other Investment Products' },
];

export default function Services() {
  const [selectedTab, setSelectedTab] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleSolutions = useMemo(
    () =>
      selectedTab === 'all'
        ? SOLUTIONS
        : SOLUTIONS.filter((s) => s.id === selectedTab),
    [selectedTab]
  );

  const lightboxItems = useMemo(
    () =>
      visibleSolutions.map((sol) => ({
        image: sol.image,
        alt: sol.imageAlt,
        badge: sol.category,
        title: sol.title,
        subtitle: `Minimum: ${sol.minimumInvestment} • Horizon: ${sol.recommendedHorizon}`,
        description: sol.shortDesc,
      })),
    [visibleSolutions]
  );

  return (
    <div>
      <PageBanner
        eyebrow="Investment Solutions"
        title="Institutional Wealth Products Tailored by Mandate"
        description="Comprehensive portfolio architecture spanning Portfolio Management Services (PMS), Alternative Investment Funds (AIF & GIFT City), Mutual Funds & SIPs, and fixed-income or sovereign gold allocation instruments."
      />

      {/* Interactive Category Tabs + Detailed Breakdown Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div
            className="mb-9 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Filter Investment Solutions"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'border-navy bg-navy text-gold-light shadow-sm hover:bg-navy hover:text-gold-light'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-navy hover:text-navy'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-8">
            {visibleSolutions.map((sol, idx) => (
              <motion.article
                key={sol.id}
                id={sol.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="grid scroll-mt-28 grid-cols-1 items-start gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:grid-cols-[1.25fr_0.85fr]"
              >
                <div>
                  <span className="mb-2.5 inline-block rounded-md bg-gold/15 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-gold">
                    {sol.category}
                  </span>
                  <h2 className="mb-3 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                    {sol.title}
                  </h2>
                  <p className="mb-5 leading-relaxed text-slate-600">{sol.shortDesc}</p>

                  {sol.image && (
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Inspect ${sol.title} illustration`}
                      className="group relative mb-6 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-gold/30 bg-navy-deep shadow-md focus:outline-none"
                    >
                      <img
                        src={sol.image}
                        alt={sol.imageAlt || sol.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-deep/85 via-navy-deep/35 to-transparent" />
                      <span className="absolute bottom-3 left-3.5 rounded-md border border-gold/35 bg-navy/85 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-gold-light backdrop-blur-sm">
                        {sol.category}
                      </span>
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-navy/90 px-2.5 py-1 text-xs font-semibold text-gold-light opacity-90 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <ZoomIn size={13} />
                        <span>Inspect Visual</span>
                      </span>
                    </button>
                  )}

                  {sol.id === 'aif-gift' && (
                    <div className="mb-5 flex items-start gap-3 rounded-xl border border-gold/40 bg-navy/5 p-4">
                      <Globe size={18} className="mt-0.5 shrink-0 text-gold" />
                      <p className="text-sm text-navy">
                        <strong>GIFT City (IFSC) Outbound &amp; Inbound Desk:</strong> Access
                        USD-denominated funds regulated under IFSCA for global diversification, NRI
                        wealth structuring, and institutional-grade cross-border strategies.
                      </p>
                    </div>
                  )}

                  <h3 className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-slate-500">
                    Key Capabilities &amp; Structuring
                  </h3>

                  <ul className="flex flex-col gap-2.5">
                    {sol.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mandate Spec & Request Portfolio Review CTA Box */}
                <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-background-light p-6 lg:sticky lg:top-28">
                  <div className="border-b border-slate-200 pb-3.5">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                      Minimum Investment
                    </span>
                    <div className="mt-1 font-bold text-navy">{sol.minimumInvestment}</div>
                  </div>
                  <div className="border-b border-slate-200 pb-3.5">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                      Ideal Horizon
                    </span>
                    <div className="mt-1 font-bold text-navy">{sol.recommendedHorizon}</div>
                  </div>
                  <div className="border-b border-slate-200 pb-3.5">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                      Key Objective
                    </span>
                    <p className="mt-1 text-sm font-medium text-navy">{sol.keyObjective}</p>
                  </div>
                  <div className="border-b border-slate-200 pb-3.5">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                      Ideal Investor Suitability
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{sol.suitability}</p>
                  </div>
                  <div>
                    <span className="block text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">
                      Risk Profile
                    </span>
                    <div className="mt-1 text-sm font-semibold text-gold">{sol.riskProfile}</div>
                  </div>

                  <Link
                    to="/contact"
                    className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-5 py-3 text-sm font-semibold text-navy-deep shadow-sm transition-all hover:from-gold-light hover:to-gold"
                  >
                    <span>Request Portfolio Review</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SIP & Goal-Based Investor Awareness Visuals */}
      {(selectedTab === 'all' || selectedTab === 'mutual-funds') && (
        <section className="border-t border-slate-200 bg-background-light py-16 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <SectionHeader
              eyebrow="Mutual Funds & SIP Desk"
              title="SIP & Goal-Based Investor Awareness"
              description="Visual guides illustrating why starting SIPs early, preparing for retirement independence, and mapping life goals matter across market cycles."
            />
            <SipCampaignGallery />
          </div>
        </section>
      )}

      {/* Compare Solutions Table */}
      <section className="border-t border-slate-200 bg-slate-100/80 py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Compare Solutions"
            title="Solution Comparison Matrix"
            description="Compare Ideal Horizon, Risk Profile, and Key Objective across all four product pillars before scheduling a consultation."
          />

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy text-xs font-semibold uppercase tracking-wider text-white">
                  <th className="px-5 py-4">Solution</th>
                  <th className="px-5 py-4">Ideal Horizon</th>
                  <th className="px-5 py-4">Risk Profile</th>
                  <th className="px-5 py-4">Key Objective</th>
                  <th className="px-5 py-4">Minimum Threshold</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-600">
                {SOLUTIONS.map((sol) => (
                  <tr key={sol.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-5 py-4 font-bold text-navy">{sol.title}</td>
                    <td className="px-5 py-4 font-medium text-navy">{sol.recommendedHorizon}</td>
                    <td className="px-5 py-4 font-semibold text-gold">{sol.riskProfile}</td>
                    <td className="px-5 py-4">{sol.keyObjective}</td>
                    <td className="px-5 py-4 text-xs font-semibold text-slate-700">
                      {sol.minimumInvestment}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-slate-500">
            <ShieldAlert size={17} className="mt-0.5 shrink-0 text-gold" />
            <span>
              Regulatory Note: PMS (₹50L) and Domestic AIF (₹1Cr) minimums reflect SEBI statutory
              thresholds. GIFT City IFSC structures are governed by IFSCA guidelines for eligible
              NRIs, OCIs, and qualified investors.
            </span>
          </div>
        </div>
      </section>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
