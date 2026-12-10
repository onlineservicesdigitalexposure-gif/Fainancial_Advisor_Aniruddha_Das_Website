/**
 * Format INR currency in clean Indian numbering system (Lakhs / Crores / Full INR).
 */
export function formatINR(amount) {
  if (!Number.isFinite(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatINRCompact(amount) {
  if (!Number.isFinite(amount)) return '₹0';
  const abs = Math.abs(amount);
  if (abs >= 1e7) {
    return `₹${(amount / 1e7).toFixed(2)} Cr`;
  }
  if (abs >= 1e5) {
    return `₹${(amount / 1e5).toFixed(2)} L`;
  }
  return formatINR(amount);
}

/**
 * SIP calculation with optional annual step-up percentage.
 * Uses standard end-of-month / start-of-month mutual fund SIP annuity due convention:
 * FV = P * [((1 + r)^n - 1) / r] * (1 + r)
 */
export function calculateSIP({ monthlyAmount, annualRate, years, stepUpPercent = 0 }) {
  const months = Math.max(1, Math.round(years * 12));
  const monthlyRate = annualRate / 100 / 12;
  let balance = 0;
  let totalInvested = 0;
  let currentMonthly = monthlyAmount;
  const yearlySeries = [];

  for (let m = 1; m <= months; m++) {
    totalInvested += currentMonthly;
    balance = (balance + currentMonthly) * (1 + monthlyRate);

    if (m % 12 === 0) {
      yearlySeries.push({
        year: m / 12,
        invested: Math.round(totalInvested),
        totalValue: Math.round(balance),
        returns: Math.round(balance - totalInvested),
      });
      if (stepUpPercent > 0) {
        currentMonthly = currentMonthly * (1 + stepUpPercent / 100);
      }
    }
  }

  return {
    invested: Math.round(totalInvested),
    totalValue: Math.round(balance),
    estimatedReturns: Math.round(balance - totalInvested),
    yearlySeries,
  };
}

/**
 * Lumpsum compound growth estimator: FV = P * (1 + r)^t
 */
export function calculateLumpsum({ principal, annualRate, years }) {
  const r = annualRate / 100;
  const yearlySeries = [];

  for (let y = 1; y <= years; y++) {
    const val = principal * Math.pow(1 + r, y);
    yearlySeries.push({
      year: y,
      invested: Math.round(principal),
      totalValue: Math.round(val),
      returns: Math.round(val - principal),
    });
  }

  const finalValue = principal * Math.pow(1 + r, years);
  return {
    invested: Math.round(principal),
    totalValue: Math.round(finalValue),
    estimatedReturns: Math.round(finalValue - principal),
    yearlySeries,
  };
}

/**
 * Goal-based corpus planner: computes inflation-adjusted target corpus,
 * required monthly SIP, and equivalent lumpsum today.
 */
export function calculateGoalPlanner({
  targetAmountToday,
  years,
  annualReturnRate,
  inflationRate = 6,
  existingSavings = 0,
}) {
  const inf = inflationRate / 100;
  const rAnnual = annualReturnRate / 100;
  const rMonthly = rAnnual / 12;
  const months = Math.max(1, Math.round(years * 12));

  const inflationAdjustedTarget = targetAmountToday * Math.pow(1 + inf, years);
  const futureValueOfExisting = existingSavings * Math.pow(1 + rAnnual, years);
  const netCorpusNeeded = Math.max(0, inflationAdjustedTarget - futureValueOfExisting);

  let requiredMonthlySIP = 0;
  if (netCorpusNeeded > 0) {
    if (rMonthly === 0) {
      requiredMonthlySIP = netCorpusNeeded / months;
    } else {
      const factor = ((Math.pow(1 + rMonthly, months) - 1) / rMonthly) * (1 + rMonthly);
      requiredMonthlySIP = netCorpusNeeded / factor;
    }
  }

  const requiredLumpsumToday =
    netCorpusNeeded > 0 ? netCorpusNeeded / Math.pow(1 + rAnnual, years) : 0;

  // Build yearly progression using the required SIP + existing savings
  const yearlySeries = [];
  let balance = existingSavings;
  let totalInvested = existingSavings;

  for (let m = 1; m <= months; m++) {
    totalInvested += requiredMonthlySIP;
    balance = (balance + requiredMonthlySIP) * (1 + rMonthly);

    if (m % 12 === 0) {
      yearlySeries.push({
        year: m / 12,
        invested: Math.round(totalInvested),
        totalValue: Math.round(balance),
        returns: Math.round(balance - totalInvested),
      });
    }
  }

  return {
    targetToday: Math.round(targetAmountToday),
    inflationAdjustedTarget: Math.round(inflationAdjustedTarget),
    futureValueOfExisting: Math.round(futureValueOfExisting),
    netCorpusNeeded: Math.round(netCorpusNeeded),
    requiredMonthlySIP: Math.round(requiredMonthlySIP),
    requiredLumpsumToday: Math.round(requiredLumpsumToday),
    totalSipOutlay: Math.round(requiredMonthlySIP * months + existingSavings),
    yearlySeries,
  };
}
