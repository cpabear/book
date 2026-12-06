---
uid: bar-budgeting-forecasting-and-projection
---

# Budgeting, Forecasting, and Projection

Historical analysis asks what happened. Planning asks what will happen, and what the entity should do about it. Three related tools turn strategy into numbers. A **budget** sets targets for a future period. A **forecast** estimates future outcomes from historical data and statistical methods. A **projection** models results under one or more hypothetical ("what-if") assumptions.

The BAR section tests whether you can prepare a budget from supportable assumptions, use forecasting techniques to model revenue, costs, and profit, run planning analyses such as sensitivity and breakeven, and judge a forecast's reasonableness with ratios and outside indices. This chapter starts with the data a plan is built on, then walks through the master budget, forecasting methods, and pro forma projections, and ends with the analysis of the results. The techniques that test a plan (cost-benefit analysis, breakeven analysis, sensitivity analysis, what-if scenarios, and predictive analytics) have a chapter of their own, [Planning Techniques](./planning-techniques.md).

---

## Data Transformation for Budgeting {/* #data-transformation-for-budgeting */}

A budget is only as good as its data. Organizations hold **structured data** (general ledger balances, ERP tables, sales databases) and **unstructured data** (emails, contracts, customer feedback). Before modeling, the raw data has to be transformed into something reliable and usable:

| Step | Description | Example |
|---|---|---|
| **Collecting** | Gathering data from internal and external sources | Exporting 36 months of sales from the ERP system |
| **Cleaning** | Removing duplicates, correcting errors, standardizing formats | Eliminating duplicate invoice records |
| **Scrubbing** | Validating data against business rules and resolving anomalies | Flagging negative unit quantities for review |
| **Structuring** | Organizing data into a consistent, analyzable format | Converting free-text dates to YYYY-MM-DD |
| **Enriching** | Adding external benchmarks or indices to internal data | Appending CPI data for inflation-adjusted projections |

The old rule "garbage in, garbage out" applies. A budget built on duplicate transactions, miscoded accounts, or stale prices produces misleading targets and unreliable variance analysis later.

<MultipleChoice>

Before building its Year 2 sales budget, Panda Industries' analyst exports 36 months of sales orders from its ERP system. She then checks every order line against the company's business rules, flags the lines that show a negative quantity or a ship date earlier than the order date, and sends them to the sales team to resolve. Which data transformation step is she performing?

- Cleaning
  > Cleaning removes duplicate records, corrects known errors, and standardizes formats. Testing each record against business rules and resolving the anomalies it turns up is scrubbing.
- Enriching
  > Enriching adds outside data, such as a price index or an industry benchmark, to the internal records. Nothing from outside the company is being added here.
- [o] Scrubbing
  > Scrubbing validates data against business rules, such as "a quantity cannot be negative", and resolves the anomalies it finds before the data is used.
- Structuring
  > Structuring puts data into a consistent, analyzable format, such as converting free-text dates to one date format. The analyst is testing whether values make sense, not changing how they are recorded.

Exporting the orders from the ERP system is collecting. Checking each line against the company's rules (a quantity cannot be negative, and an order cannot ship before it is placed) and resolving the exceptions with the people who know the facts is scrubbing. If the analyst skipped this step, the bad lines would flow into the sales forecast and every budget built on it, and later into the variance analysis: garbage in, garbage out.

</MultipleChoice>

---

## Budgeting Overview {/* #budgeting-overview */}

A budget does four jobs at once. It forces **planning**, because management must put numbers on its goals. It aids **coordination**, because the sales plan drives the production plan, which drives purchasing and hiring. It supports **control**, because actual results can be measured against it. And it allows **performance evaluation**, through the variance analysis covered in [Variance Analysis](../business-analysis-historical/variance-analysis.md).

Budgets fall into three broad types:

| Budget Type | Scope |
|---|---|
| **Operating budget** | Revenue, production, and operating expense plans for the coming period |
| **Financial budget** | Cash budget, budgeted balance sheet, and budgeted statement of cash flows |
| **Capital budget** | Long-term investments in plant, equipment, and other capital assets |

<MultipleChoice>

Bear Co. is preparing its budgets for Year 2. Which of the following belongs to Bear's financial budget?

- [o] The cash budget, showing monthly receipts and payments
  > The financial budget is made up of the cash budget, the budgeted balance sheet, and the budgeted statement of cash flows, which show how the operating plans affect cash and financial position.
- The production budget, showing units to be made each month
  > Production plans are part of the operating budget, which covers revenue, production, and operating expenses for the coming period.
- The plan to replace a packaging line with new equipment
  > A long-term investment in plant and equipment belongs in the capital budget, not the financial budget.
- The selling and administrative expense budget for the year
  > Selling and administrative costs are operating expenses, so their budget is part of the operating budget.

Budgets fall into three types. The operating budget plans revenue, production, and operating expenses: the sales, production, materials, labor, overhead, and selling and administrative budgets. The financial budget shows what those plans mean for cash and financial position: the cash budget, the budgeted balance sheet, and the budgeted statement of cash flows. The capital budget plans long-term investments in plant, equipment, and other capital assets.

</MultipleChoice>

---

## The Master Budget {/* #the-master-budget */}

The master budget is the organization's complete financial plan. Its parts are linked in sequence: everything starts with the sales forecast and ends with pro forma (projected) financial statements.

```mermaid
graph TD
    A["Sales<br/>budget"] --> B["Production<br/>budget"]
    B --> C["Direct<br/>materials"]
    B --> D["Direct<br/>labor"]
    B --> E["Manufacturing<br/>overhead"]
    A --> F["Selling and<br/>admin"]
    C --> G["Cash<br/>budget"]
    D --> G
    E --> G
    F --> G
    G --> H["Pro forma<br/>income statement"]
    G --> I["Pro forma<br/>balance sheet"]
```

The **sales budget** is the starting point: expected unit sales times the expected selling price. The **production budget** then works out how many units to make, allowing for the inventory the company wants on hand at the end of the period:

$$
\text{Required Production} = \text{Budgeted Sales (units)} + \text{Desired Ending Inventory} - \text{Beginning Inventory}
$$

For example, if Bear Co. expects to sell 10,000 units in April, wants 2,000 units on hand at the end of April, and starts the month with 1,500, it must produce 10,000 + 2,000 - 1,500 = 10,500 units.

The **direct materials budget** applies the same logic to raw materials, and the **direct labor budget** prices the hours needed:

$$
\text{Materials to Purchase} = \text{Production Needs} + \text{Desired Ending Materials} - \text{Beginning Materials}
$$

$$
\text{Budgeted Labor Cost} = \text{Units to Produce} \times \text{Labor Hours per Unit} \times \text{Wage Rate per Hour}
$$

The **manufacturing overhead** and **selling and administrative** budgets separate fixed and variable costs, so that a flexible budget can be prepared later. All of these feed the **cash budget**, which projects cash receipts and payments month by month and shows whether the entity will need to borrow. It is the main tool for short-term cash management.

<MultipleChoice>

Cub Co. budgets sales of 20,000 units for the first quarter of Year 2. It expects to have 3,000 finished units on hand at the start of the quarter and wants 4,500 at the end. Each unit takes 0.5 direct labor hour, and the wage rate is \$24 an hour. Cub applies variable manufacturing overhead at \$6 per direct labor hour. What amount should Cub budget for direct labor cost in the first quarter?

- \$240,000
  > This budgets labor for the 20,000 units to be sold. Labor is needed for the units to be produced, which must also build finished goods inventory by 1,500 units.
- [o] \$258,000
  > Production is 20,000 + 4,500 - 3,000 = 21,500 units, which need 10,750 labor hours at \$24 an hour.
- \$294,000
  > This adds the 4,500 units of desired ending inventory but does not subtract the 3,000 units already on hand, so it budgets production of 24,500 units.
- \$322,500
  > This adds the \$6 overhead rate to the \$24 wage rate. Variable overhead applied on labor hours belongs in the manufacturing overhead budget, not the direct labor budget.

The production budget comes first: 20,000 units to sell + 4,500 desired ending units - 3,000 on hand = 21,500 units to make. Those take 21,500 × 0.5 = 10,750 direct labor hours, so budgeted labor cost is 10,750 × \$24 = \$258,000. The \$6 overhead rate is used in the manufacturing overhead budget, which would show 10,750 × \$6 = \$64,500 of variable overhead for the same hours.

</MultipleChoice>

### Worked Example: Bear Co. Cash Budget {/* #worked-example-bear-co-cash-budget */}

Bear Co. is preparing a cash budget for the second quarter (April through June) using these assumptions:

- **Sales forecast:** March (actual) \$180,000; April \$200,000; May \$240,000; June \$260,000; July \$260,000.
- **Collections:** 60% in the month of sale, 35% in the following month, and 5% uncollectible.
- **Purchases:** 50% of the next month's sales, paid in the month of purchase.
- **Fixed operating expenses:** \$40,000 per month, including \$5,000 of depreciation. The cash portion is \$35,000.
- **Cash balance:** \$25,000 on April 1. Bear Co. wants at least \$20,000 on hand at the end of every month and would borrow to stay above it.

**Step 1: Cash collections**

| Source | April | May | June |
|---|--:|--:|--:|
| Current month sales (60%) | \$120,000 | \$144,000 | \$156,000 |
| Prior month sales (35%) | \$63,000 | \$70,000 | \$84,000 |
| **Total collections** | **\$183,000** | **\$214,000** | **\$240,000** |

**Step 2: Cash disbursements**

| Item | April | May | June |
|---|--:|--:|--:|
| Purchases (50% of next month's sales) | \$120,000 | \$130,000 | \$130,000 |
| Fixed operating expenses (cash portion) | \$35,000 | \$35,000 | \$35,000 |
| **Total disbursements** | **\$155,000** | **\$165,000** | **\$165,000** |

**Step 3: Cash budget summary**

| Line | April | May | June |
|---|--:|--:|--:|
| Beginning cash balance | \$25,000 | \$53,000 | \$102,000 |
| Add: Total collections | \$183,000 | \$214,000 | \$240,000 |
| Less: Total disbursements | (\$155,000) | (\$165,000) | (\$165,000) |
| **Ending cash balance** | **\$53,000** | **\$102,000** | **\$177,000** |

Bear Co. stays above its \$20,000 minimum every month, so it does not need to borrow. The growing balance suggests it will have excess cash by June to invest short term or use to repay debt. Notice two details that exam questions like to test: the 5% of sales that is never collected never appears as a receipt, and depreciation is excluded because it is not a cash payment.

<MultipleChoice>

Panda Industries budgets sales of 12,000 units at \$45 each for the third quarter of Year 2. It expects to have 2,000 finished units on hand at the start of the quarter and wants 3,000 at the end. Each unit uses 4 pounds of material costing \$2.50 a pound. Panda expects to have 9,000 pounds of material on hand at the start of the quarter and wants 10,000 pounds at the end. What amount should Panda budget for purchases of material in the third quarter?

- \$122,500
  > This bases material needs on the 12,000 units sold rather than the 13,000 units to be produced. Production must also build finished goods inventory by 1,000 units.
- \$127,500
  > This reverses the material inventory adjustment, subtracting the desired ending inventory and adding the beginning inventory. Panda must buy enough to raise its material inventory by 1,000 pounds.
- \$130,000
  > This is the cost of the 52,000 pounds used in production. It leaves out the 1,000 pounds Panda plans to add to its material inventory.
- [o] \$132,500
  > Production is 12,000 + 3,000 - 2,000 = 13,000 units, which need 52,000 pounds. Adding the 10,000 pounds of desired ending inventory and subtracting the 9,000 on hand gives 53,000 pounds × \$2.50.

The production budget comes first: 12,000 units to sell + 3,000 desired ending finished units - 2,000 on hand = 13,000 units to make. Those need 13,000 × 4 = 52,000 pounds of material. Purchases are production needs + desired ending material - beginning material = 52,000 + 10,000 - 9,000 = 53,000 pounds, which cost 53,000 × \$2.50 = \$132,500. The \$45 selling price belongs in the sales budget and plays no part in purchases.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners sells only on credit. It collects 50% of each month's sales in the month of sale, 30% in the following month, and 18% in the second month after the sale; the remaining 2% is never collected. Budgeted sales are \$300,000 for March, \$360,000 for April, \$400,000 for May, and \$420,000 for June. What amount should Kodiak budget for cash collections in May?

- \$308,000
  > This leaves out the 18% of March sales collected in May, the second month after the sale. Each month's collections draw on three months of sales.
- \$354,800
  > This reverses the lags, applying 30% to March sales and 18% to April sales. The 30% comes from the month just before May, April, and the 18% from March.
- [o] \$362,000
  > May collects 50% of May's sales (\$200,000), 30% of April's (\$108,000), and 18% of March's (\$54,000).
- \$368,000
  > This collects 20% of March sales in May, including the 2% that is never collected. Uncollectible sales never appear as receipts in a cash budget.

May's collections come from three months of sales: 50% × \$400,000 = \$200,000 from May, 30% × \$360,000 = \$108,000 from April, and 18% × \$300,000 = \$54,000 from March, for a total of \$362,000. June sales have not happened yet and contribute nothing to May. The 2% of each month's sales that is never collected is a bad debt expense in the budgeted income statement but never a cash receipt.

</MultipleChoice>

---

## Budget Approaches {/* #budget-approaches */}

Organizations budget in different ways, and the exam expects you to recognize and compare them.

| Approach | Description | Advantage | Disadvantage |
|---|---|---|---|
| **Static budget** | Prepared for a single activity level | Simple to prepare | Not useful when actual volume differs from plan |
| **Flexible budget** | Restates budgeted costs for the actual activity level achieved | Allows meaningful variance analysis | Requires reliable cost behavior estimates |
| **Rolling (continuous)** | Adds a new period as each period ends | Always covers a full planning horizon | More administrative effort |
| **Zero-based** | Every expense must be justified from zero each period | Removes budgetary slack | Time-consuming |
| **Incremental** | Starts from the prior budget and adjusts | Quick and easy | Carries forward past inefficiencies |
| **Activity-based** | Budgets costs from expected activities and their cost drivers | More accurate where overhead is large | Requires detailed activity analysis |

The static and flexible budgets are the pair most often confused. A static budget stays at the volume originally planned. A flexible budget restates the budget for the volume actually achieved. Comparing actual costs with a static budget mixes the effect of volume with the effect of efficiency, which is why variance analysis uses the flexible budget.

:::tip[Exam Tip]

When a question describes a budget that "adjusts for the actual number of units produced," it is describing a **flexible budget**.

:::

<MultipleChoice>

Cub Co.'s static budget for March, based on making 8,000 units, included these manufacturing costs:

| Cost | Static budget |
|---|---:|
| Direct materials (variable) | \$96,000 |
| Direct labor (variable) | 64,000 |
| Utilities (\$6,000 a month plus \$2 per unit) | 22,000 |
| Supervision (fixed) | 40,000 |
| Depreciation (fixed) | 30,000 |
| **Total** | **252,000** |

Cub actually made 10,000 units in March. What total manufacturing cost should Cub's flexible budget show for March?

- \$252,000
  > This is the static budget for 8,000 units. A flexible budget restates the budget for the 10,000 units actually made.
- [o] \$296,000
  > Materials and labor rise to \$120,000 and \$80,000, utilities to \$6,000 + \$20,000 = \$26,000, and supervision and depreciation stay at \$70,000.
- \$297,500
  > This treats utilities as wholly variable and raises the full \$22,000 by 25%, to \$27,500. Only the \$2 per unit part of a mixed cost changes with volume.
- \$315,000
  > This raises every cost by 25%, including the fixed supervision and depreciation. A flexible budget changes only the variable costs, and the variable part of mixed costs, with volume.

A flexible budget keeps the budgeted cost behavior and applies it to the actual volume. Variable costs per unit are \$12 for materials (\$96,000 ÷ 8,000) and \$8 for labor (\$64,000 ÷ 8,000), so 10,000 units call for \$120,000 and \$80,000. Utilities are \$6,000 + (\$2 × 10,000) = \$26,000. Supervision and depreciation stay at \$40,000 and \$30,000. The total is \$296,000, the benchmark against which March's actual costs should be judged.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s new chief financial officer believes that department managers have built slack into their budgets for years by starting from the prior year's amounts and adding a percentage. For Year 2, she wants each manager to justify every expense, including those that have been in the budget for years, as if it were a new request. Which budgeting approach is she proposing?

- Activity-based budgeting
  > Activity-based budgeting builds costs from expected activities and their cost drivers. It improves accuracy where overhead is large, but it does not require each expense to be justified anew.
- Incremental budgeting
  > Incremental budgeting is the approach the CFO wants to replace. It starts from the prior budget and adjusts it, which carries forward past inefficiencies and slack.
- Rolling budgeting
  > A rolling budget adds a new period as each period ends, so it always covers a full planning horizon. It says nothing about how each expense is justified.
- [o] Zero-based budgeting
  > Zero-based budgeting requires every expense to be justified from zero each period, which removes budgetary slack at the cost of more time and effort.

Incremental budgeting is quick, but because it starts from last year's numbers, it carries forward whatever slack and inefficiency they contain. Zero-based budgeting starts each expense at zero and makes managers justify it, which removes the slack but takes much longer to prepare. Rolling and activity-based budgets answer other problems: keeping a full planning horizon in view, and budgeting overhead from its cost drivers.

</MultipleChoice>

---

## Forecasting Techniques {/* #forecasting-techniques */}

Forecasting turns historical data into estimates of future revenue, cost, and profit. The techniques range from simple extrapolation to statistical models.

**Trend analysis** extends a historical pattern. If Bear Co.'s revenue grew 8%, 9%, and 10% over the past three years, a simple trend projection might assume 10% to 11% growth next year.

A **moving average** smooths short-term fluctuations by averaging the most recent periods. A three-period moving average forecast for period 4 is:

$$
\text{MA}_4 = \frac{\text{Period 1} + \text{Period 2} + \text{Period 3}}{3}
$$

If sales were \$100,000, \$110,000, and \$120,000, the forecast for period 4 is \$110,000. Each period counts equally, so the average lags behind a strong trend.

**Exponential smoothing** gives more weight to recent results. The smoothing constant $\alpha$, between 0 and 1, sets how quickly the forecast responds:

$$
F_{t+1} = \alpha \times A_t + (1 - \alpha) \times F_t
$$

Here $F$ is the forecast and $A$ is the actual result. With $\alpha = 0.3$, a prior forecast of \$100,000, and actual sales of \$110,000, the next forecast is 0.3 × \$110,000 + 0.7 × \$100,000 = \$103,000. An $\alpha$ closer to 1 reacts faster to recent changes.

**Regression analysis** fits a line to historical data to measure how a dependent variable (for example, total cost) moves with one or more independent variables (for example, units produced):

$$
Y = a + bX
$$

$Y$ is the predicted value, $a$ is the intercept (the fixed component), $b$ is the slope (the variable rate), and $X$ is the activity level. Unlike the [high-low method](../business-analysis-historical/managerial-and-cost-accounting.md#separating-mixed-costs-the-high-low-method), regression uses every observation. Two statistics describe the fit. The **correlation coefficient** ($r$, from -1 to +1) shows the strength and direction of the relationship. The **coefficient of determination** ($R^2$, from 0 to 1) shows the share of the variation in $Y$ that $X$ explains. Regression assumes a linear relationship, so look at a scatter plot first. If the data curves, a straight line will mislead.

**Example (Panda Industries):** Panda Industries regresses monthly maintenance cost on machine hours for the past 36 months, which ranged from 3,000 to 7,000 hours. The output shows an intercept of \$12,000, a slope (the coefficient on machine hours) of \$4.50, and an $R^2$ of 0.81. The cost formula is Maintenance Cost = \$12,000 + \$4.50 × Machine Hours, so a month with 5,000 machine hours should cost about \$12,000 + \$22,500 = \$34,500. The $R^2$ of 0.81 means machine hours explain 81% of the variation in monthly maintenance cost; the other 19% comes from factors the model leaves out. The correlation coefficient is the square root, $r = 0.90$, positive because cost rises with hours. Output tables also report a t-statistic for the slope; a value above about 2 (or a p-value below 0.05) suggests the relationship is not just chance.

Two cautions apply to any regression forecast. A strong correlation shows that two things move together, not that one causes the other. And the formula is reliable only within the range of the data (the relevant range): Panda's model says little about a month with 12,000 machine hours. [Planning Techniques](./planning-techniques.md#reading-regression-output) reads a full multiple regression output, with standard errors and p-values, the way an exam exhibit presents it.

<MultipleChoice>

Kodiak Partners regressed its monthly shipping cost on the number of orders shipped, using 24 months in which orders ranged from 2,000 to 5,000 a month. The output shows an intercept of \$6,000, a coefficient of \$4.20 on orders shipped, and an $R^2$ of 0.64. Which of the following conclusions does the output support?

- [o] Orders shipped explain 64% of the variation in monthly shipping cost.
  > $R^2$ is the share of the variation in the dependent variable that the independent variable explains. The other 36% comes from factors the model leaves out.
- The correlation coefficient between orders and shipping cost is 0.64.
  > This confuses $R^2$ with the correlation coefficient. The correlation coefficient is the square root of $R^2$, here 0.80, positive because cost rises with orders.
- About 36% of monthly shipping cost is fixed and does not vary with orders.
  > This reads the unexplained 36% of the variation as the fixed share of cost. The fixed component is the \$6,000 intercept, about 29% of the predicted cost at 3,500 orders; $R^2$ says nothing about how cost splits between fixed and variable.
- A month with 9,000 orders should cost about \$43,800 to ship.
  > The arithmetic follows the formula (\$6,000 + \$4.20 × 9,000), but 9,000 orders is far outside the 2,000 to 5,000 orders in the data. The cost formula is reliable only within that range.

The cost formula is Shipping Cost = \$6,000 + \$4.20 × Orders, so a month with 4,000 orders should cost about \$6,000 + \$16,800 = \$22,800. The $R^2$ of 0.64 means orders explain 64% of the month-to-month variation in shipping cost, and the correlation coefficient is its square root, 0.80. Two cautions limit what the output supports: the formula should not be stretched beyond the 2,000 to 5,000 orders it was fitted on, and a strong fit shows that two things move together, not that one causes the other.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners forecasts monthly sales with exponential smoothing, using a smoothing constant of 0.4. Its forecast for March was \$250,000, and actual sales for March were \$280,000. Actual sales were \$240,000 in January and \$260,000 in February. What is Kodiak's sales forecast for April?

- \$260,000
  > This is a three-month moving average of January through March sales. Exponential smoothing combines the latest actual result with the latest forecast.
- [o] \$262,000
  > The forecast is 0.4 × \$280,000 + 0.6 × \$250,000 = \$112,000 + \$150,000 = \$262,000.
- \$268,000
  > This reverses the weights, applying 0.6 to the actual result and 0.4 to the forecast. The smoothing constant, 0.4, is the weight on the most recent actual result.
- \$280,000
  > This uses March's actual sales as the forecast, which is exponential smoothing with a constant of 1. With a constant of 0.4, only 40% of the latest result enters the forecast.

The next forecast is $\alpha$ times the latest actual plus $(1 - \alpha)$ times the latest forecast: 0.4 × \$280,000 + 0.6 × \$250,000 = \$262,000. Put another way, the forecast moves 40% of the way from the \$250,000 forecast toward the \$280,000 actual: \$250,000 + 0.4 × \$30,000. January and February sales are not needed, because the March forecast already reflects them. A constant closer to 1 would react faster to the jump in March.

</MultipleChoice>

---

## Projection Techniques: Pro Forma Financial Statements {/* #projection-techniques-pro-forma-financial-statements */}

Pro forma statements show what the financial statements will look like if a given set of assumptions holds. A typical build follows four steps:

1. **Start with the sales forecast.** Apply a supportable growth rate to historical revenue.
2. **Model cost behavior.** Use fixed and variable cost relationships to project COGS and operating expenses.
3. **Project the balance sheet.** Estimate receivables, inventory, payables, and capital spending using turnover ratios or percentage-of-sales relationships.
4. **Derive the cash flows.** Build operating, investing, and financing cash flows from the projected income statement and the changes in the projected balance sheet.

Every assumption should be traceable to historical data, a contract, or a documented management decision. "Revenue will double" with no support is not a budget assumption.

Step 3 is often done with the **percentage-of-sales method**. Balance sheet items that rise with sales are projected at their historical percentage of sales: receivables and inventory, fixed assets if the company is already at full capacity, and the accounts payable and accrued liabilities that grow on their own as activity rises (often called spontaneous liabilities). Retained earnings grow by projected net income less dividends. Notes payable, bonds, and stock stay where they are unless the plan changes them. Whatever growth in assets these sources do not cover is the **external financing needed**:

$$
\text{External Financing Needed} = \text{Increase in Assets} - \text{Increase in Spontaneous Liabilities} - \text{Addition to Retained Earnings}
$$

**Example (Bear Co.):** Bear Co. had sales of \$4,000,000 this year and projects \$5,000,000 next year. It is at full capacity, its assets have run at 60% of sales, and its accounts payable and accruals at 15%. It expects a 5% net profit margin and pays out 40% of net income as dividends. Assets must grow by 60% × \$1,000,000 = \$600,000. Payables and accruals supply 15% × \$1,000,000 = \$150,000, and retained earnings supply \$5,000,000 × 5% × 60% = \$150,000. Bear Co. must raise the remaining \$300,000 by borrowing or issuing stock, and the projected balance sheet and cash flows should show which. A company with spare capacity does not need to grow its fixed assets, so its financing need is smaller.

<MultipleChoice>

Polar Inc. had sales of \$5,000,000 in Year 1 and projects sales 20% higher in Year 2. Its current assets have run at 30% of sales, and its accounts payable and accrued liabilities at 10% of sales. Its fixed assets of \$2,000,000 have enough spare capacity to support the higher sales without new investment. Polar expects a net profit margin of 4% in Year 2 and pays out 40% of net income as dividends. Using the percentage-of-sales method, what external financing will Polar need for Year 2?

- [o] \$56,000
  > Current assets grow by 30% × \$1,000,000 = \$300,000. Payables and accruals supply \$100,000, and retained earnings supply \$6,000,000 × 4% × 60% = \$144,000.
- \$80,000
  > This bases the addition to retained earnings on Year 1 sales (\$5,000,000 × 4% × 60% = \$120,000). The earnings retained in Year 2 come from Year 2's projected sales.
- \$156,000
  > This leaves out the \$100,000 increase in payables and accruals. Those liabilities grow with sales and finance part of the new current assets.
- \$456,000
  > This also grows fixed assets in proportion to sales (40% × \$1,000,000 = \$400,000). With spare capacity, Polar can support the higher sales with the fixed assets it already has.

Sales rise by \$1,000,000, to \$6,000,000. Only the assets that must grow with sales count, here current assets, which rise by \$300,000. Spontaneous liabilities supply \$100,000, and retained earnings supply \$144,000 (net income of \$240,000 less dividends of \$96,000). External financing needed is \$300,000 - \$100,000 - \$144,000 = \$56,000. Had the plant been at full capacity, fixed assets would also have had to grow, and the need would have been \$456,000.

</MultipleChoice>

---

## Planning Techniques {/* #planning-techniques */}

Once a base plan exists, management tests it before committing to it. Cost-benefit analysis asks whether a proposal is worth what it costs, breakeven analysis asks how far sales can fall before the plan loses money, sensitivity and what-if analysis ask which assumptions matter and what happens when several change together, and predictive analytics uses statistical models to forecast the inputs and flag risks. [Planning Techniques](./planning-techniques.md) prepares and interprets each of them, running one decision at Bear Co. through them all.

---

## Analyzing Forecasts and Projections {/* #analyzing-forecasts-and-projections */}

A finished forecast still has to pass a reasonableness test. Two tools help.

First, compute the same ratios used in historical analysis (current ratio, gross margin, ROA, ROE, debt-to-equity) on the **projected** statements. Compare them with the entity's historical ratios (is the trend consistent?), with industry benchmarks (is the projection competitive or out of line?), and with debt covenant thresholds (will the entity stay in compliance?).

Second, compare the projection with outside economic and industry indices:

| Index or Benchmark | Question It Answers |
|---|---|
| **GDP growth rate** | Is the projected revenue growth reasonable given expected economic conditions? |
| **Consumer Price Index (CPI)** | Are projected cost increases consistent with expected inflation? |
| **Industry revenue growth** | Is the company projected to gain or lose market share? |
| **Prime rate or SOFR** | Are projected interest costs consistent with expected borrowing rates? |

A projection that departs sharply from the indices needs an explanation. If Kodiak Partners projects 15% revenue growth while its industry is growing 4%, the analyst should look for a supportable reason, such as a new product launch or an acquisition, or revise the assumption downward. A strong historical correlation between a company's sales and an index (for example, housing starts for a building supplier) can also be used to test, or even build, the revenue forecast.

<MultipleChoice>

Kodiak Partners, a building supplier, projects that its revenue will grow 12% in Year 2: 3% from price increases and 9% from selling more units. Economists expect consumer price inflation of 3% and real GDP growth of 2%, and industry revenue, in dollars, is forecast to grow 4%. Kodiak plans no new products, locations, or acquisitions. Which conclusion about the projection is best supported?

- The projection is reasonable because it exceeds expected inflation.
  > Beating inflation says nothing about whether the volume growth is achievable. Revenue growth three times the industry's needs a reason.
- The price assumption is too high because it exceeds GDP growth.
  > Price increases are tested against inflation, not against GDP growth, which measures the real growth of the economy. A 3% price increase matches the 3% expected inflation.
- The projection is too low because industry growth plus inflation is 7%.
  > Industry revenue growth in dollars already includes price increases, so adding inflation counts them twice. Kodiak's 12% is well above the industry's 4%, not below it.
- [o] The volume assumption implies market share gains that need support.
  > The industry's revenue is expected to grow only 4% in dollars, so selling 9% more units means taking share from competitors. With no new products, locations, or acquisitions, that needs a supportable reason.

Test each part of the projection against the index that answers its question. The 3% price assumption matches expected inflation of 3%, so it is reasonable. The 9% volume assumption is the problem: an industry growing 4% in dollars, with prices rising about 3%, is selling only about 1% more units, so Kodiak would have to win a large share of its competitors' customers. Without a new product, location, or acquisition to explain that, the analyst should ask for support or revise the volume assumption downward.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s pro forma balance sheet at December 31, Year 2, shows current assets of \$1,200,000, total assets of \$4,800,000, current liabilities of \$600,000, and total liabilities of \$2,700,000. Polar's loan agreement requires a current ratio of at least 1.5 and a debt-to-equity ratio of no more than 1.2. What is Polar's projected debt-to-equity ratio, and does the projection comply with that covenant, respectively?

- 0.56; complies
  > This divides total liabilities by total assets (\$2,700,000 ÷ \$4,800,000), which is the debt ratio. Debt-to-equity divides by equity, total assets less total liabilities.
- 0.78; complies
  > This inverts the ratio, dividing equity of \$2,100,000 by liabilities of \$2,700,000. Debt-to-equity puts the debt on top.
- [o] 1.29; breaches
  > Equity is \$4,800,000 - \$2,700,000 = \$2,100,000, and \$2,700,000 ÷ \$2,100,000 = 1.29, above the 1.2 maximum.
- 2.29; breaches
  > This divides total assets by equity, which is the equity multiplier. Debt-to-equity puts total liabilities, not total assets, on top.

Projected equity is \$4,800,000 - \$2,700,000 = \$2,100,000, so the projected debt-to-equity ratio is \$2,700,000 ÷ \$2,100,000 = 1.29, above the covenant's 1.2 limit. The current ratio, \$1,200,000 ÷ \$600,000 = 2.0, meets its 1.5 minimum, so the debt covenant is the problem. The analyst should flag it before the plan is adopted: Polar would need to change how the plan is financed, for example with more equity and less borrowing, or reach an agreement with its lender.

</MultipleChoice>

---

## Common Pitfalls {/* #common-pitfalls */}

:::caution[Common Pitfalls]

- **Using a static budget to evaluate performance.** It mixes volume effects with efficiency effects. Use a flexible budget.
- **Ignoring the collection lag.** Sales recognized in one month may be collected over the next one or two months, and uncollectible amounts are never collected.
- **Including noncash items.** Depreciation is an expense but not a cash payment. Leave it out of cash disbursements.
- **Accepting unsupported assumptions.** Every growth rate and cost estimate should trace to evidence.

:::
