---
uid: bar-variance-analysis
---

# Variance Analysis

A budget is a plan, and a variance is the gap between the plan and what happened. Variance analysis turns that gap into an explanation: how much came from selling fewer units, how much from paying more for materials, and how much from a crew that took longer than it should have. The explanation matters more than the number, because it tells managers where to look and who can fix the problem.

The BAR blueprint tests this in Area I, Group A, Topic 3, with two tasks at the **Analysis** skill level: "Derive the appropriate variance analysis method to measure the key cost drivers by analyzing business scenarios," and "Interpret sales results by performing price, volume and mix analysis." Analysis means you will be given a business scenario and asked not just to compute a variance, but to choose the one that answers the question and to say what it means.

The chapter starts with the framework that every variance fits into: the static budget, the flexible budget, and actual results. It then builds the standard cost variances for materials, labor, and overhead from one month at Panda Industries and reconciles them to the total, covers materials mix and yield briefly, and turns to sales price, volume, mix, and quantity variances. It closes with how to interpret variances, four scenario cases in which you choose the variance, a summary of formulas, and practice questions. Cost behavior and CVP analysis are in [Managerial and Cost Accounting](./managerial-and-cost-accounting.md), and the costing systems that standard costs plug into are in [Costing Methods](./costing-methods.md). A related Analysis task, "Compare current period financial statement accounts to prior periods or budget and explain variances," applies the same thinking to whole financial statements and is covered in [Financial Statement Analysis](./financial-statement-analysis.md#comparing-actual-results-to-budget).

---

## The Variance Framework {/* #the-variance-framework */}

Every variance compares an actual amount with a benchmark, and the skill lies in choosing the benchmark. A **static budget** is set for the volume planned at the start of the period. A **flexible budget** restates revenues and costs for the volume actually achieved, using the budgeted prices and cost behavior (see [Budgeting, Forecasting, and Projection](../business-analysis-prospective/budgeting-forecasting-and-projection.md#budget-approaches)). Comparing actual results with the static budget mixes two different things: the effect of selling a different number of units, and the effect of how well the entity priced and spent. The flexible budget pulls them apart:

- The **sales volume variance** (flexible budget minus static budget) asks whether the entity sold as many units as planned.
- The **flexible budget variance** (actual minus flexible budget) asks how well the entity priced and spent, given the units it actually sold. Standard cost variances break its cost portion down further.

A variance is **favorable (F)** if it makes operating income higher than the benchmark and **unfavorable (U)** if it makes operating income lower. More revenue is favorable; more cost is unfavorable.

<MultipleChoice id="q-ya5bkd">

Cub Co.'s plant budgeted manufacturing costs for 10,000 units: variable costs of \$20 a unit and fixed costs of \$50,000. Demand was strong, and the plant made 12,000 units at a total cost of \$280,000. The plant manager's report compares that with the \$250,000 budget and shows costs \$30,000 over budget. What is the plant's flexible budget variance for manufacturing costs?

- [o] \$10,000 favorable
  > The flexible budget for 12,000 units is 12,000 × \$20 + \$50,000 = \$290,000, and actual costs of \$280,000 are \$10,000 less.
- \$20,000 favorable
  > This also flexes the fixed costs, raising them to \$60,000 for 12,000 units. Fixed costs stay at the budgeted \$50,000 whatever the volume.
- \$30,000 unfavorable
  > This is the static budget variance, which compares the cost of 12,000 units with a budget for 10,000. Part of the gap is just the cost of making 2,000 more units.
- \$40,000 unfavorable
  > This is the difference between the flexible budget and the static budget, the variable cost of the 2,000 extra units. It reflects volume, not how well the plant controlled costs.

The flexible budget restates the budget for the 12,000 units actually made: variable costs of 12,000 × \$20 = \$240,000 plus the fixed \$50,000, a total of \$290,000. Actual costs were \$280,000, so the flexible budget variance is \$10,000 favorable. The \$30,000 unfavorable static budget variance combines that with the \$40,000 of extra cost that 2,000 more units should have caused. Judged against the volume it actually produced, the plant spent less than it should have.

</MultipleChoice>

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

**Polar Inc.** budgeted to sell 10,000 units at \$50, with variable costs of \$30 per unit and fixed costs of \$160,000. It actually sold 9,000 units at \$52 each, with variable costs of \$31 per unit and fixed costs of \$165,000.

| Item | Actual | Flexible Budget Variance | Flexible Budget (9,000 units) | Sales Volume Variance | Static Budget (10,000 units) |
|---|---:|---:|---:|---:|---:|
| Revenue | \$468,000 | \$18,000 F | \$450,000 | \$50,000 U | \$500,000 |
| Variable costs | \$279,000 | \$9,000 U | \$270,000 | \$30,000 F | \$300,000 |
| Contribution margin | \$189,000 | \$9,000 F | \$180,000 | \$20,000 U | \$200,000 |
| Fixed costs | \$165,000 | \$5,000 U | \$160,000 | \$0 | \$160,000 |
| **Operating income** | **\$24,000** | **\$4,000 F** | **\$20,000** | **\$20,000 U** | **\$40,000** |

Polar missed its static budget by \$16,000, and the flexible budget shows why. Selling 1,000 fewer units than planned cost \$20,000 of contribution margin (1,000 × \$20). Given the units it did sell, Polar did \$4,000 better than the flexible budget: the \$2 higher price added \$18,000, which more than covered \$9,000 of extra variable cost and \$5,000 of extra fixed cost. Compared with the static budget, variable costs look \$21,000 favorable, but only because Polar made fewer units. Against the flexible budget they ran \$9,000 over, and the materials, labor, and variable overhead variances described below would show where.

<MultipleChoice id="q-zqfpek">

Sun Bear Co. budgeted to sell 20,000 units at \$25 each, with variable costs of \$15 per unit and fixed costs of \$120,000. It actually sold 22,000 units at \$24 each, with variable costs of \$15.50 per unit and fixed costs of \$125,000. What is Sun Bear's flexible budget variance for operating income?

- \$18,000 unfavorable
  > This is the static budget variance: actual operating income of \$62,000 against the static budget of \$80,000. It mixes the effect of selling 2,000 extra units with the effect of prices and costs.
- \$20,000 favorable
  > This is the sales volume variance: 2,000 extra units × \$10 of budgeted contribution margin. It compares the flexible budget with the static budget, not actual results with the flexible budget.
- \$33,000 unfavorable
  > This includes the \$22,000 price variance and the \$11,000 variable cost variance but leaves out the \$5,000 by which fixed costs exceeded the budget.
- [o] \$38,000 unfavorable
  > The flexible budget for 22,000 units earns \$100,000 (22,000 × \$10 - \$120,000), and actual operating income is \$62,000 (22,000 × \$8.50 - \$125,000).

The flexible budget restates the plan for the 22,000 units actually sold: contribution margin of 22,000 × (\$25 - \$15) = \$220,000, less \$120,000 of fixed costs, gives \$100,000. Actual operating income is 22,000 × (\$24 - \$15.50) - \$125,000 = \$62,000. The flexible budget variance is \$38,000 unfavorable: \$22,000 from the lower price (22,000 × \$1), \$11,000 from the higher variable cost (22,000 × \$0.50), and \$5,000 from fixed costs. The \$20,000 favorable sales volume variance offsets part of it, for a static budget variance of \$18,000 unfavorable.

</MultipleChoice>

### The Variance Map {/* #the-variance-map */}

Every variance in this chapter is a branch of the static budget variance. Read the map from left to right as a series of questions. Did operating income miss the plan because of volume, or because of performance at the volume achieved? If volume, was it the total number of units or the mix? If performance, was it the prices charged, the prices paid for inputs, or the quantity of inputs used?

```mermaid
flowchart LR
  S[Static budget<br/>variance] --> V[Sales volume<br/>variance]
  S --> FB[Flexible budget<br/>variance]
  V --> Q[Sales quantity<br/>variance]
  V --> MX[Sales mix<br/>variance]
  FB --> SP[Sales price<br/>variance]
  FB --> C[Cost<br/>variances]
  C --> PR[Price, rate, and<br/>spending variances]
  C --> QE[Quantity and<br/>efficiency variances]
  QE --> MY[Materials mix<br/>and yield variances]
```

One variance is missing from the map on purpose: the fixed overhead **production volume variance**. A flexible budget holds fixed costs at the budgeted amount whatever the volume, so fixed costs never create a volume effect in the flexible budget. The production volume variance arises only when a standard costing system applies fixed overhead to each unit, as the overhead section below explains.

<MultipleChoice id="q-rmxgg6">

Grizzly Inc. compares actual results with a flexible budget each month, and it also uses a standard costing system that applies fixed manufacturing overhead to each unit at a predetermined rate. In April, actual fixed overhead equaled the budget, so the flexible budget report showed no variance for fixed costs. Grizzly made 9,000 units against the 10,000 units its fixed overhead rate assumed, and its standard cost report showed \$12,000 of fixed overhead underapplied. Which variance is the \$12,000?

- Fixed overhead spending variance
  > The spending variance compares actual fixed overhead with the budget. They were equal, so it is zero.
- Sales volume variance
  > The sales volume variance compares the flexible budget with the static budget, and both hold fixed costs at the budgeted amount. It measures the contribution margin lost on units not sold, not fixed overhead left unapplied.
- Variable overhead efficiency variance
  > This variance concerns variable overhead and the inputs used to make the output. Fixed overhead is a lump sum that no input quantity drives.
- [o] Production volume variance
  > Grizzly applied fixed overhead to 9,000 units but budgeted it for 10,000, so 1,000 units' worth went unapplied. That is the production volume variance, \$12,000 unfavorable.

Because actual fixed overhead equaled the budget, the whole underapplied balance comes from volume. The rate is \$12 a unit (\$12,000 ÷ 1,000 units), so the budget is \$120,000 for 10,000 units, and the 9,000 units made absorbed only \$108,000. The \$12,000 production volume variance is the cost of capacity left unused. It exists only because standard costing applies fixed overhead per unit; the flexible budget, which holds fixed costs constant, has no equivalent.

</MultipleChoice>

<MultipleChoice id="q-njjgnn">

Panda Industries sells two models of storage crate. In Year 2 it sold the total number of crates it had budgeted, at budgeted prices and costs, but a larger share of its sales were the model with the lower contribution margin. Which variance measures the effect of the change in the proportion of models sold, and which broader variance is it part of, respectively?

- Sales quantity variance; sales volume variance
  > The sales quantity variance measures selling more or fewer units in total at the budgeted mix. Panda's total units were on budget, so its quantity variance is zero.
- Sales mix variance; flexible budget variance
  > The flexible budget variance measures performance at the volume achieved: the prices charged and the costs incurred. The mix of units sold is a volume effect.
- Materials mix variance; materials quantity variance
  > The materials mix variance concerns the proportions of inputs used in production, not the proportions of products sold.
- [o] Sales mix variance; sales volume variance
  > Selling a different proportion of products than planned is the sales mix variance, which together with the sales quantity variance makes up the sales volume variance.

The variance map splits the static budget variance into the sales volume variance and the flexible budget variance. The sales volume variance splits again into the sales quantity variance (total units) and the sales mix variance (proportions). Panda sold the budgeted number of crates, so its quantity variance is zero and its whole volume variance is mix, unfavorable because the mix shifted toward the lower-margin model. Materials mix variances sit on the cost side of the map, under the quantity and efficiency variances.

</MultipleChoice>

### Step Costs in the Flexible Budget {/* #step-costs-in-the-flexible-budget */}

A flexible budget is only as good as its cost formula, and a formula of a fixed amount plus a rate per unit holds only within the **relevant range**, the band of activity over which fixed costs stay fixed and the variable rate stays the same. Many costs that are fixed within that range are **step costs**: a supervisor, a leased machine, or a second shift has to be added once volume passes a certain point. When actual volume crosses a step, the flexible budget must include the step that volume requires. Otherwise the flexible budget variance charges the manager for a cost that the plan itself would have called for at that volume.

Suppose Sun Bear Co.'s packing department budgets variable costs of \$4 a carton and supervision of \$12,000 a month for up to 10,000 cartons, rising to \$18,000 for 10,001 to 15,000 cartons because a second supervisor is needed. The static budget was 9,000 cartons: 9,000 × \$4 + \$12,000 = \$48,000. The department packed 11,000 cartons at a cost of \$63,000. Flexing only the variable costs gives 11,000 × \$4 + \$12,000 = \$56,000 and an apparent overrun of \$7,000. The correct flexible budget includes the second supervisor, 11,000 × \$4 + \$18,000 = \$62,000, so the flexible budget variance is only \$1,000 unfavorable. The extra \$6,000 of supervision is a result of the higher volume, so it belongs in the difference between the flexible and static budgets, not in the flexible budget variance.

<MultipleChoice id="q-mbpp2y">

Polar Inc.'s warehouse budgets variable costs of \$3 per order shipped. It leases forklifts for \$20,000 a month, enough for up to 8,000 orders; above 8,000 orders it must lease more, and the monthly lease cost rises to \$26,000 for up to 12,000 orders. The static budget for June assumed 7,500 orders. In June the warehouse shipped 9,000 orders, and its actual costs were \$54,500. What is the warehouse's flexible budget variance for June?

- [o] \$1,500 unfavorable
  > The flexible budget for 9,000 orders is 9,000 × \$3 + \$26,000 = \$53,000, including the extra forklifts that volume above 8,000 orders requires. Actual costs exceeded it by \$1,500.
- \$3,500 unfavorable
  > This flexes the \$20,000 lease in proportion to volume, as if it were a variable cost (\$20,000 × 9,000 ÷ 7,500 = \$24,000). The lease is a step cost: \$26,000 at 9,000 orders.
- \$7,500 unfavorable
  > This flexes only the variable costs and keeps the lease at \$20,000. At 9,000 orders the warehouse needs the larger \$26,000 lease, so the flexible budget must include it.
- \$12,000 unfavorable
  > This is the static budget variance, which compares actual costs for 9,000 orders with a budget of \$42,500 for 7,500 orders.

A flexible budget restates the budget for the volume actually achieved, and for a step cost that means the step the actual volume requires. At 9,000 orders, variable costs are 9,000 × \$3 = \$27,000 and the forklift lease is \$26,000, a flexible budget of \$53,000. Actual costs of \$54,500 exceed it by \$1,500. The other \$10,500 of the \$12,000 static budget variance is the cost of the extra 1,500 orders, \$4,500 of variable cost and \$6,000 for the added forklifts, which the warehouse's spending did not cause.

</MultipleChoice>

---

## Standard Costs {/* #standard-costs */}

A **standard cost** is a predetermined cost for one unit of output: how much of each input it should use, and what each input should cost. Comparing actual costs with the standard costs allowed for the actual output produces **variances**, which point management to the cost drivers that need attention. Standards are usually set at **attainable** (practical) levels that allow for normal waste, breaks, and machine downtime, rather than **ideal** levels that only perfect conditions could achieve. Ideal standards produce unfavorable variances every period, and managers soon learn to ignore them.

Each input cost splits into a **price effect** (paying more or less per unit of input than standard) and a **quantity effect** (using more or less input than standard for the output achieved). In every cost variance formula below, a positive result is **unfavorable** (actual exceeded standard) and a negative result is **favorable**.

<MultipleChoice id="q-6ft5ve">

Grizzly Inc. sets its direct labor standards at ideal levels, which assume no breaks, machine downtime, or waste. Its competitors use attainable standards. Which result is most likely at Grizzly?

- Favorable variances that overstate how well the crews perform
  > Ideal standards are harder to meet than attainable ones, so they push variances toward unfavorable, not favorable.
- Small variances that are easy to explain at each month-end
  > Ideal standards allow nothing for normal breaks and downtime, so the variances are large every period.
- Standards that match actual costs under normal conditions
  > That describes attainable standards, which allow for normal waste, breaks, and machine downtime.
- [o] Persistent unfavorable variances that managers stop heeding
  > Only perfect conditions could meet an ideal standard, so variances are unfavorable every period, and managers soon learn to ignore them.

Attainable (practical) standards allow for normal waste, breaks, and machine downtime, so a variance signals something out of the ordinary. Ideal standards assume perfect conditions, so normal operations produce unfavorable variances every month. Because the variances are always there, managers stop treating them as signals, which defeats their purpose. That is why most companies set standards at attainable levels.

</MultipleChoice>

### The Standard Cost Card: Panda Industries {/* #the-standard-cost-card-panda-industries */}

**Panda Industries** makes bamboo storage crates. Its standard cost card for one crate is:

| Input | Standard quantity | Standard price | Standard cost |
|---|---:|---:|---:|
| Direct materials | 3 lbs | \$5.00 per lb | \$15.00 |
| Direct labor | 0.5 hours | \$18.00 per hour | \$9.00 |
| Variable overhead | 0.5 labor hours | \$8.00 per hour | \$4.00 |
| Fixed overhead | 0.5 labor hours | \$30.00 per hour | \$15.00 |
| **Total** | | | **\$43.00** |

Overhead is applied on direct labor hours. The fixed overhead rate comes from the budget: \$33,000 of fixed overhead a month divided by a **denominator level** of 1,100 direct labor hours (the hours needed for 2,200 crates, the planned monthly production), or \$30 per hour.

In March, Panda made 2,000 crates. Its actual results were:

- It purchased 6,500 lbs of material at \$5.20 per lb (\$33,800) and used 6,300 lbs.
- It worked 1,050 direct labor hours at \$17.50 per hour (\$18,375).
- It incurred \$8,820 of variable overhead and \$34,000 of fixed overhead.

The standard cost of 2,000 crates is 2,000 × \$43 = \$86,000. Each quantity variance compares actual inputs with the **standard quantity allowed for the actual output**: 6,000 lbs of material (2,000 × 3) and 1,000 labor hours (2,000 × 0.5). That is the flexible budget idea applied to inputs: Panda is judged against what 2,000 crates should have used, not against the 2,200 it planned to make.

<MultipleChoice id="q-wsyg3s">

Cub Co.'s standard cost card allows 2 pounds of material at \$6.00 a pound and 1.5 direct labor hours at \$20.00 an hour for each unit. Cub planned to make 4,000 units in June but made 3,600. It used 7,500 pounds of material that cost \$6.20 a pound and worked 5,600 hours at \$21.00 an hour. What total standard cost of direct materials and direct labor is allowed for June's output?

- [o] \$151,200
  > The 3,600 units made allow 7,200 pounds × \$6.00 = \$43,200 of materials and 5,400 hours × \$20.00 = \$108,000 of labor.
- \$157,000
  > This prices the actual inputs at standard (7,500 × \$6.00 + 5,600 × \$20.00). That amount is the benchmark for the price and rate variances, not the cost the output should have taken.
- \$164,100
  > This is the actual cost of the inputs (7,500 × \$6.20 + 5,600 × \$21.00). The standard allowed is what the inputs should have cost for the output achieved.
- \$168,000
  > This is the standard cost of the 4,000 units planned, a static budget figure. Variances compare actual cost with the standard allowed for the 3,600 units actually made.

The standard cost allowed is the standard quantity for the actual output at standard prices: each unit allows \$12.00 of materials and \$30.00 of labor, so 3,600 units allow 3,600 × \$42.00 = \$151,200. Actual cost was \$164,100, so the materials and labor variances total \$12,900 unfavorable: a price variance of \$1,500 U and a quantity variance of \$1,800 U for materials, and a rate variance of \$5,600 U and an efficiency variance of \$4,000 U for labor.

</MultipleChoice>

<MultipleChoice id="q-qzv7nm">

Moon Bear Outdoors' standard cost card for a camp chair allows 2 pounds of material at \$4.00 a pound and 0.4 direct labor hours at \$20.00 an hour. It applies variable overhead at \$6.00 per direct labor hour, and it applies fixed overhead on direct labor hours using a monthly budget of \$48,000 and a denominator level of 2,000 hours (5,000 chairs). In March, Moon Bear made 4,500 chairs. What is the standard cost of one chair?

- \$18.40
  > This leaves out fixed overhead. The standard cost card also carries fixed overhead of 0.4 hours × \$24 = \$9.60 per chair.
- [o] \$28.00
  > Material of \$8.00, labor of \$8.00, variable overhead of \$2.40 (0.4 × \$6), and fixed overhead of \$9.60 (0.4 × \$24) total \$28.00.
- \$29.07
  > This sets the fixed overhead rate from the 1,800 hours that March's 4,500 chairs allow (\$48,000 ÷ 1,800). The rate comes from the denominator level of 2,000 hours, set before the month began.
- \$46.00
  > This adds the overhead rates of \$6 and \$24 as if they were per chair. They are per labor hour, and each chair uses 0.4 hours.

The fixed overhead rate is \$48,000 ÷ 2,000 hours = \$24 per direct labor hour. The standard cost of a chair is material of 2 × \$4.00 = \$8.00, labor of 0.4 × \$20.00 = \$8.00, variable overhead of 0.4 × \$6.00 = \$2.40, and fixed overhead of 0.4 × \$24.00 = \$9.60, a total of \$28.00. March's output does not change the standard. It determines the standard cost allowed (4,500 × \$28.00 = \$126,000) and the production volume variance, (2,000 - 1,800) × \$24 = \$4,800 unfavorable.

</MultipleChoice>

#### Output Measured in Equivalent Units {/* #output-measured-in-equivalent-units */}

The standard quantity allowed depends on the output of the period, and when a department has work in process at the start or end of the month, that output is not simply the units completed. A department that uses process costing measures it in **equivalent units of work done this period**, the figure the FIFO method uses, and the count can differ by input: materials are often added at the start of the process, while conversion (labor and overhead) happens evenly throughout. Work done on the beginning inventory in an earlier month does not count, because that month's variances already covered it.

Suppose Panda Industries' assembly department adds all materials at the start and converts evenly. In April it began with 400 crates, 40% converted, completed 2,000 crates, and ended with 300 crates, 50% converted. The work done in April was:

| Work | Materials | Conversion |
|---|---:|---:|
| Finish the 400 crates in beginning inventory | 0 | 240 |
| Start and complete 1,600 crates | 1,600 | 1,600 |
| Start the 300 crates in ending inventory | 300 | 150 |
| **Equivalent units of work done in April** | **1,900** | **1,990** |

At 0.5 labor hours per crate, April's output allows 1,990 × 0.5 = 995 standard hours, not the 1,000 hours that 2,000 completed crates would suggest, and at 3 pounds per crate it allows 1,900 × 3 = 5,700 pounds of material. Using units completed would credit or charge the department for work done in another month.

<MultipleChoice id="q-z6jgqy">

Sun Bear Co.'s assembly department adds all materials at the start of the process and adds conversion costs evenly. Its standard allows 2 direct labor hours per unit at \$20 an hour. In May the department began with 500 units in process, 60% converted, started 4,000 units, completed 3,800 units, and ended with 700 units in process, 30% converted. Employees worked 7,700 hours. What was the department's labor efficiency variance for May?

- \$2,000 unfavorable
  > This allows hours for the 3,800 units completed (7,600 hours). Part of their conversion was done in April, and the 700 units still in process received work in May, so output is measured in equivalent units of work done in May.
- [o] \$5,600 unfavorable
  > May's work was 200 equivalent units to finish beginning inventory, 3,300 units started and completed, and 210 for ending inventory, 3,710 in all, which allow 7,420 hours. The 280 extra hours × \$20 = \$5,600.
- \$6,000 favorable
  > This allows hours for all 4,000 units started, as if they had all been completed. The 700 units in ending inventory are only 30% converted.
- \$6,400 favorable
  > This uses weighted-average equivalent units of 4,010, which include the conversion done on beginning inventory in April. Standard hours allowed cover only the work done this month.

Standard hours allowed are based on the equivalent units of conversion work done in May. Finishing the 500 units in beginning inventory took 500 × 40% = 200 equivalent units, 3,800 - 500 = 3,300 units were started and completed, and the 700 units in ending inventory are 30% converted, 210 equivalent units. The total, 3,710, allows 3,710 × 2 = 7,420 hours. The department worked 7,700, so the labor efficiency variance is (7,700 - 7,420) × \$20 = \$5,600 unfavorable.

</MultipleChoice>

### Direct Materials Variances {/* #direct-materials-variances */}

$$
\text{Materials Price Variance (MPV)} = \text{AQ} \times (\text{AP} - \text{SP})
$$

$$
\text{Materials Quantity Variance (MQV)} = (\text{AQ Used} - \text{SQ Allowed}) \times \text{SP}
$$

AQ is the actual quantity, AP the actual price, SP the standard price, and SQ the standard quantity allowed for the actual output. Panda's quantity variance is (6,300 - 6,000) × \$5.00 = **\$1,500 U**: it used 300 lbs more than 2,000 crates should need. Because the quantity variance is priced at standard, a change in the market price of bamboo cannot leak into it.

The price variance depends on **when** it is measured, and the AQ in its formula changes with that choice.

**At purchase**, the price variance uses the quantity purchased: 6,500 × (\$5.20 - \$5.00) = **\$1,300 U**. It is recorded when the materials are bought, and Raw Materials is carried at standard cost:

```journal
Materials purchased
Dr. Raw Materials[a] 32,500
Dr. Materials Price Variance[var] 1,300
Cr. Accounts Payable[l] 33,800
```

```journal
Materials used
Dr. Work in Process[a] 30,000
Dr. Materials Quantity Variance[var] 1,500
Cr. Raw Materials[a] 31,500
```

**At use**, the price variance uses the quantity used: 6,300 × (\$5.20 - \$5.00) = **\$1,260 U**.

The choice matters for two reasons. Measuring at purchase is the more common method and the better control, because it reports the variance when the purchasing manager acts, not weeks later when production happens to draw the materials, and it lets all raw materials be carried at standard. Measuring at use matches the variance to production, so the materials variances add up exactly to the difference between the actual cost of materials used and their standard cost. The \$40 difference between the two is the price variance on the 200 lbs still in the storeroom (200 × \$0.20). When purchases equal usage, the two methods give the same answer. Exam questions often give both quantities, so read whether the price variance is to be measured at purchase or at use.

<MultipleChoice id="q-br9653">

Bear Co.'s standard cost card allows 4 pounds of material per unit at \$6.00 per pound. In June, Bear bought 50,000 pounds of material for \$315,000 and used 46,000 pounds to make 11,000 units. Bear records the materials price variance when it buys materials. What are the materials price variance and the materials quantity variance for June, respectively?

- \$13,800 U; \$12,000 U
  > This measures the price variance on the 46,000 pounds used. Bear records it at purchase, so it applies to all 50,000 pounds bought.
- [o] \$15,000 U; \$12,000 U
  > The actual price is \$6.30 (\$315,000 ÷ 50,000), so the price variance is 50,000 × \$0.30. The quantity variance is (46,000 - 44,000) × \$6.00.
- \$15,000 U; \$12,600 U
  > This prices the 2,000 extra pounds at the actual \$6.30. The quantity variance uses the standard price, so that the price difference is counted only once, in the price variance.
- \$15,000 U; \$36,000 U
  > This compares the 50,000 pounds purchased, rather than the 46,000 used, with the 44,000 allowed. Material still in the storeroom has not been used inefficiently.

The standard quantity allowed for 11,000 units is 44,000 pounds. The price variance at purchase is 50,000 × (\$6.30 - \$6.00) = \$15,000 U, and the quantity variance is (46,000 - 44,000) × \$6.00 = \$12,000 U. Because the price variance is taken at purchase, Raw Materials carries the 4,000 pounds still on hand at the \$6.00 standard. Measured at use, the price variance would be 46,000 × \$0.30 = \$13,800 U.

</MultipleChoice>

<MultipleChoice id="q-qbz86m">

Black Bear Outfitters' standard price for plastic resin is \$3.00 a pound, and it records the materials price variance when it buys materials. In April it bought 18,000 pounds of resin for \$56,700 and used 16,500 pounds. The standard quantity allowed for April's output was 16,000 pounds. What amount should Black Bear debit to Raw Materials for the April purchase?

- \$49,500
  > This is the standard cost of the 16,500 pounds used, the amount later credited to Raw Materials when the resin goes into production.
- \$51,975
  > This is the actual cost of the 16,500 pounds used. The purchase entry records all 18,000 pounds bought.
- [o] \$54,000
  > With the price variance taken at purchase, Raw Materials is carried at standard: 18,000 pounds × \$3.00.
- \$56,700
  > This records the purchase at actual cost. When the price variance is recorded at purchase, the \$2,700 difference goes to Materials Price Variance and Raw Materials is carried at standard.

The actual price was \$56,700 ÷ 18,000 = \$3.15 a pound. Because the price variance is recorded at purchase, it is 18,000 × \$0.15 = \$2,700 unfavorable, and the resin enters Raw Materials at its \$3.00 standard:

```journal
April purchase
Dr. Raw Materials[a] 54,000
Dr. Materials Price Variance[var] 2,700
Cr. Accounts Payable[l] 56,700
```

When the resin is used, Work in Process is debited for the 16,000 pounds allowed at standard, \$48,000, and the 500 extra pounds go to a materials quantity variance of \$1,500 unfavorable. The 1,500 pounds still on hand stay in Raw Materials at \$4,500.

</MultipleChoice>

### Direct Labor Variances {/* #direct-labor-variances */}

$$
\text{Labor Rate Variance (LRV)} = \text{AH} \times (\text{AR} - \text{SR})
$$

$$
\text{Labor Efficiency Variance (LEV)} = (\text{AH} - \text{SH Allowed}) \times \text{SR}
$$

AH is actual hours, AR the actual rate, SR the standard rate, and SH the standard hours allowed for the actual output. For Panda:

- **Labor rate variance** = 1,050 × (\$17.50 - \$18.00) = -\$525, or **\$525 F**
- **Labor efficiency variance** = (1,050 - 1,000) × \$18.00 = **\$900 U**

The two labor variances may be linked. Panda may have used less experienced workers at a lower rate, who then took longer to do the work.

<MultipleChoice id="q-zec46e">

Polar Inc.'s standard allows 0.75 direct labor hours per unit at \$24.00 an hour. In August, Polar made 8,000 units. Its employees worked 6,300 hours, and the August direct labor payroll was \$148,050. What were Polar's labor rate variance and labor efficiency variance for August, respectively?

- \$3,000 F; \$7,200 U
  > This multiplies the \$0.50 rate difference by the 6,000 standard hours. The rate variance applies to the hours actually worked and paid, 6,300.
- \$3,150 F; \$7,050 U
  > This prices the 300 extra hours at the actual rate of \$23.50. The efficiency variance uses the standard rate, so that the rate difference is counted only once.
- [o] \$3,150 F; \$7,200 U
  > The actual rate is \$148,050 ÷ 6,300 = \$23.50, so the rate variance is 6,300 × \$0.50 favorable. The 8,000 units allow 6,000 hours, and 300 extra hours × \$24.00 is the efficiency variance.
- \$3,150 U; \$7,200 U
  > This labels the rate variance unfavorable. Polar paid \$23.50 an hour against a standard of \$24.00, which lowers cost, so the rate variance is favorable.

The actual rate is \$148,050 ÷ 6,300 hours = \$23.50. The rate variance is AH × (AR - SR) = 6,300 × (\$23.50 - \$24.00) = \$3,150 favorable. The standard hours allowed are 8,000 × 0.75 = 6,000, so the efficiency variance is (6,300 - 6,000) × \$24.00 = \$7,200 unfavorable. Together they explain the \$4,050 by which actual payroll exceeded the \$144,000 standard cost allowed (6,000 × \$24.00). A cheaper crew that works more slowly is a common cause of this pattern.

</MultipleChoice>

<MultipleChoice id="q-jnsskf">

Kodiak Inc.'s standard allows 1.5 direct labor hours per unit at \$22.00 an hour. In September, Kodiak made 4,000 units. Its labor efficiency variance was \$4,400 favorable, and its labor rate variance was \$2,900 unfavorable. What was Kodiak's direct labor payroll for September?

- \$124,700
  > This subtracts the unfavorable rate variance from the actual hours at the standard rate. An unfavorable rate variance means Kodiak paid more than standard, so it is added.
- \$127,600
  > This is the 5,800 actual hours at the \$22.00 standard rate. It leaves out the \$2,900 unfavorable rate variance.
- [o] \$130,500
  > The efficiency variance shows that Kodiak worked 200 fewer hours than the 6,000 allowed, or 5,800 hours. Adding the \$2,900 rate variance to 5,800 × \$22.00 gives \$130,500, or \$22.50 an hour.
- \$132,000
  > This is the standard cost allowed, 6,000 hours × \$22.00. It ignores both variances.

Work backward through the formulas. The 4,000 units allow 6,000 hours. The efficiency variance is (AH - 6,000) × \$22 = -\$4,400, so AH = 5,800. The rate variance is 5,800 × (AR - \$22) = \$2,900, so AR = \$22.50, and payroll is 5,800 × \$22.50 = \$130,500. As a check, the standard cost allowed of \$132,000, less the \$4,400 favorable efficiency variance, plus the \$2,900 unfavorable rate variance, is \$130,500.

</MultipleChoice>

#### Recording Labor Variances {/* #recording-labor-variances */}

Labor variances are recorded much like the materials variances, with one difference: labor cannot be stored, so the rate variance is always measured on the hours actually worked, and there is no choice between purchase and use. Work in Process is charged with the standard cost allowed for the output (standard hours allowed × standard rate), the liability is recorded at the actual payroll, and the two variances absorb the difference. An unfavorable variance is a debit and a favorable one a credit. For Panda's March labor:

```journal
March direct labor
Dr. Work in Process[a] 18,000
Dr. Labor Efficiency Variance[var] 900
Cr. Labor Rate Variance[var] 525
Cr. Wages Payable[l] 18,375
```

The debits and the credits each total \$18,900, the actual hours at the standard rate (1,050 × \$18). Because Work in Process receives only the standard cost, every crate carries the same \$9 of labor however much the crew was paid or however long it took, and the variance accounts collect the differences until they are closed at the end of the period.

<MultipleChoice id="q-pww6xh">

Bear Co.'s standard allows 1.5 direct labor hours per unit at \$24 an hour. In October, Bear made 3,000 units. Its employees worked 4,400 hours at \$23 an hour, for a payroll of \$101,200. What amount should Bear debit to Work in Process for October's direct labor?

- \$101,200
  > This is the actual payroll, which is credited to Wages Payable. In a standard costing system, Work in Process is charged at standard cost, and the differences go to the variance accounts.
- \$103,500
  > This prices the 4,500 standard hours at the actual rate of \$23. Work in Process is charged at the standard rate, so the rate difference stays in the rate variance.
- \$105,600
  > This is the 4,400 actual hours at the \$24 standard rate. It is the benchmark that separates the rate variance from the efficiency variance, not the standard cost allowed for the output.
- [o] \$108,000
  > The 3,000 units allow 4,500 hours, and 4,500 × \$24 = \$108,000 is the standard cost allowed for the output.

Work in Process is charged with standard hours allowed × standard rate: 3,000 × 1.5 = 4,500 hours × \$24 = \$108,000. The rate variance is 4,400 × (\$23 - \$24) = \$4,400 favorable, and the efficiency variance is (4,400 - 4,500) × \$24 = \$2,400 favorable. Both are credits:

```journal
October direct labor
Dr. Work in Process[a] 108,000
Cr. Labor Rate Variance[var] 4,400
Cr. Labor Efficiency Variance[var] 2,400
Cr. Wages Payable[l] 101,200
```

Both variances are favorable because Bear paid less than standard per hour and needed fewer hours than its output allowed.

</MultipleChoice>

### Variable Overhead Variances {/* #variable-overhead-variances */}

Variable overhead is applied on labor hours, so its variances mirror the labor variances:

$$
\text{Variable OH Spending Variance} = \text{Actual Variable OH} - (\text{AH} \times \text{Standard Variable OH Rate})
$$

$$
\text{Variable OH Efficiency Variance} = (\text{AH} - \text{SH Allowed}) \times \text{Standard Variable OH Rate}
$$

For Panda, the spending variance is \$8,820 - (1,050 × \$8) = \$8,820 - \$8,400 = **\$420 U**, and the efficiency variance is (1,050 - 1,000) × \$8 = **\$400 U**.

Despite its name, the efficiency variance says nothing about using overhead efficiently. It measures the extra overhead that the 50 extra labor hours are assumed to have driven, so it moves with the labor efficiency variance whenever both use the same base. The spending variance captures everything else: paying more for supplies and power, or using more of them per labor hour (Panda spent \$8.40 per actual hour against a standard of \$8.00).

<MultipleChoice id="q-m75xqk">

Kodiak Inc. applies variable overhead on machine hours at a standard rate of \$12 per machine hour, and its standard allows 2 machine hours per unit. In October, Kodiak made 5,000 units. It ran 10,400 machine hours, and its employees worked 7,800 direct labor hours against the 7,500 the standard allows for that output. Actual variable overhead was \$121,680. What were Kodiak's variable overhead spending variance and variable overhead efficiency variance for October, respectively?

- \$1,680 U; \$4,800 U
  > The first amount compares actual overhead with the flexible budget for standard hours (10,000 × \$12 = \$120,000), which is the total variable overhead variance. The spending variance uses the budget for actual hours, \$124,800.
- \$3,120 F; \$3,600 U
  > This measures efficiency in labor hours (300 extra × \$12). Kodiak applies variable overhead on machine hours, so the efficiency variance counts extra machine hours.
- \$3,120 F; \$4,680 U
  > This prices the 400 extra machine hours at the actual rate of \$11.70. The efficiency variance uses the standard rate, so that the rate difference stays in the spending variance.
- [o] \$3,120 F; \$4,800 U
  > Actual overhead of \$121,680 is \$3,120 less than 10,400 actual machine hours × \$12. The 5,000 units allow 10,000 machine hours, and 400 extra hours × \$12 is the efficiency variance.

The variable overhead variances use whatever base the overhead is applied on, here machine hours. The spending variance is \$121,680 - (10,400 × \$12) = \$3,120 favorable: Kodiak spent \$11.70 per machine hour against a standard of \$12. The efficiency variance is (10,400 - 10,000) × \$12 = \$4,800 unfavorable. Together they make up the \$1,680 unfavorable total. The labor hours are not used: when overhead is applied on machine hours, the overhead efficiency variance follows machine time, not the labor efficiency variance.

</MultipleChoice>

<MultipleChoice id="q-drb3dw">

Polar Inc. applies variable overhead at \$8 per direct labor hour. In September its crews worked 200 hours more than the standard allows for their output, and its variable overhead efficiency variance was \$1,600 unfavorable. What does the \$1,600 represent?

- Higher prices paid for supplies and electricity
  > Paying more for supplies and power is part of the variable overhead spending variance, not the efficiency variance.
- Supplies and power wasted in each hour worked
  > Using more supplies or power per labor hour also falls in the spending variance. The efficiency variance assumes overhead per hour is at standard.
- [o] Overhead assumed to be driven by the extra labor hours
  > The efficiency variance is the 200 extra labor hours × the \$8 standard rate. It measures how many more hours were used, not how efficiently the overhead itself was used.
- Fixed overhead left unabsorbed because output fell short
  > Unabsorbed fixed overhead is the production volume variance. The variable overhead efficiency variance concerns variable overhead only.

Despite its name, the variable overhead efficiency variance says nothing about using overhead efficiently. Because variable overhead is applied on labor hours, the standard assumes that each extra labor hour drives \$8 of overhead, so 200 extra hours × \$8 = \$1,600. The variance moves with the labor efficiency variance. Paying more for supplies and power, or using more of them per hour, falls in the spending variance instead.

</MultipleChoice>

### Fixed Overhead Variances {/* #fixed-overhead-variances */}

Fixed overhead is a budgeted lump sum, so there is no quantity of it to use efficiently. Its two variances answer different questions:

$$
\text{Fixed OH Spending (Budget) Variance} = \text{Actual Fixed OH} - \text{Budgeted Fixed OH}
$$

$$
\text{Production Volume Variance} = \text{Budgeted Fixed OH} - (\text{SH Allowed} \times \text{Fixed OH Rate})
$$

The volume variance can also be written as (Denominator Hours - SH Allowed) × Fixed OH Rate. For Panda:

- **Fixed overhead spending variance** = \$34,000 - \$33,000 = **\$1,000 U**
- **Production volume variance** = \$33,000 - (1,000 × \$30) = \$33,000 - \$30,000 = **\$3,000 U**, or (1,100 - 1,000) × \$30

The spending variance is a control measure: Panda spent \$1,000 more on fixed costs than it budgeted. The production volume variance is not about spending at all. Panda budgeted \$33,000 of fixed costs to support 2,200 crates and applied \$15 of them to each crate it made. It made only 2,000, so 200 crates' worth of fixed cost (\$3,000) was never applied to production. That is the cost of capacity left unused. An unfavorable volume variance signals output below the denominator level, and a favorable one signals output above it. Neither changes the fixed costs actually incurred.

<MultipleChoice id="q-veqx4n">

Panda Industries budgets fixed manufacturing overhead of \$180,000 a month and applies it at \$15 per machine hour, based on a denominator level of 12,000 machine hours. In November, strong demand let Panda make output that allowed 12,800 standard machine hours, and the plant actually ran 13,100 machine hours. Actual fixed overhead was \$184,500. What were Panda's fixed overhead spending variance and production volume variance for November, respectively?

- \$4,500 U; \$12,000 U
  > The spending variance is right, but the volume variance is favorable. Output above the denominator level absorbs more fixed overhead than the budget.
- [o] \$4,500 U; \$12,000 F
  > Actual fixed overhead exceeded the \$180,000 budget by \$4,500. Applied overhead was 12,800 × \$15 = \$192,000, which is \$12,000 more than the budget.
- \$4,500 U; \$16,500 F
  > This applies fixed overhead to the 13,100 actual machine hours. Overhead is applied to the standard hours allowed for the output, 12,800.
- \$7,500 F; \$12,000 F
  > The \$7,500 is the net overapplied overhead (\$192,000 applied less \$184,500 incurred). The spending variance compares actual fixed overhead with the budget, not with the amount applied.

The spending variance is \$184,500 - \$180,000 = \$4,500 unfavorable: Panda spent more on fixed costs than it budgeted. The volume variance is \$180,000 - (12,800 × \$15) = -\$12,000, or \$12,000 favorable, because output allowed 800 more hours than the 12,000-hour denominator. Together they equal the \$7,500 of overapplied fixed overhead. The favorable volume variance reflects capacity used beyond plan; it does not mean fixed costs were lower.

</MultipleChoice>

#### The Denominator Level and Variable Costing {/* #the-denominator-level-and-variable-costing */}

The production volume variance depends on a choice made before the period begins: the **denominator level** used to set the fixed overhead rate. **Theoretical capacity** assumes the plant runs at full speed with no downtime, an ideal it never reaches. **Practical capacity** allows for unavoidable downtime such as maintenance, setups, and holidays. **Normal capacity utilization** is the average demand expected over several years, and **master-budget capacity utilization** is the demand expected for the current period, the level Panda uses. The same budgeted fixed overhead spread over a larger denominator gives a lower rate, so when output falls short of the denominator, the production volume variance is larger. That is the argument for practical capacity: it shows the cost of capacity the business has but does not use, which managers can act on, while a denominator set to expected demand buries that cost in a higher rate.

Suppose Panda had set its rate on practical capacity of 1,320 hours rather than the 1,100 hours planned. The rate would be \$33,000 ÷ 1,320 = \$25 per hour, Panda would apply 1,000 × \$25 = \$25,000, and the production volume variance would be \$8,000 unfavorable instead of \$3,000. The spending variance would still be \$1,000 unfavorable, because it compares actual fixed overhead with the budget, which the denominator does not change.

**Variable costing** has no production volume variance at all. It treats fixed manufacturing overhead as a period cost, expensed in full as incurred rather than applied to units, so no fixed overhead is left unabsorbed. Its only fixed overhead variance is the spending (budget) variance.

<MultipleChoice id="q-vc9pje">

Cub Co. budgets fixed manufacturing overhead of \$480,000 for Year 2. Its plant's practical capacity is 40,000 machine hours, and its normal capacity utilization is 32,000 machine hours. Cub sets its fixed overhead rate on practical capacity. In Year 2 the output allowed 30,000 standard machine hours, and actual fixed overhead was \$486,000. What was Cub's production volume variance for Year 2?

- \$6,000 unfavorable
  > This is the fixed overhead spending variance, actual fixed overhead of \$486,000 less the \$480,000 budget.
- \$30,000 unfavorable
  > This sets the rate on normal capacity utilization (\$480,000 ÷ 32,000 = \$15) and gives (32,000 - 30,000) × \$15. Cub uses practical capacity as its denominator.
- \$96,000 unfavorable
  > This prices the gap between practical capacity and normal capacity utilization, (40,000 - 32,000) × \$12. The volume variance compares the denominator with the standard hours allowed for the output actually made.
- [o] \$120,000 unfavorable
  > At \$480,000 ÷ 40,000 = \$12 per hour, Cub applied 30,000 × \$12 = \$360,000, which is \$120,000 less than the budget.

The rate is \$480,000 ÷ 40,000 practical capacity hours = \$12 per machine hour. Output allowed 30,000 hours, so Cub applied \$360,000, and the production volume variance is \$480,000 - \$360,000 = \$120,000 unfavorable, the cost of the 10,000 hours of practical capacity that went unused. Had Cub used normal capacity utilization, the rate would have been \$15 and the variance only \$30,000, with the rest of the idle capacity's cost buried in the higher rate. The spending variance, \$6,000 unfavorable, is the same either way.

</MultipleChoice>

<MultipleChoice id="q-fzza82">

Sun Bear Co. budgets fixed manufacturing overhead of \$120,000 a month. For its external reports, it applies fixed overhead at \$15 per machine hour, based on a denominator level of 8,000 machine hours. For its internal reports, it uses standard costs on a variable costing basis. In July the output allowed 7,400 standard machine hours, and actual fixed overhead was \$122,500. What total fixed overhead variance does Sun Bear's variable costing report show for July?

- \$0
  > Variable costing does not apply fixed overhead to units, but it still compares actual fixed overhead with the budget. The \$2,500 overrun is a spending variance.
- [o] \$2,500 unfavorable
  > Under variable costing, fixed overhead is expensed as incurred, so the only fixed overhead variance is spending: \$122,500 - \$120,000.
- \$9,000 unfavorable
  > This is the production volume variance, (8,000 - 7,400) × \$15. It arises only when fixed overhead is applied to units, as in Sun Bear's absorption costing reports.
- \$11,500 unfavorable
  > This is the total underapplied fixed overhead under absorption costing, \$122,500 less \$111,000 applied. Variable costing applies no fixed overhead, so nothing is underapplied.

Variable costing treats fixed manufacturing overhead as a period cost: the full \$122,500 is expensed in July, and none is applied to units. With nothing applied, there is no production volume variance. The variable costing report compares actual fixed overhead with the \$120,000 budget and shows a spending variance of \$2,500 unfavorable. Sun Bear's absorption costing reports, which apply \$15 per standard machine hour, show the same spending variance plus a \$9,000 unfavorable production volume variance.

</MultipleChoice>

### Two-Way, Three-Way, and Four-Way Analysis {/* #two-way-three-way-and-four-way-analysis */}

Panda's actual overhead was \$42,820 (\$8,820 + \$34,000), and it applied 1,000 standard hours × \$38 (\$8 + \$30) = \$38,000, so overhead was **\$4,820 underapplied**. Exam questions combine the four overhead variances in different ways:

| Analysis | Variances | Panda |
|---|---|---|
| Four-way | Variable spending, variable efficiency, fixed spending, volume | \$420 U, \$400 U, \$1,000 U, \$3,000 U |
| Three-way | Spending (variable and fixed), efficiency, volume | \$1,420 U, \$400 U, \$3,000 U |
| Two-way | Budget (controllable), volume | \$1,820 U, \$3,000 U |

The three-way **spending variance** is actual overhead minus the flexible budget for actual hours: \$42,820 - (\$33,000 + 1,050 × \$8) = **\$1,420 U**. The two-way **budget (controllable) variance** is actual overhead minus the flexible budget for standard hours allowed: \$42,820 - (\$33,000 + 1,000 × \$8) = **\$1,820 U**. Every version ends with the same volume variance, and every version adds up to the \$4,820 underapplied.

<MultipleChoice id="q-3truqk">

Grizzly Inc. applies overhead on direct labor hours. Its monthly budget is \$90,000 of fixed overhead, based on a denominator level of 6,000 hours, plus variable overhead of \$4 per hour. In May, the standard hours allowed for actual output were 5,500, and employees worked 5,800 hours. Actual overhead was \$116,500, of which \$24,000 was variable and \$92,500 fixed. Using two-way analysis, what is Grizzly's overhead budget (controllable) variance for May?

- [o] \$4,500 U
  > Actual overhead of \$116,500 exceeds the flexible budget for the standard hours allowed, \$90,000 + (5,500 × \$4) = \$112,000, by \$4,500.
- \$6,300 U
  > This compares actual overhead with overhead applied on actual hours (5,800 × \$19 = \$110,200). The budget variance compares actual overhead with the flexible budget for standard hours allowed, with fixed overhead at its budgeted amount.
- \$7,500 U
  > This is the production volume variance, (6,000 - 5,500) × \$15. It is the other half of the two-way analysis.
- \$12,000 U
  > This is the total underapplied overhead, \$116,500 less \$104,500 applied (5,500 × \$19). It is the sum of the budget and volume variances.

The fixed overhead rate is \$90,000 ÷ 6,000 = \$15 per hour, so overhead is applied at \$19 per standard hour: 5,500 × \$19 = \$104,500, which leaves \$12,000 underapplied. Two-way analysis splits that into the budget variance, \$116,500 - \$112,000 = \$4,500 U, and the volume variance, \$112,000 - \$104,500 = \$7,500 U. Three-way analysis would split the \$4,500 further into a spending variance of \$3,300 U (\$116,500 - \$90,000 - 5,800 × \$4) and an efficiency variance of \$1,200 U (300 extra hours × \$4).

</MultipleChoice>

<MultipleChoice id="q-rjsque">

Sun Bear Co. applies overhead on machine hours. Its monthly budget is \$120,000 of fixed overhead, based on a denominator level of 8,000 machine hours, plus variable overhead of \$5 per machine hour. In June, the plant ran 7,600 machine hours, the standard hours allowed for actual output were 7,200, and actual overhead was \$161,000. Using three-way analysis, what is Sun Bear's overhead spending variance for June?

- [o] \$3,000 U
  > Actual overhead of \$161,000 exceeds the flexible budget for actual hours, \$120,000 + (7,600 × \$5) = \$158,000, by \$3,000.
- \$5,000 U
  > This is the two-way budget variance, which uses the flexible budget for the 7,200 standard hours allowed, \$156,000. The three-way spending variance uses actual hours.
- \$9,000 U
  > This compares actual overhead with overhead applied on actual hours (7,600 × \$20 = \$152,000). The spending variance holds fixed overhead at its \$120,000 budget.
- \$17,000 U
  > This is the total underapplied overhead, \$161,000 less \$144,000 applied (7,200 × \$20). It also includes the efficiency and volume variances.

The fixed overhead rate is \$120,000 ÷ 8,000 = \$15 per machine hour, so overhead is applied at \$20 per standard hour: 7,200 × \$20 = \$144,000, leaving \$17,000 underapplied. Three-way analysis splits that into a spending variance of \$161,000 - \$158,000 = \$3,000 U, an efficiency variance of (7,600 - 7,200) × \$5 = \$2,000 U, and a volume variance of \$120,000 - (7,200 × \$15) = \$12,000 U. The two-way budget variance, \$5,000 U, is the spending and efficiency variances combined.

</MultipleChoice>

### Reconciling the Month {/* #reconciling-the-month */}

Every variance is a step between actual cost and standard cost, so together they must account for the whole difference. With the materials price variance measured at use:

| Input | Actual cost | Actual input at standard price | Standard cost allowed |
|---|---:|---:|---:|
| Direct materials (6,300 lbs used) | \$32,760 | \$31,500 | \$30,000 |
| Direct labor | \$18,375 | \$18,900 | \$18,000 |
| Variable overhead | \$8,820 | \$8,400 | \$8,000 |
| Fixed overhead | \$34,000 | \$33,000 (budget) | \$30,000 (applied) |
| **Total** | **\$93,955** | | **\$86,000** |

The step from the first column to the second is the price, rate, or spending variance, and the step from the second to the third is the quantity, efficiency, or volume variance:

| Variance | Amount |
|---|---:|
| Materials price (at use) | \$1,260 U |
| Materials quantity | \$1,500 U |
| Labor rate | \$525 F |
| Labor efficiency | \$900 U |
| Variable overhead spending | \$420 U |
| Variable overhead efficiency | \$400 U |
| Fixed overhead spending | \$1,000 U |
| Production volume | \$3,000 U |
| **Total (\$93,955 - \$86,000)** | **\$7,955 U** |

Measured at purchase, the materials price variance would be \$1,300 and the variances would total \$7,995 U. The extra \$40 belongs to the 200 lbs still in Raw Materials, which the purchase method carries at standard cost. At period-end, immaterial variance balances are usually closed to cost of goods sold, much as over- or underapplied overhead is in [job order costing](./costing-methods.md#overapplied-and-underapplied-overhead).

Read the list as a manager would. The largest item, the \$3,000 volume variance, is not a cost overrun: it reflects making 200 fewer crates than planned. Materials cost \$2,760 more than standard, \$1,260 for price and \$1,500 for 300 extra pounds. Labor and variable overhead together ran \$1,195 over standard: \$775 traces to the crew's lower rate and longer hours, which the section on interpreting variances takes up, and \$420 to overhead spending.

<MultipleChoice id="q-hrzapr">

Bear Co.'s standard price for material is \$4.00 a pound, and it records the materials price variance when it buys materials. Bear had no material on hand at the start of May. In May, it bought 12,500 pounds and recorded a materials price variance of \$3,000 unfavorable. It used 12,000 pounds, and the standard quantity allowed for May's output was 11,400 pounds. What was the actual cost of the material Bear used in May?

- \$48,000
  > This prices the 12,000 pounds used at the \$4.00 standard. Bear actually paid \$0.24 a pound more than standard.
- [o] \$50,880
  > The actual price was \$4.00 + (\$3,000 ÷ 12,500) = \$4.24 a pound, and 12,000 pounds × \$4.24 = \$50,880.
- \$51,000
  > This adds the whole \$3,000 price variance to the standard cost allowed and the quantity variance. Because the variance was taken at purchase, \$120 of it belongs to the 500 pounds still in the storeroom.
- \$53,000
  > This is the actual cost of all 12,500 pounds purchased. Only the 12,000 pounds used went into production.

The actual price is \$4.24 a pound, so the material used cost 12,000 × \$4.24 = \$50,880. The variances reconcile it to the \$45,600 standard cost allowed (11,400 × \$4.00): a quantity variance of (12,000 - 11,400) × \$4.00 = \$2,400 U and the price variance on the pounds used, 12,000 × \$0.24 = \$2,880 U. The other \$120 of the \$3,000 price variance recorded at purchase relates to the 500 pounds still in Raw Materials, which Bear carries at the \$4.00 standard.

</MultipleChoice>

### Disposing of Variances at Period-End {/* #disposing-of-variances-at-period-end */}

The variance accounts are closed at the end of the year, and how they are closed depends on their size. When the net variances are immaterial, the usual practice is to close them all to cost of goods sold: unfavorable variances, which are debit balances, increase it, and favorable variances decrease it. When they are material, that shortcut would leave inventory at a standard cost far from its actual cost, and GAAP accepts standard costs for inventory only when they reasonably approximate cost under a recognized method such as FIFO. A material variance is therefore **prorated**: allocated among work in process, finished goods, and cost of goods sold in proportion to the standard cost of the related input in each. A materials price variance recorded at purchase also relates to materials still in the storeroom, so its proration includes Raw Materials as well.

Suppose Grizzly Inc. ends the year with a \$40,000 unfavorable labor efficiency variance, which is material. The standard direct labor cost of the year's production is \$20,000 in ending work in process, \$60,000 in ending finished goods, and \$320,000 in cost of goods sold, \$400,000 in all. Proration assigns 5% of the variance to work in process (\$2,000), 15% to finished goods (\$6,000), and 80% to cost of goods sold (\$32,000). Only \$32,000 reduces this year's income; the other \$8,000 stays in inventory until those units are sold. Closing the whole variance to cost of goods sold would have reduced this year's income by \$40,000.

<MultipleChoice id="q-pufx4w">

Black Bear Outfitters ends Year 2 with a materials quantity variance of \$40,000 unfavorable, which it considers material. The standard cost of materials in the year's production is \$100,000 in ending work in process, \$60,000 in ending finished goods, and \$240,000 in cost of goods sold. Black Bear prorates material variances in proportion to these amounts. What amount of the variance should Black Bear add to cost of goods sold?

- \$16,000
  > This is the part of the variance that stays in inventory, \$10,000 in work in process and \$6,000 in finished goods. Cost of goods sold receives the rest.
- [o] \$24,000
  > Cost of goods sold holds \$240,000 of the \$400,000 total standard materials cost, or 60%, so it receives 60% of the \$40,000 variance.
- \$32,000
  > This prorates between finished goods and cost of goods sold only (\$240,000 ÷ \$300,000). The units still in work in process also carry standard materials cost, so they take their share.
- \$40,000
  > This closes the whole variance to cost of goods sold, the practice for immaterial variances. A material variance is prorated so that inventory is not left at a standard cost far from actual cost.

The standard materials cost totals \$100,000 + \$60,000 + \$240,000 = \$400,000. Prorating the \$40,000 variance in proportion gives work in process 25% (\$10,000), finished goods 15% (\$6,000), and cost of goods sold 60% (\$24,000). Black Bear's Year 2 cost of goods sold rises by \$24,000, and the \$16,000 assigned to inventory will be expensed when those units are sold.

</MultipleChoice>

<MultipleChoice id="q-mha2ev">

Polar Inc. ended Year 2 with the following standard cost variance balances, which together are immaterial:

| Variance | Balance |
|---|---:|
| Materials price | \$6,000 U |
| Labor efficiency | 4,000 F |
| Variable overhead spending | 3,000 U |

Polar closes immaterial variances to cost of goods sold. What is the effect of closing them on Polar's Year 2 cost of goods sold?

- [o] \$5,000 increase
  > The variances net to \$5,000 unfavorable (\$6,000 + \$3,000 - \$4,000), a net debit balance that is closed to cost of goods sold, increasing it.
- \$5,000 decrease
  > The net amount is right, but the direction is reversed. Unfavorable variances are debit balances, so closing them to cost of goods sold increases it.
- \$9,000 increase
  > This closes only the unfavorable variances. The \$4,000 favorable labor efficiency variance is a credit balance, and closing it reduces cost of goods sold.
- \$13,000 increase
  > This treats the favorable variance as unfavorable and adds all three. A favorable variance reduces cost of goods sold when it is closed.

Immaterial variances are closed to cost of goods sold rather than prorated. Unfavorable variances are debit balances and favorable variances are credit balances, so the closing entry credits the two unfavorable variances, debits the favorable one, and debits Cost of Goods Sold for the \$5,000 net:

```journal
Close immaterial variances
Dr. Cost of Goods Sold[x] 5,000
Dr. Labor Efficiency Variance[var] 4,000
Cr. Materials Price Variance[var] 6,000
Cr. Variable Overhead Spending Variance[var] 3,000
```

Cost of goods sold rises by \$5,000, so Polar's Year 2 operating income falls by the same amount.

</MultipleChoice>

### Variances for Batch-Level Costs {/* #variances-for-batch-level-costs */}

Not every cost moves with units or labor hours. Setup costs are driven by the number of batches, so a company that uses activity-based costing builds their flexible budget on batches. Actual output divided by the budgeted batch size gives the number of batches the output should have needed, and the setup hours allowed follow from that. The variances then mirror the variable overhead variances: an **efficiency variance** for setup hours above or below those allowed, priced at the budgeted rate, and a **spending variance** for paying more or less than the budgeted rate per setup hour.

Suppose Panda Industries plans its crates in batches of 250, with 5 setup hours per batch and variable setup costs of \$40 per setup hour. In March it made 2,000 crates in 10 batches of 200, using 52 setup hours at a cost of \$2,340. The 2,000 crates should have needed 2,000 ÷ 250 = 8 batches and 8 × 5 = 40 setup hours, a flexible budget of 40 × \$40 = \$1,600.

- **Setup efficiency variance** = (52 - 40) × \$40 = **\$480 U**
- **Setup spending variance** = \$2,340 - (52 × \$40) = **\$260 U**, from paying \$45 per setup hour instead of \$40

Together they explain the \$740 by which setup costs exceeded the flexible budget. Most of the efficiency variance traces to batch size: 10 batches at the standard 5 hours would have taken 50 hours, so 10 of the 12 extra hours came from running 2 extra batches, and only 2 from setups that took longer than standard. Before asking whether the setup crew worked well, a manager should ask why production ran smaller batches, which is usually a scheduling decision.

<MultipleChoice id="q-w93tyc">

Kodiak Inc. makes cable assemblies in batches and uses activity-based costing. Its budget assumes batches of 400 units, 3 setup hours per batch, and variable setup costs of \$60 per setup hour. In June, Kodiak made 12,000 units in 40 batches of 300 units, using 126 setup hours at a total cost of \$7,434. What was Kodiak's setup efficiency variance for June?

- \$360 unfavorable
  > This allows 3 hours for each of the 40 batches actually run, 120 hours. The hours allowed come from the batches the output should have needed at the budgeted batch size, 30, so the extra batches count against efficiency.
- \$2,034 unfavorable
  > This is the total setup cost variance, \$7,434 less the \$5,400 flexible budget. It includes a \$126 favorable spending variance.
- \$2,124 unfavorable
  > This prices the 36 extra setup hours at the actual rate of \$59. The efficiency variance uses the budgeted rate of \$60, so the rate difference stays in the spending variance.
- [o] \$2,160 unfavorable
  > The 12,000 units allow 30 batches and 90 setup hours. Kodiak used 126, and 36 extra hours × \$60 = \$2,160.

At the budgeted batch size, 12,000 units should have taken 12,000 ÷ 400 = 30 batches and 30 × 3 = 90 setup hours, a flexible budget of \$5,400. Kodiak used 126 hours, so the efficiency variance is (126 - 90) × \$60 = \$2,160 unfavorable. Running 10 extra, smaller batches accounts for 30 of the 36 extra hours; the other 6 came from setups that took longer than standard. The actual rate was \$7,434 ÷ 126 = \$59 an hour, so the spending variance is 126 × \$1 = \$126 favorable.

</MultipleChoice>

---

## Materials Mix and Yield Variances {/* #materials-mix-and-yield-variances */}

When a product blends inputs that can substitute for one another, such as grains in a cereal, chemicals in a compound, or senior and junior staff on an engagement, the materials quantity variance can be split further. The **mix variance** measures the cost of using the inputs in a different proportion than the standard recipe. The **yield variance** measures the cost of using more or less total input than the standard allows for the output achieved. The blueprint does not name these variances, and they appear less often than the basic ones, so learn the idea and one example.

$$
\text{Mix Variance} = \text{Sum over inputs of } (\text{AQ} - \text{Total AQ} \times \text{Standard Mix \%}) \times \text{SP}
$$

$$
\text{Yield Variance} = (\text{Total AQ} - \text{Total SQ Allowed}) \times \text{Standard Weighted-Average Price per Unit of Input}
$$

**Sun Bear Foods** makes granola. Its standard recipe is 60% oats at \$2 per lb and 40% honey at \$7 per lb, a weighted-average standard price of \$4.00 per lb of input, and 10 lbs of input should yield 8 lbs of granola (an 80% yield). In April it made 8,000 lbs of granola from 6,825 lbs of oats and 3,675 lbs of honey: 10,500 lbs of input in a 65% and 35% mix. The standard input allowed for 8,000 lbs of output is 8,000 ÷ 80% = 10,000 lbs.

| Input | Actual lbs | Actual total at standard mix | Standard price | Mix variance |
|---|---:|---:|---:|---:|
| Oats | 6,825 | 6,300 | \$2 | \$1,050 U |
| Honey | 3,675 | 4,200 | \$7 | \$3,675 F |
| **Total** | **10,500** | **10,500** | | **\$2,625 F** |

The yield variance is (10,500 - 10,000) × \$4.00 = **\$2,000 U**. Together they equal the materials quantity variance of **\$625 F**: oats (6,825 - 6,000) × \$2 = \$1,650 U, and honey (3,675 - 4,000) × \$7 = \$2,275 F.

Sun Bear saved \$2,625 by using less honey than the recipe calls for, but it took 500 more pounds of input to make the same granola, which cost \$2,000. The net saving is \$625, before asking whether customers notice the difference. The same split works for labor: a labor mix variance for staffing a job with more senior workers than planned, and a labor yield variance for the total hours.

<MultipleChoice id="q-nkjxau">

Polar Inc. makes sorbet from fruit puree, with a standard price of \$3.00 a pound, and sugar syrup, at \$1.00 a pound, blended 70% puree and 30% syrup. The standard yield is 9 pounds of sorbet from every 10 pounds of input. In July, Polar made 18,000 pounds of sorbet from 14,000 pounds of puree and 7,000 pounds of syrup. What was Polar's materials yield variance for July?

- \$1,000 unfavorable
  > This is the whole materials quantity variance, which combines the \$2,400 unfavorable yield variance with a \$1,400 favorable mix variance.
- \$2,000 unfavorable
  > This prices the 1,000 extra pounds at a simple average of the two prices, \$2.00. The yield variance uses the weighted-average standard price at the standard mix, \$2.40.
- [o] \$2,400 unfavorable
  > The 18,000 pounds of output allow 20,000 pounds of input, Polar used 21,000, and each extra pound costs \$2.40 at the standard mix (70% × \$3.00 + 30% × \$1.00).
- \$7,200 unfavorable
  > This compares the 21,000 pounds of input with the 18,000 pounds of output, ignoring the 90% standard yield. The standard allows 18,000 ÷ 90% = 20,000 pounds of input.

The standard input allowed for 18,000 pounds of sorbet is 18,000 ÷ 0.9 = 20,000 pounds, at a weighted-average standard price of \$2.40 a pound. Polar used 21,000 pounds, so the yield variance is (21,000 - 20,000) × \$2.40 = \$2,400 unfavorable. The mix variance is (14,000 - 14,700) × \$3.00 + (7,000 - 6,300) × \$1.00 = \$1,400 favorable, because Polar used proportionally more of the cheaper syrup. Together they make up the \$1,000 unfavorable materials quantity variance. The cheaper mix saved \$1,400, but it took 1,000 more pounds of input to make the same sorbet.

</MultipleChoice>

<MultipleChoice id="q-aata2v">

Sun Bear Foods also makes trail mix from peanuts, with a standard price of \$2.00 a pound, and almonds, at \$6.00 a pound, blended 75% peanuts and 25% almonds. The standard yield is 9 pounds of trail mix from every 10 pounds of input. In May, Sun Bear made 9,000 pounds of trail mix from 7,200 pounds of peanuts and 3,600 pounds of almonds. What was Sun Bear's materials mix variance for May?

- \$2,400 unfavorable
  > This is the yield variance: 10,800 pounds used against the 10,000 allowed, × the \$3.00 weighted-average standard price. The mix variance concerns the proportions, not the total.
- \$3,600 favorable
  > The amount is right, but the direction is reversed. Sun Bear used a larger share of the more expensive almonds than the recipe calls for, which raises cost.
- [o] \$3,600 unfavorable
  > At the standard mix, 10,800 pounds would be 8,100 pounds of peanuts and 2,700 of almonds: (7,200 - 8,100) × \$2.00 + (3,600 - 2,700) × \$6.00 = \$1,800 F + \$5,400 U.
- \$6,000 unfavorable
  > This is the whole materials quantity variance, which combines the \$3,600 mix variance with the \$2,400 yield variance.

The mix variance compares the actual quantity of each input with what it would have been at the standard mix of the actual total input, 10,800 pounds: 8,100 pounds of peanuts and 2,700 of almonds. Sun Bear used 900 fewer pounds of peanuts (\$1,800 favorable) and 900 more pounds of almonds (\$5,400 unfavorable), for a mix variance of \$3,600 unfavorable. The standard input allowed is 9,000 ÷ 0.9 = 10,000 pounds, so the yield variance is (10,800 - 10,000) × \$3.00 = \$2,400 unfavorable. Together they make up the \$6,000 unfavorable materials quantity variance.

</MultipleChoice>

### Labor Mix and Yield Variances {/* #labor-mix-and-yield-variances */}

The mix and yield split works for any inputs that can substitute for each other, and in service businesses the inputs are often hours of staff at different pay grades. The **labor mix variance** measures the cost of staffing with a different proportion of grades than the standard calls for, and the **labor yield variance** measures the cost of using more or fewer total hours than the output allows. The formulas are the materials formulas, with hours in place of pounds and standard wage rates in place of standard prices, and together the two variances make up the labor efficiency variance.

Kodiak Partners, a tax practice, staffs its returns 40% with senior staff at a standard rate of \$60 an hour and 60% with junior staff at \$30, a weighted-average standard rate of \$42, and allows 10 hours per return. In March it prepared 300 returns using 1,550 senior hours and 1,550 junior hours, 3,100 hours against the 3,000 allowed. At the standard mix, 3,100 hours would have been 1,240 senior and 1,860 junior hours:

- **Labor mix variance** = (1,550 - 1,240) × \$60 + (1,550 - 1,860) × \$30 = \$18,600 U + \$9,300 F = **\$9,300 U**
- **Labor yield variance** = (3,100 - 3,000) × \$42 = **\$4,200 U**

Together they equal the \$13,500 unfavorable labor efficiency variance: senior staff (1,550 - 1,200) × \$60 = \$21,000 U and junior staff (1,550 - 1,800) × \$30 = \$7,500 F. Leaning on senior staff cost \$9,300, and it did not save time: the returns still took 100 hours more than standard. Paying more or less than the standard rate per hour is a separate matter, measured by the labor rate variance.

<MultipleChoice id="q-dakd2z">

Grizzly Inc.'s field service department staffs repair jobs 25% with master technicians, at a standard rate of \$48 an hour, and 75% with apprentices, at \$24 an hour, and allows 4 hours per job. In June it completed 500 jobs using 700 master technician hours and 1,400 apprentice hours. The master technicians were paid \$50 an hour. What was the department's labor mix variance for June?

- \$3,000 unfavorable
  > This is the labor yield variance: 100 hours above the 2,000 allowed × the \$30 weighted-average standard rate. The mix variance concerns the proportions of hours, not the total.
- \$4,200 favorable
  > The amount is right, but the direction is reversed. The department used a larger share of the more expensive master technicians than the standard calls for, which raises cost.
- [o] \$4,200 unfavorable
  > At the standard mix, 2,100 hours would be 525 master and 1,575 apprentice hours: (700 - 525) × \$48 + (1,400 - 1,575) × \$24 = \$8,400 U + \$4,200 F.
- \$7,200 unfavorable
  > This is the whole labor efficiency variance, which combines the \$4,200 mix variance with the \$3,000 yield variance.

The mix variance compares each grade's actual hours with its share of the actual total hours at the standard mix. The 2,100 hours used would have been 525 master technician hours (25%) and 1,575 apprentice hours (75%). The department used 175 more master hours (\$8,400 unfavorable) and 175 fewer apprentice hours (\$4,200 favorable), a mix variance of \$4,200 unfavorable. The yield variance is (2,100 - 2,000) × \$30 = \$3,000 unfavorable, where \$30 is the weighted-average standard rate (25% × \$48 + 75% × \$24), and the two make up the \$7,200 unfavorable labor efficiency variance. The \$50 actual rate affects only the labor rate variance.

</MultipleChoice>

---

## Sales Variances: Price, Volume, Mix, and Quantity {/* #sales-variances-price-volume-mix-and-quantity */}

When revenue or contribution margin differs from the budget, management wants to know **why**. Sales variances split the difference into three drivers: the prices charged, the number of units sold, and the mix of products sold. The flexible budget comparison above has already isolated the first two for Polar Inc.: an \$18,000 favorable sales price variance and a \$20,000 unfavorable sales volume variance.

The **sales price variance** isolates the effect of charging a different price:

$$
\text{Sales Price Variance} = (\text{Actual Price} - \text{Budgeted Price}) \times \text{Actual Quantity Sold}
$$

The **sales volume variance** isolates the effect of selling a different number of units. It is usually measured in **budgeted contribution margin**, so that it shows the effect on profit:

$$
\text{Sales Volume Variance} = (\text{Actual Quantity} - \text{Budgeted Quantity}) \times \text{Budgeted CM per Unit}
$$

For a company with several products, the volume variance splits into two parts. The **sales mix variance** captures selling a different proportion of products than planned. The **sales quantity variance** captures selling more or fewer units in total at the budgeted mix.

$$
\text{Sales Mix Variance} = (\text{Actual Mix \%} - \text{Budgeted Mix \%}) \times \text{Total Actual Units} \times \text{Budgeted CM per Unit}
$$

$$
\text{Sales Quantity Variance} = (\text{Total Actual Units} - \text{Total Budgeted Units}) \times \text{Budgeted Mix \%} \times \text{Budgeted CM per Unit}
$$

In all of these, a positive result is favorable. Some questions measure the volume variance in revenue terms, multiplying by the budgeted price instead of the budgeted CM. Read the requirement to see which one is asked for. When industry data is available, the quantity variance can be split once more, into a **market size variance** (the whole market grew or shrank) and a **market share variance** (the company won or lost share of it).

<MultipleChoice id="q-zaeubq">

Moon Bear Outdoors budgeted to sell 12,000 tents at \$80 each, with a variable cost of \$50 a tent. It sold 11,000 tents at \$83 each, and its variable cost was \$51 a tent. What were Moon Bear's sales price variance and its sales volume variance measured in contribution margin, respectively?

- [o] \$33,000 F; \$30,000 U
  > The \$3 higher price on the 11,000 tents sold adds \$33,000. Selling 1,000 fewer tents than budgeted loses 1,000 × \$30 of budgeted contribution margin.
- \$33,000 F; \$32,000 U
  > This measures the volume variance at the actual contribution margin of \$32. The volume variance uses the budgeted \$30, so that the price and cost changes stay out of it.
- \$33,000 F; \$80,000 U
  > This measures the volume variance at the budgeted selling price, which is the revenue version. The question asks for the volume variance in contribution margin.
- \$36,000 F; \$30,000 U
  > This applies the \$3 price increase to the 12,000 tents budgeted. The price variance uses the quantity actually sold.

The sales price variance is (\$83 - \$80) × 11,000 = \$33,000 favorable. The sales volume variance is (11,000 - 12,000) × (\$80 - \$50) = \$30,000 unfavorable. The \$1 rise in variable cost is a separate cost variance of \$11,000 unfavorable. Together with the price and volume variances it accounts for the change in contribution margin, from \$360,000 budgeted to \$352,000 actual.

</MultipleChoice>

### Worked Example: Bear Co. Multi-Product Sales {/* #worked-example-bear-co-multi-product-sales */}

**Bear Co.** sells two products. Actual variable cost per unit equaled budget.

| Product | Budgeted Units | Budgeted Price | Budgeted CM/Unit | Actual Units | Actual Price |
|---|---:|---:|---:|---:|---:|
| Alpha | 6,000 | \$40 | \$16 | 5,500 | \$42 |
| Beta | 4,000 | \$60 | \$30 | 5,500 | \$58 |
| **Total** | **10,000** | | | **11,000** | |

The budgeted mix was 60% Alpha and 40% Beta. The actual mix was 50% of each.

| Variance | Alpha | Beta | Total |
|---|---|---|---|
| **Price:** (AP - BP) × actual units | (\$42 - \$40) × 5,500 = \$11,000 F | (\$58 - \$60) × 5,500 = \$11,000 U | \$0 |
| **Mix:** (actual % - budget %) × 11,000 × budgeted CM | (50% - 60%) × 11,000 × \$16 = \$17,600 U | (50% - 40%) × 11,000 × \$30 = \$33,000 F | \$15,400 F |
| **Quantity:** (11,000 - 10,000) × budget % × budgeted CM | 1,000 × 60% × \$16 = \$9,600 F | 1,000 × 40% × \$30 = \$12,000 F | \$21,600 F |
| **Volume (mix + quantity):** (actual - budgeted units) × budgeted CM | (5,500 - 6,000) × \$16 = \$8,000 U | (5,500 - 4,000) × \$30 = \$45,000 F | \$37,000 F |

To check the result, budgeted CM was (6,000 × \$16) + (4,000 × \$30) = \$216,000. Actual CM was 5,500 × (\$42 - \$24) + 5,500 × (\$58 - \$30) = \$99,000 + \$154,000 = \$253,000, where \$24 and \$30 are the budgeted variable costs. The \$37,000 increase equals the price variance (\$0) plus the volume variance (\$37,000). A shortcut confirms the quantity variance: the budgeted average CM was \$216,000 ÷ 10,000 = \$21.60 per unit, and 1,000 extra units × \$21.60 = \$21,600.

The story is now clear. The price changes canceled out. Bear Co. sold 1,000 more units than planned, worth \$21,600, and it shifted its sales toward Beta, the product with the higher margin, worth another \$15,400.

:::tip[Exam Tip]

A favorable mix variance means the mix shifted toward products with **higher contribution margins per unit**, not higher prices. That is why mix variances are computed with budgeted CM per unit.

:::

<MultipleChoice id="q-22972g">

Kodiak Inc. sells two tents. Its Year 2 budget and actual unit sales were:

| Tent | Budgeted units | Budgeted price | Budgeted CM per unit | Actual units |
|---|---:|---:|---:|---:|
| Basic | 7,500 | \$30 | \$12 | 6,600 |
| Pro | 2,500 | 80 | 36 | 4,400 |

Actual selling prices and variable costs per unit equaled the budget. What is Kodiak's total sales mix variance for Year 2, measured in contribution margin?

- \$18,000 favorable
  > This is the sales quantity variance: 1,000 more tents than budgeted × the budgeted average contribution margin of \$18. It measures the change in total units at the budgeted mix, not the change in mix.
- \$36,000 favorable
  > This applies the change in mix percentages to the 10,000 budgeted tents. The mix variance applies them to the 11,000 tents actually sold.
- [o] \$39,600 favorable
  > The mix moved from 75% Basic and 25% Pro to 60% and 40%: Basic (60% - 75%) × 11,000 × \$12 = \$19,800 unfavorable, and Pro (40% - 25%) × 11,000 × \$36 = \$59,400 favorable.
- \$57,600 favorable
  > This is the whole sales volume variance, (6,600 - 7,500) × \$12 + (4,400 - 2,500) × \$36. It includes the \$18,000 quantity variance as well as the mix variance.

Kodiak sold 11,000 tents against a budget of 10,000, and the mix moved toward the Pro tent, which earns \$36 of contribution margin against \$12 for the Basic. The mix variance is \$59,400 favorable less \$19,800 unfavorable, or \$39,600 favorable. The quantity variance is 1,000 × \$18 = \$18,000 favorable, where \$18 is the budgeted average contribution margin (75% × \$12 + 25% × \$36). Together they make up the \$57,600 favorable sales volume variance. The budgeted prices are not needed, because the mix variance is measured in contribution margin.

</MultipleChoice>

<MultipleChoice id="q-pqsz7f">

Grizzly Inc. sells two lines of steel shelving. Its Year 2 budget and actual unit sales were:

| Line | Budgeted units | Budgeted CM per unit | Actual units |
|---|---:|---:|---:|
| Standard | 9,000 | \$10 | 9,800 |
| Heavy-duty | 3,000 | 30 | 4,200 |

Actual selling prices and variable costs per unit equaled the budget. What is Grizzly's total sales quantity variance for Year 2, measured in contribution margin?

- \$14,000 favorable
  > This is the sales mix variance, from the shift in mix from 75% and 25% to 70% and 30% across 14,000 units. The quantity variance holds the budgeted mix.
- [o] \$30,000 favorable
  > Grizzly sold 2,000 more units than budgeted, and at the budgeted mix each earns an average of \$15 (75% × \$10 + 25% × \$30).
- \$40,000 favorable
  > This multiplies the 2,000 extra units by a simple average contribution margin of \$20. The budgeted average is weighted by the budgeted mix, 75% and 25%.
- \$44,000 favorable
  > This is the whole sales volume variance, 800 × \$10 + 1,200 × \$30. It includes the \$14,000 mix variance as well as the quantity variance.

The sales quantity variance is (total actual units - total budgeted units) × budgeted mix % × budgeted CM per unit. Grizzly sold 14,000 units against 12,000 budgeted, so Standard contributes 2,000 × 75% × \$10 = \$15,000 and Heavy-duty 2,000 × 25% × \$30 = \$15,000, a total of \$30,000 favorable. The mix variance is (70% - 75%) × 14,000 × \$10 + (30% - 25%) × 14,000 × \$30 = \$7,000 U + \$21,000 F = \$14,000 F, and the two make up the \$44,000 favorable sales volume variance.

</MultipleChoice>

### Market Size and Market Share Variances {/* #market-size-and-market-share-variances */}

The sales quantity variance says that a company sold more or fewer units than planned, but not why. When industry data is available, it splits into a **market size variance**, the effect of the whole market growing or shrinking, and a **market share variance**, the effect of winning or losing a share of it. The first is largely outside management's control; the second measures how the company did against its competitors.

$$
\text{Market Size Variance} = (\text{Actual Market Units} - \text{Budgeted Market Units}) \times \text{Budgeted Share} \times \text{Budgeted Average CM per Unit}
$$

$$
\text{Market Share Variance} = (\text{Actual Share} - \text{Budgeted Share}) \times \text{Actual Market Units} \times \text{Budgeted Average CM per Unit}
$$

The budgeted average CM per unit is the one used for the quantity variance, weighted by the budgeted mix, so the two variances add up to the sales quantity variance. As with the other sales variances, a positive result is favorable.

Suppose Bear Co.'s budget of 10,000 units assumed a 10% share of a 100,000-unit market. The market actually grew to 120,000 units, and Bear's 11,000 units were a share of about 9.2%. At Bear's budgeted average CM of \$21.60, the market size variance is (120,000 - 100,000) × 10% × \$21.60 = **\$43,200 F**, and the market share variance is (11,000 - 12,000) × \$21.60 = **\$21,600 U**, since a 10% share of the actual market would have been 12,000 units. Together they equal the \$21,600 favorable quantity variance. The story changes: Bear's extra sales came from a growing market, and it actually lost ground to its competitors.

<MultipleChoice id="q-87w47c">

Cub Co. budgeted Year 2 sales of 12,000 bunk beds, a 15% share of an expected market of 80,000 beds, with a budgeted contribution margin of \$150 a bed. The market turned out to be 70,000 beds, and Cub sold 11,200 beds at budgeted prices and costs. What was Cub's market share variance for Year 2?

- [o] \$105,000 favorable
  > Cub's share rose from 15% to 16% (11,200 ÷ 70,000) of the actual 70,000-bed market, a gain of 700 beds × \$150.
- \$120,000 favorable
  > This applies the 1-point gain in share to the budgeted market of 80,000 beds. The market share variance uses the actual market size, so that the change in the market's size stays in the market size variance.
- \$120,000 unfavorable
  > This is the sales quantity variance, 800 fewer beds than budgeted × \$150. It combines the market share and market size variances.
- \$225,000 unfavorable
  > This is the market size variance: the market shrank by 10,000 beds, and at the budgeted 15% share that cost Cub 1,500 beds × \$150.

Cub sold 800 fewer beds than budgeted, a sales quantity variance of \$120,000 unfavorable, but it was not losing to competitors. Its share rose to 11,200 ÷ 70,000 = 16%, so the market share variance is (16% - 15%) × 70,000 × \$150 = \$105,000 favorable. The market size variance, (70,000 - 80,000) × 15% × \$150 = \$225,000 unfavorable, explains the shortfall: the market shrank. The two together equal the \$120,000 unfavorable quantity variance.

</MultipleChoice>

<MultipleChoice id="q-jmff66">

Panda Industries budgeted Year 2 sales of 30,000 crates, a 12% share of an expected market of 250,000 crates, with a budgeted contribution margin of \$20 a crate. The market grew to 300,000 crates, and Panda sold 33,000 crates at budgeted prices and costs. What was Panda's market size variance for Year 2?

- \$60,000 favorable
  > This is the sales quantity variance, 3,000 more crates than budgeted × \$20. It combines the market size variance with an unfavorable market share variance.
- \$60,000 unfavorable
  > This is the market share variance: Panda's share fell from 12% to 11% of the actual 300,000-crate market, 3,000 crates × \$20.
- \$110,000 favorable
  > This applies Panda's actual 11% share to the growth in the market. The market size variance holds share at the budgeted 12%, so that the loss of share stays in the market share variance.
- [o] \$120,000 favorable
  > The market grew by 50,000 crates, and at the budgeted 12% share that is worth 6,000 crates × \$20.

The market size variance is (300,000 - 250,000) × 12% × \$20 = \$120,000 favorable, the contribution margin a growing market would have brought at the budgeted share. Panda's share fell to 33,000 ÷ 300,000 = 11%, so the market share variance is (11% - 12%) × 300,000 × \$20 = \$60,000 unfavorable. Together they make up the \$60,000 favorable sales quantity variance. Had Panda held its 12% share, it would have sold 36,000 crates.

</MultipleChoice>

### Judging a Price Cut {/* #judging-a-price-cut */}

A price change moves two variances at once, so they have to be read together. A price cut produces an unfavorable sales price variance on every unit sold, and, if it works, a favorable sales volume variance on the extra units it wins. Revenue alone cannot say which is larger, because each extra unit also carries its variable cost.

Suppose Moon Bear Outdoors budgeted to sell 10,000 sleeping bags at \$60, with a variable cost of \$36, for a budgeted contribution margin of \$24 a bag. To win a new big-box customer, the sales manager cut the price to \$55, and Moon Bear sold 13,000 bags at the budgeted variable cost. The sales manager points to revenue of \$715,000, up 19% from the \$600,000 budgeted. Did the price cut pay off?

The question is whether the volume the cut won was worth the margin it gave up, so set the sales price variance against the sales volume variance, measured in contribution margin:

| Variance | Computation | Amount |
|---|---|---:|
| Sales price | (\$55 - \$60) × 13,000 | \$65,000 U |
| Sales volume | (13,000 - 10,000) × \$24 | \$72,000 F |
| **Net effect on contribution margin** | | **\$7,000 F** |

Contribution margin rose from \$240,000 to 13,000 × \$19 = \$247,000, so the cut paid off, but by \$7,000, nothing like the \$115,000 increase in revenue. Revenue overstates the gain because each extra bag carries its \$36 variable cost, and every bag, including the 10,000 Moon Bear expected to sell anyway, now earns \$5 less. Selling about 370 fewer bags, or taking on more than \$7,000 of new fixed costs to serve the customer, such as added warehouse space, would have turned the result unfavorable. The price variance alone would have condemned the decision, and revenue alone would have overpraised it; only the two variances together answer the question.

<MultipleChoice id="q-5ur5ps">

Grizzly Inc. budgeted to sell 20,000 storage cabinets at \$40 each, with a variable cost of \$25 a cabinet. To match a competitor's promotion, it cut the price to \$37 and sold 24,000 cabinets. Variable cost per cabinet and fixed costs were as budgeted. What was the net effect of the price cut on Grizzly's contribution margin, compared with the budget?

- [o] \$12,000 unfavorable
  > The sales price variance, 24,000 × \$3 = \$72,000 unfavorable, outweighs the sales volume variance, 4,000 × \$15 = \$60,000 favorable.
- \$24,000 unfavorable
  > This measures the volume variance at the new contribution margin of \$12 (4,000 × \$12 = \$48,000). The volume variance uses the budgeted \$15, because the price variance already charges the lower price on every cabinet sold, including the extra 4,000.
- \$72,000 unfavorable
  > This is the sales price variance alone. It leaves out the \$60,000 of budgeted contribution margin earned on the 4,000 extra cabinets.
- \$88,000 favorable
  > This is the change in revenue, from \$800,000 to \$888,000. Each extra cabinet also carries a \$25 variable cost, so revenue overstates the effect on profit.

Set the sales price variance against the sales volume variance. The price variance is (\$37 - \$40) × 24,000 = \$72,000 unfavorable, and the volume variance is (24,000 - 20,000) × \$15 = \$60,000 favorable, a net effect of \$12,000 unfavorable. As a check, contribution margin fell from 20,000 × \$15 = \$300,000 to 24,000 × \$12 = \$288,000. The cut won 4,000 cabinets, but not enough to make up for the \$3 given up on all 24,000.

</MultipleChoice>

---

## Interpreting Variances {/* #interpreting-variances */}

A variance is a signal, not a verdict. Before acting on one, ask who could have controlled it, what else it is connected to, and whether it is worth investigating.

### Who Is Responsible {/* #who-is-responsible */}

Responsibility follows control. A variance should be charged to the manager who could have influenced it, which is not always the department where it shows up.

| Variance | Usually answers to | Common causes |
|---|---|---|
| Materials price | Purchasing | Supplier prices, rush orders, discounts, quality grade |
| Materials quantity | Production | Waste, spoilage, poor materials, machine problems |
| Labor rate | Production and personnel | Overtime, a different mix of workers, wage changes |
| Labor and variable overhead efficiency | Production supervisors | Training, poor materials, downtime, scheduling |
| Variable overhead spending | Department managers | Prices and usage of supplies, power, indirect labor |
| Fixed overhead spending | Managers who commit the costs | Rent, salaries, and depreciation different from budget |
| Production volume | Sales and senior management | Demand, capacity planning |
| Sales price, mix, and quantity | Sales and marketing | Discounts, competition, promotion, market conditions |

If production demands a rush order that forces purchasing to pay express prices, the unfavorable price variance belongs to production's scheduling, not to purchasing.

<MultipleChoice id="q-zw5zgq">

Black Bear Outfitters' production department finished its weekly schedule late and did not tell purchasing that it needed more fabric until the day before the fabric was due on the line. Purchasing had to buy from a local supplier at express prices, which produced a \$6,000 unfavorable materials price variance. The fabric met specifications, and the market price of fabric did not change. Who should be held responsible for the variance?

- Purchasing, because it placed the order and paid the price
  > Purchasing usually answers for the price variance, but here it had no choice: the late request left only the express supplier. Responsibility follows control.
- [o] Production, because its late scheduling forced the rush
  > The extra cost came from production's late request, not from purchasing's buying decisions, so the manager who could have prevented it is the production scheduler.
- Sales, because customer demand set the production schedule
  > Nothing suggests demand changed unexpectedly. The rush came from production finishing its schedule late, which sales did not control.
- No one, because the supplier's price was uncontrollable
  > The express price was avoidable. Ordering on normal lead time would have paid the standard price, since the market price did not change.

A variance is charged to the manager who could have influenced it, which is not always the department where it is recorded. The price variance shows up in purchasing's report, but the express price was caused by production's late scheduling, so production should answer for it. Charging it to purchasing would penalize a manager for a cost it could not avoid and would hide the scheduling problem.

</MultipleChoice>

### Interrelated Variances {/* #interrelated-variances */}

Variances often have one cause that shows up in several places. Panda's labor variances are a small example. The \$525 favorable rate variance suggests a crew paid less than standard, perhaps a less experienced one. The same crew took 50 hours longer than standard, which cost \$900 of labor efficiency and, because overhead is applied on labor hours, \$400 of variable overhead efficiency. Judged together, the cheaper crew cost Panda \$775 (\$900 + \$400 - \$525).

The classic chain starts in purchasing. Cheap, lower-grade materials produce a favorable price variance, then an unfavorable quantity variance as more material is scrapped, and an unfavorable labor efficiency variance as workers struggle with it or rework it. A purchasing manager judged only on the price variance is rewarded for a decision that cost the company money. Evaluate linked variances together, and judge the decision that caused them.

<MultipleChoice id="q-bvhj8j">

Cub Co. assembles bunk beds from lumber and applies overhead on direct labor hours. To cut costs, its purchasing manager switched to a lower grade of lumber, which the supplier sells for less than Cub's standard price. Nothing else changed. Which pattern of materials price, materials quantity, and labor efficiency variances, respectively, is most likely to result?

- [o] Favorable; unfavorable; unfavorable
  > The lower price gives a favorable price variance. Lower-grade lumber has more knots and defects, so more of it is scrapped, and workers take longer to cut around the defects and redo pieces.
- Favorable; favorable; unfavorable
  > This assumes the lower-grade lumber is used as efficiently as the old grade. Poorer material usually means more waste, which shows up as an unfavorable quantity variance.
- Favorable; unfavorable; favorable
  > This assumes the crew works as fast as before or faster. Poorer material usually takes longer to work with, so labor efficiency turns unfavorable.
- Unfavorable; unfavorable; unfavorable
  > The price variance compares the price paid with the standard price. Cub pays less than standard, so the price variance is favorable, even if the decision costs more overall.

Cheaper, lower-grade material starts the classic chain of interrelated variances: a favorable materials price variance, an unfavorable materials quantity variance from extra scrap, and an unfavorable labor efficiency variance from the extra time spent working the poorer material. Because Cub applies overhead on labor hours, the variable overhead efficiency variance turns unfavorable too. Management should add these effects up before deciding whether the switch saved money, rather than credit purchasing with the price variance alone.

</MultipleChoice>

### Favorable Variances That Are Bad News {/* #favorable-variances-that-are-bad-news */}

Favorable is an arithmetic label. Some favorable variances signal problems:

- A favorable materials price variance from buying lower-grade material, or from buying far ahead of need to get a discount (the cost of carrying the extra inventory does not appear in the variance).
- A favorable fixed overhead spending variance from deferring maintenance or cutting training, which saves money this month and costs more later.
- A favorable production volume variance from making more units than customers want, which builds inventory and, under absorption costing, raises reported income (see [Absorption Costing and Variable Costing](./costing-methods.md#absorption-costing-and-variable-costing)).
- A favorable labor efficiency variance from rushing work, followed by returns and warranty claims.
- A favorable sales price variance that comes with a larger unfavorable sales volume variance, because the price increase drove customers away.

<MultipleChoice id="q-nmhb5f">

Grizzly Inc.'s March performance report shows four favorable variances, each with the cause its managers gave. Which one most likely signals a problem rather than good performance?

- Materials price, from a supplier's price cut on the same grade
  > A lower price for the same grade of material is a real saving, with no hidden cost in quality or usage.
- Labor efficiency, from a new fixture, with defect rates unchanged
  > Faster work with no rise in defects is a genuine improvement, the kind a manager might share with other plants.
- Variable overhead spending, from a lower negotiated power rate
  > Paying less for the same electricity is a real saving that lowers the cost of every hour the plant runs.
- [o] Fixed overhead spending, from postponing scheduled maintenance
  > Skipping maintenance saves money this month but raises the risk of breakdowns and larger repair bills later. The favorable variance hides a future cost.

Favorable is an arithmetic label: it says actual cost was below standard or budget, not that the business is better off. Each of the first three variances comes from paying less for the same thing or using less of it without harming quality. Postponed maintenance only moves the cost to a later month, usually a larger one, so it is the variance to question.

</MultipleChoice>

### When to Investigate {/* #when-to-investigate */}

Investigating every variance costs more than it saves, so managers use **management by exception**. A variance is worth investigating when it is material (beyond a threshold set both as a percentage of the standard and as a dollar amount), when it recurs or trends in one direction even if each month is small, when it is controllable so that the investigation can lead to action, and when the likely benefit of correcting the cause exceeds the cost of investigating. Some companies set statistical control limits from a variance's normal fluctuation and investigate only what falls outside them. Large favorable variances deserve a look too: they may reveal a standard that is out of date, or a saving that other departments could copy.

<MultipleChoice id="q-6tcjs8">

Panda Industries uses management by exception. It treats a variance as material when it exceeds both 5% of the standard and \$5,000. Which of the following variances on its October report most deserves investigation?

- Materials price, \$3,000 U, from a one-time freight surcharge already explained
  > The variance is below the threshold, it will not recur, and its cause is already known, so an investigation would add nothing.
- Property taxes, \$9,000 U, from a county rate increase announced last year
  > The variance is large, but it is not controllable and its cause is known. An investigation could not lead to action; the budget should simply reflect the new rate.
- [o] Labor efficiency, \$4,000 U, the sixth monthly increase in a row
  > Each month is below the threshold, but a variance that trends in one direction month after month points to a lasting problem that production can control.
- Supplies, \$1,000 F, within the plant's normal monthly range
  > The variance is small and within its normal fluctuation, so it falls inside any reasonable control limits.

Management by exception investigates a variance when the likely benefit of correcting its cause exceeds the cost of investigating. Size is one test, but a variance that recurs or trends in one direction deserves a look even when each month is small, especially when it is controllable. The labor efficiency variance has grown for six months in a row, so its cause, such as worn equipment or a training gap, is likely to keep costing Panda money. The property tax variance is large but uncontrollable and already explained, and the other two are small and either explained or within normal limits.

</MultipleChoice>

#### Weighing the Cost of an Investigation {/* #weighing-the-cost-of-an-investigation */}

The last of those tests, benefit against cost, can be made explicit. An investigation costs money whether or not it finds anything, and it pays off only if the process really is out of control and correcting it saves money. The expected benefit is therefore the probability that the process is out of control times the net saving from correcting it (the future savings less the cost of making the correction). Investigate when that expected benefit exceeds the cost of investigating:

$$
\text{Investigate if} \quad p \times \text{Net Saving from Correction} > \text{Cost of Investigating}
$$

Setting the two sides equal gives the break-even probability: the cost of investigating divided by the net saving. Suppose investigating a labor efficiency variance at Panda's plant would cost \$3,000, and if a problem is found, fixing it would cost \$1,000 and save \$21,000 over the coming months, a net saving of \$20,000. The break-even probability is \$3,000 ÷ \$20,000 = 15%. If the size and trend of the variance suggest a 25% chance that something is wrong, the expected benefit is \$5,000, more than the \$3,000 cost, so Panda should investigate. A small variance within its normal range might suggest only a 5% chance, an expected benefit of \$1,000, which is not worth \$3,000. The probabilities are judgments, often guided by statistical control limits, but the model shows why a large or recurring variance in a costly process earns attention first.

<MultipleChoice id="q-jy32f5">

Grizzly Inc.'s controller estimates that investigating an unfavorable materials quantity variance in its stamping department would cost \$5,600. If the process is out of control, correcting it would cost \$2,000 and would save \$30,000 over the rest of the year. If the process is in control, nothing needs to change. What is the lowest probability that the process is out of control at which an investigation is worthwhile?

- 17.5%
  > This adds the \$2,000 correction cost to the savings (\$5,600 ÷ \$32,000). The correction is a cost, so it reduces the net saving to \$28,000.
- 18.7%
  > This ignores the \$2,000 cost of correcting the process (\$5,600 ÷ \$30,000). The benefit of an investigation is the saving net of what the correction costs.
- [o] 20.0%
  > Correcting the process saves \$30,000 - \$2,000 = \$28,000 net, and \$5,600 ÷ \$28,000 = 20%. Above that probability, the expected benefit exceeds the cost of investigating.
- 25.3%
  > This treats the \$2,000 correction cost as certain, adding it to the investigation cost (\$7,600 ÷ \$30,000). The correction is made only if the process turns out to be out of control.

An investigation is worthwhile when p × net saving > cost of investigating. The net saving from finding and fixing the problem is \$30,000 - \$2,000 = \$28,000, so the break-even probability is \$5,600 ÷ \$28,000 = 20%. If the controller judges the chance that the process is out of control to be above 20%, the expected benefit exceeds the \$5,600 cost; at 30%, for example, it is \$8,400.

</MultipleChoice>

---

## Choosing the Right Variance: Scenario Cases {/* #choosing-the-right-variance-scenario-cases */}

The Analysis task asks you to work backward from a business question to the variance that answers it. Name the cost driver the question is about, then choose the variance that isolates that driver and holds everything else at standard or budget.

| The question is about | Use |
|---|---|
| The price paid for an input | Materials price, labor rate, or variable overhead spending variance |
| How much input the output used | Materials quantity, labor efficiency, or variable overhead efficiency variance |
| The recipe of inputs that substitute for each other | Materials (or labor) mix and yield variances |
| Fixed costs compared with plan | Fixed overhead spending variance |
| Output below or above planned capacity | Production volume variance |
| Selling at a different price | Sales price variance |
| Selling a different number of units | Sales volume variance, split into quantity and mix |
| Performance at the volume actually achieved | Flexible budget variance |

<MultipleChoice id="q-9vy5yx">

Cub Co. rearranged its bunk bed assembly line in June to cut handling time. The same month, a new union contract raised wage rates by \$1.50 an hour. The plant manager wants to know whether the new layout let the crews build beds faster. Which variance answers that question?

- Labor rate variance
  > The rate variance measures the wage paid per hour, which the union contract changed. It says nothing about how fast the crews worked.
- Materials quantity variance
  > This measures how much material the output used, not how long the crews took.
- Production volume variance
  > This measures output against the capacity the fixed overhead rate assumed, not the hours each bed took.
- [o] Labor efficiency variance
  > It compares actual hours with the standard hours allowed for the beds built, priced at the standard rate, so the wage increase cannot leak into it.

Name the cost driver the question is about, then choose the variance that isolates it. The question is how long the crews took to build the beds, which is the quantity of labor used for the output, so the labor efficiency variance answers it. Because it prices the hours at the standard rate, the new union wage falls entirely in the labor rate variance and does not distort the comparison.

</MultipleChoice>

### Case 1: A Supplier Raises Its Price {/* #case-1-a-supplier-raises-its-price */}

**Grizzly Inc.** makes steel shelving and sets a standard price of \$2.40 per pound of steel. In March its main supplier raised the price to \$2.55. Grizzly bought 40,000 lbs and used 38,000 lbs, and the standard quantity allowed for March output was 37,500 lbs. The controller asks how much the price increase cost Grizzly this month, and whether the production manager should answer for it.

The question is about the price paid, so the answer is the materials price variance, measured at purchase because that is when the higher price was paid: 40,000 × (\$2.55 - \$2.40) = **\$6,000 U**. It belongs to purchasing, or, if the increase is market-wide and lasting, to the standard itself, which should be updated. The production manager answers only for the quantity variance, (38,000 - 37,500) × \$2.40 = **\$1,200 U**, which is priced at standard so that the supplier's increase cannot leak into it. If the controller wanted only the price effect on the steel used, the variance at use would be 38,000 × \$0.15 = \$5,700 U.

<MultipleChoice id="q-wbs7xs">

Kodiak Inc. sets a standard price of \$8.00 a pound for copper wire. In April its supplier raised the price to \$8.50. Kodiak bought 12,000 pounds and used 11,600 pounds, and the standard quantity allowed for April's output was 11,000 pounds. Kodiak records the materials price variance at purchase. What amount of materials variance should the production manager answer for?

- [o] \$4,800 unfavorable
  > The production manager answers for the quantity variance, (11,600 - 11,000) × \$8.00, which is priced at standard so that the supplier's increase cannot leak into it.
- \$5,100 unfavorable
  > This prices the 600 extra pounds at the new \$8.50 price. The quantity variance uses the standard price, so the price increase stays in the price variance.
- \$6,000 unfavorable
  > This is the price variance at purchase, 12,000 × \$0.50. It belongs to purchasing, or to the standard itself if the increase lasts.
- \$10,800 unfavorable
  > This adds the price and quantity variances. The production manager controls how much wire is used, not what the supplier charges.

The two materials variances answer to different managers. The price variance, 12,000 × (\$8.50 - \$8.00) = \$6,000 U, reflects the supplier's increase and belongs to purchasing, or, if the increase is market-wide and lasting, to the standard, which should be updated. The quantity variance, (11,600 - 11,000) × \$8.00 = \$4,800 U, reflects the 600 extra pounds used, which production controls. Pricing it at standard keeps the supplier's increase out of the production manager's results.

</MultipleChoice>

### Case 2: A New, Untrained Crew {/* #case-2-a-new-untrained-crew */}

**Cub Co.** assembles bunk beds with a standard of 2 labor hours per bed at \$24 per hour, and applies variable overhead at \$10 per labor hour. To meet a large contract, it hired a new crew at \$22 per hour. In May the crew assembled 1,500 beds in 3,300 hours. The plant manager points out that labor cost \$72,600, only \$600 more than the \$72,000 standard (3,000 hours × \$24), and says the cheaper crew paid off. Did it?

The question is whether the crew's lower wage was worth its slower pace, so split the labor variance into rate and efficiency, and add the overhead that the extra hours drove:

| Variance | Computation | Amount |
|---|---|---:|
| Labor rate | 3,300 × (\$22 - \$24) | \$6,600 F |
| Labor efficiency | (3,300 - 3,000) × \$24 | \$7,200 U |
| Variable overhead efficiency | (3,300 - 3,000) × \$10 | \$3,000 U |
| **Net effect of the crew decision** | | **\$3,600 U** |

The favorable rate variance is real, but the 300 extra hours cost more than it saved. Counting the overhead driven by labor hours, the crew cost \$3,600 more than standard, not \$600. If training brings the crew up to standard within a few months, the decision may still pay off, and that is the question to ask next.

<MultipleChoice id="q-pqx82u">

Grizzly Inc.'s standard allows 1.5 labor hours per unit at \$20 an hour, and it applies variable overhead at \$8 per labor hour. To save money, Grizzly staffed a new product line with a crew paid \$18 an hour. In July the crew made 2,000 units in 3,400 hours, and its work met Grizzly's quality standards. What was the net effect of the crew decision on Grizzly's costs, compared with standard?

- \$1,200 unfavorable
  > This nets the labor rate and efficiency variances but leaves out the variable overhead that the 400 extra hours drove.
- [o] \$4,400 unfavorable
  > The \$6,800 favorable rate variance is outweighed by \$8,000 of labor efficiency and \$3,200 of variable overhead efficiency, both unfavorable.
- \$6,800 favorable
  > This is the labor rate variance alone. The crew's lower wage came with 400 extra hours, which cost more than the wage saved.
- \$11,200 unfavorable
  > This counts the cost of the extra hours, for labor and overhead, but leaves out the \$6,800 that the lower wage saved.

Split the crew's effect into the variances it caused. The 2,000 units allow 3,000 hours. The labor rate variance is 3,400 × (\$18 - \$20) = \$6,800 F, the labor efficiency variance is (3,400 - 3,000) × \$20 = \$8,000 U, and the variable overhead efficiency variance is 400 × \$8 = \$3,200 U. The net effect is \$8,000 + \$3,200 - \$6,800 = \$4,400 unfavorable. Payroll alone was only \$1,200 over standard (\$61,200 against \$60,000), but the extra hours also drove extra overhead, so the cheaper crew cost more than it saved.

</MultipleChoice>

### Case 3: Volume Drops and Fixed Overhead Is Underapplied {/* #case-3-volume-drops-and-fixed-overhead-is-underapplied */}

**Kodiak Inc.** budgets fixed manufacturing overhead of \$240,000 a quarter and applies it at \$20 per machine hour, based on a denominator of 12,000 machine hours. In the third quarter demand fell. The output Kodiak made allowed 10,500 standard machine hours, and actual fixed overhead was \$241,500. Kodiak applied 10,500 × \$20 = \$210,000, leaving \$31,500 of fixed overhead underapplied. The CFO asks whether the plant manager overspent.

Split the underapplied amount into its two drivers:

- **Fixed overhead spending variance** = \$241,500 - \$240,000 = **\$1,500 U**. This is everything the plant manager overspent, less than 1% of the budget.
- **Production volume variance** = (12,000 - 10,500) × \$20 = **\$30,000 U**. Kodiak ran 12.5% below the capacity its rate assumed. That is the cost of idle capacity caused by lower demand, a question for sales and for capacity planning, not for the plant manager's spending.

The answer is no: almost all of the underapplied overhead is a volume effect. The volume variance does not mean Kodiak spent \$30,000 more than planned; its fixed costs were close to budget. It means there were fewer units to absorb them.

<MultipleChoice id="q-wufrcd">

Polar Inc. budgets fixed manufacturing overhead of \$300,000 a quarter and applies it at \$25 per machine hour, based on a denominator of 12,000 machine hours. In the second quarter, a large customer canceled its orders. The output Polar made allowed 10,800 standard machine hours, the plant ran 11,000 machine hours, and actual fixed overhead was \$296,000. The CFO asks whether the plant manager kept fixed costs under control. Which variance answers the CFO's question, and what is its amount?

- [o] Fixed overhead spending variance of \$4,000 favorable
  > The spending variance compares actual fixed overhead of \$296,000 with the \$300,000 budget. The plant manager spent \$4,000 less than planned.
- Fixed overhead spending variance of \$26,000 unfavorable
  > This compares actual fixed overhead with the \$270,000 applied. That difference is the total underapplied overhead, most of which comes from lower volume, not spending.
- Production volume variance of \$25,000 unfavorable
  > This applies fixed overhead to the 11,000 actual machine hours rather than the 10,800 standard hours allowed. In any case, a volume variance measures idle capacity, not spending.
- Production volume variance of \$30,000 unfavorable
  > This is the volume variance, (12,000 - 10,800) × \$25, but it measures capacity left idle by the canceled orders, a matter for sales and capacity planning, not the plant manager's spending.

Polar applied 10,800 × \$25 = \$270,000 of fixed overhead, leaving \$26,000 underapplied. The spending variance, \$296,000 - \$300,000 = \$4,000 favorable, is the part the plant manager controls, and it shows fixed costs slightly under budget. The production volume variance, (12,000 - 10,800) × \$25 = \$30,000 unfavorable, is the cost of idle capacity after the customer canceled. Together they make up the \$26,000 underapplied. The plant manager did not overspend; the shortfall is a volume effect.

</MultipleChoice>

### Case 4: Sales Shift Toward a Lower-Margin Product {/* #case-4-sales-shift-toward-a-lower-margin-product */}

**Black Bear Outfitters** budgeted sales of 8,000 Standard coolers, with a budgeted contribution margin of \$20 each, and 2,000 Deluxe coolers at \$50 each, for a budgeted contribution margin of \$260,000. It sold exactly 10,000 coolers, as planned, at budgeted prices and costs, but 8,700 were Standard and 1,300 Deluxe. Contribution margin fell to \$239,000. The sales team says it hit its unit target. What went wrong?

Total units are on budget, so the sales quantity variance is zero. The question is about the mix, so compute the sales mix variance:

| Product | (Actual % - Budgeted %) × 10,000 × Budgeted CM | Amount |
|---|---|---:|
| Standard | (87% - 80%) × 10,000 × \$20 | \$14,000 F |
| Deluxe | (13% - 20%) × 10,000 × \$50 | \$35,000 U |
| **Total** | | **\$21,000 U** |

The whole \$21,000 shortfall is mix. The budgeted mix earned an average contribution margin of \$26 per cooler, and the actual mix earned \$23.90. A unit target rewarded the sales team for selling whichever cooler was easier to sell. A target set in contribution margin, or a separate target for Deluxe coolers, would tie the team to profit.

<MultipleChoice id="q-8ttrhb">

Moon Bear Outdoors budgeted sales of 6,000 Basic grills, at a price of \$120 and a contribution margin of \$30 each, and 4,000 Premium grills, at a price of \$250 and a contribution margin of \$80 each. It sold 10,000 grills, as budgeted, at budgeted prices and costs, but 7,000 were Basic and 3,000 Premium. What was Moon Bear's sales volume variance, measured in contribution margin?

- \$0
  > This is the sales quantity variance, which is zero because total units were on budget. The volume variance also includes the mix variance.
- [o] \$50,000 unfavorable
  > Basic contributes (7,000 - 6,000) × \$30 = \$30,000 F, and Premium (3,000 - 4,000) × \$80 = \$80,000 U.
- \$80,000 unfavorable
  > This counts the lost Premium sales but not the contribution margin from the extra Basic grills sold in their place.
- \$130,000 unfavorable
  > This measures the volume variance at budgeted prices, the revenue version: 1,000 × \$120 - 1,000 × \$250. The question asks for contribution margin.

The sales volume variance is (actual units - budgeted units) × budgeted contribution margin for each product: \$30,000 F for Basic and \$80,000 U for Premium, \$50,000 unfavorable in total. Because total units were on budget, the quantity variance is zero, and the whole volume variance is mix. The shift toward the Basic grill lowered the budgeted average contribution margin from \$50 (60% × \$30 + 40% × \$80) to \$45 (70% × \$30 + 30% × \$80), or \$5 on each of 10,000 grills.

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

For cost variances, a positive result is unfavorable. For sales variances, a positive result is favorable.

| Variance | Formula |
|---|---|
| Static budget variance | Actual result - Static budget amount |
| Sales volume variance (flexible budget) | Flexible budget amount - Static budget amount |
| Flexible budget variance | Actual result - Flexible budget amount |
| Materials price | AQ purchased (or used) × (AP - SP) |
| Materials quantity | (AQ used - SQ allowed) × SP |
| Labor rate | AH × (AR - SR) |
| Labor efficiency | (AH - SH allowed) × SR |
| Variable overhead spending | Actual variable OH - (AH × Variable OH rate) |
| Variable overhead efficiency | (AH - SH allowed) × Variable OH rate |
| Fixed overhead spending (budget) | Actual fixed OH - Budgeted fixed OH |
| Production volume | Budgeted fixed OH - (SH allowed × Fixed OH rate) |
| Overhead spending (three-way) | Actual OH - (Budgeted fixed OH + Variable OH rate × AH) |
| Overhead budget (two-way) | Actual OH - (Budgeted fixed OH + Variable OH rate × SH allowed) |
| Materials mix | Sum over inputs of (AQ - Total AQ × Standard mix %) × SP |
| Materials yield | (Total AQ - Total SQ allowed) × Standard weighted-average price |
| Sales price | (Actual price - Budgeted price) × Actual quantity |
| Sales volume | (Actual quantity - Budgeted quantity) × Budgeted CM per unit |
| Sales mix | (Actual mix % - Budgeted mix %) × Total actual units × Budgeted CM per unit |
| Sales quantity | (Total actual units - Total budgeted units) × Budgeted mix % × Budgeted CM per unit |

---

## Practice Questions {/* #practice-questions */}

1. {/* #q-3r7gmj */} A component has a standard price of \$3.00 per lb. **Sun Bear Co.** bought 10,000 lbs at \$3.10 and used 9,200 lbs, and the standard quantity allowed for actual output was 9,000 lbs. Compute the materials price variance at purchase and at use, and the materials quantity variance.

2. {/* #q-3nrgsk */} **Panda Industries'** standard labor rate in another plant is \$20 per hour. Standard hours allowed for actual output were 4,000, the labor efficiency variance was \$2,000 favorable, and actual payroll was \$79,950. How many hours were worked, and what is the labor rate variance?

3. {/* #q-c8adgw */} **Polar Inc.** budgets fixed overhead of \$60,000 a month on a denominator of 12,000 machine hours. Standard hours allowed for actual output were 11,000, and actual fixed overhead was \$61,200. Compute the fixed overhead spending and production volume variances. Which one should the production manager answer for?

4. {/* #q-2cre7f */} **Bear Co.'s** static budget called for 5,000 units at \$80, with variable cost of \$50 per unit and fixed costs of \$100,000. It actually sold 5,400 units at \$78, with variable cost of \$51 per unit and fixed costs of \$98,000. Compute the sales volume variance and the flexible budget variance in operating income, and break the flexible budget variance into its parts.

5. {/* #q-vazmgn */} **Moon Bear Outdoors** budgeted sales of 3,000 tents (budgeted CM \$40 each) and 7,000 backpacks (budgeted CM \$10 each). It sold 2,400 tents and 9,600 backpacks at budgeted prices and costs. Compute the sales mix, quantity, and volume variances, and explain the result.

6. {/* #q-mjczhq */} After switching to a cheaper supplier, a plant reports a \$12,000 favorable materials price variance and a \$15,000 unfavorable materials quantity variance, and its labor efficiency variance has turned unfavorable. The purchasing manager asks for a bonus. What should management conclude?

7. {/* #q-p7bqz4 */} Name the variance that answers each question. (a) How much of the drop in operating income came from selling fewer units than planned? (b) Did the plant pay more for electricity per machine hour than planned? (c) Did the night shift take longer than standard to make its output? (d) How much fixed overhead went unabsorbed because the plant ran below its planned capacity? (e) Did replacing some honey with oats in the granola recipe save money overall?

:::tip[Answers]

1. At purchase: 10,000 × (\$3.10 - \$3.00) = **\$1,000 U**. At use: 9,200 × \$0.10 = **\$920 U**. Quantity: (9,200 - 9,000) × \$3.00 = **\$600 U**. The \$80 difference between the two price variances is the price variance on the 800 lbs still in inventory.

2. The efficiency variance is (AH - 4,000) × \$20 = -\$2,000, so AH = **3,900 hours**. The actual rate is \$79,950 ÷ 3,900 = \$20.50, so the rate variance is 3,900 × (\$20.50 - \$20.00) = **\$1,950 U**.

3. The rate is \$60,000 ÷ 12,000 = \$5 per hour. Spending: \$61,200 - \$60,000 = **\$1,200 U**. Volume: (12,000 - 11,000) × \$5 = **\$5,000 U**. Together they equal the \$6,200 of underapplied fixed overhead (\$61,200 - \$55,000 applied). The production manager answers for the spending variance. The volume variance reflects how much of the plant's capacity was used, which usually depends on demand and scheduling decisions above the production manager.

4. Static budget operating income is 5,000 × \$30 - \$100,000 = \$50,000. The flexible budget for 5,400 units is 5,400 × \$30 - \$100,000 = \$62,000. Actual operating income is 5,400 × (\$78 - \$51) - \$98,000 = \$47,800. The **sales volume variance is \$12,000 F** (400 extra units × \$30 of budgeted CM). The **flexible budget variance is \$14,200 U**: a sales price variance of 5,400 × (\$78 - \$80) = \$10,800 U, a variable cost variance of 5,400 × \$1 = \$5,400 U, and a fixed cost variance of \$2,000 F. Overall, Bear Co. missed its static budget by \$2,200: it sold more units, but at lower prices and higher unit costs.

5. Actual units total 12,000 against a budget of 10,000, with an actual mix of 20% tents and 80% backpacks against a budgeted 30% and 70%. **Mix:** tents (20% - 30%) × 12,000 × \$40 = \$48,000 U; backpacks (80% - 70%) × 12,000 × \$10 = \$12,000 F; total **\$36,000 U**. **Quantity:** 2,000 × 30% × \$40 = \$24,000 F plus 2,000 × 70% × \$10 = \$14,000 F, total **\$38,000 F** (or 2,000 × the budgeted average CM of \$19). **Volume:** tents (2,400 - 3,000) × \$40 = \$24,000 U plus backpacks (9,600 - 7,000) × \$10 = \$26,000 F, total **\$2,000 F**. Moon Bear sold 20% more units than planned, but the shift toward low-margin backpacks gave back almost all of the gain: contribution margin rose only from \$190,000 to \$192,000.

6. The variances are interrelated and should be judged together. The cheaper material saved \$12,000 on price but cost \$15,000 in extra usage, a net \$3,000 U on materials alone, before the unfavorable labor efficiency variance, which likely comes from working with the poorer material. The supplier switch made the company worse off, so the favorable price variance does not justify a bonus. Management should evaluate the decision as a whole and consider returning to the original supplier or tightening quality specifications.

7. (a) The **sales volume variance**, measured at budgeted contribution margin. (b) The **variable overhead spending variance**. (c) The **labor efficiency variance** (and with it the variable overhead efficiency variance if overhead is applied on labor hours). (d) The **production volume variance**. (e) The **materials mix and yield variances** together, which make up the materials quantity variance: the mix variance shows the saving from the cheaper recipe, and the yield variance shows whether it took more input to make the same output.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-9zatpa">

Sun Bear Co. budgeted to make and sell 20,000 units, with variable costs of \$15 a unit. Strong demand let it make and sell 22,000 units, and its variable costs came to \$341,000, which is \$41,000 above the static budget. To judge how well the plant manager controlled variable costs, which comparison should Sun Bear use?

- Actual costs against the static budget for 20,000 units
  > The static budget is set for 20,000 units, so this comparison charges the plant manager for the cost of 2,000 units that strong demand added. Most of the \$41,000 is that volume effect.
- The flexible budget for 22,000 units against the static budget
  > This difference is the variable cost that 2,000 extra units should cause, a volume effect. It says nothing about how well the plant controlled costs.
- Actual cost per unit against last year's actual cost per unit
  > Last year's actual cost is history, not a standard, and it may carry last year's inefficiencies into the comparison. Cost control is judged against what this year's output should have cost.
- [o] Actual costs against the flexible budget for 22,000 units
  > The flexible budget restates the budget for the 22,000 units actually made, 22,000 × \$15 = \$330,000, so the \$11,000 by which actual costs exceeded it reflects spending and efficiency, not volume.

To judge cost control, compare actual costs with what the actual volume should have cost. At the budgeted \$15 a unit, 22,000 units should have cost \$330,000. Actual variable costs were \$341,000, a flexible budget variance of \$11,000 unfavorable. The other \$30,000 of the \$41,000 gap from the static budget is the variable cost of the 2,000 extra units, which came with the extra sales rather than from the plant manager's spending.

</MultipleChoice>

<MultipleChoice id="q-kgfw9y">

Moon Bear Outdoors budgeted to sell 8,000 lanterns at \$40 each, with a variable cost of \$25 a lantern. It sold 8,500 lanterns at \$38 each, and its variable cost per lantern was as budgeted. What is Moon Bear's flexible budget variance for revenue?

- \$3,000 favorable
  > This is the static budget variance for revenue, \$323,000 actual against \$320,000 budgeted for 8,000 lanterns. It mixes the extra volume with the lower price.
- \$16,000 unfavorable
  > This applies the \$2 price cut to the 8,000 lanterns budgeted. The flexible budget compares revenue at the 8,500 lanterns actually sold.
- [o] \$17,000 unfavorable
  > The flexible budget for 8,500 lanterns is 8,500 × \$40 = \$340,000, and actual revenue was 8,500 × \$38 = \$323,000.
- \$20,000 favorable
  > This is the sales volume variance measured in revenue, 500 extra lanterns × \$40. It compares the flexible budget with the static budget.

The flexible budget restates budgeted revenue for the 8,500 lanterns actually sold: 8,500 × \$40 = \$340,000. Actual revenue was \$323,000, so the flexible budget variance for revenue is \$17,000 unfavorable. That equals the sales price variance, (\$38 - \$40) × 8,500, because at the volume actually sold, only the price can move revenue. The \$3,000 favorable static budget variance combines it with the \$20,000 favorable volume effect.

</MultipleChoice>

<MultipleChoice id="q-qy497d">

Sun Bear Co.'s standard price for material is \$4.00 a pound, and in July it bought exactly the amount of material it used. Its materials quantity variance for July was \$2,000 favorable, the standard quantity allowed for July's output was 12,000 pounds, and the material cost \$47,150 in total. What was Sun Bear's materials price variance for July?

- \$850 favorable
  > This is the total materials variance, \$47,150 against the \$48,000 standard cost allowed. It combines the \$1,150 unfavorable price variance with the \$2,000 favorable quantity variance.
- [o] \$1,150 unfavorable
  > The favorable quantity variance means Sun Bear used 500 pounds less than allowed, or 11,500 pounds. At standard they would cost \$46,000, so paying \$47,150 is \$1,150 over standard.
- \$1,200 unfavorable
  > This applies the \$0.10 price difference to the 12,000 pounds allowed. The price variance applies to the 11,500 pounds actually bought.
- \$2,850 favorable
  > This adds the 500 pounds to the standard quantity instead of subtracting them, giving 12,500 pounds. A favorable quantity variance means less material was used than allowed.

Work backward from the quantity variance: (AQ - 12,000) × \$4.00 = -\$2,000, so AQ = 11,500 pounds. At the standard price they would cost \$46,000. Sun Bear paid \$47,150, or \$4.10 a pound, so the price variance is \$47,150 - \$46,000 = \$1,150 unfavorable. As a check, the two variances net to \$850 favorable, the difference between actual cost and the \$48,000 standard cost allowed (12,000 × \$4.00).

</MultipleChoice>

<MultipleChoice id="q-d7pcpy">

Cub Co. assembles bunk beds with a standard of 2 labor hours per bed at \$24 an hour, and it applies variable overhead at \$10 per labor hour. In August its labor efficiency variance was \$3,600 unfavorable and its labor rate variance was \$2,400 favorable. What was Cub's variable overhead efficiency variance for August?

- \$500 unfavorable
  > This nets the rate variance against the efficiency variance first (\$1,200 ÷ \$24 = 50 hours). The rate variance concerns the wage paid per hour, not the number of hours, so it does not drive overhead.
- [o] \$1,500 unfavorable
  > The labor efficiency variance shows 150 extra hours (\$3,600 ÷ \$24), and overhead applied on labor hours charges 150 × \$10 for them.
- \$3,000 unfavorable
  > This charges each extra hour with \$20 of overhead, the overhead for a whole bed (2 hours × \$10). The rate is \$10 per labor hour.
- \$3,600 unfavorable
  > This copies the dollar amount of the labor efficiency variance. The two variances count the same extra hours but price them at different rates, \$24 for labor and \$10 for overhead.

Because Cub applies variable overhead on labor hours, both efficiency variances count the same extra hours. A labor efficiency variance of \$3,600 at \$24 an hour means the crews worked 150 hours more than standard. Those hours drive variable overhead at \$10 each, a variable overhead efficiency variance of 150 × \$10 = \$1,500 unfavorable. The favorable rate variance reflects the wage per hour and does not change the number of hours.

</MultipleChoice>

<MultipleChoice id="q-8gm6q8">

Kodiak Inc.'s four-way overhead analysis for May showed a variable overhead spending variance of \$1,200 favorable, a variable overhead efficiency variance of \$2,000 unfavorable, a fixed overhead spending variance of \$3,000 unfavorable, and a production volume variance of \$6,000 unfavorable. Using two-way analysis, what was Kodiak's overhead budget (controllable) variance for May?

- \$800 unfavorable
  > This combines only the two variable overhead variances. The two-way budget variance also includes the fixed overhead spending variance.
- \$1,800 unfavorable
  > This is the three-way spending variance, the variable and fixed spending variances combined. The two-way budget variance also includes the efficiency variance.
- [o] \$3,800 unfavorable
  > The budget variance is everything except the volume variance: \$2,000 + \$3,000 - \$1,200.
- \$9,800 unfavorable
  > This is the total underapplied overhead, which also includes the \$6,000 production volume variance. Two-way analysis reports that separately.

Every version of overhead analysis ends with the same production volume variance; the versions differ only in how they split the rest. Two-way analysis combines the variable spending, variable efficiency, and fixed spending variances into one budget variance: -\$1,200 + \$2,000 + \$3,000 = \$3,800 unfavorable. Three-way analysis would show a spending variance of \$1,800 unfavorable and an efficiency variance of \$2,000 unfavorable. With the \$6,000 volume variance, every version adds up to \$9,800 of underapplied overhead.

</MultipleChoice>

<MultipleChoice id="q-5uh6yk">

Panda Industries' standard cost of a crate is \$43: \$15 of direct materials, \$9 of direct labor, \$4 of variable overhead, and \$15 of fixed overhead, based on planned production of 2,200 crates a month. In May, Panda made 2,100 crates, and its actual manufacturing costs totaled \$93,000. Panda measures the materials price variance when materials are used. What is the net total of all of Panda's manufacturing cost variances for May?

- \$1,200 unfavorable
  > This leaves out the \$1,500 unfavorable production volume variance, (2,200 - 2,100) × \$15. It is not a spending overrun, but it is one of the variances that reconcile actual cost with standard cost.
- \$1,600 favorable
  > This compares actual cost with the standard cost of the 2,200 crates planned (\$94,600). Variances measure actual cost against the standard cost allowed for the 2,100 crates made.
- [o] \$2,700 unfavorable
  > The standard cost allowed is 2,100 × \$43 = \$90,300, and actual cost of \$93,000 exceeds it by \$2,700.
- \$4,200 unfavorable
  > This adds the \$1,500 production volume variance on top of the full difference between actual and standard cost, counting it twice.

Every variance is a step between actual cost and the standard cost allowed for the output, so together they account for the whole difference. The standard cost allowed is 2,100 × \$43 = \$90,300, and actual cost was \$93,000, so the variances net to \$2,700 unfavorable. Of that, \$1,500 is the production volume variance, from making 100 fewer crates than the 2,200 the fixed overhead rate assumed. The other \$1,200 is the net of the price, quantity, rate, efficiency, and spending variances.

</MultipleChoice>

<MultipleChoice id="q-5u3xxg">

Sun Bear Foods' June report for its granola line shows a materials mix variance of \$3,000 favorable and a materials yield variance of \$4,500 unfavorable. During June the plant manager had replaced some of the honey in the recipe with oats, the cheaper ingredient. Which conclusion is best supported?

- [o] The cheaper blend needed more input and cost \$1,500 more
  > The \$3,000 saved by the cheaper blend is outweighed by the \$4,500 cost of the extra input it took to make the same granola, a net \$1,500 unfavorable materials quantity variance.
- The cheaper blend saved \$3,000, the amount of the mix variance
  > The mix variance shows only the saving from the proportions. The yield variance shows that the blend took more total input, which cost more than the blend saved.
- Oats and honey cost less per pound than their standard prices
  > Mix and yield variances are priced at standard prices, so they say nothing about what the ingredients cost. Paying more or less per pound shows up in the materials price variance.
- The blend matched the recipe, but \$4,500 of input was wasted
  > A favorable mix variance means the blend differed from the recipe, here toward the cheaper oats. The yield variance measures the total input used for the output, which rose with the new blend.

The mix and yield variances split the materials quantity variance. The favorable mix variance shows that using proportionally more oats saved \$3,000 at standard prices. The unfavorable yield variance shows that the new blend took more total input to make the same granola, which cost \$4,500. Net, the materials quantity variance is \$1,500 unfavorable, so the substitution cost more than it saved, before even asking whether customers notice the difference.

</MultipleChoice>

<MultipleChoice id="q-fak48u">

Sun Bear Foods sells granola and trail mix. Its Year 2 budget and actual results were:

| Product | Budgeted pounds | Budgeted price | Actual pounds | Actual price |
|---|---:|---:|---:|---:|
| Granola | 90,000 | \$6.00 | 100,000 | \$5.70 |
| Trail mix | 100,000 | 9.00 | 96,000 | 9.40 |

What is Sun Bear Foods' total sales price variance for Year 2?

- [o] \$8,400 favorable
  > Granola: 100,000 × (\$5.70 - \$6.00) = \$30,000 U. Trail mix: 96,000 × (\$9.40 - \$9.00) = \$38,400 F.
- \$13,000 favorable
  > This applies the price changes to the budgeted pounds (\$27,000 U and \$40,000 F). The sales price variance uses the quantities actually sold.
- \$30,000 unfavorable
  > This is the granola price variance alone. Trail mix sold at \$0.40 a pound above budget, a \$38,400 favorable variance that more than offsets it.
- \$32,400 favorable
  > This is the static budget variance for revenue, \$1,472,400 actual against \$1,440,000 budgeted. It also includes the effect of the change in pounds sold.

The sales price variance is (actual price - budgeted price) × actual quantity, computed for each product and added. Granola's lower price cost \$30,000, and trail mix's higher price added \$38,400, a net \$8,400 favorable. Revenue was \$32,400 above budget, so the pounds sold explain the rest: a volume variance, measured in revenue, of \$24,000 favorable.

</MultipleChoice>

<MultipleChoice id="q-3gqmkd">

Black Bear Outfitters' purchasing manager, who earns a bonus for favorable materials price variances, switched to a cheaper grade of plastic resin without consulting production. The new resin cracked more often during molding, and the molding crews spent extra hours reworking parts, which produced an \$8,000 unfavorable labor efficiency variance. Who should be held responsible for the labor efficiency variance?

- The molding supervisors, because they direct the crews' hours
  > Production usually answers for labor efficiency, but here the extra hours came from rework on resin that purchasing chose. Responsibility follows control, and the supervisors did not control the resin.
- The personnel department, because it sets the crews' wage rates
  > Wage rates affect the labor rate variance, not the number of hours worked. The efficiency variance came from rework.
- No one, because the variance offsets the favorable price variance
  > The linked variances should be judged together, but that is a reason to charge the whole decision to the manager who made it, not to excuse it.
- [o] Purchasing, because its choice of resin caused the rework
  > The extra hours trace to the cheaper resin, so the manager who chose it, and who was rewarded for the price variance, should answer for the efficiency variance it caused.

A variance is charged to the manager who could have influenced it, which is not always the department where it is recorded. The labor efficiency variance appears in production's report, but its cause is the lower-grade resin that purchasing bought to earn a favorable price variance. This is the classic chain of interrelated variances: a favorable materials price variance followed by unfavorable quantity and labor efficiency variances. Charging the efficiency variance to purchasing makes the purchasing manager weigh the whole cost of the decision.

</MultipleChoice>

<MultipleChoice id="q-qjchpv">

Bear Co. applies fixed manufacturing overhead at \$10 a unit, based on a denominator level of 12,000 units a year. Its plant manager, whose bonus depends on absorption costing operating income, produced 14,000 units in Year 2, although only 11,000 were sold and demand is not expected to grow. Bear had no inventory at the start of Year 2. Which statement is best supported?

- The \$20,000 favorable volume variance shows good use of capacity
  > Output above the denominator level absorbs more fixed overhead than the budget, but the extra units went into inventory that customers do not want. Using capacity to build unwanted inventory is not good performance.
- The volume variance is unfavorable, since sales fell short of output
  > The production volume variance compares output with the denominator level, not with sales. Output of 14,000 units exceeded the 12,000-unit denominator, so it is favorable.
- Fixed overhead spending was \$20,000 below budget for the year
  > The volume variance says nothing about spending. The spending variance compares actual fixed overhead with the budget, and the volume variance does not change the costs actually incurred.
- [o] The \$20,000 favorable volume variance reflects unneeded inventory
  > Producing 2,000 units above the denominator level gives a \$20,000 favorable volume variance, but 3,000 units went unsold. Under absorption costing, \$30,000 of fixed overhead goes to inventory instead of to expense.

The production volume variance is (14,000 - 12,000) × \$10 = \$20,000 favorable. Favorable is an arithmetic label: the plant made more units than its denominator level, but it sold only 11,000, so 3,000 units went into inventory with no demand to absorb them. Under absorption costing, those units carry 3,000 × \$10 = \$30,000 of fixed overhead to the balance sheet, so the manager's bonus measure rises while Bear holds inventory it may not be able to sell.

</MultipleChoice>

<MultipleChoice id="q-3hu63r">

Panda Industries' labor efficiency variance in its finishing department has been about 15% favorable every month since a new fixture was installed four months ago, and quality has not changed. The variance is well above Panda's materiality threshold. What should Panda's management do?

- Ignore it, since only unfavorable variances call for investigation
  > Management by exception looks at large variances in either direction. A large favorable variance can reveal a standard that is out of date or a saving that other departments could copy.
- [o] Investigate it, since the standard may need updating to the new method
  > A large, steady favorable variance since the new fixture suggests the standard no longer fits the method. Updating it makes the variance a signal again, and the fixture may be worth using elsewhere.
- Pay the crews a bonus, since the favorable variance proves their effort
  > The steady gain began with the fixture, not with extra effort, so the variance mostly reflects a standard that no longer fits the work. Paying for it would reward an out-of-date standard.
- Reverse it, since a variance this large must be a recording error
  > Nothing suggests a recording error: the variance is steady and has a likely cause in the new fixture. An investigation, not a reversal, is the way to confirm the cause.

Large favorable variances deserve a look too. Here the likely cause is plain: the new fixture lets the crews work faster with no loss of quality, so the labor standard no longer describes the method in use. Panda should confirm the cause, update the standard so that future variances signal real departures, and consider using the fixture in other departments. Leaving an out-of-date standard in place would hide future inefficiency behind a favorable variance.

</MultipleChoice>

<MultipleChoice id="q-vc3r8q">

Polar Inc.'s contribution margin fell short of budget because it sold fewer units than planned. Industry data show that the total market for its product also shrank during the year. The CFO wants to know how much of the shortfall came from losing customers to competitors. Which variance answers the CFO's question?

- Market size variance
  > This measures the effect of the whole market shrinking, at the budgeted share. That part of the shortfall did not come from competitors.
- Sales quantity variance
  > This combines both causes of selling fewer units: the smaller market and any loss of share. The CFO wants only the part from competitors.
- [o] Market share variance
  > This measures the change in Polar's share of the actual market, at the budgeted average contribution margin, which isolates customers won from or lost to competitors.
- Sales mix variance
  > This measures a shift in the proportions of products sold, not units lost to competitors. Polar's shortfall is in the number of units.

Name the cost driver, then choose the variance that isolates it. The shortfall in units is the sales quantity variance, which splits into a market size variance, for the shrinking market, and a market share variance, for Polar's share of the market that remained. Losing customers to competitors is a loss of share, so the market share variance answers the question.

</MultipleChoice>
