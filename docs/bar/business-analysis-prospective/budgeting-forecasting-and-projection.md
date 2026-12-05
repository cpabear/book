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

---

## Budgeting Overview {/* #budgeting-overview */}

A budget does four jobs at once. It forces **planning**, because management must put numbers on its goals. It aids **coordination**, because the sales plan drives the production plan, which drives purchasing and hiring. It supports **control**, because actual results can be measured against it. And it allows **performance evaluation**, through the variance analysis covered in [Variance Analysis](../business-analysis-historical/variance-analysis.md).

Budgets fall into three broad types:

| Budget Type | Scope |
|---|---|
| **Operating budget** | Revenue, production, and operating expense plans for the coming period |
| **Financial budget** | Cash budget, budgeted balance sheet, and budgeted statement of cash flows |
| **Capital budget** | Long-term investments in plant, equipment, and other capital assets |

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

---

## Projection Techniques: Pro Forma Financial Statements {/* #projection-techniques-pro-forma-financial-statements */}

Pro forma statements show what the financial statements will look like if a given set of assumptions holds. A typical build follows four steps:

1. **Start with the sales forecast.** Apply a supportable growth rate to historical revenue.
2. **Model cost behavior.** Use fixed and variable cost relationships to project COGS and operating expenses.
3. **Project the balance sheet.** Estimate receivables, inventory, payables, and capital spending using turnover ratios or percentage-of-sales relationships.
4. **Derive the cash flows.** Build operating, investing, and financing cash flows from the projected income statement and the changes in the projected balance sheet.

Every assumption should be traceable to historical data, a contract, or a documented management decision. "Revenue will double" with no support is not a budget assumption.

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

---

## Common Pitfalls {/* #common-pitfalls */}

:::caution[Common Pitfalls]

- **Using a static budget to evaluate performance.** It mixes volume effects with efficiency effects. Use a flexible budget.
- **Ignoring the collection lag.** Sales recognized in one month may be collected over the next one or two months, and uncollectible amounts are never collected.
- **Including noncash items.** Depreciation is an expense but not a cash payment. Leave it out of cash disbursements.
- **Accepting unsupported assumptions.** Every growth rate and cost estimate should trace to evidence.

:::
