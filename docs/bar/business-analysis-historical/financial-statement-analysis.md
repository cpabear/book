---
uid: bar-financial-statement-analysis
---

# Financial Statement Analysis

Preparing financial statements is only half the job. A CPA is also expected to read them: to see what changed, explain why, and judge what the change means for the entity's performance and risk. The BAR section tests exactly that skill in Area I, Group A, Topic 1 of the blueprint (financial statement analysis). You will compare current results with prior periods and budgets, compute and interpret ratios, trace a transaction through the statements and notes, and use the outputs of data analytics to explain results.

This chapter starts with the two basic ways to arrange the numbers (horizontal and vertical analysis), moves to the main families of ratios and the DuPont model, and then covers budget comparisons, transaction analysis, and the data an analyst needs.

---

## Analytical Methods {/* #analytical-methods */}

Every analysis starts by putting numbers side by side. Horizontal analysis lines up the same item across periods to show the trend over time. Vertical analysis lines up the items within one period to show the composition of a statement. Ratio analysis, covered in the next section, relates one account to another.

### Horizontal Analysis (Trend Analysis) {/* #horizontal-analysis-trend-analysis */}

Horizontal analysis compares each line item **across periods**. It answers the question "how have results changed over time?"

$$
\text{Dollar Change} = \text{Current Period} - \text{Prior Period}
$$

$$
\text{Percentage Change} = \frac{\text{Current Period} - \text{Prior Period}}{\text{Prior Period}} \times 100
$$

**Example: Bear Co. Revenue Trend**

| Year | Revenue | Dollar Change | % Change |
|---|--:|---|---|
| 20X1 | \$800,000 | N/A | N/A |
| 20X2 | \$920,000 | \$120,000 | 15.0% |
| 20X3 | \$1,012,000 | \$92,000 | 10.0% |

Bear Co.'s revenue grew each year, but the rate of growth slowed from 15% to 10%. The numbers alone cannot say why. An analyst would look for a cause, such as market saturation, pricing pressure, or a deliberate change in strategy.

<MultipleChoice>

Grizzly Inc. reported the following:

| Item | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Net revenue | \$2,400,000 | \$2,700,000 | \$3,240,000 |
| Net income | 192,000 | 189,000 | 259,200 |

What was the percentage change in Grizzly's net revenue from Year 2 to Year 3?

- 16.7%
  > This divides the \$540,000 increase by Year 3 revenue. A percentage change is measured against the earlier period, the base.
- [o] 20.0%
  > Revenue rose \$540,000 (\$3,240,000 - \$2,700,000), and \$540,000 ÷ \$2,700,000 = 20.0%.
- 22.5%
  > This divides the Year 3 increase by Year 1 revenue. The change from Year 2 to Year 3 is measured against Year 2, the prior period.
- 35.0%
  > This is the change over two years, from Year 1 to Year 3 (\$840,000 ÷ \$2,400,000). The question asks about one year, Year 2 to Year 3.

Horizontal analysis measures each change against the prior period: (\$3,240,000 - \$2,700,000) ÷ \$2,700,000 = 20.0%. Revenue grew 12.5% from Year 1 to Year 2 (\$300,000 ÷ \$2,400,000), so growth sped up in Year 3. Net income is not needed for the revenue trend.

</MultipleChoice>

### Vertical Analysis (Common-Size Statements) {/* #vertical-analysis-common-size-statements */}

Vertical analysis expresses every line item as a **percentage of a base amount** in the same period. On the income statement the base is net revenue. On the balance sheet the base is total assets.

$$
\text{Common-Size \%} = \frac{\text{Line Item}}{\text{Base Amount}} \times 100
$$

**Example: Bear Co. Common-Size Income Statement (20X3)**

| Line Item | Amount | % of Revenue |
|---|--:|---|
| Net Revenue | \$1,012,000 | 100.0% |
| Cost of Goods Sold | \$607,000 | 60.0% |
| Gross Profit | \$405,000 | 40.0% |
| Operating Expenses | \$243,000 | 24.0% |
| Operating Income | \$162,000 | 16.0% |
| Net Income | \$101,200 | 10.0% |

Because every line is a percentage, common-size statements let you compare companies of different sizes, or compare a company with its industry average. If a competitor spends 30% of revenue on operating expenses, Bear Co.'s 24% suggests tighter cost control, or perhaps underinvestment in selling and administration.

<MultipleChoice>

Polar Inc. reported net revenue of \$800,000 and cost of goods sold of \$480,000 for Year 1. In Year 2, net revenue increased 25%, cost of goods sold increased 20%, and operating expenses increased 10%. What was Polar's gross margin percentage for Year 2?

- [o] 42.4%
  > Year 2 revenue is \$1,000,000 and cost of goods sold \$576,000, which leaves gross profit of \$424,000, or 42.4% of revenue.
- 45.0%
  > This adds the 5-point gap between the two growth rates to Year 1's 40% margin. The growth rates apply to different bases, revenue and cost of goods sold, so they cannot be added to a margin.
- 53.0%
  > This divides Year 2 gross profit of \$424,000 by Year 1 revenue. A common-size percentage uses the same period's revenue as its base.
- 57.6%
  > This is cost of goods sold as a percentage of Year 2 revenue (\$576,000 ÷ \$1,000,000). The gross margin is what remains of revenue after cost of goods sold.

Horizontal analysis gives the Year 2 amounts: revenue of \$800,000 × 1.25 = \$1,000,000 and cost of goods sold of \$480,000 × 1.20 = \$576,000. Vertical analysis then expresses gross profit of \$424,000 as a percentage of the same year's revenue: 42.4%, up from 40.0% in Year 1 because revenue grew faster than cost of goods sold. The growth in operating expenses affects operating income but not gross margin.

</MultipleChoice>

---

## Key Financial Ratios {/* #key-financial-ratios */}

A ratio condenses two numbers into one that is easy to compare across periods and entities. The exam groups ratios into four families: **liquidity, profitability, solvency, and activity (efficiency)**.

FAR tests whether you can calculate these ratios, and the FAR chapter on [Financial Ratio Analysis](../../far/specialized-reporting/financial-ratio-analysis.md) covers each one in detail, along with market measures such as earnings per share and the price-earnings ratio. BAR builds on that base. Expect to be asked what a ratio, or a change in it, says about the entity, and what probably caused it.

### Liquidity Ratios {/* #liquidity-ratios */}

Liquidity ratios measure the ability to pay **short-term obligations** as they come due. Each one is stricter than the last about which assets count.

| Ratio | Formula | Interpretation |
|---|---|---|
| **Current Ratio** | Current Assets ÷ Current Liabilities | Broad measure of short-term liquidity |
| **Quick (Acid-Test) Ratio** | (Cash + Short-Term Investments + Net Receivables) ÷ Current Liabilities | Excludes inventory and prepaid items |
| **Cash Ratio** | (Cash + Cash Equivalents) ÷ Current Liabilities | Most conservative liquidity measure |

**Example: Polar Inc.**

Polar Inc. reports current assets of \$240,000 (\$60,000 cash, \$80,000 receivables, \$70,000 inventory, and \$30,000 prepaids) and current liabilities of \$150,000. It has no short-term investments.

$$
\text{Current Ratio} = \frac{240{,}000}{150{,}000} = 1.60
$$

$$
\text{Quick Ratio} = \frac{60{,}000 + 80{,}000}{150{,}000} = 0.93
$$

$$
\text{Cash Ratio} = \frac{60{,}000}{150{,}000} = 0.40
$$

:::warning

A current ratio above 1.0 does **not** guarantee that the entity can pay its bills. If current assets are mostly slow-moving inventory or doubtful receivables, the ratio overstates liquidity. Look at the composition of current assets, which is what the quick and cash ratios do.

:::

<MultipleChoice>

At December 31, Year 2, Panda Industries reported the following:

| Item | Amount |
|---|---:|
| Cash | \$45,000 |
| Short-term investments in marketable securities | 30,000 |
| Accounts receivable, net | 75,000 |
| Inventory | 120,000 |
| Prepaid insurance | 10,000 |
| Accounts payable | 90,000 |
| Accrued liabilities | 30,000 |
| Current portion of long-term debt | 30,000 |
| Long-term debt, less current portion | 170,000 |

What was Panda's quick ratio at December 31, Year 2?

- 0.80
  > This leaves out the short-term investments. Marketable securities that can be sold quickly are quick assets, along with cash and net receivables.
- [o] 1.00
  > Quick assets are cash, short-term investments, and net receivables, \$150,000, and current liabilities are \$150,000, including the current portion of long-term debt.
- 1.07
  > This also counts the prepaid insurance. Prepaid items will not turn into cash, so the quick ratio leaves them out, along with inventory.
- 1.25
  > This leaves the current portion of long-term debt out of current liabilities. Principal due within the next year is a current liability, so the denominator is \$150,000.

Quick assets are \$45,000 + \$30,000 + \$75,000 = \$150,000. Current liabilities are \$90,000 + \$30,000 + \$30,000 = \$150,000, so the quick ratio is 1.00. The current ratio, which adds inventory and prepaid insurance, is \$280,000 ÷ \$150,000 = 1.87. Much of Panda's comfortable current ratio rests on \$130,000 of inventory and prepaid insurance, which the quick ratio strips out.

</MultipleChoice>

### Profitability Ratios {/* #profitability-ratios */}

Profitability ratios show how well the company turns revenue, assets, or equity into earnings.

| Ratio | Formula |
|---|---|
| **Gross Margin** | Gross Profit ÷ Net Revenue |
| **Operating Margin** | Operating Income ÷ Net Revenue |
| **Net Profit Margin** | Net Income ÷ Net Revenue |
| **Return on Assets (ROA)** | Net Income ÷ Average Total Assets |
| **Return on Equity (ROE)** | Net Income ÷ Average Stockholders' Equity |

**Example: Bear Co. Profitability (20X3)**

Using the 20X3 income statement above, plus average total assets of \$880,000 and average stockholders' equity of \$520,000:

$$
\text{Gross Margin} = \frac{405{,}000}{1{,}012{,}000} = 40.0\%
$$

$$
\text{ROA} = \frac{101{,}200}{880{,}000} = 11.5\%
$$

$$
\text{ROE} = \frac{101{,}200}{520{,}000} = 19.5\%
$$

<MultipleChoice>

Cub Entertainment reported net income of \$180,000 on net revenue of \$1,500,000 for Year 2. Its total assets were \$1,100,000 at the start of Year 2 and \$1,300,000 at the end, and its stockholders' equity was \$700,000 at the start and \$800,000 at the end. What was Cub's return on equity for Year 2?

- 12.0%
  > This is the net profit margin, net income divided by revenue. Return on equity divides net income by the owners' investment.
- 15.0%
  > This is return on assets, net income divided by average total assets of \$1,200,000. Return on equity uses average stockholders' equity.
- 22.5%
  > This divides by ending equity of \$800,000. When both balances are given, return on equity uses their average, because net income was earned over the whole year.
- [o] 24.0%
  > Average stockholders' equity is (\$700,000 + \$800,000) ÷ 2 = \$750,000, and \$180,000 ÷ \$750,000 = 24.0%.

Return on equity is net income divided by average stockholders' equity: \$180,000 ÷ \$750,000 = 24.0%. Return on assets is \$180,000 ÷ \$1,200,000 = 15.0%. The gap between the two reflects leverage: average assets are 1.6 times average equity, and 15.0% × 1.6 = 24.0%.

</MultipleChoice>

### Solvency Ratios {/* #solvency-ratios */}

Solvency ratios look further out. They measure the ability to meet **long-term obligations** and describe how the company is financed.

| Ratio | Formula | Interpretation |
|---|---|---|
| **Debt-to-Equity** | Total Liabilities ÷ Total Stockholders' Equity | Higher means more leverage |
| **Debt-to-Assets** | Total Liabilities ÷ Total Assets | Portion of assets financed by creditors |
| **Times Interest Earned** | EBIT ÷ Interest Expense | Ability to cover interest payments |

**Example: Grizzly Inc.**

Grizzly Inc. reports total liabilities of \$600,000, total equity of \$400,000, total assets of \$1,000,000, earnings before interest and taxes (EBIT) of \$180,000, and interest expense of \$45,000.

$$
\text{Debt-to-Equity} = \frac{600{,}000}{400{,}000} = 1.50
$$

$$
\text{Debt-to-Assets} = \frac{600{,}000}{1{,}000{,}000} = 0.60
$$

$$
\text{Times Interest Earned} = \frac{180{,}000}{45{,}000} = 4.0\text{x}
$$

Grizzly earns four dollars of operating income for every dollar of interest. That is a comfortable cushion, but lenders often write a minimum coverage ratio into loan covenants, so the analyst should compare 4.0x with any covenant in the debt agreement.

<MultipleChoice>

Grizzly Inc. reported the following for Year 2: net income of \$300,000, income tax expense of \$100,000, interest expense of \$80,000, depreciation expense of \$60,000, and principal repayments on long-term debt of \$150,000. What was Grizzly's times interest earned ratio for Year 2?

- 3.75x
  > This divides net income by interest expense. Times interest earned uses earnings before interest and taxes, because interest is paid before taxes and before the owners' share.
- 5.00x
  > This divides earnings before taxes (\$400,000) by interest. Interest expense must be added back too, or the earnings available to pay it are understated.
- [o] 6.00x
  > EBIT is \$300,000 + \$100,000 + \$80,000 = \$480,000, and \$480,000 ÷ \$80,000 = 6.00x.
- 6.75x
  > This also adds back depreciation, which gives EBITDA coverage of \$540,000 ÷ \$80,000. Times interest earned uses EBIT, which is after depreciation.

Times interest earned is EBIT divided by interest expense. Working back from net income, EBIT = \$300,000 + \$100,000 of income tax + \$80,000 of interest = \$480,000, and \$480,000 ÷ \$80,000 = 6.00x. The principal repayments are not interest and do not enter the ratio; a measure of total debt service would include them.

</MultipleChoice>

### Activity and Efficiency Ratios {/* #activity-and-efficiency-ratios */}

Activity ratios measure how quickly the company turns its assets into sales and cash.

| Ratio | Formula | Result |
|---|---|---|
| **Receivables Turnover** | Net Credit Sales ÷ Average Net Receivables | Times per year |
| **Days Sales Outstanding** | 365 ÷ Receivables Turnover | Days to collect |
| **Inventory Turnover** | COGS ÷ Average Inventory | Times per year |
| **Days in Inventory** | 365 ÷ Inventory Turnover | Days to sell |
| **Total Asset Turnover** | Net Revenue ÷ Average Total Assets | Revenue per dollar of assets |

Turnover ratios divide a flow for the whole year (sales or COGS) by a balance sheet amount. Because the balance sheet is a snapshot, the denominator uses the **average** of the beginning and ending balances. If only the ending balance is given, use it.

**Example: Cub Entertainment**

Cub Entertainment reports net credit sales of \$750,000, average receivables of \$62,500, COGS of \$450,000, and average inventory of \$90,000.

$$
\text{Receivables Turnover} = \frac{750{,}000}{62{,}500} = 12.0\text{x}
$$

$$
\text{Days Sales Outstanding} = \frac{365}{12.0} \approx 30 \text{ days}
$$

$$
\text{Inventory Turnover} = \frac{450{,}000}{90{,}000} = 5.0\text{x}
$$

$$
\text{Days in Inventory} = \frac{365}{5.0} = 73 \text{ days}
$$

Cub collects its receivables in about a month and holds inventory for about two and a half months. Whether that is good depends on its credit terms and its industry, which is why ratios are most useful when compared with a benchmark.

<MultipleChoice>

Cub Entertainment's Year 2 sales were \$1,200,000, of which \$240,000 were cash sales, and its cost of sales was \$720,000. Its net accounts receivable were \$100,000 at the start of Year 2 and \$140,000 at the end. Using a 365-day year, what were Cub's days sales outstanding for Year 2?

- 36.5 days
  > This uses total sales, which gives a turnover of 10.0. Cash sales never pass through receivables, so the turnover uses the \$960,000 of credit sales.
- [o] 45.6 days
  > Receivables turnover is \$960,000 of credit sales ÷ \$120,000 of average receivables = 8.0, and 365 ÷ 8.0 = 45.6 days.
- 53.2 days
  > This divides credit sales by the ending balance of \$140,000 instead of the average. When both balances are given, a turnover ratio uses their average.
- 60.8 days
  > This uses cost of sales, the numerator for inventory turnover. Receivables arise from sales at selling prices, so receivables turnover uses net credit sales.

Receivables turnover is net credit sales divided by average net receivables: (\$1,200,000 - \$240,000) ÷ [(\$100,000 + \$140,000) ÷ 2] = \$960,000 ÷ \$120,000 = 8.0 times. Days sales outstanding is 365 ÷ 8.0 = 45.6 days. If Cub's credit terms are net 30, customers are paying about two weeks late on average.

</MultipleChoice>

<MultipleChoice>

Polar Inc. reported Year 2 net sales of \$2,190,000 and cost of goods sold of \$1,460,000. Its inventory was \$170,000 at January 1, Year 2, and \$230,000 at December 31, Year 2. Using a 365-day year, what were Polar's days in inventory for Year 2?

- 7.3 days
  > This is the inventory turnover, 7.3 times a year. Days in inventory converts it to days: 365 ÷ 7.3.
- 33.3 days
  > This uses net sales in place of cost of goods sold. Inventory is carried at cost, so inventory turnover uses cost of goods sold.
- [o] 50.0 days
  > Inventory turnover is \$1,460,000 ÷ \$200,000 of average inventory = 7.3 times, and 365 ÷ 7.3 = 50.0 days.
- 57.5 days
  > This divides cost of goods sold by ending inventory of \$230,000 instead of the average. When both balances are given, a turnover ratio uses their average.

Average inventory is (\$170,000 + \$230,000) ÷ 2 = \$200,000. Inventory turnover is cost of goods sold divided by average inventory, \$1,460,000 ÷ \$200,000 = 7.3 times, so Polar holds its inventory for 365 ÷ 7.3 = 50.0 days on average. Whether that is good depends on its industry and its own trend.

</MultipleChoice>

---

## DuPont Analysis {/* #dupont-analysis */}

ROE tells you how much the owners earned. It does not tell you how. DuPont analysis splits **return on equity** into its drivers, so you can see whether a change came from margins, from asset efficiency, or from leverage.

### Three-Component DuPont Model {/* #three-component-dupont-model */}

$$
\text{ROE} = \underbrace{\frac{\text{Net Income}}{\text{Revenue}}}_{\text{Net Profit Margin}} \times \underbrace{\frac{\text{Revenue}}{\text{Avg Total Assets}}}_{\text{Asset Turnover}} \times \underbrace{\frac{\text{Avg Total Assets}}{\text{Avg Equity}}}_{\text{Equity Multiplier}}
$$

```mermaid
graph LR
    ROE["ROE"] --> NPM["Net Profit Margin"]
    ROE --> AT["Asset Turnover"]
    ROE --> EM["Equity Multiplier"]
    NPM --> P["Profitability"]
    AT --> E["Efficiency"]
    EM --> L["Leverage"]
```

Revenue and average assets cancel out when the three terms are multiplied, leaving net income over average equity. The equity multiplier is the leverage term: the more of the assets financed with debt, the higher it is. When a question gives the debt-to-equity ratio instead, convert it. Assets equal liabilities plus equity, so the equity multiplier is 1 + debt-to-equity: a company with a debt-to-equity ratio of 0.8 has an equity multiplier of 1.8.

<MultipleChoice>

Bear Co. reported the following:

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Net income | \$120,000 | \$132,000 |
| Revenue | 1,500,000 | 1,650,000 |
| Average total assets | 1,000,000 | 1,100,000 |
| Average stockholders' equity | 600,000 | 440,000 |

Bear's return on average equity rose from 20% in Year 1 to 30% in Year 2. Which of the following explains the increase?

- A higher net profit margin
  > Net income rose, but only in step with revenue: the margin was 8% in both years (\$120,000 ÷ \$1,500,000 and \$132,000 ÷ \$1,650,000).
- A faster total asset turnover
  > Revenue grew, but so did average assets, and turnover stayed at 1.5 times in both years.
- [o] A higher equity multiplier
  > Average assets rose while average equity fell, so the multiplier went from 1.67 (\$1,000,000 ÷ \$600,000) to 2.50 (\$1,100,000 ÷ \$440,000). More of Bear's assets are financed with debt.
- A lower debt-to-equity ratio
  > Equity fell while assets grew, so liabilities rose relative to equity. Debt-to-equity went up, from 0.67 to 1.50.

The three-component DuPont model multiplies net profit margin, asset turnover, and the equity multiplier. For Bear, Year 1 is 8% × 1.5 × 1.67 = 20%, and Year 2 is 8% × 1.5 × 2.50 = 30%. Margin and turnover did not change, so the whole increase came from leverage. A higher ROE that comes from more debt brings more financial risk, which is why an analyst decomposes ROE before calling it an improvement.

</MultipleChoice>

### Five-Component DuPont Model {/* #five-component-dupont-model */}

The five-component model splits the net profit margin further, into the **tax burden**, the **interest burden**, and the **operating margin**:

$$
\text{ROE} = \frac{\text{Net Income}}{\text{EBT}} \times \frac{\text{EBT}}{\text{EBIT}} \times \frac{\text{EBIT}}{\text{Revenue}} \times \frac{\text{Revenue}}{\text{Avg Assets}} \times \frac{\text{Avg Assets}}{\text{Avg Equity}}
$$

| Component | Measures |
|---|---|
| Net Income ÷ EBT (earnings before taxes) | Tax burden |
| EBT ÷ EBIT | Interest burden |
| EBIT ÷ Revenue | Operating margin |
| Revenue ÷ Avg Assets | Asset turnover |
| Avg Assets ÷ Avg Equity | Financial leverage |

**Example: Kodiak Partners DuPont Decomposition**

| Component | 20X2 | 20X3 |
|---|---|---|
| Net Profit Margin | 8.0% | 10.0% |
| Asset Turnover | 1.20x | 1.10x |
| Equity Multiplier | 2.00x | 2.00x |
| **ROE** | **19.2%** | **22.0%** |

Kodiak Partners' ROE rose from 19.2% to 22.0%. The improvement came from higher profitability (margin up from 8% to 10%), which more than offset a small decline in asset efficiency (turnover down from 1.20x to 1.10x). Leverage did not change, so the higher ROE does not reflect added financial risk.

<MultipleChoice>

For Year 2, Polar Inc. reported a net profit margin of 6%, an operating margin of 10%, and a total asset turnover of 1.5 times, based on average total assets. Its average total liabilities were 1.5 times its average stockholders' equity. What was Polar's return on average stockholders' equity for Year 2?

- 9.0%
  > This is return on assets (6% × 1.5). It leaves out the equity multiplier, the leverage that turns a return on assets into a return on equity.
- 13.5%
  > This uses the debt-to-equity ratio of 1.5 as the equity multiplier. The multiplier is assets divided by equity, and assets include the equity itself, so it is 1 + 1.5 = 2.5.
- 15.0%
  > This multiplies the net profit margin by the equity multiplier (6% × 2.5) but leaves out asset turnover, the middle term of the DuPont model.
- [o] 22.5%
  > A net profit margin of 6% × asset turnover of 1.5 × an equity multiplier of 2.5 gives 22.5%. The multiplier is 1 plus the debt-to-equity ratio of 1.5.

The three-component DuPont model multiplies net profit margin, asset turnover, and the equity multiplier. Because assets equal liabilities plus equity, average assets are 1.5 + 1 = 2.5 times average equity, so ROE = 6% × 1.5 × 2.5 = 22.5%. In dollars, if revenue were \$3,000,000, net income would be \$180,000, average assets \$2,000,000, and average equity \$800,000, and \$180,000 ÷ \$800,000 = 22.5%. The operating margin is not needed, because the three-component model starts from the net profit margin.

</MultipleChoice>

<MultipleChoice>

For Year 2, Kodiak Partners reported revenue of \$2,000,000, earnings before interest and taxes of \$300,000, interest expense of \$60,000, and income tax expense of \$60,000. Its average total assets were \$1,600,000 and its average equity \$800,000. In the five-component DuPont model, what was Kodiak's interest burden for Year 2?

- 0.20
  > This is interest expense divided by EBIT, the share of operating income paid to lenders. The interest burden is the share left after interest: EBT ÷ EBIT.
- 0.60
  > This is net income divided by EBIT, which combines the interest burden with the tax burden (0.80 × 0.75). The interest burden stops at earnings before taxes.
- 0.75
  > This is the tax burden, net income of \$180,000 divided by earnings before taxes of \$240,000. It measures the effect of taxes, not interest.
- [o] 0.80
  > Earnings before taxes are \$300,000 - \$60,000 = \$240,000, and \$240,000 ÷ \$300,000 of EBIT = 0.80.

The interest burden is EBT ÷ EBIT: Kodiak keeps 80% of its operating income after paying interest. The full decomposition is tax burden 0.75 (\$180,000 ÷ \$240,000) × interest burden 0.80 × operating margin 15% (\$300,000 ÷ \$2,000,000) × asset turnover 1.25 (\$2,000,000 ÷ \$1,600,000) × financial leverage 2.0 (\$1,600,000 ÷ \$800,000) = 22.5%, which matches net income of \$180,000 ÷ average equity of \$800,000. A lower interest burden ratio means more of operating income goes to lenders, which offsets part of the boost that leverage gives ROE.

</MultipleChoice>

---

## Comparing Actual Results to Budget {/* #comparing-actual-results-to-budget */}

A core BAR task is to compare current results with **prior periods** or with the **budget** and explain the differences.

$$
\text{Variance} = \text{Actual Result} - \text{Budgeted Amount}
$$

A variance is **favorable** if it increases income (more revenue or less expense) and **unfavorable** if it decreases income. In the table below, favorable variances are shown as positive amounts and unfavorable variances in parentheses, so the column adds to the change in operating income.

**Example: Sloth Security Budget vs. Actual**

| Line Item | Budget | Actual | Variance | F / U |
|---|--:|--:|--:|---|
| Service Revenue | \$400,000 | \$425,000 | \$25,000 | Favorable |
| Labor Costs | \$200,000 | \$215,000 | (\$15,000) | Unfavorable |
| Supplies Expense | \$30,000 | \$28,000 | \$2,000 | Favorable |
| Rent Expense | \$48,000 | \$48,000 | \$0 | N/A |
| **Operating Income** | **\$122,000** | **\$134,000** | **\$12,000** | **Favorable** |

Sloth Security beat its operating income budget by \$12,000. Revenue came in \$25,000 over plan because of a new corporate client signed in the third quarter. Labor ran \$15,000 over budget because of the overtime needed to serve that client. The two variances are linked, so management should judge them together: the new client added \$10,000 of income after its labor cost.

A good variance explanation always gives both the direction of the change and a plausible cause. "Revenue went up" is not an explanation; "revenue went up because of a new client" is. Focus on variances that are **material** in both dollar and percentage terms. A \$500 variance on a \$2,000,000 line item rarely deserves a paragraph.

<MultipleChoice>

Polar Inc. investigates any budget variance that exceeds both 5% of the budgeted amount and \$20,000. Its Year 2 results were:

| Line item | Budget | Actual |
|---|---:|---:|
| Sales revenue | \$4,000,000 | \$3,970,000 |
| Cost of goods sold | 2,400,000 | 2,425,000 |
| Marketing expense | 300,000 | 335,000 |
| Office supplies expense | 12,000 | 18,000 |

Which line item's variance should Polar investigate?

- Sales revenue
  > The \$30,000 unfavorable variance passes the dollar test but is only 0.75% of the \$4,000,000 budget, so it fails the percentage test.
- Cost of goods sold
  > The \$25,000 unfavorable variance passes the dollar test but is only about 1% of budget, so it fails the percentage test.
- [o] Marketing expense
  > The \$35,000 unfavorable variance is more than \$20,000 and about 11.7% of the \$300,000 budget, so it passes both tests.
- Office supplies expense
  > The \$6,000 unfavorable variance is 50% of budget but far below \$20,000. A large percentage on a small line item is not material in dollars.

Polar's policy requires a variance to be material on both measures. Sales revenue (\$30,000, 0.75%) and cost of goods sold (\$25,000, 1.04%) pass only the dollar test, and office supplies (\$6,000, 50%) passes only the percentage test. Marketing expense, \$35,000 over a \$300,000 budget (11.7%), passes both, so it is the one to explain, with its direction and a likely cause, such as a campaign launched earlier than planned.

</MultipleChoice>

---

## Impact of Transactions on Financial Statements {/* #impact-of-transactions-on-financial-statements */}

The exam often describes a transaction and asks how it affects the statements, the notes, or a ratio. A simple routine works for any transaction:

1. **Which accounts are affected?** (assets, liabilities, equity, revenue, expense)
2. **In which direction?** (increase or decrease)
3. **What is the effect on each statement?** (balance sheet, income statement, cash flows)
4. **What must the notes disclose?** (for example, debt terms, contingencies, related parties, subsequent events)

**Example: Bear Co. Issues Bonds at a Discount**

Bear Co. issues \$500,000 of 5-year bonds at 97, receiving \$485,000. The \$15,000 discount is amortized to interest expense over the bond term using the effective interest method.

```journal
Dr. Cash[a] 485,000
Dr. Discount on Bonds Payable[cl] 15,000
    Cr. Bonds Payable[l] 500,000
```

| Financial Statement | Effect |
|---|---|
| **Balance Sheet** | Cash increases \$485,000. Bonds payable are reported at \$500,000 less the \$15,000 unamortized discount, a carrying amount of \$485,000. |
| **Income Statement** | Interest expense each period equals the cash coupon plus the discount amortization. |
| **Statement of Cash Flows** | The \$485,000 proceeds are a financing inflow. Interest paid is an operating outflow, and under the indirect method the discount amortization is added back to net income as a noncash expense. |
| **Notes** | The face amount, stated and effective interest rates, maturity, and any covenants. |

The ratios move as well. Debt-to-equity and debt-to-assets rise because liabilities increase with no change in equity. The current ratio improves because cash rises while the bonds are a long-term liability. Over the bond term, the higher interest expense lowers net income and times interest earned.

:::tip[Exam Tip]

A transaction that changes current assets and current liabilities by the **same amount** leaves working capital unchanged but still moves the current ratio, unless the ratio is exactly 1.0. Suppose Polar Inc. (current ratio 1.60, from \$240,000 ÷ \$150,000) pays \$50,000 of accounts payable in cash. The ratio rises to \$190,000 ÷ \$100,000 = 1.90, while working capital stays at \$90,000. When the current ratio is below 1.0, the same payment lowers it. The [Risk Management](../business-analysis-prospective/risk-management.md) chapter applies this approach to proposed transactions.

:::

<MultipleChoice>

Bear Co. has current assets of \$400,000, of which \$240,000 is cash, short-term investments, and net receivables, and current liabilities of \$200,000. Bear then buys \$50,000 of inventory on account. What is the effect of the purchase on Bear's current ratio and quick ratio, respectively?

- [o] Decrease; decrease
  > The current ratio falls from 2.0 to 1.8 (\$450,000 ÷ \$250,000), because adding the same amount to both sides pulls a ratio above 1.0 toward 1.0. The quick ratio falls from 1.2 to 0.96 (\$240,000 ÷ \$250,000), because the payable adds to the denominator while inventory stays out of the numerator.
- Decrease; no effect
  > The current ratio is right, but the quick ratio changes too. Inventory is left out of the quick ratio's numerator, yet the new account payable is a current liability and enlarges its denominator.
- No effect; decrease
  > Equal increases in current assets and current liabilities leave working capital unchanged, not the current ratio. A ratio stays the same only if it is exactly 1.0 to begin with.
- Increase; no effect
  > This counts the new inventory but not the account payable that came with it. Both sides of the current ratio rise by \$50,000, and the payable also lowers the quick ratio.

Before the purchase, the current ratio is \$400,000 ÷ \$200,000 = 2.0 and the quick ratio is \$240,000 ÷ \$200,000 = 1.2. The purchase adds \$50,000 to inventory and to accounts payable, so the current ratio becomes \$450,000 ÷ \$250,000 = 1.8 and the quick ratio \$240,000 ÷ \$250,000 = 0.96. Working capital stays at \$200,000. When a ratio is above 1.0, an equal increase in its numerator and denominator lowers it, and any new current liability that brings no quick asset with it lowers the quick ratio.

</MultipleChoice>

<MultipleChoice>

Bear Co. issued bonds at a discount and amortizes the discount to interest expense using the effective interest method. Bear prepares its statement of cash flows using the indirect method. How should Bear report the year's discount amortization in its statement of cash flows?

- As a financing outflow, with principal repayments
  > Amortizing the discount involves no cash. The bond principal is paid at maturity, and only then is there a financing outflow.
- As an operating outflow, with the interest paid
  > Interest paid is the cash coupon. The amortization is the part of interest expense that is not paid in cash during the year.
- As a deduction from net income in operating activities
  > A deduction is the treatment for amortizing a premium, which makes interest expense smaller than the cash paid. A discount makes interest expense larger.
- [o] As an addition to net income in operating activities
  > Amortization increases interest expense, and so lowers net income, without using cash. The indirect method adds it back, as it does depreciation.

Interest expense on bonds issued at a discount equals the cash coupon plus the discount amortization. Net income reflects the full expense, but only the coupon is paid in cash, so the indirect method adds the amortization back to net income in operating activities. The bond proceeds were a financing inflow when the bonds were issued, and the face amount will be a financing outflow when it is repaid.

</MultipleChoice>

---

## Data Analytics in Financial Statement Analysis {/* #data-analytics-in-financial-statement-analysis */}

Analysts now work with far more data than a set of statements. The BAR blueprint expects you to know what data an analysis needs, where it comes from, and how to read the outputs of analytic tools.

### Data Attributes and Sources {/* #data-attributes-and-sources */}

Before you analyze anything, decide what data you need and check that it is complete and accurate. Three attributes describe the data:

| Attribute | Description | Example |
|---|---|---|
| **Structure** | How the data is organized (tables, hierarchies, time series) | Monthly revenue by product line |
| **Format** | Data types and encoding (numeric, text, date) | Currency values in USD, dates in YYYY-MM-DD |
| **Source** | Where the data comes from (ERP system, general ledger, external feeds) | General ledger trial balance export |

The financial statements and notes are themselves a key source. Segment disclosures break results down by reportable segment, including the significant segment expenses that public entities have disclosed since ASU 2023-07 (see [Public Company Reporting Topics](../technical-accounting-combinations-and-reporting/public-company-reporting-topics.md)). For public business entities, a new note on expense disaggregation (ASU 2024-03) will show how much of each relevant expense caption is inventory purchases, employee compensation, depreciation, and intangible asset amortization, and will disclose total selling expenses. That note first applies to annual periods beginning after December 15, 2026, and is eligible for testing starting January 1, 2027.

### Analytical Outputs {/* #analytical-outputs */}

Analytic tools produce three broad kinds of output:

| Output | Examples | What it helps you see |
|---|---|---|
| **Reports** | Variance reports, aging schedules | Where results departed from plan; which receivables are at risk |
| **Visualizations** | Trend line charts, scatter plots | Trends over time; correlations between two variables |
| **Statistical models** | Regression analysis, anomaly detection | How a cost or revenue responds to a driver; unusual transactions |

Analytics supports judgment; it does not replace it. A trend chart may show that revenue spikes every December. The analyst still has to decide whether that is normal seasonality, channel stuffing (pushing extra goods to distributors before year-end), or a one-time event. Likewise, a scatter plot showing that sales rise with advertising spending shows a correlation, not proof that one causes the other. The statistics that measure how strong a relationship is (the correlation coefficient and $R^2$) are explained with regression in [Budgeting, Forecasting, and Projection](../business-analysis-prospective/budgeting-forecasting-and-projection.md).

<MultipleChoice>

Polar Inc.'s analyst plots monthly advertising spending against monthly sales for the last 36 months. The scatter plot shows that months with more advertising tended to have higher sales. Which of the following conclusions does the plot support?

- [o] The two tend to move together
  > A scatter plot shows correlation: how closely two variables move together. That is all this one establishes.
- Advertising spending causes higher sales
  > Correlation is not proof of cause. Both could rise in busy seasons, for example, if Polar advertises more when demand is already high.
- Cutting advertising would reduce sales
  > This predicts the effect of a change in advertising, which requires a causal link the plot does not establish.
- Higher sales cause Polar to advertise more
  > This reverses the direction of cause, but it is still a causal claim. The plot shows only that the two move together, not which drives the other.

Analytics supports judgment; it does not replace it. A scatter plot can show that two variables move together, and a statistic such as the correlation coefficient can measure how closely, but neither shows that one causes the other. Before concluding that advertising drives sales, Polar's analyst would look for other explanations, such as seasonality, and for further evidence.

</MultipleChoice>

---

## Common Pitfalls {/* #common-pitfalls */}

:::caution[Common Pitfalls]

- **Mixing up turnover formulas.** Receivables turnover uses *net credit sales*, not total revenue. Inventory turnover uses *COGS*, not revenue.
- **Forgetting to average.** ROA, ROE, and turnover ratios use average balances when beginning and ending amounts are both given.
- **Ignoring leverage.** A rising ROE may come from more debt rather than better operations. Decompose it with DuPont before you call it an improvement.
- **Mislabeling variances.** Favorable means favorable to *income*. Higher revenue is favorable; higher expense is unfavorable.
- **Comparing ratios built on different accounting.** A LIFO company's inventory turnover and current ratio are not directly comparable with a FIFO company's, and year-end window dressing (such as paying down payables just before the balance sheet date) can flatter liquidity ratios.
- **Stopping at the face of the statements.** Transaction questions often ask about the notes or about a ratio, not only the balance sheet and income statement.
- **Skipping the reasonableness check.** If a current ratio comes out at 15.0, recheck the inputs before you move on.

:::
