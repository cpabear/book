---
uid: far-financial-ratio-analysis
---

# Financial Ratio Analysis

A balance sheet that shows \$480,000 of current assets says little by itself. Compared with \$300,000 of current liabilities, it says the company can cover its short-term debts 1.6 times over. Financial ratios turn raw financial statement numbers into comparable measures like that one. On FAR you may be asked to choose the right ratio for a given type of analysis, calculate it, or interpret a change in it, and to compare actual results with a budget. This chapter groups the ratios the way analysts do: **liquidity** (the ability to meet short-term obligations), **activity** (how efficiently the company uses its assets), **solvency** (the ability to meet long-term obligations), and **profitability**. It then covers DuPont analysis, market-based performance metrics, a comprehensive example, and budget variances.

:::info[Exam Tip]

The exam often tests whether you use **average** or **ending** balances. When a ratio compares an income statement figure (a flow over the year) with a balance sheet figure (a balance at one date), use the average balance unless the question says otherwise. The operating cash flow ratio and days payables outstanding (DPO), as presented in this chapter, are exceptions that use ending balances.

:::

---

## Liquidity Ratios {/* #liquidity-ratios */}

Liquidity ratios measure whether a company can pay its bills as they come due.

### Current Ratio {/* #current-ratio */}

Measures a company's ability to pay its short-term liabilities with its current assets.

$$
\text{Current Ratio} = \frac{\text{Current Assets}}{\text{Current Liabilities}}
$$

A current ratio above 1.0 means the company has more current assets than current liabilities. Creditors generally prefer a higher current ratio, but an excessively high ratio may signal inefficient use of assets.

**Example (Bear Co.):** Bear Co. reports current assets of \$480,000 and current liabilities of \$300,000.

$$
\frac{\$480{,}000}{\$300{,}000} = 1.60
$$

Bear Co. has \$1.60 of current assets for every \$1.00 of current liabilities.

A transaction that changes current assets and current liabilities by the same amount leaves **working capital** (current assets minus current liabilities) unchanged, but it does move the ratio. Paying a current liability with cash raises a current ratio that is above 1.0 and lowers one that is below 1.0; borrowing short-term cash does the reverse. If Bear Co. pays \$60,000 of its accounts payable, its current ratio rises to \$420,000 ÷ \$240,000 = 1.75, while its working capital stays at \$180,000.

<MultipleChoice>

Panda Industries has current assets of \$750,000 and current liabilities of \$500,000. It then pays \$100,000 of accounts payable in cash. What is the effect of the payment on Panda's current ratio and its working capital, respectively?

- Decrease; decrease
  > Cash falls, but accounts payable fall by the same \$100,000. Working capital is the difference between the two, so it does not change, and the ratio rises rather than falls.
- Decrease; no effect
  > This looks only at the drop in current assets. Current liabilities fall by the same amount, and because the ratio starts above 1.0, the smaller denominator matters more: \$650,000 ÷ \$400,000 = 1.625.
- No effect; no effect
  > Equal changes leave a difference unchanged, but not a ratio. With current assets larger than current liabilities, subtracting the same amount from both raises the ratio.
- [o] Increase; no effect
  > The current ratio rises from 1.50 (\$750,000 ÷ \$500,000) to 1.625 (\$650,000 ÷ \$400,000), and working capital stays at \$250,000.

Working capital is a difference, so equal changes to both sides leave it alone: \$750,000 - \$500,000 = \$650,000 - \$400,000 = \$250,000. The current ratio is a quotient, and paying a liability with cash raises any ratio above 1.0. A company near a current ratio covenant can use this to improve the ratio at year-end, which is one reason analysts look at working capital and cash flows as well.

</MultipleChoice>

### Quick Ratio (Acid-Test Ratio) {/* #quick-ratio-acid-test-ratio */}

Measures the ability to meet short-term obligations with the **most liquid** assets. Inventory and prepaid expenses are excluded.

$$
\text{Quick Ratio} = \frac{\text{Cash} + \text{Marketable Securities} + \text{Net Accounts Receivable}}{\text{Current Liabilities}}
$$

A quick ratio below 1.0 is a warning sign that the company may struggle to cover near-term debts without selling inventory.

**Example (Polar Co.):** Cash \$50,000; marketable securities \$20,000; net accounts receivable (A/R) \$80,000; current liabilities \$200,000.

$$
\frac{\$50{,}000 + \$20{,}000 + \$80{,}000}{\$200{,}000} = 0.75
$$

Polar Co.'s quick ratio of 0.75 suggests potential short-term liquidity pressure.

<MultipleChoice>

Grizzly Inc. reported the following at December 31, Year 2:

| Item | Amount |
|---|---:|
| Cash | \$60,000 |
| Marketable securities | 40,000 |
| Accounts receivable | 130,000 |
| Allowance for credit losses | 10,000 |
| Inventory | 180,000 |
| Prepaid expenses | 20,000 |
| Long-term investments | 50,000 |
| Current liabilities | 250,000 |

What was Grizzly's quick ratio at December 31, Year 2?

- [o] 0.88
  > Quick assets are cash (\$60,000), marketable securities (\$40,000), and receivables net of the allowance (\$120,000), \$220,000 in all, and \$220,000 ÷ \$250,000 = 0.88.
- 0.92
  > This uses gross receivables of \$130,000. The quick ratio counts net accounts receivable, the amount Grizzly expects to collect, so the allowance is subtracted.
- 0.96
  > This counts the prepaid expenses. Prepaids will be used up rather than turned into cash, so the quick ratio leaves them out along with inventory.
- 1.68
  > This is the current ratio, which includes inventory and prepaid expenses. The quick ratio keeps only cash, marketable securities, and net receivables.

The quick ratio measures whether the most liquid assets cover current liabilities: (\$60,000 + \$40,000 + \$130,000 - \$10,000) ÷ \$250,000 = \$220,000 ÷ \$250,000 = 0.88. Inventory and prepaid expenses are left out, and the long-term investments are not current assets at all. A quick ratio below 1.0 means Grizzly could not pay all its current liabilities from its quick assets alone.

</MultipleChoice>

### Operating Cash Flow Ratio {/* #operating-cash-flow-ratio */}

Shows whether operating cash flows alone can cover current liabilities.

$$
\text{Operating Cash Flow Ratio} = \frac{\text{Cash Flow from Operations}}{\text{Ending Current Liabilities}}
$$

This ratio uses **ending** current liabilities (not average) because it focuses on the ability to pay obligations that exist right now.

**Example (Grizzly Inc.):** Cash flow from operations \$270,000; ending current liabilities \$300,000.

$$
\frac{\$270{,}000}{\$300{,}000} = 0.90
$$

Grizzly Inc. generates \$0.90 of operating cash for every \$1.00 of current liabilities. The ratio is a useful complement to the current ratio because it relies on cash actually generated, not on current assets that may include slow-moving inventory.

<MultipleChoice>

Sloth Security reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net income | \$180,000 |
| Net cash provided by operating activities | 240,000 |
| Current assets, December 31, Year 2 | 420,000 |
| Current liabilities, January 1, Year 2 | 260,000 |
| Current liabilities, December 31, Year 2 | 300,000 |

What was Sloth's operating cash flow ratio for Year 2?

- 0.60
  > This uses net income. The ratio asks whether the cash that operations actually generated covers current liabilities, so it uses cash flow from operations.
- [o] 0.80
  > Cash flow from operations of \$240,000 divided by ending current liabilities of \$300,000 is 0.80.
- 0.86
  > This uses average current liabilities of \$280,000. The operating cash flow ratio is an exception to the average-balance rule: it uses ending current liabilities, the obligations that exist now.
- 1.40
  > This divides current assets by current liabilities, which is the current ratio. The operating cash flow ratio replaces current assets with the cash that operations generated.

The operating cash flow ratio is cash flow from operations divided by ending current liabilities: \$240,000 ÷ \$300,000 = 0.80. Although it compares a flow for the year with a balance, it uses the ending balance because it asks whether operations can cover the obligations outstanding now. Sloth generated \$0.80 of operating cash for every \$1.00 of current liabilities, less coverage than its current ratio of 1.40 suggests.

</MultipleChoice>

---

## Activity (Efficiency) Ratios {/* #activity-efficiency-ratios */}

These "turnover" ratios measure how quickly a company converts assets into cash or sales. The FAR blueprint lists accounts receivable turnover, inventory turnover, and days payables outstanding among the **liquidity** ratios, because they show how fast working capital turns into cash, so expect either label on the exam.

### Accounts Receivable Turnover {/* #accounts-receivable-turnover */}

Measures how many times, on average, receivables are collected during a period.

$$
\text{A/R Turnover} = \frac{\text{Net Credit Sales}}{\text{Average Net Accounts Receivable}}
$$

A higher number means the company collects cash faster.

**Example (Bear Co.):** Net credit sales \$1,200,000; beginning A/R \$90,000; ending A/R \$110,000.

$$
\frac{\$1{,}200{,}000}{(\$90{,}000 + \$110{,}000)/2} = \frac{\$1{,}200{,}000}{\$100{,}000} = 12.0\text{ times}
$$

### Days Sales Outstanding (DSO) {/* #days-sales-outstanding-dso */}

Average number of days to collect cash from a credit sale.

$$
\text{DSO} = \frac{365}{\text{A/R Turnover}}
$$

A lower number is better because cash is collected more quickly.

**Example (Bear Co.):** Using the A/R turnover of 12.0 computed above:

$$
\frac{365}{12.0} \approx 30.4 \text{ days}
$$

<MultipleChoice>

Grizzly Inc. reported net sales of \$2,400,000 for Year 2, of which \$1,825,000 were on credit. Its net accounts receivable were \$140,000 at January 1, Year 2, and \$160,000 at December 31, Year 2. Using a 365-day year, what were Grizzly's days sales outstanding for Year 2?

- 22.8 days
  > This uses total net sales of \$2,400,000. Cash sales never create receivables, so receivable turnover uses net credit sales.
- 28.0 days
  > This uses beginning receivables of \$140,000. Turnover compares a year's sales with the average balance during that year.
- [o] 30.0 days
  > Average receivables are \$150,000, so turnover is \$1,825,000 ÷ \$150,000 = 12.17 times, and 365 ÷ 12.17 = 30.0 days.
- 32.0 days
  > This uses ending receivables of \$160,000. Turnover compares a year's sales with the average balance during that year, not the balance at one date.

Receivable turnover is net credit sales divided by average net receivables: \$1,825,000 ÷ ((\$140,000 + \$160,000) ÷ 2) = 12.17 times. Days sales outstanding is 365 ÷ 12.17 = 30.0 days, which can also be computed directly as \$150,000 ÷ (\$1,825,000 ÷ 365) = \$150,000 ÷ \$5,000 a day.

</MultipleChoice>

### Inventory Turnover {/* #inventory-turnover */}

How many times the company sells and replaces its inventory in a period.

$$
\text{Inventory Turnover} = \frac{\text{Cost of Goods Sold}}{\text{Average Inventory}}
$$

A higher number generally indicates strong sales and less risk of obsolete inventory.

**Example (Kodiak Partners):** Cost of goods sold (COGS) \$730,000; beginning inventory \$160,000; ending inventory \$200,000.

$$
\frac{\$730{,}000}{(\$160{,}000 + \$200{,}000)/2} = \frac{\$730{,}000}{\$180{,}000} \approx 4.06 \text{ times}
$$

### Days in Inventory (DII) {/* #days-in-inventory-dii */}

Average number of days inventory is held before being sold.

$$
\text{Days in Inventory} = \frac{365}{\text{Inventory Turnover}}
$$

**Example (Kodiak Partners):** Use the unrounded turnover of 4.0556 (\$730,000 ÷ \$180,000):

$$
\frac{365}{4.0556} \approx 90.0 \text{ days}
$$

Dividing by the rounded 4.06 gives 89.9 days, a rounding difference only.

### Days Payables Outstanding (DPO) {/* #days-payables-outstanding-dpo */}

Average number of days a company takes to pay its suppliers.

$$
\text{DPO} = \frac{\text{Ending Accounts Payable}}{\text{COGS} / 365}
$$

A higher DPO means the company holds onto cash longer, but a very high DPO may signal strained supplier relationships. Some texts use average accounts payable, or purchases instead of COGS; if a question gives those amounts, use them.

**Example (Kodiak Partners):** Ending accounts payable (A/P) \$95,000; COGS \$730,000.

$$
\frac{\$95{,}000}{\$730{,}000 / 365} = \frac{\$95{,}000}{\$2{,}000} = 47.5 \text{ days}
$$

### Cash Conversion Cycle (CCC) {/* #cash-conversion-cycle-ccc */}

The number of days between paying suppliers for inventory and collecting cash from customers.

$$
\text{CCC} = \text{Days in Inventory} + \text{DSO} - \text{DPO}
$$

A shorter cycle is better because the company turns its investment in inventory into cash faster. When a question gives raw data and asks only for the CCC, compute all three components first, then combine them.

**Example (Kodiak Partners):** Kodiak Partners also has net credit sales of \$1,460,000 and average A/R of \$120,000. That gives an A/R turnover of 12.17 and a DSO of 30.0 days. Using the values computed above for days in inventory (90.0) and DPO (47.5):

$$
90.0 + 30.0 - 47.5 = 72.5 \text{ days}
$$

<MultipleChoice>

Kodiak Partners reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net sales | \$1,460,000 |
| Cost of goods sold | 1,095,000 |
| Inventory, January 1, Year 2 | 140,000 |
| Inventory, December 31, Year 2 | 160,000 |
| Accounts payable, December 31, Year 2 | 90,000 |

Kodiak's days sales outstanding for Year 2 were 36.0 days. Using a 365-day year, what was Kodiak's cash conversion cycle for Year 2?

- 51.0 days
  > This divides inventory and payables by net sales per day (\$4,000) instead of cost of goods sold per day (\$3,000). Both balances are carried at cost, so they are compared with cost of goods sold.
- [o] 56.0 days
  > Days in inventory are \$150,000 ÷ \$3,000 = 50.0 and DPO is \$90,000 ÷ \$3,000 = 30.0, so the cycle is 50.0 + 36.0 - 30.0 = 56.0 days.
- 59.3 days
  > This uses ending inventory of \$160,000, which gives 53.3 days in inventory. Days in inventory compare cost of goods sold with the average inventory held during the year, \$150,000.
- 86.0 days
  > This is days in inventory plus DSO, the operating cycle. The cash conversion cycle also subtracts DPO, because Kodiak does not pay for its inventory until its suppliers' terms run out.

Cost of goods sold per day is \$1,095,000 ÷ 365 = \$3,000. Days in inventory are average inventory of \$150,000 ÷ \$3,000 = 50.0 days, and DPO is ending payables of \$90,000 ÷ \$3,000 = 30.0 days. The cash conversion cycle is 50.0 + 36.0 - 30.0 = 56.0 days: Kodiak's cash is tied up for 56 days between paying its suppliers and collecting from its customers.

</MultipleChoice>

### Total Asset Turnover {/* #total-asset-turnover */}

Measures how efficiently a company uses **all** of its assets to generate sales.

$$
\text{Total Asset Turnover} = \frac{\text{Net Sales}}{\text{Average Total Assets}}
$$

**Example (Panda Industries):** Net sales \$5,000,000; average total assets \$2,500,000.

$$
\frac{\$5{,}000{,}000}{\$2{,}500{,}000} = 2.0 \text{ times}
$$

### Fixed Asset Turnover {/* #fixed-asset-turnover */}

Measures how efficiently a company uses its **property, plant, and equipment** (PP\&E) to generate sales.

$$
\text{Fixed Asset Turnover} = \frac{\text{Net Sales}}{\text{Average Net Fixed Assets}}
$$

**Example (Panda Industries):** Net sales \$5,000,000; average net PP\&E \$1,250,000.

$$
\frac{\$5{,}000{,}000}{\$1{,}250{,}000} = 4.0 \text{ times}
$$

Fixed asset turnover is especially useful for capital-intensive industries such as manufacturing and utilities. A low ratio may indicate over-investment in plant assets or underused capacity.

<MultipleChoice>

Panda Industries reported net sales of \$3,900,000 for Year 2, and its average total assets for the year were \$2,600,000. Its property, plant, and equipment were:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Property, plant, and equipment, at cost | \$2,000,000 | \$2,400,000 |
| Accumulated depreciation | 800,000 | 1,000,000 |

What was Panda's fixed asset turnover for Year 2?

- 1.77 times
  > This uses average PP\&E at cost, \$2,200,000. The ratio uses net fixed assets, after accumulated depreciation.
- 2.79 times
  > This uses ending net PP\&E of \$1,400,000. Sales are earned over the whole year, so they are compared with the average net fixed assets used during it.
- [o] 3.00 times
  > Net PP\&E averages (\$1,200,000 + \$1,400,000) ÷ 2 = \$1,300,000, and \$3,900,000 ÷ \$1,300,000 = 3.00 times.
- 3.25 times
  > This uses beginning net PP\&E of \$1,200,000. The assets added during the year also helped produce sales, so the ratio uses the average of the beginning and ending balances.

Fixed asset turnover is net sales divided by average net fixed assets. Net PP\&E was \$2,000,000 - \$800,000 = \$1,200,000 at the start of the year and \$2,400,000 - \$1,000,000 = \$1,400,000 at the end, an average of \$1,300,000, so turnover is \$3,900,000 ÷ \$1,300,000 = 3.00 times. Average total assets belong in total asset turnover (\$3,900,000 ÷ \$2,600,000 = 1.50 times), not in this ratio.

</MultipleChoice>

---

## Solvency (Leverage) Ratios {/* #solvency-leverage-ratios */}

These ratios measure long-term financial health and the degree to which a company relies on debt financing.

### Debt-to-Assets Ratio {/* #debt-to-assets-ratio */}

The percentage of total assets financed by debt. It is also called the **total debt ratio**.

$$
\text{Debt-to-Assets} = \frac{\text{Total Liabilities}}{\text{Total Assets}}
$$

A lower ratio means less risk. A ratio of 0.6 means creditors fund 60% of the assets.

**Example (Cub Entertainment):** Total liabilities \$600,000; total assets \$1,000,000.

$$
\frac{\$600{,}000}{\$1{,}000{,}000} = 0.60
$$

<MultipleChoice>

At December 31, Year 2, Cub Entertainment reported current liabilities of \$180,000, long-term notes payable of \$420,000, and total stockholders' equity of \$900,000. What was Cub's debt-to-assets ratio at December 31, Year 2?

- 0.28
  > This counts only the long-term notes. Total liabilities include current liabilities too, so the numerator is \$600,000.
- [o] 0.40
  > Total liabilities are \$180,000 + \$420,000 = \$600,000, and total assets are \$600,000 + \$900,000 = \$1,500,000, so the ratio is 0.40.
- 0.60
  > This divides equity by total assets, the share of the assets that owners finance. The debt-to-assets ratio measures the share that creditors finance.
- 0.67
  > This divides total liabilities by equity, which is the debt-to-equity ratio. The debt-to-assets ratio divides total liabilities by total assets.

Total assets equal total liabilities plus equity: \$600,000 + \$900,000 = \$1,500,000. The debt-to-assets ratio is \$600,000 ÷ \$1,500,000 = 0.40, so creditors finance 40% of Cub's assets and owners the other 60%. The debt-to-equity ratio, \$600,000 ÷ \$900,000 = 0.67, describes the same leverage from another angle.

</MultipleChoice>

### Debt-to-Equity Ratio {/* #debt-to-equity-ratio */}

Compares total obligations to owners' equity.

$$
\text{Debt-to-Equity} = \frac{\text{Total Liabilities}}{\text{Total Equity}}
$$

A ratio of 1.0 means debt and equity are equal. Higher values indicate greater financial risk.

**Example (Cub Entertainment):** Total liabilities \$600,000; total equity \$400,000.

$$
\frac{\$600{,}000}{\$400{,}000} = 1.50
$$

<MultipleChoice>

At December 31, Year 2, Cub Entertainment had total assets of \$2,000,000 and total liabilities of \$1,200,000. On that date it issued common stock for \$200,000 in cash and used the cash to retire \$200,000 of long-term notes payable. What was Cub's debt-to-equity ratio immediately after the two transactions?

- [o] 1.00
  > Liabilities fall to \$1,000,000 and equity rises to \$1,000,000, so the ratio is \$1,000,000 ÷ \$1,000,000 = 1.00.
- 1.25
  > This reduces liabilities to \$1,000,000 but leaves equity at \$800,000. Issuing the stock raised equity by \$200,000, so both parts of the ratio change.
- 1.50
  > This is the ratio before the transactions (\$1,200,000 ÷ \$800,000). Total assets end where they started, but the financing shifts from debt to equity.
- 2.00
  > This divides total assets by equity (\$2,000,000 ÷ \$1,000,000), which is the equity multiplier. The debt-to-equity ratio divides total liabilities by equity.

Before the transactions, equity was \$2,000,000 - \$1,200,000 = \$800,000, and the debt-to-equity ratio was 1.50. Issuing the stock adds \$200,000 to cash and equity, and retiring the notes takes \$200,000 out of cash and liabilities. Total assets end at \$2,000,000, liabilities at \$1,000,000, and equity at \$1,000,000, so the ratio falls to 1.00. Exchanging debt for equity lowers leverage without changing the size of the company.

</MultipleChoice>

### Equity Multiplier {/* #equity-multiplier */}

Shows how many dollars of assets are supported by each dollar of equity. It is one of the three components of the DuPont framework.

$$
\text{Equity Multiplier} = \frac{\text{Average Total Assets}}{\text{Average Total Equity}}
$$

**Example (Cub Entertainment):** Average total assets \$1,000,000; average total equity \$400,000.

$$
\frac{\$1{,}000{,}000}{\$400{,}000} = 2.50
$$

An equity multiplier of 2.50 means the company holds \$2.50 of assets for every \$1.00 of equity. Debt finances the other \$1.50. Because total assets equal total liabilities plus total equity, the equity multiplier is always 1 plus the debt-to-equity ratio: 1 + 1.50 = 2.50 for Cub Entertainment.

### Times Interest Earned (TIE) Ratio {/* #times-interest-earned-tie-ratio */}

Measures the ability to cover interest payments from operating profit, measured as earnings before interest and taxes (EBIT).

$$
\text{TIE} = \frac{\text{EBIT}}{\text{Interest Expense}}
$$

A higher number is safer. A TIE of 5 means operating profit can cover interest five times over. EBIT is **not** net income: if a question gives net income, add back interest expense and income tax expense to get EBIT.

**Example (Sloth Security):** EBIT \$250,000; interest expense \$50,000.

$$
\frac{\$250{,}000}{\$50{,}000} = 5.0 \text{ times}
$$

Lenders often write ratios like TIE, debt-to-equity, and the current ratio into loan agreements as covenants. The [Long-Term Liabilities and Bonds](../liabilities/long-term-liabilities-and-bonds.md) chapter shows a covenant compliance check.

<MultipleChoice>

Sloth Security reported the following for Year 1:

| Item | Amount |
|---|---:|
| Net income | \$210,000 |
| Income tax expense | 70,000 |
| Interest expense | 40,000 |
| Depreciation expense | 30,000 |

What was Sloth's times interest earned ratio for Year 1?

- 5.25 times
  > This divides net income by interest expense. TIE uses EBIT, so interest and income taxes are added back to net income first.
- 7.00 times
  > This adds back income taxes but not interest, which gives income before taxes. EBIT is earnings before interest as well as taxes.
- [o] 8.00 times
  > EBIT is \$210,000 + \$70,000 + \$40,000 = \$320,000, and \$320,000 ÷ \$40,000 = 8.00 times.
- 8.75 times
  > This also adds back depreciation, which gives EBITDA. TIE uses EBIT, so depreciation stays deducted.

Times interest earned is EBIT divided by interest expense. Starting from net income, add back income tax expense and interest expense: \$210,000 + \$70,000 + \$40,000 = \$320,000, and \$320,000 ÷ \$40,000 = 8.00 times. Depreciation is an operating expense, so it stays in EBIT; adding it back gives EBITDA, a different measure.

</MultipleChoice>

---

## Profitability Ratios {/* #profitability-ratios */}

These ratios measure how well the company generates profit from its operations.

### Gross Profit Margin {/* #gross-profit-margin */}

The percentage of each sales dollar remaining after the cost of the goods sold.

$$
\text{Gross Profit Margin} = \frac{\text{Net Sales} - \text{COGS}}{\text{Net Sales}}
$$

**Example (Bear Co.):** Net sales \$1,200,000; COGS \$720,000.

$$
\frac{\$1{,}200{,}000 - \$720{,}000}{\$1{,}200{,}000} = \frac{\$480{,}000}{\$1{,}200{,}000} = 40\%
$$

<MultipleChoice>

Kodiak Partners reported the following for Year 2:

| Item | Amount |
|---|---:|
| Gross sales | \$2,100,000 |
| Sales returns and allowances | 70,000 |
| Sales discounts | 30,000 |
| Cost of goods sold | 1,300,000 |
| Operating expenses | 460,000 |

What was Kodiak's gross profit margin for Year 2?

- [o] 35.0%
  > Net sales are \$2,100,000 - \$70,000 - \$30,000 = \$2,000,000, gross profit is \$2,000,000 - \$1,300,000 = \$700,000, and \$700,000 ÷ \$2,000,000 = 35.0%.
- 38.1%
  > This uses gross sales of \$2,100,000. Returns, allowances, and discounts reduce the revenue Kodiak keeps, so the margin is measured on net sales.
- 53.8%
  > This divides gross profit by cost of goods sold, which is the markup on cost. The gross profit margin divides gross profit by net sales.
- 65.0%
  > This divides cost of goods sold by net sales, the cost ratio. The gross profit margin is what remains of each sales dollar after that cost.

Gross profit margin is (net sales - cost of goods sold) ÷ net sales. Net sales are gross sales less returns, allowances, and discounts, or \$2,000,000. Gross profit is \$2,000,000 - \$1,300,000 = \$700,000, a margin of 35.0%. Operating expenses come after gross profit, so they affect the net profit margin, not this one.

</MultipleChoice>

### Net Profit Margin {/* #net-profit-margin */}

The percentage of each sales dollar that becomes profit after **all** expenses. It is also called **return on sales**.

$$
\text{Net Profit Margin} = \frac{\text{Net Income}}{\text{Net Sales}}
$$

**Example (Bear Co.):** Net income \$120,000; net sales \$1,200,000.

$$
\frac{\$120{,}000}{\$1{,}200{,}000} = 10\%
$$

### Return on Assets (ROA) {/* #return-on-assets-roa */}

Measures how efficiently management uses assets to generate profit.

$$
\text{ROA} = \frac{\text{Net Income}}{\text{Average Total Assets}}
$$

**Example (Polar Co.):** Net income \$90,000; average total assets \$600,000.

$$
\frac{\$90{,}000}{\$600{,}000} = 15\%
$$

<MultipleChoice>

Polar Co. reported net income of \$108,000 for Year 2, after interest expense of \$20,000. Its total assets were \$560,000 at January 1, Year 2, and \$640,000 at December 31, Year 2, and its average total equity for Year 2 was \$360,000. What was Polar's return on assets for Year 2?

- 16.9%
  > This uses ending total assets of \$640,000. Net income is earned over the whole year, so it is compared with the average assets used during the year.
- [o] 18.0%
  > Average total assets are (\$560,000 + \$640,000) ÷ 2 = \$600,000, and \$108,000 ÷ \$600,000 = 18.0%.
- 19.3%
  > This uses beginning total assets of \$560,000. The assets Polar added during the year also helped produce its income, so the ratio uses the average of the beginning and ending balances.
- 30.0%
  > This divides net income by average equity, which gives return on equity. Return on assets measures income against all the assets the company used, however they were financed.

Return on assets is net income divided by average total assets: \$108,000 ÷ ((\$560,000 + \$640,000) ÷ 2) = \$108,000 ÷ \$600,000 = 18.0%. Polar's average assets are 1.67 times its average equity, so its return on equity is higher, 30.0%. The interest expense is not needed: it has already been deducted in arriving at net income.

</MultipleChoice>

### Return on Equity (ROE) {/* #return-on-equity-roe */}

Measures the return generated for shareholders.

$$
\text{ROE} = \frac{\text{Net Income}}{\text{Average Total Equity}}
$$

**Example (Polar Co.):** Net income \$90,000; average total equity \$300,000.

$$
\frac{\$90{,}000}{\$300{,}000} = 30\%
$$

### Earnings Per Share (Basic EPS) {/* #earnings-per-share-basic-eps */}

The portion of net income allocated to each outstanding share of common stock.

$$
\text{Basic EPS} = \frac{\text{Net Income} - \text{Preferred Dividends}}{\text{Weighted Average Common Shares Outstanding}}
$$

The denominator is the **weighted average** number of shares, not the shares outstanding at year-end. [Public Company Reporting](./public-company-reporting.md) shows how to compute the weighted average and diluted EPS.

**Example (Grizzly Inc.):** Net income \$500,000; preferred dividends \$20,000; weighted average common shares 120,000.

$$
\frac{\$500{,}000 - \$20{,}000}{120{,}000} = \frac{\$480{,}000}{120{,}000} = \$4.00 \text{ per share}
$$

---

## DuPont Analysis {/* #dupont-analysis */}

The DuPont model breaks **return on equity** into three drivers so you can pinpoint *why* ROE changed. Each fraction's denominator cancels the next fraction's numerator, so the product is simply net income divided by average equity:

$$
\text{ROE} = \underbrace{\frac{\text{Net Income}}{\text{Net Sales}}}_{\text{Net Profit Margin}} \times \underbrace{\frac{\text{Net Sales}}{\text{Average Total Assets}}}_{\text{Total Asset Turnover}} \times \underbrace{\frac{\text{Average Total Assets}}{\text{Average Total Equity}}}_{\text{Equity Multiplier}}
$$

The three levers are profitability (margin), asset efficiency (turnover), and leverage (the equity multiplier). Two companies with the same ROE can get there very differently, and a question may ask which lever drove a change.

**Example (Polar Co.):** Polar Co. has net sales of \$900,000, net income of \$90,000, average total assets of \$600,000, and average total equity of \$300,000.

| Component | Calculation | Result |
|-----------|------------|--------|
| Net Profit Margin | \$90,000 ÷ \$900,000 | 10.0% |
| Total Asset Turnover | \$900,000 ÷ \$600,000 | 1.50× |
| Equity Multiplier | \$600,000 ÷ \$300,000 | 2.00× |
| **ROE** | 10.0% × 1.50 × 2.00 | **30.0%** |

The result matches the direct ROE calculation above (\$90,000 ÷ \$300,000 = 30%). Now suppose Polar borrowed to buy back some of its shares. Ignoring the added interest, its margin and turnover would not change, but lower equity would raise the equity multiplier and therefore ROE. DuPont analysis shows that the higher ROE came from leverage, not from better operations.

<MultipleChoice>

For Year 2, Kodiak Corp. had a net profit margin of 8% and a total asset turnover of 1.5 times. Its average total liabilities were 1.5 times its average total equity. What was Kodiak's return on equity for Year 2?

- 12.0%
  > This is margin times turnover, which is return on assets. ROE also multiplies by the equity multiplier to capture leverage.
- 18.0%
  > This uses the debt-to-equity ratio of 1.5 as the equity multiplier. The multiplier is assets divided by equity, which is 1 plus the debt-to-equity ratio, or 2.5.
- 20.0%
  > This multiplies margin by the equity multiplier and leaves out total asset turnover.
- [o] 30.0%
  > Net profit margin × total asset turnover × equity multiplier = 8% × 1.5 × 2.5 = 30%.

Because assets equal liabilities plus equity, assets are 2.5 times equity when liabilities are 1.5 times equity, so the equity multiplier is 2.5. DuPont analysis then gives ROE = 8% × 1.5 × 2.5 = 30%. Return on assets is 8% × 1.5 = 12%, and leverage multiplies it to the return on equity.

</MultipleChoice>

<MultipleChoice>

Polar Co. reported the following:

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Net sales | \$1,000,000 | \$1,200,000 |
| Net income | 60,000 | 72,000 |
| Average total assets | 800,000 | 960,000 |
| Average total equity | 400,000 | 400,000 |

Polar's return on equity rose from 15.0% in Year 1 to 18.0% in Year 2. Which of the following explains the increase?

- [o] A higher equity multiplier
  > Average assets per dollar of average equity rose from 2.00 (\$800,000 ÷ \$400,000) to 2.40 (\$960,000 ÷ \$400,000). Polar financed its growth with liabilities, not new equity.
- A higher net profit margin
  > Net income grew, but so did sales: the margin was 6.0% in both years (\$60,000 ÷ \$1,000,000 and \$72,000 ÷ \$1,200,000).
- A higher return on assets
  > Return on assets is net profit margin times total asset turnover, and it was 7.5% in both years. The increase came from leverage, which return on assets leaves out.
- A higher total asset turnover
  > Sales rose by 20%, but average total assets rose by 20% too, so turnover was 1.25 times in both years.

DuPont analysis splits ROE into margin, turnover, and leverage. Polar's net profit margin was 6.0% and its total asset turnover 1.25 times in both years, so its return on assets stayed at 7.5%. Only the equity multiplier changed, from 2.00 to 2.40: Year 1 ROE is 6.0% × 1.25 × 2.00 = 15.0%, and Year 2 ROE is 6.0% × 1.25 × 2.40 = 18.0%. The higher return to shareholders came from financing more assets with debt, which also adds to Polar's risk.

</MultipleChoice>

---

## Performance Metrics {/* #performance-metrics */}

Several widely used metrics combine financial statement amounts with market data or add back noncash charges.

### EBITDA {/* #ebitda */}

**Earnings before interest, taxes, depreciation, and amortization (EBITDA)** approximates the cash earnings generated by operations before financing costs and taxes. It is not a GAAP measure.

$$
\text{EBITDA} = \text{Net Income} + \text{Interest} + \text{Taxes} + \text{Depreciation} + \text{Amortization}
$$

Equivalently, EBITDA = EBIT + depreciation and amortization.

**Example (Sloth Security):** EBIT \$250,000; depreciation and amortization \$40,000. EBITDA = \$250,000 + \$40,000 = **\$290,000**.

<MultipleChoice>

Grizzly Inc. reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net income | \$300,000 |
| Income tax expense | 90,000 |
| Interest expense | 50,000 |
| Depreciation expense | 70,000 |
| Amortization of intangible assets | 30,000 |
| Dividends paid | 40,000 |

What was Grizzly's EBITDA for Year 2?

- \$440,000
  > This is EBIT: net income plus interest and taxes. EBITDA also adds back depreciation and amortization.
- \$450,000
  > This adds back interest, depreciation, and amortization but not income tax expense. EBITDA is earnings before taxes as well.
- \$510,000
  > This adds back depreciation but not the amortization of intangible assets. EBITDA adds back both noncash charges.
- [o] \$540,000
  > Net income of \$300,000, plus interest (\$50,000), taxes (\$90,000), depreciation (\$70,000), and amortization (\$30,000).

EBITDA = net income + interest + taxes + depreciation + amortization = \$300,000 + \$50,000 + \$90,000 + \$70,000 + \$30,000 = \$540,000, which is also EBIT of \$440,000 plus \$100,000 of depreciation and amortization. Dividends are distributions of earnings, not expenses, so they do not enter the calculation.

</MultipleChoice>

### Price-to-Earnings (P/E) Ratio {/* #price-to-earnings-pe-ratio */}

The **P/E ratio** shows how much investors pay for each dollar of earnings. A high P/E usually signals that the market expects strong growth.

$$
\text{P/E Ratio} = \frac{\text{Market Price per Common Share}}{\text{Earnings per Share}}
$$

**Example (Grizzly Inc.):** EPS is \$4.00 (computed above) and the stock trades at \$60. P/E = \$60 ÷ \$4.00 = **15.0**.

### Dividend Payout Ratio {/* #dividend-payout-ratio */}

The **dividend payout ratio** shows the share of earnings paid out to common shareholders as dividends. The rest is retained in the business.

$$
\text{Dividend Payout Ratio} = \frac{\text{Dividends per Common Share}}{\text{Earnings per Share}}
$$

**Example (Grizzly Inc.):** Grizzly pays common dividends of \$1.20 per share. Payout = \$1.20 ÷ \$4.00 = **30%**, so 70% of earnings available to common shareholders is retained.

Asset turnover is often listed as a performance metric as well; it is covered with the activity ratios above.

<MultipleChoice>

Grizzly Inc. reported net income of \$650,000 for Year 2. It declared and paid \$50,000 of dividends on its nonconvertible preferred stock and \$1.20 per share of dividends on its 200,000 shares of common stock, which were outstanding all year. Its common stock closed the year at \$45 per share. What was Grizzly's dividend payout ratio for Year 2?

- 2.7%
  > This divides the dividend per share by the \$45 market price, which gives the dividend yield. The payout ratio compares dividends with earnings, not with the price of the stock.
- 36.9%
  > This uses EPS of \$3.25, net income divided by common shares. EPS measures the earnings available to common shareholders, so preferred dividends are subtracted first.
- [o] 40.0%
  > EPS is (\$650,000 - \$50,000) ÷ 200,000 = \$3.00, and \$1.20 ÷ \$3.00 = 40.0%.
- 44.6%
  > This divides all dividends, preferred included, by net income: \$290,000 ÷ \$650,000. The payout ratio measures the share of common earnings paid to common shareholders.

The dividend payout ratio is dividends per common share divided by EPS. Basic EPS subtracts the preferred dividends: (\$650,000 - \$50,000) ÷ 200,000 = \$3.00. Grizzly paid out \$1.20 ÷ \$3.00 = 40.0% of its earnings available to common shareholders and kept the other 60%. The market price is used in the price-to-earnings ratio (\$45 ÷ \$3.00 = 15.0), not in the payout ratio.

</MultipleChoice>

---

## Comprehensive Worked Example: Cub Entertainment {/* #comprehensive-worked-example-cub-entertainment */}

Below is a condensed set of financial data for **Cub Entertainment** for the year ended December 31, 2024. All sales are on credit, so net credit sales equal net sales. Every ratio below is computed from this single data set.

| Item | Amount |
|------|-------:|
| Cash | \$80,000 |
| Marketable Securities | \$20,000 |
| Net Accounts Receivable (ending) | \$150,000 |
| Net Accounts Receivable (beginning) | \$130,000 |
| Inventory (ending) | \$200,000 |
| Inventory (beginning) | \$180,000 |
| Other Current Assets | \$50,000 |
| **Total Current Assets** | **\$500,000** |
| Net Fixed Assets (ending) | \$700,000 |
| Net Fixed Assets (beginning) | \$600,000 |
| **Total Assets (ending)** | **\$1,200,000** |
| **Total Assets (beginning)** | **\$1,000,000** |
| Accounts Payable (ending) | \$100,000 |
| Other Current Liabilities | \$150,000 |
| **Total Current Liabilities** | **\$250,000** |
| Long-Term Debt | \$350,000 |
| **Total Liabilities** | **\$600,000** |
| **Total Equity (ending)** | **\$600,000** |
| **Total Equity (beginning)** | **\$500,000** |
| Net Credit Sales | \$2,000,000 |
| COGS | \$1,200,000 |
| Depreciation and Amortization | \$50,000 |
| EBIT | \$300,000 |
| Interest Expense | \$40,000 |
| Income Tax Expense | \$60,000 |
| **Net Income** | **\$200,000** |
| Cash Flow from Operations | \$280,000 |
| Preferred Dividends | \$10,000 |
| Common Dividends (\$0.90 per share) | \$90,000 |
| Weighted Average Common Shares | 100,000 |
| Market Price per Common Share | \$38 |

### Computed Ratios {/* #computed-ratios */}

The formulas are in the summary table that follows.

| Ratio | Calculation | Result |
|-------|-------------|--------|
| Current Ratio | \$500,000 ÷ \$250,000 | **2.00** |
| Quick Ratio | (\$80k + \$20k + \$150k) ÷ \$250k | **1.00** |
| Operating Cash Flow Ratio | \$280,000 ÷ \$250,000 | **1.12** |
| A/R Turnover | \$2,000k ÷ \$140k | **14.29×** |
| DSO | 365 ÷ 14.29 | **25.5 days** |
| Inventory Turnover | \$1,200k ÷ \$190k | **6.32×** |
| Days in Inventory | 365 ÷ 6.32 | **57.8 days** |
| DPO | \$100k ÷ \$3,288 | **30.4 days** |
| Cash Conversion Cycle | 57.8 + 25.5 - 30.4 | **52.9 days** |
| Total Asset Turnover | \$2,000k ÷ \$1,100k | **1.82×** |
| Fixed Asset Turnover | \$2,000k ÷ \$650k | **3.08×** |
| Debt-to-Assets | \$600k ÷ \$1,200k | **0.50** |
| Debt-to-Equity | \$600k ÷ \$600k | **1.00** |
| Equity Multiplier | \$1,100k ÷ \$550k | **2.00** |
| TIE | \$300k ÷ \$40k | **7.50×** |
| Gross Profit Margin | \$800k ÷ \$2,000k | **40.0%** |
| Net Profit Margin | \$200k ÷ \$2,000k | **10.0%** |
| ROA | \$200k ÷ \$1,100k | **18.2%** |
| ROE | \$200k ÷ \$550k | **36.4%** |
| DuPont ROE | 10.0% × 1.82 × 2.00 | **36.4%** |
| Basic EPS | \$190k ÷ 100k | **\$1.90** |
| EBITDA | \$300k + \$50k | **\$350,000** |
| P/E Ratio | \$38 ÷ \$1.90 | **20.0** |
| Dividend Payout Ratio | \$0.90 ÷ \$1.90 | **47.4%** |

The DuPont ROE matches the direct ROE calculation, which makes it a useful self-check. The equity accounts also tie: beginning equity of \$500,000 plus net income of \$200,000 minus total dividends of \$100,000 equals ending equity of \$600,000.

---

## Summary Reference Table {/* #summary-reference-table */}

| Ratio | Formula | "Good" Direction |
|-------|---------|-----------------|
| Current Ratio | Current assets ÷ Current liabilities | Higher (≥ 1.0) |
| Quick Ratio | (Cash + Marketable securities + Net A/R) ÷ Current liabilities | Higher (≥ 1.0) |
| Operating Cash Flow Ratio | Cash flow from operations ÷ Ending current liabilities | Higher (≥ 1.0) |
| A/R Turnover | Net credit sales ÷ Average net A/R | Higher |
| DSO | 365 ÷ A/R turnover | Lower |
| Inventory Turnover | COGS ÷ Average inventory | Higher |
| Days in Inventory | 365 ÷ Inventory turnover | Lower |
| DPO | Ending A/P ÷ (COGS ÷ 365) | Higher (within reason) |
| Cash Conversion Cycle | DII + DSO - DPO | Lower |
| Total Asset Turnover | Net sales ÷ Average total assets | Higher |
| Fixed Asset Turnover | Net sales ÷ Average net fixed assets | Higher |
| Debt-to-Assets | Total liabilities ÷ Total assets | Lower |
| Debt-to-Equity | Total liabilities ÷ Total equity | Lower |
| Equity Multiplier | Average total assets ÷ Average total equity | Lower (less leverage) |
| TIE | EBIT ÷ Interest expense | Higher |
| Gross Profit Margin | (Net sales - COGS) ÷ Net sales | Higher |
| Net Profit Margin (Return on Sales) | Net income ÷ Net sales | Higher |
| ROA | Net income ÷ Average total assets | Higher |
| ROE | Net income ÷ Average total equity | Higher |
| Basic EPS | (Net income - Preferred dividends) ÷ Weighted average shares | Higher |
| EBITDA | Net income + Interest + Taxes + Depreciation + Amortization | Higher |
| P/E Ratio | Market price per share ÷ EPS | Depends on growth expectations |
| Dividend Payout Ratio | Dividends per common share ÷ EPS | Depends on dividend policy |

:::warning[Common Exam Traps]

- **Net credit sales vs. net sales:** A/R turnover technically uses net *credit* sales. If the question gives only net sales, use that.
- **Preferred dividends in EPS:** Always subtract preferred dividends from net income in the numerator of basic EPS.
- **EBIT ≠ net income:** TIE uses EBIT, not net income. Remember to add back interest and taxes.

:::

<MultipleChoice>

At December 31, Year 2, Bear Co. had a current ratio of 1.8 and a quick ratio of 0.9. Which of the following transactions would increase Bear's quick ratio without changing its current ratio?

- Collecting accounts receivable in cash
  > Cash and receivables are both quick assets, so collecting a receivable changes neither total. Both ratios stay where they are.
- Paying accounts payable with cash
  > Cash and current liabilities fall by the same amount. That raises the current ratio, which is above 1.0, and lowers the quick ratio, which is below 1.0.
- Purchasing inventory on credit
  > Inventory and payables rise by the same amount. The current ratio falls toward 1.0, and the quick ratio falls because current liabilities grow while quick assets do not.
- [o] Selling inventory at cost for cash
  > Inventory turns into the same amount of cash, so current assets do not change. Quick assets rise, because cash counts in the quick ratio and inventory does not.

A transaction that swaps one current asset for another leaves the current ratio unchanged. It moves the quick ratio only when value passes between a quick asset and inventory or prepaids. Suppose Bear has current assets of \$180,000, quick assets of \$90,000, and current liabilities of \$100,000. Selling \$10,000 of inventory at cost leaves the current ratio at 1.8 and raises the quick ratio to \$100,000 ÷ \$100,000 = 1.0. Selling above cost would raise both ratios.

</MultipleChoice>

---

## Variance Analysis (Actual vs. Plan) {/* #variance-analysis-actual-vs-plan */}

Ratios compare one part of the statements with another. **Variance analysis** compares actual results with the **budget** (or business plan) to show where performance beat or fell short of expectations. A **variance** is the difference between the actual and budgeted amount for a line item. It is **favorable (F)** if it makes income higher than planned and **unfavorable (U)** if it makes income lower, so revenue and cost variances read in opposite directions:

| Variance Type | Favorable (F) | Unfavorable (U) |
|---|---|---|
| **Revenue** | Actual > Budget | Actual < Budget |
| **Expense / Cost** | Actual < Budget | Actual > Budget |

### Example: Budget Variance Analysis {/* #example-budget-variance-analysis */}

Panda Industries compared its quarterly budget with actual results:

| Line Item | Budget | Actual | Variance | F / U |
|---|---:|---:|---:|:---:|
| Sales revenue | \$500,000 | \$475,000 | (\$25,000) | U |
| Cost of goods sold | \$300,000 | \$280,000 | \$20,000 | F |
| **Gross profit** | **\$200,000** | **\$195,000** | **(\$5,000)** | **U** |
| Operating expenses | \$120,000 | \$130,000 | (\$10,000) | U |
| **Operating income** | **\$80,000** | **\$65,000** | **(\$15,000)** | **U** |

COGS came in \$20,000 below plan, a favorable variance. The \$25,000 revenue shortfall and the \$10,000 operating expense overrun more than offset it, producing a \$15,000 unfavorable variance in operating income.

<MultipleChoice>

Bear Co. prepared the following budget for Year 2 and reported the following actual results:

| Line item | Budget | Actual |
|---|---:|---:|
| Sales revenue | \$800,000 | \$840,000 |
| Cost of goods sold | 480,000 | 520,000 |
| Operating expenses | 200,000 | 190,000 |

What were Bear's cost of goods sold variance and its operating income variance for Year 2, respectively?

- \$40,000 favorable; \$10,000 favorable
  > The operating income variance is right, but a cost that runs above budget lowers income, so the cost of goods sold variance is unfavorable.
- \$40,000 favorable; \$90,000 favorable
  > This reads the cost overrun as favorable and adds it to the \$40,000 sales variance and the \$10,000 operating expense variance. A cost variance is favorable only when actual cost is below budget.
- \$40,000 unfavorable; \$10,000 unfavorable
  > This treats the \$10,000 of operating expenses below budget as unfavorable. Spending less than planned raises income, so that variance is favorable, and the three variances net to \$10,000 favorable.
- [o] \$40,000 unfavorable; \$10,000 favorable
  > Cost of goods sold ran \$40,000 over budget, which lowers income. Operating income was \$130,000 against a budget of \$120,000, \$10,000 better than planned.

Budgeted operating income is \$800,000 - \$480,000 - \$200,000 = \$120,000, and actual operating income is \$840,000 - \$520,000 - \$190,000 = \$130,000, a \$10,000 favorable variance. It combines a \$40,000 favorable sales variance, a \$40,000 unfavorable cost of goods sold variance, and a \$10,000 favorable operating expense variance. Much of the cost overrun may simply come with the higher sales, which is why a variance tells you where to look rather than what went wrong.

</MultipleChoice>

### Reading Variances with Care {/* #reading-variances-with-care */}

"Favorable" describes the effect on income, not whether the result is good. Panda's favorable COGS variance may simply reflect lower sales volume rather than better cost control, and advertising spending well below plan is a favorable cost variance that could signal underinvestment. Variances are also only as good as the budget behind them: an unrealistic budget produces misleading variances, a single period does not reveal trends, and netting favorable against unfavorable variances can hide problems. A variance tells you where to look; it does not explain why results differed from plan.

<MultipleChoice>

Bear Co. budgeted \$100,000 of advertising expense for Year 2 and spent \$60,000. Its sales revenue for Year 2 was 15% below budget. Which of the following statements about the advertising variance is most appropriate?

- Favorable, and evidence of better cost control
  > The label is right, but "favorable" describes only the effect on income. Spending far less than planned may reflect cuts that cost sales rather than efficiency, and sales did fall short.
- Unfavorable, because spending fell short of the plan
  > Spending less than budgeted on a cost makes income higher than planned, so the variance is favorable, whatever the reason for it.
- [o] Favorable, but possibly a sign of underinvestment
  > Actual cost was \$40,000 below budget, which raises income, so the variance is favorable. With sales also below budget, the cut may have cost Bear sales, so the variance shows where to look rather than proving good management.
- Unfavorable, because sales fell short of the budget
  > The sales shortfall is a separate, unfavorable revenue variance. The advertising variance compares actual with budgeted advertising cost, and spending less is favorable.

A cost variance is favorable when actual cost is below budget, because it makes income higher than planned: \$100,000 - \$60,000 = \$40,000 favorable. But "favorable" describes the effect on income, not whether the result is good. Advertising well below plan, in a year when sales fell 15% short of budget, may signal underinvestment rather than better cost control. A variance tells you where to look; it does not explain why results differed from plan.

</MultipleChoice>
