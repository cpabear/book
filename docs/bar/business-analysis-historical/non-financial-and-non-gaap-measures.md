---
uid: bar-non-financial-and-non-gaap-measures
---

# Non-Financial and Non-GAAP Measures of Performance

GAAP statements give a standardized view of an entity's results, but they do not capture everything that matters. Depreciation choices change reported income without changing cash. A one-time restructuring charge can make one year look worse than the next. And many of a company's real strengths, such as its brand, its people, and the quality of its processes, never appear on the balance sheet at all.

Two kinds of measures fill those gaps. **Non-GAAP financial measures** adjust GAAP numbers to show recurring operating performance or cash generation. **Non-financial measures** track customers, employees, and operations directly. The BAR section (Area I, Group A, Topic 2 of the blueprint) expects you to identify and interpret both, assemble them into a balanced scorecard, use them for benchmarking, and know their limits. This chapter covers non-GAAP measures and the SEC rules that govern them first, then non-financial measures, the balanced scorecard, benchmarking, and finally the limitations of non-GAAP measures.

```mermaid
graph LR
    A["Entity Performance"] --> B["GAAP Measures"]
    A --> C["Non-GAAP Measures"]
    A --> D["Non-Financial Measures"]
    B --> E["Net income,<br/>EPS, revenue"]
    C --> F["EBITDA, free cash flow,<br/>adjusted net income"]
    D --> G["Customer retention,<br/>employee turnover,<br/>defect rate"]
```

---

## Non-GAAP Financial Measures {/* #non-gaap-financial-measures */}

A non-GAAP measure starts from a GAAP amount and adds or removes items to highlight what management considers recurring performance or cash-generating ability. These are the measures you are most likely to see:

| Measure | Starting Point | Key Adjustments |
|---|---|---|
| EBITDA | Net income | Add back interest, taxes, depreciation, and amortization |
| Adjusted EBITDA | EBITDA | Add or remove items management considers unrepresentative (for example, restructuring charges, stock-based compensation) |
| Free Cash Flow (FCF) | Cash flow from operations | Subtract capital expenditures |
| Core Earnings | Net income | Remove non-recurring gains and losses |
| Adjusted Net Income | Net income | Remove non-recurring items, net of tax |
| Same-Store Sales | Revenue | Count only locations open in both periods |

### EBITDA {/* #ebitda */}

EBITDA (earnings before interest, taxes, depreciation, and amortization) removes the effects of financing decisions (interest), tax jurisdictions (taxes), and noncash cost allocations (depreciation and amortization). The result is a rough measure of operating earning power that is easier to compare across companies with different capital structures.

$$
\text{EBITDA} = \text{Net Income} + \text{Interest Expense} + \text{Income Tax Expense} + \text{Depreciation} + \text{Amortization}
$$

**Example: Bear Co.**

| Item | Amount |
|---|--:|
| Net Income | \$240,000 |
| Interest Expense | \$30,000 |
| Income Tax Expense | \$60,000 |
| Depreciation | \$45,000 |
| Amortization | \$15,000 |
| **EBITDA** | **\$390,000** |

:::tip[Exam Tip]

EBITDA is **not** a GAAP measure and is **not** a substitute for operating cash flow. It ignores changes in working capital, capital expenditures, and debt repayments. When a question gives you EBITDA, trace it back to the nearest GAAP measure.

:::

<MultipleChoice>

Bear Co. reported net income of \$240,000 and EBITDA of \$390,000 for Year 2. A lender reviewing Bear's results treats EBITDA as a measure of the cash that Bear's operations generate. Which of the following reduces Bear's cash flow from operating activities but does not reduce its EBITDA?

- [o] An increase in accounts receivable
  > Sales on account raise net income and EBITDA before the cash is collected. Under the indirect method, the increase in receivables is subtracted in operating activities, but EBITDA ignores changes in working capital.
- A cash purchase of factory equipment
  > A capital expenditure is an investing cash outflow, so it does not reduce operating cash flow, and it is not an expense, so it does not reduce EBITDA either. It does reduce free cash flow.
- A cash payment for advertising
  > Advertising is an operating expense, so it reduces EBITDA as well as operating cash flow.
- A repayment of bank loan principal
  > Repaying principal is a financing cash outflow, and principal is not an expense, so it reduces neither operating cash flow nor EBITDA.

EBITDA is built from the income statement, so it moves only with revenues and with expenses other than interest, taxes, depreciation, and amortization. Operating cash flow also moves with working capital. When receivables rise, Bear has recognized revenue, and so EBITDA, that it has not yet collected, so operating cash flow falls short of what earnings suggest. That is one reason EBITDA is not a substitute for operating cash flow. Equipment purchases and loan repayments reduce cash too, but in investing and financing activities, not in operating activities.

</MultipleChoice>

### Adjusted EBITDA {/* #adjusted-ebitda */}

Management often goes a step further and presents "Adjusted EBITDA," which also removes items it considers unrepresentative of ongoing operations, such as restructuring charges, stock-based compensation, or acquisition costs.

**Example: Bear Co.**

| Item | Amount |
|---|--:|
| EBITDA | \$390,000 |
| Add: Restructuring charges | \$50,000 |
| Add: Stock-based compensation | \$25,000 |
| **Adjusted EBITDA** | **\$465,000** |

The catch is that management chooses what to exclude. An analyst should read the reconciliation and ask whether each excluded item is truly unusual or is an ongoing cost relabeled as a one-time event. Stock-based compensation, for example, recurs every year and is a real cost of paying employees.

The definition matters for judging risk as well as performance. Lenders often write covenants in terms of **debt-to-EBITDA** (leverage) and **EBITDA-to-interest** (coverage). If Bear Co. has \$1,170,000 of debt, its leverage is \$1,170,000 ÷ \$390,000 = 3.0x on EBITDA but only about 2.5x (\$1,170,000 ÷ \$465,000) on Adjusted EBITDA, and its interest coverage is \$390,000 ÷ \$30,000 = 13.0x. Before deciding how close a company is to a covenant limit, check which definition the loan agreement uses.

<MultipleChoice>

Grizzly Industries' loan agreement limits its ratio of total debt to EBITDA to 3.25. The agreement defines EBITDA as net income plus interest, income taxes, depreciation, and amortization, with no other adjustments. For Year 2, Grizzly reported the following (net income is after all of the expenses listed):

| Item | Amount |
|---|---:|
| Net income | \$500,000 |
| Interest expense | 80,000 |
| Income tax expense | 160,000 |
| Depreciation | 120,000 |
| Amortization | 40,000 |
| Restructuring charges | 60,000 |
| Stock-based compensation | 40,000 |
| Total debt, December 31, Year 2 | 2,700,000 |

What is Grizzly's ratio of total debt to EBITDA under the loan agreement?

- 2.70x
  > This divides by Adjusted EBITDA of \$1,000,000, which also adds back the restructuring charges and stock-based compensation. The loan agreement allows no adjustments beyond interest, taxes, depreciation, and amortization.
- [o] 3.00x
  > EBITDA is \$500,000 + \$80,000 + \$160,000 + \$120,000 + \$40,000 = \$900,000, and \$2,700,000 ÷ \$900,000 = 3.00x, inside the 3.25 limit.
- 3.65x
  > This divides by EBIT of \$740,000. It adds back interest and taxes but not depreciation and amortization, the "DA" in EBITDA.
- 5.40x
  > This divides debt by net income of \$500,000. EBITDA adds interest, taxes, depreciation, and amortization back to net income.

EBITDA starts from net income and adds back interest, income taxes, depreciation, and amortization, which gives \$900,000. Debt of \$2,700,000 is 3.00 times that, so Grizzly meets the covenant with a little room. Management might also present Adjusted EBITDA of \$1,000,000, which excludes the restructuring charges and stock-based compensation, but a covenant is measured on the loan agreement's definition. On the adjusted figure the ratio would look like 2.70x and overstate how much room Grizzly has.

</MultipleChoice>

### Free Cash Flow (FCF) {/* #free-cash-flow-fcf */}

Free cash flow is the cash left for debt and equity holders after the entity has paid for the capital spending needed to maintain or expand its asset base.

$$
\text{FCF} = \text{Cash Flow from Operations} - \text{Capital Expenditures}
$$

**Example: Polar Inc.**

| Item | Amount |
|---|--:|
| Cash Flow from Operations | \$520,000 |
| Capital Expenditures | (\$180,000) |
| **Free Cash Flow** | **\$340,000** |

FCF is a common input to discounted cash flow valuation and to judging whether a dividend can be sustained.

<MultipleChoice>

Kodiak Partners defines free cash flow as cash flow from operations less capital expenditures. For Year 2, it reported the following:

| Item | Amount |
|---|---:|
| Net income | \$410,000 |
| Cash flow from operations | 560,000 |
| Capital expenditures | 210,000 |
| Distributions to partners | 120,000 |
| Repayment of long-term debt | 90,000 |

What free cash flow should Kodiak report for Year 2?

- \$200,000
  > This subtracts capital expenditures from net income. Free cash flow starts from cash flow from operations, which adjusts net income for noncash items and changes in working capital.
- \$230,000
  > This also subtracts the distributions to partners. Distributions are paid out of free cash flow; they are not deducted in computing it.
- \$260,000
  > This also subtracts the debt repayment. Free cash flow is the cash available to lenders and owners, so payments to them come out of it rather than reduce it.
- [o] \$350,000
  > Cash flow from operations of \$560,000 less capital expenditures of \$210,000 leaves \$350,000.

Under Kodiak's definition, free cash flow is \$560,000 - \$210,000 = \$350,000, the cash left after the capital spending needed to maintain and expand the business. It is the cash available to repay debt and to pay the owners, so the \$90,000 debt repayment and the \$120,000 of distributions are uses of it, leaving \$140,000. Comparing free cash flow with distributions is how an analyst judges whether the payouts can be sustained.

</MultipleChoice>

### Core Earnings and Adjusted Net Income {/* #core-earnings-and-adjusted-net-income */}

Both measures try to show sustainable earning power. **Core earnings** remove gains and losses that are not expected to recur, such as gains on asset sales, impairment charges, and litigation settlements. **Adjusted net income** removes similar items on an **after-tax** basis, so the result is still a bottom-line figure.

**Example: Kodiak Partners**

| Item | Amount |
|---|--:|
| GAAP Net Income | \$180,000 |
| Less: Gain on sale of subsidiary (after tax) | (\$45,000) |
| Add: Restructuring charge (after tax) | \$20,000 |
| **Adjusted Net Income** | **\$155,000** |

<MultipleChoice>

Panda Industries reported net income of \$600,000 for Year 2, after income tax at 25%. Its pretax income included an \$80,000 gain on the sale of a warehouse, a \$120,000 impairment charge on a plant it closed, and \$50,000 of stock-based compensation expense, which Panda incurs every year. Panda defines adjusted net income as net income excluding nonrecurring gains and losses, net of tax. What adjusted net income should Panda report for Year 2?

- \$570,000
  > This adds back the gain and subtracts the impairment charge, the reverse of the adjustments. A nonrecurring gain is removed from income, and a nonrecurring loss is added back.
- [o] \$630,000
  > The after-tax gain of \$60,000 (\$80,000 × 75%) comes out and the after-tax impairment of \$90,000 (\$120,000 × 75%) goes back in: \$600,000 - \$60,000 + \$90,000.
- \$640,000
  > This makes the adjustments at their pretax amounts. Net income is after tax, so each adjustment is made net of the 25% tax effect.
- \$667,500
  > This also adds back \$37,500 of stock-based compensation net of tax. Panda incurs that expense every year, so it is not a nonrecurring item under its own definition.

Adjusted net income starts from net income and removes the nonrecurring items at their after-tax amounts. The gain on the warehouse raised net income by \$80,000 × (1 - 25%) = \$60,000, so it is subtracted, and the impairment lowered net income by \$120,000 × 75% = \$90,000, so it is added back: \$600,000 - \$60,000 + \$90,000 = \$630,000. Stock-based compensation recurs every year and is a real cost of paying employees, so it stays in.

</MultipleChoice>

### Same-Store Sales (Comparable-Store Sales) {/* #same-store-sales-comparable-store-sales */}

Retailers and restaurant chains grow in two ways: by selling more at existing locations and by opening new ones. Same-store sales measure only the first. The calculation includes only locations open during **both** the current and prior periods, which isolates organic growth.

$$
\text{Same-Store Sales Growth} = \frac{\text{Current Comparable Revenue} - \text{Prior Comparable Revenue}}{\text{Prior Comparable Revenue}} \times 100
$$

For example, Polar Inc.'s total sales rose from \$10.0 million to \$12.0 million, a 20% increase. But \$1.5 million came from stores opened this year. The stores open in both years sold \$10.5 million, up from \$10.0 million, so same-store sales grew only 5%. Most of the growth came from expansion, not from selling more at existing stores.

Each company defines which stores are comparable, and the definition matters as much as the arithmetic. A common definition counts a store only once it has been open for all of both periods, and drops a store from both periods once it closes, so that the two periods compare exactly the same set of stores. A store that opened during the prior year, or closed during the current one, would otherwise inflate or depress the growth rate.

Strictly, same-store sales is not a non-GAAP financial measure under the SEC's definition when the underlying sales are measured under GAAP. That definition leaves out measures calculated only from GAAP amounts and operating data, such as same-store sales and sales per square foot, so the SEC treats them as operating metrics or key performance indicators. Analysts use them alongside the non-GAAP measures above.

<MultipleChoice>

Polar Inc. counts a store in same-store sales only if it was open for all of both years being compared. Its sales, in millions of dollars, were:

| Stores | Year 1 | Year 2 |
|---|---:|---:|
| 40 stores open throughout both years | \$20.0 | \$21.0 |
| Store opened March 1, Year 2 | 0.0 | 1.2 |
| Store closed June 30, Year 2 | 1.0 | 0.4 |
| **Total** | **21.0** | **22.6** |

What was Polar's same-store sales growth for Year 2?

- 1.9%
  > This keeps the closed store in both years. It was open for only half of Year 2, so its falling sales reflect the closing, not demand at comparable stores.
- 4.8%
  > This divides the \$1.0 million increase by Year 2 sales of \$21.0 million. Growth is measured against the prior period, \$20.0 million.
- [o] 5.0%
  > Only the 40 stores open throughout both years count: (\$21.0 million - \$20.0 million) ÷ \$20.0 million = 5.0%.
- 7.6%
  > This is total sales growth, (\$22.6 million - \$21.0 million) ÷ \$21.0 million. It mixes in the new store and the closed one, which same-store sales are designed to leave out.

Same-store sales compare the same set of stores in both periods. Under Polar's definition, the store opened in March of Year 2 and the store closed in June of Year 2 are both excluded, leaving the 40 stores open throughout: \$20.0 million in Year 1 and \$21.0 million in Year 2, growth of 5.0%. Total sales grew 7.6%, so part of the headline growth came from the new store rather than from selling more at existing ones.

</MultipleChoice>

### SEC Rules on Non-GAAP Measures {/* #sec-rules-on-non-gaap-measures */}

The SEC does not prohibit non-GAAP measures. It requires transparency, so that investors can see the adjustments and judge them. **Regulation G** applies whenever a public company discloses a non-GAAP measure publicly. **Item 10(e) of Regulation S-K** adds requirements for measures that appear in SEC filings.

| Requirement | Description |
|---|---|
| **Reconciliation** | Present the most directly comparable GAAP measure and a quantitative reconciliation to it (Regulation G and Item 10(e)). |
| **Equal or greater prominence** | In a filing, the GAAP measure must be presented with equal or greater prominence than the non-GAAP measure. |
| **Purpose** | In a filing, explain why management believes the measure is useful to investors. |
| **Prohibited adjustments** | In a filing, a liquidity measure may not exclude charges that required or will require cash settlement (EBIT and EBITDA are excepted), and a performance measure may not remove an item described as non-recurring, infrequent, or unusual if a similar item is reasonably likely to recur within two years or occurred within the prior two years. |
| **Placement and labels** | Non-GAAP measures may not appear on the face of the financial statements or in the notes, and may not use titles confusingly similar to GAAP measures. |
| **Not misleading** | Under both rules, a non-GAAP measure may not be misleading. The SEC staff's view is that excluding normal, recurring, cash operating expenses needed to run the business can make a performance measure misleading, even though no rule names that adjustment. |
| **Per-share amounts and EBITDA** | A liquidity measure, such as free cash flow, may not be presented per share. A measure called EBIT or EBITDA must be calculated exactly as the acronym says, starting from net income; any other adjustment needs a different title, such as "Adjusted EBITDA." |

Earnings releases furnished to the SEC on Form 8-K (Item 2.02) are not filed, but they must still meet the reconciliation, prominence, and purpose requirements. The staff positions in the last two rows come from the SEC staff's Compliance and Disclosure Interpretations (C&DIs) on non-GAAP measures, last revised in December 2022. For the exam, Item 10(e) of Regulation S-K is the rule to know, because Regulation S-K is one of the SEC references listed in the BAR blueprint.

<MultipleChoice>

Grizzly Industries, a public company, plans to present non-GAAP measures in the MD&A section of its annual report on Form 10-K. For each measure, it will present the most directly comparable GAAP measure, a reconciliation to it, and a statement of why the measure is useful to investors. Which of the following presentations is permitted?

- [o] Adjusted EBITDA, presented after net income
  > A measure with a different title from EBITDA may carry other adjustments, and placing it after net income gives the GAAP measure greater prominence. With the reconciliation and statement of purpose, it meets Item 10(e).
- Free cash flow per share, presented after operating cash flow
  > Free cash flow is a liquidity measure, and liquidity measures may not be presented per share, whatever their placement or reconciliation.
- A measure titled EBITDA that also excludes restructuring charges
  > A measure called EBITDA must be calculated exactly as the acronym says. One with further adjustments needs a different title, such as Adjusted EBITDA.
- Adjusted net income, presented in the notes to the financial statements
  > Non-GAAP measures may not appear on the face of the financial statements or in the notes. They belong in MD&A, earnings releases, and similar disclosures outside the statements.

Item 10(e) of Regulation S-K does not ban non-GAAP measures in filings; it sets conditions. Each measure needs the comparable GAAP measure with equal or greater prominence, a reconciliation, and a statement of purpose, and some presentations are prohibited outright: non-GAAP measures in the financial statements or notes, liquidity measures per share, and measures called EBIT or EBITDA that are calculated any other way. Adjusted EBITDA, clearly titled and shown after net income, fits within those rules.

</MultipleChoice>

<MultipleChoice>

Panda Industries, a public company, recorded restructuring charges in Year 1 and again in Year 3. In the MD&A section of its Year 3 annual report on Form 10-K, Panda plans to present adjusted operating income, which excludes the Year 3 restructuring charge, with a reconciliation to GAAP operating income and a statement of why the measure is useful to investors. Under Item 10(e) of Regulation S-K, which of the following is permitted?

- [o] Excluding the charge without calling it non-recurring
  > Item 10(e) restricts how such a charge is described, not whether it may be adjusted. Panda may exclude the charge as long as it does not call it non-recurring, infrequent, or unusual and the measure is not otherwise misleading.
- Excluding the charge and calling it non-recurring
  > A similar charge occurred in Year 1, within the two years before Year 3, so Panda may not describe the Year 3 charge as non-recurring, infrequent, or unusual.
- Showing the adjusted measure ahead of GAAP operating income
  > In a filing, the GAAP measure must be presented with equal or greater prominence than the non-GAAP measure, so the adjusted measure may not lead.
- Showing the adjusted measure on the face of the income statement
  > Non-GAAP measures may not appear on the face of the financial statements or in the notes. They belong in MD&A and similar disclosures.

Item 10(e) lets Panda present adjusted operating income in MD&A if GAAP operating income has equal or greater prominence, the two are reconciled, and Panda explains why the measure is useful. Excluding a restructuring charge is an adjustment Panda may make. But because a similar charge occurred within the prior two years, Panda may not describe the Year 3 charge as non-recurring, infrequent, or unusual. The rule limits the label, not the adjustment.

</MultipleChoice>

---

## Non-Financial Measures of Performance {/* #non-financial-measures-of-performance */}

Non-financial measures track the customers, employees, and operations that produce financial results. Many are **leading indicators**: a falling retention rate or rising employee turnover usually shows up first in these measures and only later in lower revenue and higher hiring costs.

### Common Non-Financial Measures {/* #common-non-financial-measures */}

| Category | Measure | Formula or Description |
|---|---|---|
| **Customer** | Customer Retention Rate | $((\text{End Customers} - \text{New Customers}) \div \text{Start Customers}) \times 100$ |
| **Customer** | Net Promoter Score (NPS) | % Promoters - % Detractors (from a 0-10 "would you recommend us" survey) |
| **Employee** | Employee Turnover Rate | $\text{Separations} \div \text{Average Headcount} \times 100$ |
| **Productivity** | Labor Productivity Rate | $\text{Output (units or revenue)} \div \text{Labor Hours}$ |
| **Service** | Ticket Response Time | Average time from a customer inquiry to the first response |
| **Quality** | Defect Rate | $\text{Defective Units} \div \text{Total Units Produced} \times 100$ |

<MultipleChoice>

Cub Entertainment asked 800 customers how likely they were, on a scale of 0 to 10, to recommend its streaming service. It counts scores of 9 or 10 as promoters, 7 or 8 as passives, and 0 to 6 as detractors. Of the 800 customers, 360 were promoters, 240 were passives, and 200 were detractors. Cub's customer retention rate for the year was 90%. What is Cub's net promoter score?

- -10
  > This treats the 240 passives as detractors, giving 45% - 55%. Passives count in the total but in neither group.
- [o] 20
  > Promoters are 360 ÷ 800 = 45% of respondents and detractors are 200 ÷ 800 = 25%, so the score is 45 - 25 = 20.
- 45
  > This is the percentage of promoters alone. The score subtracts the percentage of detractors.
- 50
  > This counts the passives as promoters, giving 75% - 25%. Only scores of 9 or 10 are promoters.

Net promoter score is the percentage of promoters less the percentage of detractors, with all respondents as the base. Promoters are 45% and detractors 25%, so the score is 20. Passives are part of the base but neither add to nor subtract from the score. The score is reported as a number from -100 to 100, not a percentage. The retention rate is a separate customer measure and is not used.

</MultipleChoice>

### Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

Grizzly Industries tracks the following metrics for the first quarter:

| Metric | Value |
|---|--:|
| Customers at start of Q1 | 2,000 |
| New customers acquired in Q1 | 350 |
| Customers at end of Q1 | 2,150 |
| Employee separations in Q1 | 18 |
| Average headcount in Q1 | 200 |
| Units produced in Q1 | 50,000 |
| Labor hours in Q1 | 25,000 |
| Defective units in Q1 | 750 |

The retention rate excludes new customers, because they were not there to retain:

$$
\text{Retention Rate} = \frac{2{,}150 - 350}{2{,}000} \times 100 = \frac{1{,}800}{2{,}000} \times 100 = 90\%
$$

$$
\text{Turnover Rate} = \frac{18}{200} \times 100 = 9\% \text{ for the quarter}
$$

$$
\text{Labor Productivity} = \frac{50{,}000}{25{,}000} = 2.0 \text{ units per labor hour}
$$

$$
\text{Defect Rate} = \frac{750}{50{,}000} \times 100 = 1.5\%
$$

Note that 9% turnover in one quarter would be roughly 36% for a full year, which would be high for most industries.

<MultipleChoice>

Sloth Security had 4,000 subscribers at the start of Year 2. During the year it signed 900 new subscribers, and it ended the year with 4,300. Its net promoter score rose from 32 to 41 over the same period. What was Sloth Security's customer retention rate for Year 2?

- 15.0%
  > This is the share of starting subscribers lost (600 ÷ 4,000), the churn rate. The retention rate is its complement.
- 79.1%
  > This divides the 3,400 retained subscribers by the 4,300 at year-end. Retention measures how many of the customers at the start of the period stayed, so the base is the 4,000 starting subscribers.
- [o] 85.0%
  > Of the 4,300 subscribers at year-end, 900 were new, so 3,400 of the 4,000 starting subscribers stayed: 3,400 ÷ 4,000 = 85%.
- 107.5%
  > This divides ending subscribers by starting subscribers. That measures growth in the subscriber base, and it counts the 900 new subscribers as if they had been retained.

The retention rate is (ending customers - new customers) ÷ starting customers = (4,300 - 900) ÷ 4,000 = 85%. Put the other way, Sloth lost 600 subscribers (4,000 + 900 - 4,300), a churn rate of 15%. New subscribers are left out because they were not there at the start to be retained. The net promoter score is a separate customer measure and does not enter the calculation.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s distribution center had 180 employees on January 1, Year 2, and 220 on December 31, Year 2. During the year, 30 employees left and 70 were hired. Polar measures turnover against average headcount. What was the distribution center's employee turnover rate for Year 2?

- 13.6%
  > This divides by ending headcount of 220. Turnover is measured against average headcount for the period.
- [o] 15.0%
  > Average headcount is (180 + 220) ÷ 2 = 200, and 30 separations ÷ 200 = 15.0%.
- 16.7%
  > This divides by starting headcount of 180 rather than average headcount.
- 35.0%
  > This divides the 70 hires by average headcount. Turnover counts the employees who left, not those hired.

The employee turnover rate is separations ÷ average headcount. Average headcount is (180 + 220) ÷ 2 = 200, so turnover is 30 ÷ 200 = 15.0%. The 70 hires do not enter the formula, though they explain the change in headcount: 180 + 70 - 30 = 220. A growing workforce can hide high turnover, which is why the rate counts separations rather than the net change.

</MultipleChoice>

---

## The Balanced Scorecard {/* #the-balanced-scorecard */}

The **balanced scorecard**, developed by Robert Kaplan and David Norton, translates strategy into objectives and measures from **four perspectives**. Its purpose is balance: it keeps management from watching financial results while ignoring the customer, process, and people drivers that produce them.

| Perspective | Key Question | Example Objectives | Example Measures |
|---|---|---|---|
| **Financial** | How do we look to shareholders? | Increase profitability; use capital efficiently | ROE, EBITDA margin, FCF growth, economic value added |
| **Customer** | How do customers see us? | Improve satisfaction; grow market share | NPS, retention rate, on-time delivery % |
| **Internal Process** | What must we excel at? | Reduce defects; shorten cycle times | Defect rate, order fulfillment time, process cost |
| **Learning and Growth** | Can we keep improving and creating value? | Develop talent; foster innovation | Training hours per employee, turnover rate, patents filed |

### Balanced Scorecard Example: Cub Entertainment {/* #balanced-scorecard-example-cub-entertainment */}

Cub Entertainment set the following targets for the year:

| Perspective | Objective | Measure | Target | Actual | Status |
|---|---|---|---|---|---|
| Financial | Grow revenue | Revenue growth % | 12% | 14% | Met |
| Financial | Improve cash generation | Free cash flow | \$2.0M | \$1.8M | Missed |
| Customer | Raise loyalty | Customer retention rate | 92% | 90% | Missed |
| Customer | Improve responsiveness | Avg. ticket response time | Under 4 hrs | 3.5 hrs | Met |
| Internal Process | Reduce errors | Defect rate | Under 1.0% | 0.8% | Met |
| Learning and Growth | Develop employees | Training hours per employee | 40 hrs | 35 hrs | Missed |

Cub Entertainment **beat** its revenue target, but the scorecard shows weaknesses behind the headline: free cash flow fell short, retention was below target, and training was cut. Looking only at revenue, management would have missed all three.

:::tip[Exam Tip]

When a question presents a balanced scorecard, look for **conflicting signals** across perspectives. A favorite exam point is that strong financial results can hide weakening customer, process, or learning measures.

:::

<MultipleChoice>

Panda Industries' balanced scorecard for Year 2 showed the following results:

| Perspective | Measure | Target | Actual |
|---|---|---|---|
| Financial | Operating income growth | 8% | 12% |
| Customer | Customer retention rate | 90% | 84% |
| Internal process | Defect rate | Under 1.5% | 2.4% |
| Learning and growth | Training hours per employee | 30 hrs | 18 hrs |

Which of the following is the best conclusion from Panda's scorecard?

- Panda is performing well, since it beat its financial target
  > This judges Panda on the financial perspective alone, which is what the balanced scorecard exists to prevent. Panda missed its targets in the other three perspectives.
- The measures conflict, so the scorecard cannot be relied on
  > Conflicting signals across perspectives are what the scorecard is designed to reveal. They are the information it provides, not a flaw in it.
- [o] Strong income may be masking problems that will hurt later
  > Customer, process, and learning measures are leading indicators. Lower retention, more defects, and less training tend to show up in financial results in later periods.
- Cutting training raised income and should continue next year
  > Less training may have helped this year's income, but training sits at the start of the cause-and-effect chain. It can lead to more defects and lower retention, which hurt future income.

Panda beat its financial target but missed every other one: retention fell short, defects ran well above target, and training hours were cut to 60% of the target. In the scorecard's cause-and-effect chain, learning and growth drives internal processes, which drive customer results, which drive financial results. Because the non-financial measures are leading indicators, this year's income growth may not last. Surfacing that kind of conflict is the scorecard's purpose.

</MultipleChoice>

### Linking the Perspectives {/* #linking-the-perspectives */}

The scorecard is most useful when the measures are linked in a cause-and-effect chain, running from learning and growth, through internal processes and customers, to financial results. For a security monitoring company such as Sloth Security, the chain might look like this:

```mermaid
flowchart TD
    L["Increase training hours per technician"] --> I["Reduce average ticket response time"]
    I --> C["Improve customer retention rate"]
    C --> F["Grow recurring subscription revenue"]
    F --> V["Increase free cash flow and firm value"]
```

Tracing the chain shows management which operational levers matter most and where to spend. Different decisions call for different measures:

| Decision Context | Useful Measures |
|---|---|
| Evaluate an acquisition target | EBITDA, adjusted EBITDA, FCF, customer retention |
| Assess operational efficiency | Labor productivity, defect rate, cycle time |
| Monitor strategic execution | Balanced scorecard with targets and actuals |
| Compare with peers | Benchmarked EBITDA margins, turnover rates, NPS |
| Evaluate dividend sustainability | FCF relative to dividend payments |

<MultipleChoice>

Polar Inc.'s strategy is to win more grocery chain customers by filling their orders faster and more completely than its competitors. It is building a balanced scorecard around that strategy. Which of the following measures belongs in the internal process perspective?

- Percentage of orders delivered on time
  > On-time delivery is the result the grocery chains see, so it belongs in the customer perspective. The internal process measure tracks the operation that produces it.
- Revenue from grocery chain customers
  > Revenue is a financial outcome of the strategy, so it belongs in the financial perspective, at the end of the cause-and-effect chain.
- Training hours per warehouse employee
  > Training builds the capabilities of employees, so it belongs in the learning and growth perspective, at the start of the chain.
- [o] Order fulfillment cycle time
  > Cycle time measures how well Polar runs the process of filling orders, the internal process the strategy says it must excel at.

The four perspectives form a chain. Training (learning and growth) should shorten order fulfillment (internal process), which should improve on-time delivery and win customers (customer), which should raise revenue (financial). Cycle time is the measure of the process itself. On-time delivery is close to it, but it measures the outcome from the customer's side, which is why the balanced scorecard places it in the customer perspective.

</MultipleChoice>

---

## Benchmarking {/* #benchmarking */}

Benchmarking compares an entity's measures with a reference point: its own results elsewhere in the business, its competitors, or the best performers at a particular task.

| Type | Description | Example |
|---|---|---|
| **Internal** | Compares divisions, locations, or periods within the same entity | Sloth Security compares ticket response times across its East, Central, and West regions. |
| **External (competitive)** | Compares the entity with direct competitors or industry averages | Bear Co. compares its EBITDA margin with the industry median of 22%. |
| **Functional** | Compares one function or process with best-in-class performers, even in other industries | Polar Inc. studies a leading online retailer's warehouse operations to improve its own order fulfillment. |

A competitor analysis follows a simple sequence:

1. Select the key performance indicators (KPIs) to compare.
2. Gather peer data.
3. Normalize the data for comparability.
4. Identify the gaps.
5. Develop action plans.
6. Monitor progress.

The normalizing step deserves care. Before comparing, make sure **accounting policies**, **business models**, and **geographic mix** are similar enough. A different depreciation method or revenue recognition pattern can make a profitable company look weaker than its peers, or the reverse.

**Example: Bear Co. vs. Industry**

| Metric | Bear Co. | Industry Median | Gap |
|---|---|---|---|
| EBITDA Margin | 19.5% | 22.0% | -2.5 pp |
| Customer Retention | 88% | 91% | -3.0 pp |
| Employee Turnover | 14% | 10% | +4.0 pp |
| Defect Rate | 2.1% | 1.4% | +0.7 pp |

Bear Co. trails the industry on all four measures (pp means percentage points). The measures are probably connected: high turnover means a less experienced workforce, which can explain both the higher defect rate and the weaker retention. Management would likely start with workforce stability before expecting the other measures to improve.

<MultipleChoice>

Bear Co. is starting a benchmarking program. Which of the following is an example of functional benchmarking?

- Bear Co. compares defect rates across its three plants
  > Comparing locations within the same entity is internal benchmarking.
- Bear Co. compares its EBITDA margin with its main rival's
  > Comparing the entity with a direct competitor is external, or competitive, benchmarking.
- Bear Co. compares this year's retention rate with last year's
  > Comparing periods within the same entity is internal benchmarking.
- [o] Bear Co. compares its call center with a top hotel chain's
  > Functional benchmarking compares one function or process with best-in-class performers, even in other industries. A hotel chain does not compete with Bear, but its call center may be among the best.

The types of benchmarking differ in their reference point. Internal benchmarking compares divisions, locations, or periods within the same entity. External, or competitive, benchmarking compares the entity with direct competitors or industry averages. Functional benchmarking compares one function or process with the best performers anywhere, so studying a hotel chain's call center is functional benchmarking.

</MultipleChoice>

---

## Limitations of Non-GAAP Measures {/* #limitations-of-non-gaap-measures */}

Non-GAAP measures are useful, but they carry risks that analysts and exam candidates must keep in mind.

| Limitation | Explanation |
|---|---|
| **No standard definition** | Each company defines its own EBITDA or adjusted net income, which makes comparisons difficult. |
| **Management bias** | Companies may choose exclusions that paint an overly favorable picture. |
| **Real costs excluded** | Stock-based compensation and restructuring charges consume real resources, whatever label management gives them. |
| **Capital intensity ignored** | EBITDA ignores depreciation, the cost of using up long-lived assets. Capital-intensive businesses can look far more profitable on an EBITDA basis than their cash flows support. |
| **Less assurance** | Non-GAAP measures sit outside the audited financial statements and do not receive the same audit scrutiny. |
| **Distraction from GAAP** | Heavy reliance on adjusted figures can draw attention away from weakening GAAP results. |

:::caution

If GAAP net income is falling while adjusted EBITDA is rising, look closely at the **nature and frequency** of the excluded items. "Non-recurring" charges that appear every year are a red flag that the adjustments may be hiding weaker fundamentals.

:::

<MultipleChoice>

Bear Co. and Cub Entertainment each reported EBITDA of \$20 million for Year 2, and their interest expense was similar. Bear, which runs a fleet of delivery trucks, recorded \$12 million of depreciation and spent \$14 million on new trucks and equipment. Cub recorded \$2 million of depreciation and amortization and spent \$1 million on equipment. Which of the following conclusions is best supported?

- [o] EBITDA overstates Bear's earning power more than Cub's
  > Bear's trucks wear out at a cost of about \$12 million a year, a real cost that EBITDA leaves out, so Bear's EBITDA is much further from its sustainable earnings.
- Bear's free cash flow is likely higher than Cub's
  > Bear's \$14 million of capital spending, which EBITDA ignores, absorbs most of its cash. With similar EBITDA and interest, Cub's free cash flow is likely far higher.
- Bear's operating income is about the same as Cub's
  > Equal EBITDA does not mean equal operating income. After depreciation and amortization, Bear's operating income is about \$8 million and Cub's about \$18 million.
- EBITDA measures both companies' earning power equally well
  > EBITDA ignores depreciation, the cost of using up long-lived assets, so it flatters a capital-intensive company like Bear far more than one that needs few assets.

EBITDA leaves out depreciation and amortization, the cost of using up long-lived assets. For Cub, which needs few assets, the omission is small: its operating income is about \$18 million. For Bear it is large: operating income is about \$8 million, and its \$14 million of capital spending shows that the trucks really must be replaced. Equal EBITDA hides very different earning power and cash flow, which is why capital intensity is one of the main limitations of EBITDA.

</MultipleChoice>
