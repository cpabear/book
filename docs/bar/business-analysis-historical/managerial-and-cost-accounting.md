---
uid: bar-managerial-and-cost-accounting
---

# Managerial and Cost Accounting

Financial accounting reports to outsiders under GAAP. Managerial and cost accounting serves the people inside the business: it measures what products, services, and activities cost so that managers can plan, set prices, and control operations. Almost every tool it offers starts from one question: how does a cost behave when activity changes?

The BAR blueprint covers managerial and cost accounting in Area I, Group A, Topic 3, with four representative tasks. This chapter serves the first, at the **Application** skill level: "Calculate fixed, variable and mixed costs." It also covers cost-volume-profit (CVP) analysis, which puts that cost behavior to work and whose breakeven calculations the blueprint also lists under budgeting and planning. The other three tasks have chapters of their own. [Costing Methods](./costing-methods.md) covers the task to "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing," and [Variance Analysis](./variance-analysis.md) covers the two Analysis tasks: deriving the right variance analysis for a business scenario, and interpreting sales results by price, volume, and mix.

The chapter begins with how costs are classified, then shows how to split a mixed cost into its fixed and variable parts with the high-low method, and then uses those parts in CVP analysis to find the breakeven point, the volume needed for a target profit, and the margin of safety. It ends with short guides to the two chapters that follow and a summary of formulas.

---

## Cost Classifications {/* #cost-classifications */}

Before choosing a costing method, you need to know how each cost behaves when activity changes.

### Fixed, Variable, and Mixed Costs {/* #fixed-variable-and-mixed-costs */}

| Cost Behavior | Definition | Example |
|---|---|---|
| **Fixed** | Total cost stays the same within the relevant range, whatever the activity level | Annual building lease of \$120,000 |
| **Variable** | Total cost changes in direct proportion to activity | Direct materials at \$4 per unit |
| **Mixed (semi-variable)** | Has both a fixed component and a variable component | Utility bill with a \$500 base charge plus \$0.08 per machine-hour |
| **Step-fixed** | Fixed over a range of activity, then jumps to a new level once a threshold is crossed | One supervisor per 30 employees; a second is hired at employee 31 |

The **relevant range** is the band of activity over which these patterns hold. Outside it, a "fixed" cost such as rent may change because the company needs another building.

:::tip[Exam Tip]

On a per-unit basis the behavior flips. Fixed cost per unit **falls** as volume rises, because the same total is spread over more units, while variable cost per unit **stays constant**. Questions often test whether you can tell total behavior from per-unit behavior.

:::

### Direct and Indirect Costs {/* #direct-and-indirect-costs */}

| Classification | Definition | Example |
|---|---|---|
| **Direct cost** | Can be traced to a specific cost object economically and conveniently | Wood used in a furniture product line |
| **Indirect cost** | Cannot be conveniently traced, so it must be allocated | Factory rent shared by all product lines |

Whether a cost is direct or indirect depends on the **cost object** (the product, department, or activity being costed). A department manager's salary is a direct cost of the department but an indirect cost of each product the department makes.

For decisions, one more classification matters: a cost is **relevant** only if it differs between the alternatives being considered. Sunk costs, already incurred, never are. The [Investment Alternatives](../business-analysis-prospective/investment-alternatives.md) chapter applies this idea to make-or-buy and replacement decisions.

---

## Separating Mixed Costs: The High-Low Method {/* #separating-mixed-costs-the-high-low-method */}

To budget a mixed cost, you need its fixed and variable parts. The high-low method estimates them from two observations: the periods with the highest and lowest **activity** (not the highest and lowest cost).

$$
\text{Variable Cost per Unit} = \frac{\text{Cost at High Activity} - \text{Cost at Low Activity}}{\text{High Activity} - \text{Low Activity}}
$$

Once the variable rate is known, solve for fixed cost at either point:

$$
\text{Fixed Cost} = \text{Total Cost} - (\text{Variable Rate} \times \text{Activity Level})
$$

### Worked Example: Bear Co. Utilities {/* #worked-example-bear-co-utilities */}

Bear Co. recorded these utility costs over six months:

| Month | Machine-Hours | Utility Cost |
|---|--:|--:|
| January | 2,000 | \$2,100 |
| February | 3,200 | \$2,860 |
| March | 2,800 | \$2,580 |
| April | 4,000 | \$3,300 |
| May | 1,600 | \$1,860 |
| June | 3,600 | \$3,060 |

The high point is April (4,000 hours, \$3,300) and the low point is May (1,600 hours, \$1,860).

$$
\text{Variable Rate} = \frac{\$3{,}300 - \$1{,}860}{4{,}000 - 1{,}600} = \frac{\$1{,}440}{2{,}400} = \$0.60 \text{ per machine-hour}
$$

$$
\text{Fixed Cost} = \$3{,}300 - (\$0.60 \times 4{,}000) = \$3{,}300 - \$2{,}400 = \$900
$$

The cost formula is **Total Utility Cost = \$900 + \$0.60 per machine-hour**. Using the low point gives the same answer: \$1,860 - (\$0.60 × 1,600) = \$900. To budget a month with 3,000 machine-hours, Bear Co. would expect \$900 + \$1,800 = \$2,700.

The method is quick, but it uses only two data points, so one unusual month can distort the estimate. Regression analysis uses every observation and is more accurate (see the [worked regression example](../business-analysis-prospective/budgeting-forecasting-and-projection.md#forecasting-techniques)). The exam tests both, with high-low appearing most often in calculations.

<MultipleChoice>

Cub Co. recorded the following maintenance costs for the first five months of Year 2:

| Month | Machine hours | Maintenance cost |
|---|---:|---:|
| January | 6,000 | \$25,200 |
| February | 4,000 | 20,000 |
| March | 8,000 | 33,500 |
| April | 9,000 | 32,500 |
| May | 4,500 | 19,500 |

Using the high-low method, what amount should Cub budget for maintenance cost in a month with 7,000 machine hours?

- \$17,500
  > This is only the variable part, 7,000 hours × \$2.50. The high-low method also gives a fixed cost of \$10,000 a month, which belongs in the budget.
- \$25,278
  > This treats maintenance as entirely variable, at April's average of about \$3.61 per hour (\$32,500 ÷ 9,000). A mixed cost has a fixed part, so its average cost per hour changes with volume.
- [o] \$27,500
  > The variable rate is (\$32,500 - \$20,000) ÷ (9,000 - 4,000) = \$2.50 per hour, and fixed cost is \$32,500 - \$22,500 = \$10,000. The budget is \$10,000 + (\$2.50 × 7,000).
- \$29,500
  > This uses March and May, the months with the highest and lowest cost, which gives \$4.00 per hour and \$1,500 of fixed cost. The high-low method uses the months with the highest and lowest activity.

The high and low points are chosen by activity: April (9,000 hours, \$32,500) and February (4,000 hours, \$20,000). The variable rate is \$12,500 ÷ 5,000 = \$2.50 per machine hour, and fixed cost is \$32,500 - (\$2.50 × 9,000) = \$10,000, which the low point confirms: \$20,000 - (\$2.50 × 4,000) = \$10,000. A month with 7,000 hours should cost \$10,000 + \$17,500 = \$27,500. March has the highest cost, perhaps because of a repair, but not the highest activity, which is why the method picks its points by hours rather than by cost.

</MultipleChoice>

---

## Cost-Volume-Profit (CVP) Analysis {/* #cost-volume-profit-cvp-analysis */}

CVP analysis asks how operating income changes when volume, price, or costs change. It rests on the **contribution margin (CM)**: what remains of each sales dollar after variable costs, available first to cover fixed costs and then to provide profit.

$$
\text{CM per Unit} = \text{Selling Price} - \text{Variable Cost per Unit}
\qquad
\text{CM Ratio} = \frac{\text{CM per Unit}}{\text{Selling Price}}
$$

The **breakeven point** is the volume at which CM exactly covers fixed costs. Adding a target profit to the numerator gives the volume needed to earn it. The **margin of safety** measures how far sales could fall before the company reaches breakeven.

$$
\text{Breakeven (units)} = \frac{\text{Total Fixed Costs}}{\text{CM per Unit}}
\qquad
\text{Breakeven (dollars)} = \frac{\text{Total Fixed Costs}}{\text{CM Ratio}}
$$

$$
\text{Units for Target Profit} = \frac{\text{Fixed Costs} + \text{Target Profit}}{\text{CM per Unit}}
$$

$$
\text{Margin of Safety} = \text{Budgeted (or Actual) Sales} - \text{Breakeven Sales}
\qquad
\text{Margin of Safety \%} = \frac{\text{Margin of Safety}}{\text{Budgeted (or Actual) Sales}}
$$

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

Polar Inc. sells its product for \$50 per unit. Variable cost is \$30 per unit, and total fixed costs are \$160,000.

- **CM per unit** = \$50 - \$30 = \$20, and the **CM ratio** = \$20 ÷ \$50 = 40%
- **Breakeven** = \$160,000 ÷ \$20 = **8,000 units**, or \$160,000 ÷ 0.40 = **\$400,000** of sales
- A **target profit** of \$60,000 requires (\$160,000 + \$60,000) ÷ \$20 = **11,000 units**
- If budgeted sales are 10,000 units (\$500,000), the **margin of safety** is \$500,000 - \$400,000 = **\$100,000**, or 20% of sales

These results hold only under CVP's assumptions: costs are linear and can be split cleanly into fixed and variable, the selling price does not change with volume, and for a company with several products, the sales mix stays constant. When a question changes one of those facts, the breakeven point changes too. [Planning Techniques](../business-analysis-prospective/planning-techniques.md#breakeven-analysis-beyond-the-basics) takes CVP further, to breakeven for several products with a sales mix, after-tax profit targets, and operating leverage.

---

## Costing Methods {/* #costing-methods */}

Knowing how costs behave is the first step. The next is attaching costs to the units a company makes. Job order costing does that for distinct jobs and process costing for continuous production, activity-based costing assigns overhead more accurately, and absorption and variable costing decide whether fixed manufacturing overhead becomes part of inventory. The [Costing Methods](./costing-methods.md) chapter covers each with worked cases, including the journal entries for a job shop, a full production cost report under the weighted average and FIFO methods, and income statements under absorption and variable costing.

---

## Variance Analysis {/* #variance-analysis */}

Budgets and standard costs become control tools when actual results are compared with them. A flexible budget restates the budget for the volume actually achieved, standard cost variances split the difference into price and quantity effects for materials, labor, and overhead, and sales variances explain revenue and margin in terms of price, volume, and mix. The [Variance Analysis](./variance-analysis.md) chapter covers all three and shows how to choose the variance that answers a manager's question. Comparing whole financial statements with a budget or a prior period is covered in [Financial Statement Analysis](./financial-statement-analysis.md#comparing-actual-results-to-budget).

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

| Formula | Equation |
|---|---|
| High-low variable rate | (Cost at high activity - Cost at low activity) ÷ (High activity - Low activity) |
| High-low fixed cost | Total cost at either point - (Variable rate × Activity at that point) |
| Cost formula | Total cost = Fixed cost + (Variable rate × Activity) |
| CM per unit | Selling price - Variable cost per unit |
| CM ratio | CM per unit ÷ Selling price |
| Breakeven (units) | Fixed costs ÷ CM per unit |
| Breakeven (dollars) | Fixed costs ÷ CM ratio |
| Units for target profit | (Fixed costs + Target profit) ÷ CM per unit |
| Margin of safety | Budgeted (or actual) sales - Breakeven sales |
| Margin of safety % | Margin of safety ÷ Budgeted (or actual) sales |

The formulas for overhead rates, equivalent units, and absorption and variable costing are summarized in [Costing Methods](./costing-methods.md#summary-of-key-formulas), and the variance formulas in [Variance Analysis](./variance-analysis.md#summary-of-key-formulas).
