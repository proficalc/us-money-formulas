'use strict';
const m = typeof require === 'function' ? require('./index.js') : globalThis.usMoneyFormulas;
const log = typeof console !== 'undefined' ? console.log : print;
let fails = 0;
function eq(name, got, want, tol = 0.01) {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) fails++;
  log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + got.toFixed(2) + ' (want ' + want + ')');
}
// $75,000 single, no state income tax (e.g. Texas): 75000 - 7670 federal - 5737.50 FICA
eq('take-home $75k single', m.federalTakeHome(75000).takeHome, 61592.50);
eq('federal tax on $58,900 taxable', m.federalIncomeTax(58900), 7670);
eq('Social Security capped at wage base', m.ficaTax(300000).socialSecurity, 11439);
// US median home $360,600, 20% down, 7.23%, 30y, tax 0.94%, insurance $1,737/yr
const us = m.incomeNeededForHome({ price: 360600, ratePct: 7.23, propertyTaxPct: 0.94, insurancePerYear: 1737 });
eq('US monthly housing cost', us.monthly, 2391.25);
eq('US income needed', us.income, 102482.16);
log(fails ? fails + ' test(s) failed' : 'all tests passed');
if (fails && typeof process !== 'undefined') process.exit(1);
