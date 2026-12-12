# us-money-formulas

Small, dependency-free JavaScript formulas for US personal finance, with **2026 tax figures**:

- mortgage monthly payment (fixed rate)
- income needed to afford a home (28% rule, with property tax and insurance)
- federal income tax by filing status (2026 brackets, standard deduction)
- Social Security and Medicare (FICA), including the 0.9% Additional Medicare Tax
- federal take-home pay (federal tax + FICA)

Works in Node and in the browser. No dependencies, one file.

## Install

```bash
npm install us-money-formulas
```

Or copy `index.js` into your project.

## Use

```js
const m = require('us-money-formulas');

m.monthlyPayment(288480, 7.23, 30);           // 1964.03
m.federalIncomeTax(58900, 'single');          // 7670
m.federalTakeHome(75000).takeHome;            // 61592.50 (no state income tax)
m.incomeNeededForHome({ price: 360600, ratePct: 7.23, propertyTaxPct: 0.94, insurancePerYear: 1737 }).income; // 102482.16
```

## Figures and sources

| Item | 2026 value | Source |
|---|---|---|
| Standard deduction | $16,100 single, $32,200 married filing jointly, $24,150 head of household | IRS Rev. Proc. 2025-32 / One Big Beautiful Bill Act |
| Brackets | 10% to 37% (see `BRACKET_TOPS`) | IRS Rev. Proc. 2025-32 |
| Social Security wage base | $184,500 | SSA |
| Medicare | 1.45% + 0.9% above $200k single / $250k joint | IRS |

Estimates only, not tax or financial advice. State and local taxes are not included here; for every state's
take-home pay see the [state paycheck calculators](https://proficalc.com/state-paycheck-calculators/).

## Data sets

- [Income needed to buy a home by US state 2026](https://www.kaggle.com/datasets/mohammadrafiqq/income-needed-to-buy-a-home-by-us-state-2026)
- [Take-home pay by US state 2026](https://www.kaggle.com/datasets/mohammadrafiqq/take-home-pay-by-us-state-2026-4-salaries)

## Tests

```bash
npm test
```

## About

Made by Mohammad Rafiq, who builds [ProfiCalc](https://proficalc.com), free calculators for pay, tax and mortgages.
Interactive versions of these formulas: [mortgage calculator](https://proficalc.com/mortgage-calculator/),
[US paycheck calculator](https://proficalc.com/us-paycheck-calculator/),
[federal income tax calculator](https://proficalc.com/federal-income-tax-calculator/).

MIT licence.
