import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import {
  ADVISOR_DATA,
  LEGACY_MILESTONES,
  PHILOSOPHY_PILLARS,
} from '../data/advisorData';
import { PageBanner, SectionHeader } from '../components/ui/SectionPrimitives';
import CredentialsShowcase from '../components/ui/CredentialsShowcase';

export default function About() {
  const [activeMilestone, setActiveMilestone] = useState(LEGACY_MILESTONES.length - 1);

  return (
    <div>
      <PageBanner
        eyebrow="About & Legacy"
        title="Delivering Disciplined Wealth Stewardship Since 2011"
        description={`Chronicling ${ADVISOR_DATA.advisorName}’s journey from launching financial advisory in ${ADVISOR_DATA.foundedLabel}, earning NISM certification and AMFI ARN allotment in ${ADVISOR_DATA.arnAllottedYear}, to building a multi-asset wealth practice in Kestopur, Kolkata.`}
      />

      {/* Advisor Profile & Journey + Credentials & Compliance Card */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-9 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
              Advisor Profile &amp; Journey
            </span>
            <h2 className="mt-2.5 mb-4 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Over 15 Years Analyzing Equity &amp; Debt Cycles
            </h2>
            <p className="mb-4 leading-relaxed text-slate-600">
              {ADVISOR_DATA.advisorName} began delivering independent financial services in{' '}
              <strong>2011</strong> with a straightforward conviction: families deserve clear,
              research-backed guidance tailored to their real-world timelines rather than fleeting
              market trends.
            </p>
            <p className="mb-4 leading-relaxed text-slate-600">
              In <strong>2012</strong>, he earned his AMFI Registration Number (ARN) allotment from
              the <strong>National Institute of Securities Markets (NISM)</strong>, formalizing
              SEBI-aligned mutual fund distribution and investor suitability practices.
            </p>
            <p className="mb-6 leading-relaxed text-slate-600">
              Over the past 15+ years, continuously analyzing Indian equity valuations, interest-rate
              regimes, and debt market credit cycles has enabled him to optimize client portfolios
              across market rallies and drawdowns alike—spanning Mutual Funds, PMS, AIFs, and GIFT
              City wealth avenues.
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                  <TrendingUp size={15} />
                  <span>Market Continuity</span>
                </div>
                <div className="mt-1 font-serif text-xl font-bold text-navy">
                  2011 – Present ({ADVISOR_DATA.experienceYears})
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                  <ShieldCheck size={15} />
                  <span>Certification</span>
                </div>
                <div className="mt-1 font-serif text-xl font-bold text-navy">
                  NISM / AMFI ARN (2012)
                </div>
              </div>
            </div>
          </motion.div>

          {/* Credentials & Compliance Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-xl border border-slate-200 border-t-4 border-t-gold bg-white p-7 shadow-md sm:p-8"
          >
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
              Credentials &amp; Compliance
            </span>
            <h3 className="mt-2 mb-5 font-serif text-2xl font-semibold text-navy">
              Official Registration Dossier
            </h3>

            <div className="flex flex-col gap-4 divide-y divide-slate-100">
              <div className="flex items-start gap-3.5 pt-1">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    AMFI &amp; NISM Registration
                  </div>
                  <div className="font-bold text-navy">
                    {ADVISOR_DATA.arnNumber} • EUIN {ADVISOR_DATA.euinNumber} (Allotted{' '}
                    {ADVISOR_DATA.arnAllottedYear} via NISM)
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Validity: {ADVISOR_DATA.arnValidity}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <Award size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Udyam Registration Number
                  </div>
                  <div className="tabular-nums font-bold text-navy">
                    {ADVISOR_DATA.udyamNumber} ({ADVISOR_DATA.msmeDesignation})
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <Calendar size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Practice Established
                  </div>
                  <div className="font-bold text-navy">
                    {ADVISOR_DATA.foundedLabel} ({ADVISOR_DATA.experienceYears} Experience)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kestopur Kolkata Advisory Office
                  </div>
                  <div className="text-sm font-semibold leading-relaxed text-navy">
                    {ADVISOR_DATA.address.full}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-navy-mid"
              >
                <span>Schedule Office Visit</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={ADVISOR_DATA.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-100"
              >
                View Map
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Verified Certifications & Industry Awards Showcase */}
      <section
        id="credentials"
        className="scroll-mt-24 border-t border-slate-200 bg-background-light py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Credentials & Accolades"
            title="Official Registrations, Certificates & Awards"
            description="Inspect our active AMFI ARN-84224 registration card, NISM Series V-A certification, and industry recognition plaques awarded for long-term investor service."
          />
          <CredentialsShowcase variant="about" />
        </div>
      </section>

      {/* Interactive Vertical Framer Motion Timeline */}
      <section className="border-y border-slate-200 bg-slate-100/80 py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Interactive Practice Timeline"
            title="Milestones From 2011 Inception to Multi-Asset Advisory"
            description="Select any milestone below to inspect how our capabilities evolved across market cycles."
          />

          <div className="relative flex flex-col gap-5 border-l-2 border-gold/50 pl-7 sm:pl-9">
            {LEGACY_MILESTONES.map((item, idx) => {
              const isSelected = activeMilestone === idx;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`relative w-full cursor-pointer rounded-xl border p-6 text-left transition-all ${
                      isSelected
                        ? 'border-gold bg-white shadow-[0_14px_32px_-12px_rgba(11,25,44,0.16)]'
                        : 'border-slate-200 bg-white/80 hover:border-gold/50 hover:bg-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[37px] h-4 w-4 rounded-full border-[3px] transition-all sm:-left-[45px] ${
                        isSelected
                          ? 'scale-110 border-navy bg-gold shadow-[0_0_0_5px_rgba(197,155,39,0.25)]'
                          : 'border-navy/60 bg-white'
                      }`}
                    />

                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="tabular-nums rounded-md bg-navy px-2.5 py-0.5 text-xs font-bold text-gold-light">
                          {item.year}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-gold">
                          {item.badge}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-400">
                        {isSelected ? 'Selected Milestone' : 'Click to inspect'}
                      </span>
                    </div>

                    <h3 className="mb-1.5 font-serif text-xl font-semibold text-navy sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>

                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3.5 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-background-light px-3.5 py-2 text-xs font-semibold text-navy"
                      >
                        <CheckCircle2 size={14} className="shrink-0 text-gold" />
                        <span>Core Focus: {item.focus}</span>
                      </motion.div>
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <SectionHeader
            eyebrow="Advisory Ethos"
            title="Our Four-Pillar Investment Philosophy"
            description="Disciplined process outperforms impulsive forecasting. Every client portfolio follows these foundational principles."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-gold/50 hover:shadow-md"
              >
                <div className="mb-2.5 flex items-center gap-2.5">
                  <CheckCircle2 size={19} className="shrink-0 text-gold" />
                  <h3 className="font-serif text-xl font-semibold text-navy">{pillar.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3.5">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-mid"
            >
              <span>Explore Investment Solutions</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-6 py-3.5 text-sm font-semibold text-navy-deep shadow-md transition-all hover:-translate-y-0.5 hover:from-gold-light hover:to-gold"
            >
              <span>Request Portfolio Review</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
