'use strict';
/**
 * us-money-formulas: small, dependency-free US personal-finance formulas.
 * Figures: tax year 2026 (IRS Rev. Proc. 2025-32 as amended by the One Big Beautiful Bill Act),
 * Social Security wage base $184,500 (SSA). Estimates, not tax advice.
 * Live calculators built on the same math: https://proficalc.com/
 */

const TAX_YEAR = 2026;
const STANDARD_DEDUCTION = { single: 16100, mfj: 32200, hoh: 24150, mfs: 16100 };
const BRACKET_TOPS = {
  single: [12400, 50400, 105700, 201775, 256225, 640600],
  mfj: [24800, 100800, 211400, 403550, 512450, 768700],
  hoh: [17700, 67450, 105700, 201750, 256200, 640600],
  mfs: [12400, 50400, 105700, 201775, 256225, 384350],
};
const RATES = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
const SS_WAGE_BASE = 184500;
const ADDL_MEDICARE_THRESHOLD = { single: 200000, hoh: 200000, mfj: 250000, mfs: 125000 };

/** Monthly principal + interest on a fixed-rate loan. rate in percent (e.g. 7.23). */
function monthlyPayment(loan, ratePct, years) {
  const n = years * 12, i = ratePct / 1200;
  if (loan <= 0) return 0;
  return i === 0 ? loan / n : (loan * i) / (1 - Math.pow(1 + i, -n));
}

/**
 * Gross yearly income needed so that the monthly housing cost (principal, interest,
 * property tax, insurance) is at most `maxRatio` of gross monthly income.
 */
function incomeNeededForHome({ price, downPct = 20, ratePct, years = 30, propertyTaxPct = 0, insurancePerYear = 0, maxRatio = 0.28 }) {
  const loan = price * (1 - downPct / 100);
  const monthly = monthlyPayment(loan, ratePct, years) + (price * propertyTaxPct) / 1200 + insurancePerYear / 12;
  return { monthly, income: (monthly * 12) / maxRatio };
}

/** Federal income tax on taxable income for a filing status ('single' | 'mfj' | 'hoh' | 'mfs'). */
function federalIncomeTax(taxableIncome, status = 'single') {
  const tops = BRACKET_TOPS[status];
  if (!tops) throw new Error('unknown filing status: ' + status);
  let tax = 0, lower = 0;
  for (let k = 0; k < RATES.length; k++) {
    const upper = k < tops.length ? tops[k] : Infinity;
    if (taxableIncome > lower) tax += (Math.min(taxableIncome, upper) - lower) * RATES[k];
    lower = upper;
  }
  return tax;
}

/** Employee Social Security + Medicare (incl. 0.9% Additional Medicare Tax) on yearly wages. */
function ficaTax(wages, status = 'single') {
  const ss = Math.min(wages, SS_WAGE_BASE) * 0.062;
  const medicare = wages * 0.0145 + Math.max(wages - ADDL_MEDICARE_THRESHOLD[status], 0) * 0.009;
  return { socialSecurity: ss, medicare, total: ss + medicare };
}

/**
 * Yearly take-home pay after federal income tax and FICA only (no state/local tax,
 * standard deduction, no pre-tax deductions). For state taxes see https://proficalc.com/state-paycheck-calculators/
 */
function federalTakeHome(salary, status = 'single') {
  const taxable = Math.max(salary - STANDARD_DEDUCTION[status], 0);
  const fed = federalIncomeTax(taxable, status);
  const fica = ficaTax(salary, status);
  return { federalIncomeTax: fed, fica: fica.total, takeHome: salary - fed - fica.total };
}

const api = { TAX_YEAR, STANDARD_DEDUCTION, BRACKET_TOPS, RATES, SS_WAGE_BASE, monthlyPayment, incomeNeededForHome, federalIncomeTax, ficaTax, federalTakeHome };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else if (typeof globalThis !== 'undefined') globalThis.usMoneyFormulas = api;
