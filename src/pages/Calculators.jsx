import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Coins, Target, ExternalLink } from 'lucide-react';
import { ADVISOR_DATA } from '../data/advisorData';
import {
  calculateSIP,
  calculateLumpsum,
  calculateGoalPlanner,
  formatINR,
  formatINRCompact,
} from '../utils/finance';
import { PageBanner } from '../components/ui/SectionPrimitives';
import {
  WealthSlider,
  CorpusDonutChart,
  WealthTrajectoryChart,
} from '../components/calculators/CalculatorWidgets';

const TABS = [
  { id: 'sip', label: 'SIP Wealth Calculator', icon: TrendingUp },
  { id: 'lumpsum', label: 'Lumpsum Investment Calculator', icon: Coins },
  { id: 'goal', label: 'Goal Corpus Planner', icon: Target },
];

const GOAL_PRESETS = [
  { label: 'Retirement Corpus', amount: 20000000, years: 20 },
  { label: 'Child Education', amount: 4000000, years: 12 },
  { label: 'Dream Home Downpayment', amount: 6000000, years: 8 },
];

export default function Calculators() {
  const [activeTab, setActiveTab] = useState('sip');

  // Tab 1: SIP Wealth Calculator
  const [sipMonthly, setSipMonthly] = useState(15000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(15);

  // Tab 2: Lumpsum Investment Calculator
  const [lumpPrincipal, setLumpPrincipal] = useState(500000);
  const [lumpRate, setLumpRate] = useState(12);
  const [lumpYears, setLumpYears] = useState(12);

  // Tab 3: Goal Corpus Planner
  const [goalName, setGoalName] = useState('Retirement Corpus');
  const [goalToday, setGoalToday] = useState(5000000);
  const [goalYears, setGoalYears] = useState(15);
  const [goalReturn, setGoalReturn] = useState(12);
  const [goalInflation, setGoalInflation] = useState(6);

  const sipResult = useMemo(
    () =>
      calculateSIP({
        monthlyAmount: sipMonthly,
        annualRate: sipRate,
        years: sipYears,
        stepUpPercent: 0,
      }),
    [sipMonthly, sipRate, sipYears]
  );

  const lumpResult = useMemo(
    () =>
      calculateLumpsum({
        principal: lumpPrincipal,
        annualRate: lumpRate,
        years: lumpYears,
      }),
    [lumpPrincipal, lumpRate, lumpYears]
  );

  const goalResult = useMemo(
    () =>
      calculateGoalPlanner({
        targetAmountToday: goalToday,
        years: goalYears,
        annualReturnRate: goalReturn,
        inflationRate: goalInflation,
        existingSavings: 0,
      }),
    [goalToday, goalYears, goalReturn, goalInflation]
  );

  const activeSummary = useMemo(() => {
    if (activeTab === 'sip') {
      return {
        invested: sipResult.invested,
        returns: sipResult.estimatedReturns,
        total: sipResult.totalValue,
        series: sipResult.yearlySeries,
        whatsappMessage: `Hello Aniruddha Sir, I calculated a SIP Wealth Plan on your website:\n• Monthly SIP: ${formatINR(sipMonthly)}\n• Expected Return: ${sipRate}% p.a.\n• Duration: ${sipYears} Years\n• Total Invested: ${formatINRCompact(sipResult.invested)}\n• Estimated Returns: ${formatINRCompact(sipResult.estimatedReturns)}\n• Total Corpus: ${formatINRCompact(sipResult.totalValue)}\nI would like to discuss portfolio options for this plan.`,
      };
    }
    if (activeTab === 'lumpsum') {
      return {
        invested: lumpResult.invested,
        returns: lumpResult.estimatedReturns,
        total: lumpResult.totalValue,
        series: lumpResult.yearlySeries,
        whatsappMessage: `Hello Aniruddha Sir, I calculated a Lumpsum Investment Plan on your website:\n• One-time Investment: ${formatINRCompact(lumpPrincipal)}\n• Expected Return: ${lumpRate}% p.a.\n• Duration: ${lumpYears} Years\n• Estimated Returns: ${formatINRCompact(lumpResult.estimatedReturns)}\n• Total Corpus: ${formatINRCompact(lumpResult.totalValue)}\nI would like to discuss suitable asset allocation.`,
      };
    }
    const goalEstReturns = Math.max(0, goalResult.inflationAdjustedTarget - goalResult.totalSipOutlay);
    return {
      invested: goalResult.totalSipOutlay,
      returns: goalEstReturns,
      total: goalResult.inflationAdjustedTarget,
      series: goalResult.yearlySeries,
      whatsappMessage: `Hello Aniruddha Sir, I used the Goal Corpus Planner (${goalName}) on your website:\n• Today's Goal Cost: ${formatINRCompact(goalToday)}\n• Years to Goal: ${goalYears} Years (at ${goalInflation}% inflation)\n• Future Target Corpus: ${formatINRCompact(goalResult.inflationAdjustedTarget)}\n• Expected Return: ${goalReturn}% p.a.\n• Required Monthly SIP: ${formatINR(goalResult.requiredMonthlySIP)}\nPlease guide me on building a roadmap for this goal.`,
    };
  }, [
    activeTab,
    sipMonthly,
    sipRate,
    sipYears,
    sipResult,
    lumpPrincipal,
    lumpRate,
    lumpYears,
    lumpResult,
    goalName,
    goalToday,
    goalYears,
    goalReturn,
    goalInflation,
    goalResult,
  ]);

  const investedShare = Math.min(
    100,
    Math.max(0, (activeSummary.invested / Math.max(1, activeSummary.total)) * 100)
  );
  const returnsShare = Math.max(0, 100 - investedShare);

  const discussPlanUrl = `${ADVISOR_DATA.whatsappBaseHref}?text=${encodeURIComponent(
    activeSummary.whatsappMessage
  )}`;

  return (
    <div>
      <PageBanner
        eyebrow="Financial Planners"
        title="Interactive Wealth & Goal Calculators"
        description="Model SIP compounding, one-time lumpsum growth, or inflation-adjusted life goals with real-time Lakhs & Crores projections, then share your plan directly with Aniruddha Das."
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* Tab Switcher */}
          <div
            className="mb-8 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:inline-flex"
            role="tablist"
            aria-label="Financial Calculator Tabs"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
                    isActive
                      ? 'bg-navy text-gold-light shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
                  }`}
                >
                  <Icon size={17} className="shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
            {/* Left: Sliders & Controls */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'sip' && (
                  <motion.div
                    key="sip-controls"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
                        Systematic Investment Plan
                      </span>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                        SIP Wealth Calculator
                      </h2>
                    </div>

                    <WealthSlider
                      label="Monthly Investment"
                      value={sipMonthly}
                      min={500}
                      max={250000}
                      step={500}
                      onChange={setSipMonthly}
                      formatValue={(v) => formatINR(v)}
                    />
                    <WealthSlider
                      label="Expected Return Rate (p.a.)"
                      value={sipRate}
                      min={6}
                      max={18}
                      step={0.5}
                      onChange={setSipRate}
                      unitSuffix="% p.a."
                    />
                    <WealthSlider
                      label="Time Period (Years)"
                      value={sipYears}
                      min={1}
                      max={35}
                      step={1}
                      onChange={setSipYears}
                      unitSuffix=" Years"
                    />
                  </motion.div>
                )}

                {activeTab === 'lumpsum' && (
                  <motion.div
                    key="lumpsum-controls"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
                        One-Time Capital Deployment
                      </span>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                        Lumpsum Investment Calculator
                      </h2>
                    </div>

                    <WealthSlider
                      label="One-time Investment"
                      value={lumpPrincipal}
                      min={25000}
                      max={10000000}
                      step={25000}
                      onChange={setLumpPrincipal}
                      formatValue={(v) => formatINRCompact(v)}
                    />
                    <WealthSlider
                      label="Expected Return Rate (p.a.)"
                      value={lumpRate}
                      min={6}
                      max={18}
                      step={0.5}
                      onChange={setLumpRate}
                      unitSuffix="% p.a."
                    />
                    <WealthSlider
                      label="Duration (Years)"
                      value={lumpYears}
                      min={1}
                      max={30}
                      step={1}
                      onChange={setLumpYears}
                      unitSuffix=" Years"
                    />
                  </motion.div>
                )}

                {activeTab === 'goal' && (
                  <motion.div
                    key="goal-controls"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
                        Inflation-Adjusted Goal Planning
                      </span>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                        Goal Corpus Planner
                      </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {GOAL_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setGoalName(preset.label);
                            setGoalToday(preset.amount);
                            setGoalYears(preset.years);
                          }}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            goalName === preset.label
                              ? 'border-navy bg-navy text-gold-light'
                              : 'border-slate-300 bg-background-light text-slate-600 hover:border-navy hover:text-navy'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <WealthSlider
                      label="Target Amount (Today’s Value)"
                      value={goalToday}
                      min={500000}
                      max={50000000}
                      step={100000}
                      onChange={setGoalToday}
                      formatValue={(v) => formatINRCompact(v)}
                    />
                    <WealthSlider
                      label="Years to Goal"
                      value={goalYears}
                      min={2}
                      max={30}
                      step={1}
                      onChange={setGoalYears}
                      unitSuffix=" Years"
                    />
                    <WealthSlider
                      label="Expected Return Rate (p.a.)"
                      value={goalReturn}
                      min={6}
                      max={16}
                      step={0.5}
                      onChange={setGoalReturn}
                      unitSuffix="% p.a."
                    />
                    <WealthSlider
                      label="Assumed Annual Inflation"
                      value={goalInflation}
                      min={3}
                      max={10}
                      step={0.5}
                      onChange={setGoalInflation}
                      unitSuffix="% p.a."
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Discuss This Plan CTA */}
              <div className="mt-7 border-t border-slate-200 pt-5">
                <a
                  href={discussPlanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-5 py-3.5 text-sm font-semibold text-navy-deep shadow-[0_10px_24px_-10px_rgba(197,155,39,0.5)] transition-all hover:-translate-y-0.5 hover:from-gold-light hover:to-gold"
                >
                  <span>Discuss This Plan With Aniruddha Das</span>
                  <ExternalLink size={15} />
                </a>
                <p className="mt-2 text-center text-xs text-slate-500">
                  Opens WhatsApp pre-filled with your calculated investment figures.
                </p>
              </div>
            </div>

            {/* Right: KPIs, Donut + Breakdown Bar + Trajectory Chart */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {activeTab === 'sip' && (
                <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Total Invested</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-navy">
                      {formatINRCompact(sipResult.invested)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      {formatINR(sipResult.invested)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Estimated Returns</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold">
                      {formatINRCompact(sipResult.estimatedReturns)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      {formatINR(sipResult.estimatedReturns)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-gold bg-navy p-4 text-white">
                    <div className="text-xs font-semibold text-slate-200/75">Total Corpus</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold-light">
                      {formatINRCompact(sipResult.totalValue)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-200/70">
                      {formatINR(sipResult.totalValue)}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'lumpsum' && (
                <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Total Invested</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-navy">
                      {formatINRCompact(lumpResult.invested)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      {formatINR(lumpResult.invested)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Estimated Returns</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold">
                      {formatINRCompact(lumpResult.estimatedReturns)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      {formatINR(lumpResult.estimatedReturns)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-gold bg-navy p-4 text-white">
                    <div className="text-xs font-semibold text-slate-200/75">Total Corpus</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold-light">
                      {formatINRCompact(lumpResult.totalValue)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-200/70">
                      {formatINR(lumpResult.totalValue)}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'goal' && (
                <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-gold bg-navy p-4 text-white">
                    <div className="text-xs font-semibold text-slate-200/75">Required Monthly SIP</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold-light">
                      {formatINR(goalResult.requiredMonthlySIP)}
                    </div>
                    <div className="text-[0.72rem] text-slate-200/70">per month</div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Inflation-Adj. Target</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-navy">
                      {formatINRCompact(goalResult.inflationAdjustedTarget)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      In {goalYears} years ({goalInflation}% infl.)
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-background-light p-4">
                    <div className="text-xs font-semibold text-slate-500">Total SIP Outlay</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-gold">
                      {formatINRCompact(goalResult.totalSipOutlay)}
                    </div>
                    <div className="tabular-nums text-[0.72rem] text-slate-500">
                      Lumpsum today: {formatINRCompact(goalResult.requiredLumpsumToday)}
                    </div>
                  </div>
                </div>
              )}

              {/* Donut + Visual Breakdown Bar */}
              <div className="mb-6 flex flex-col gap-5 rounded-xl border border-slate-200 bg-background-light p-5">
                <CorpusDonutChart
                  invested={activeSummary.invested}
                  returns={activeSummary.returns}
                  totalLabel={activeTab === 'goal' ? 'Target Corpus' : 'Total Corpus'}
                  totalValue={activeSummary.total}
                />

                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-600">
                    <span>Principal Share ({investedShare.toFixed(0)}%)</span>
                    <span>Wealth Gain ({returnsShare.toFixed(0)}%)</span>
                  </div>
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      animate={{ width: `${investedShare}%` }}
                      transition={{ duration: 0.35 }}
                      className="h-full bg-navy"
                    />
                    <motion.div
                      animate={{ width: `${returnsShare}%` }}
                      transition={{ duration: 0.35 }}
                      className="h-full bg-gold"
                    />
                  </div>
                </div>
              </div>

              <WealthTrajectoryChart series={activeSummary.series} />

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Disclaimer: These calculators provide mathematical illustrations based on user-selected
                assumed rates of return and inflation. Actual mutual fund, PMS, or AIF performance
                fluctuates with market conditions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
