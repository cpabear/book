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

<MultipleChoice>

At its normal volume of 4,000 kayaks a month, Bear Co.'s monthly assembly costs are \$480,000 for components (variable), \$60,000 for the factory lease (fixed), \$24,000 for supervisors, and \$13,000 for utilities. Bear needs one supervisor, paid \$6,000 a month, for each 1,000 kayaks of monthly volume or part of 1,000. Utilities are a mixed cost: \$5,000 a month plus \$2 per kayak. What total assembly cost should Bear budget for a month in which it makes 4,500 kayaks?

- \$638,000
  > This holds supervisors at \$24,000 as if they were a fixed cost. Supervision is step-fixed, and 4,500 kayaks cross the 4,000 threshold, so Bear needs a fifth supervisor.
- \$641,000
  > This raises supervision in proportion to volume (\$24,000 × 4,500 ÷ 4,000 = \$27,000), as if it were variable. A step cost jumps by a whole supervisor's \$6,000.
- [o] \$644,000
  > Components are \$120 × 4,500 = \$540,000, the lease \$60,000, supervisors 5 × \$6,000 = \$30,000, and utilities \$5,000 + \$9,000 = \$14,000.
- \$649,125
  > This multiplies the \$577,000 total by 4,500 ÷ 4,000, which treats every cost as variable. Only the components and the variable part of utilities rise in proportion to volume.

Budget each cost by its behavior. Components are variable at \$480,000 ÷ 4,000 = \$120 a kayak, or \$540,000. The lease stays at \$60,000. Supervision steps up to five supervisors, because 4,500 kayaks is more than 4,000, so it is \$30,000. Utilities are \$5,000 + (\$2 × 4,500) = \$14,000. The total is \$644,000. Cost per kayak falls from \$144.25 at 4,000 kayaks to about \$143.11 at 4,500, because the fixed costs are spread over more units.

</MultipleChoice>

<MultipleChoice>

Panda Industries makes one product. At 20,000 units a month, its total manufacturing cost is \$500,000, of which \$200,000 is fixed and the rest is variable. Its relevant range is 15,000 to 30,000 units a month. What will Panda's manufacturing cost per unit be in a month in which it makes 16,000 units?

- \$15.00
  > This is the variable cost per unit alone (\$300,000 ÷ 20,000). Each unit also carries a share of the \$200,000 of fixed cost, \$12.50 at 16,000 units.
- \$25.00
  > This holds cost per unit at its 20,000-unit level, as if every cost were variable. At 16,000 units the same \$200,000 of fixed cost is spread over fewer units, so fixed cost per unit rises.
- [o] \$27.50
  > Variable cost is \$15.00 a unit, and fixed cost is \$200,000 ÷ 16,000 = \$12.50 a unit.
- \$31.25
  > This divides the whole \$500,000 by 16,000 units, as if every cost were fixed. Variable cost falls to \$240,000 when Panda makes 4,000 fewer units.

Within the relevant range, total fixed cost stays at \$200,000 and variable cost per unit stays at \$15.00 (\$300,000 ÷ 20,000). At 16,000 units, total cost is \$200,000 + (16,000 × \$15.00) = \$440,000, or \$27.50 a unit, up from \$25.00 at 20,000 units. Per-unit cost rises as volume falls because fixed cost per unit rises; variable cost per unit does not change.

</MultipleChoice>

### Direct and Indirect Costs {/* #direct-and-indirect-costs */}

| Classification | Definition | Example |
|---|---|---|
| **Direct cost** | Can be traced to a specific cost object economically and conveniently | Wood used in a furniture product line |
| **Indirect cost** | Cannot be conveniently traced, so it must be allocated | Factory rent shared by all product lines |

Whether a cost is direct or indirect depends on the **cost object** (the product, department, or activity being costed). A department manager's salary is a direct cost of the department but an indirect cost of each product the department makes.

For decisions, one more classification matters: a cost is **relevant** only if it differs between the alternatives being considered. Sunk costs, already incurred, never are. The [Investment Alternatives](../business-analysis-prospective/investment-alternatives.md) chapter applies this idea to make-or-buy and replacement decisions.

<MultipleChoice>

Polar Inc. makes ice cream in two departments, Mixing and Freezing, and each department works on every flavor Polar sells. Polar costs both its departments and its flavors. Which of the following is a direct cost of the Mixing Department but an indirect cost of each flavor?

- Cream added to each batch of a flavor
  > Cream can be traced to the batches of each flavor, so it is a direct cost of the flavor as well as of the department.
- Rent on the factory that both departments share
  > Rent is shared by both departments, so it is indirect even to the Mixing Department and has to be allocated.
- Depreciation of the Freezing Department's equipment
  > This is a direct cost of the Freezing Department, not of Mixing. It is also indirect to each flavor.
- [o] Salary of the Mixing Department supervisor
  > The salary belongs entirely to the Mixing Department, but the supervisor oversees every flavor, so it cannot be traced to any one flavor and must be allocated.

Direct and indirect describe a cost's relationship to a cost object, so the same cost can be both. The Mixing supervisor's salary traces entirely to the Mixing Department, which makes it direct to the department, but it supports all the flavors at once, which makes it indirect to each flavor. Cream is direct to both cost objects, factory rent is indirect to both, and the Freezing Department's depreciation belongs to a different department.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners is deciding whether to make 5,000 brackets or buy them from a supplier. Making them would require \$8 a unit of direct materials and direct labor and a \$5,000 fixture used only for this order. It would also use a machine that Kodiak bought two years ago for \$60,000. The machine has a carrying amount of \$36,000, no other use, and no resale value, and its depreciation of \$12,000 a year will be recorded either way. Kodiak's cost system would also allocate \$10,000 of existing plant overhead to the brackets, though total plant overhead would not change. What total cost of making the brackets is relevant to the decision?

- [o] \$45,000
  > Only costs that differ between making and buying are relevant: \$40,000 of materials and labor (5,000 × \$8) and the \$5,000 fixture, which Kodiak would buy only to make the brackets.
- \$55,000
  > This adds the \$10,000 of allocated plant overhead. Total plant overhead is the same whether Kodiak makes or buys, so the allocation only moves existing cost around.
- \$57,000
  > This adds a year's depreciation on the machine. Depreciation spreads a cost already incurred, and it will be recorded either way.
- \$81,000
  > This adds the machine's \$36,000 carrying amount. The machine was paid for two years ago and has no other use or resale value, so its cost is sunk.

A cost is relevant only if it differs between the alternatives. Making the brackets adds \$40,000 of direct materials and direct labor and the \$5,000 fixture, a total of \$45,000, which Kodiak would compare with the supplier's price. The machine's original cost, carrying amount, and depreciation are sunk: they were incurred, or will be recorded, whatever Kodiak decides. The allocated plant overhead does not change in total, so it is not relevant either.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc. sells a camp stove for \$50 a unit. Variable manufacturing cost is \$15 a unit, and Grizzly pays its sales staff a commission of 10% of the selling price. Fixed costs are \$420,000 a year, and Grizzly's target operating income for the year is \$60,000. What is Grizzly's breakeven point in sales dollars?

- \$600,000
  > This leaves out the sales commission, giving a contribution margin of \$35 and a CM ratio of 70%. The commission rises with each sale, so it is a variable cost.
- [o] \$700,000
  > The contribution margin is \$50 - \$15 - \$5 commission = \$30, a CM ratio of 60%, so breakeven is \$420,000 ÷ 0.60.
- \$800,000
  > This adds the \$60,000 target operating income to fixed costs, which gives the sales needed to earn the target. At breakeven, operating income is zero.
- \$1,050,000
  > This divides fixed costs by the variable cost ratio of 40% (\$20 ÷ \$50) instead of the CM ratio of 60%.

The commission is 10% × \$50 = \$5 a unit, so total variable cost is \$15 + \$5 = \$20 and the contribution margin is \$30 a unit. The CM ratio is \$30 ÷ \$50 = 60%, and breakeven sales are \$420,000 ÷ 0.60 = \$700,000. As a check, breakeven in units is \$420,000 ÷ \$30 = 14,000 stoves, and 14,000 × \$50 = \$700,000. The target operating income is not used: breakeven is the point at which operating income is zero.

</MultipleChoice>

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

Polar Inc. sells its product for \$50 per unit. Variable cost is \$30 per unit, and total fixed costs are \$160,000.

- **CM per unit** = \$50 - \$30 = \$20, and the **CM ratio** = \$20 ÷ \$50 = 40%
- **Breakeven** = \$160,000 ÷ \$20 = **8,000 units**, or \$160,000 ÷ 0.40 = **\$400,000** of sales
- A **target profit** of \$60,000 requires (\$160,000 + \$60,000) ÷ \$20 = **11,000 units**
- If budgeted sales are 10,000 units (\$500,000), the **margin of safety** is \$500,000 - \$400,000 = **\$100,000**, or 20% of sales

These results hold only under CVP's assumptions: costs are linear and can be split cleanly into fixed and variable, the selling price does not change with volume, and for a company with several products, the sales mix stays constant. When a question changes one of those facts, the breakeven point changes too. [Planning Techniques](../business-analysis-prospective/planning-techniques.md#breakeven-analysis-beyond-the-basics) takes CVP further, to breakeven for several products with a sales mix, after-tax profit targets, and operating leverage.

<MultipleChoice>

Cub Co. sells its product for \$40 a unit. Variable cost is \$24 a unit, fixed costs are \$192,000 a year, and Cub expects to sell 15,000 units. Cub is considering cutting the price to \$36, which it expects would raise sales to 18,000 units, with no change in costs. What would Cub's margin of safety in sales dollars be at the new price?

- \$24,000
  > This is operating income at the new price: 18,000 × \$12 - \$192,000. The margin of safety measures how far sales could fall before reaching breakeven, not the profit earned.
- [o] \$72,000
  > At \$36 the contribution margin is \$12 a unit, so breakeven is \$192,000 ÷ \$12 = 16,000 units, or \$576,000 of sales. Expected sales of \$648,000 exceed that by \$72,000.
- \$120,000
  > This is the margin of safety at the current \$40 price: \$600,000 of sales less breakeven sales of \$480,000 (12,000 units). The question asks about the new price.
- \$168,000
  > This compares the new sales of \$648,000 with breakeven at the old price, \$480,000. The price cut lowers the contribution margin to \$12, which raises breakeven to 16,000 units.

At the new price, the contribution margin is \$36 - \$24 = \$12 a unit and the CM ratio is \$12 ÷ \$36 = one third. Breakeven is \$192,000 ÷ \$12 = 16,000 units, or \$576,000. Expected sales are 18,000 × \$36 = \$648,000, so the margin of safety is \$72,000, or about 11% of sales. At the current price it is \$120,000, or 20% of sales: the price cut raises volume but leaves Cub closer to breakeven. As a check, the margin of safety times the CM ratio equals operating income: \$72,000 × one third = \$24,000.

</MultipleChoice>

<MultipleChoice>

Bear Co. sells camping lanterns for \$45 each. Variable cost is \$27 a lantern, and fixed costs are \$216,000 a year. Bear's budget for the year assumes sales of 16,000 lanterns, and its target operating income is \$54,000. How many lanterns must Bear sell to earn its target operating income?

- 6,000
  > This divides fixed costs plus the target, \$270,000, by the \$45 selling price instead of the \$18 contribution margin per lantern.
- 10,000
  > This divides \$270,000 by the \$27 variable cost per lantern instead of the \$18 contribution margin.
- 12,000
  > This is the breakeven point, \$216,000 ÷ \$18. It leaves out the \$54,000 target operating income, which each lantern's contribution margin must also cover.
- [o] 15,000
  > Each lantern contributes \$45 - \$27 = \$18, and (\$216,000 + \$54,000) ÷ \$18 = 15,000 lanterns.

The contribution margin is \$45 - \$27 = \$18 a lantern. To earn the target, the contribution margin must cover fixed costs and the target operating income: (\$216,000 + \$54,000) ÷ \$18 = 15,000 lanterns. As a check, 15,000 × \$18 = \$270,000 of contribution margin, less \$216,000 of fixed costs, leaves \$54,000. The budgeted 16,000 lanterns are not needed to answer the question.

</MultipleChoice>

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
