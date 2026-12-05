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

<MultipleChoice>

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

<MultipleChoice>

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

---

## Standard Costs {/* #standard-costs */}

A **standard cost** is a predetermined cost for one unit of output: how much of each input it should use, and what each input should cost. Comparing actual costs with the standard costs allowed for the actual output produces **variances**, which point management to the cost drivers that need attention. Standards are usually set at **attainable** (practical) levels that allow for normal waste, breaks, and machine downtime, rather than **ideal** levels that only perfect conditions could achieve. Ideal standards produce unfavorable variances every period, and managers soon learn to ignore them.

Each input cost splits into a **price effect** (paying more or less per unit of input than standard) and a **quantity effect** (using more or less input than standard for the output achieved). In every cost variance formula below, a positive result is **unfavorable** (actual exceeded standard) and a negative result is **favorable**.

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

### Two-Way, Three-Way, and Four-Way Analysis {/* #two-way-three-way-and-four-way-analysis */}

Panda's actual overhead was \$42,820 (\$8,820 + \$34,000), and it applied 1,000 standard hours × \$38 (\$8 + \$30) = \$38,000, so overhead was **\$4,820 underapplied**. Exam questions combine the four overhead variances in different ways:

| Analysis | Variances | Panda |
|---|---|---|
| Four-way | Variable spending, variable efficiency, fixed spending, volume | \$420 U, \$400 U, \$1,000 U, \$3,000 U |
| Three-way | Spending (variable and fixed), efficiency, volume | \$1,420 U, \$400 U, \$3,000 U |
| Two-way | Budget (controllable), volume | \$1,820 U, \$3,000 U |

The three-way **spending variance** is actual overhead minus the flexible budget for actual hours: \$42,820 - (\$33,000 + 1,050 × \$8) = **\$1,420 U**. The two-way **budget (controllable) variance** is actual overhead minus the flexible budget for standard hours allowed: \$42,820 - (\$33,000 + 1,000 × \$8) = **\$1,820 U**. Every version ends with the same volume variance, and every version adds up to the \$4,820 underapplied.

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

<MultipleChoice>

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

### Case 1: A Supplier Raises Its Price {/* #case-1-a-supplier-raises-its-price */}

**Grizzly Inc.** makes steel shelving and sets a standard price of \$2.40 per pound of steel. In March its main supplier raised the price to \$2.55. Grizzly bought 40,000 lbs and used 38,000 lbs, and the standard quantity allowed for March output was 37,500 lbs. The controller asks how much the price increase cost Grizzly this month, and whether the production manager should answer for it.

The question is about the price paid, so the answer is the materials price variance, measured at purchase because that is when the higher price was paid: 40,000 × (\$2.55 - \$2.40) = **\$6,000 U**. It belongs to purchasing, or, if the increase is market-wide and lasting, to the standard itself, which should be updated. The production manager answers only for the quantity variance, (38,000 - 37,500) × \$2.40 = **\$1,200 U**, which is priced at standard so that the supplier's increase cannot leak into it. If the controller wanted only the price effect on the steel used, the variance at use would be 38,000 × \$0.15 = \$5,700 U.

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

### Case 3: Volume Drops and Fixed Overhead Is Underapplied {/* #case-3-volume-drops-and-fixed-overhead-is-underapplied */}

**Kodiak Inc.** budgets fixed manufacturing overhead of \$240,000 a quarter and applies it at \$20 per machine hour, based on a denominator of 12,000 machine hours. In the third quarter demand fell. The output Kodiak made allowed 10,500 standard machine hours, and actual fixed overhead was \$241,500. Kodiak applied 10,500 × \$20 = \$210,000, leaving \$31,500 of fixed overhead underapplied. The CFO asks whether the plant manager overspent.

Split the underapplied amount into its two drivers:

- **Fixed overhead spending variance** = \$241,500 - \$240,000 = **\$1,500 U**. This is everything the plant manager overspent, less than 1% of the budget.
- **Production volume variance** = (12,000 - 10,500) × \$20 = **\$30,000 U**. Kodiak ran 12.5% below the capacity its rate assumed. That is the cost of idle capacity caused by lower demand, a question for sales and for capacity planning, not for the plant manager's spending.

The answer is no: almost all of the underapplied overhead is a volume effect. The volume variance does not mean Kodiak spent \$30,000 more than planned; its fixed costs were close to budget. It means there were fewer units to absorb them.

### Case 4: Sales Shift Toward a Lower-Margin Product {/* #case-4-sales-shift-toward-a-lower-margin-product */}

**Black Bear Outfitters** budgeted sales of 8,000 Standard coolers, with a budgeted contribution margin of \$20 each, and 2,000 Deluxe coolers at \$50 each, for a budgeted contribution margin of \$260,000. It sold exactly 10,000 coolers, as planned, at budgeted prices and costs, but 8,700 were Standard and 1,300 Deluxe. Contribution margin fell to \$239,000. The sales team says it hit its unit target. What went wrong?

Total units are on budget, so the sales quantity variance is zero. The question is about the mix, so compute the sales mix variance:

| Product | (Actual % - Budgeted %) × 10,000 × Budgeted CM | Amount |
|---|---|---:|
| Standard | (87% - 80%) × 10,000 × \$20 | \$14,000 F |
| Deluxe | (13% - 20%) × 10,000 × \$50 | \$35,000 U |
| **Total** | | **\$21,000 U** |

The whole \$21,000 shortfall is mix. The budgeted mix earned an average contribution margin of \$26 per cooler, and the actual mix earned \$23.90. A unit target rewarded the sales team for selling whichever cooler was easier to sell. A target set in contribution margin, or a separate target for Deluxe coolers, would tie the team to profit.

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

1. A component has a standard price of \$3.00 per lb. **Sun Bear Co.** bought 10,000 lbs at \$3.10 and used 9,200 lbs, and the standard quantity allowed for actual output was 9,000 lbs. Compute the materials price variance at purchase and at use, and the materials quantity variance.

2. **Panda Industries'** standard labor rate in another plant is \$20 per hour. Standard hours allowed for actual output were 4,000, the labor efficiency variance was \$2,000 favorable, and actual payroll was \$79,950. How many hours were worked, and what is the labor rate variance?

3. **Polar Inc.** budgets fixed overhead of \$60,000 a month on a denominator of 12,000 machine hours. Standard hours allowed for actual output were 11,000, and actual fixed overhead was \$61,200. Compute the fixed overhead spending and production volume variances. Which one should the production manager answer for?

4. **Bear Co.'s** static budget called for 5,000 units at \$80, with variable cost of \$50 per unit and fixed costs of \$100,000. It actually sold 5,400 units at \$78, with variable cost of \$51 per unit and fixed costs of \$98,000. Compute the sales volume variance and the flexible budget variance in operating income, and break the flexible budget variance into its parts.

5. **Moon Bear Outdoors** budgeted sales of 3,000 tents (budgeted CM \$40 each) and 7,000 backpacks (budgeted CM \$10 each). It sold 2,400 tents and 9,600 backpacks at budgeted prices and costs. Compute the sales mix, quantity, and volume variances, and explain the result.

6. After switching to a cheaper supplier, a plant reports a \$12,000 favorable materials price variance and a \$15,000 unfavorable materials quantity variance, and its labor efficiency variance has turned unfavorable. The purchasing manager asks for a bonus. What should management conclude?

7. Name the variance that answers each question. (a) How much of the drop in operating income came from selling fewer units than planned? (b) Did the plant pay more for electricity per machine hour than planned? (c) Did the night shift take longer than standard to make its output? (d) How much fixed overhead went unabsorbed because the plant ran below its planned capacity? (e) Did replacing some honey with oats in the granola recipe save money overall?

:::tip[Answers]

1. At purchase: 10,000 × (\$3.10 - \$3.00) = **\$1,000 U**. At use: 9,200 × \$0.10 = **\$920 U**. Quantity: (9,200 - 9,000) × \$3.00 = **\$600 U**. The \$80 difference between the two price variances is the price variance on the 800 lbs still in inventory.

2. The efficiency variance is (AH - 4,000) × \$20 = -\$2,000, so AH = **3,900 hours**. The actual rate is \$79,950 ÷ 3,900 = \$20.50, so the rate variance is 3,900 × (\$20.50 - \$20.00) = **\$1,950 U**.

3. The rate is \$60,000 ÷ 12,000 = \$5 per hour. Spending: \$61,200 - \$60,000 = **\$1,200 U**. Volume: (12,000 - 11,000) × \$5 = **\$5,000 U**. Together they equal the \$6,200 of underapplied fixed overhead (\$61,200 - \$55,000 applied). The production manager answers for the spending variance. The volume variance reflects how much of the plant's capacity was used, which usually depends on demand and scheduling decisions above the production manager.

4. Static budget operating income is 5,000 × \$30 - \$100,000 = \$50,000. The flexible budget for 5,400 units is 5,400 × \$30 - \$100,000 = \$62,000. Actual operating income is 5,400 × (\$78 - \$51) - \$98,000 = \$47,800. The **sales volume variance is \$12,000 F** (400 extra units × \$30 of budgeted CM). The **flexible budget variance is \$14,200 U**: a sales price variance of 5,400 × (\$78 - \$80) = \$10,800 U, a variable cost variance of 5,400 × \$1 = \$5,400 U, and a fixed cost variance of \$2,000 F. Overall, Bear Co. missed its static budget by \$2,200: it sold more units, but at lower prices and higher unit costs.

5. Actual units total 12,000 against a budget of 10,000, with an actual mix of 20% tents and 80% backpacks against a budgeted 30% and 70%. **Mix:** tents (20% - 30%) × 12,000 × \$40 = \$48,000 U; backpacks (80% - 70%) × 12,000 × \$10 = \$12,000 F; total **\$36,000 U**. **Quantity:** 2,000 × 30% × \$40 = \$24,000 F plus 2,000 × 70% × \$10 = \$14,000 F, total **\$38,000 F** (or 2,000 × the budgeted average CM of \$19). **Volume:** tents (2,400 - 3,000) × \$40 = \$24,000 U plus backpacks (9,600 - 7,000) × \$10 = \$26,000 F, total **\$2,000 F**. Moon Bear sold 20% more units than planned, but the shift toward low-margin backpacks gave back almost all of the gain: contribution margin rose only from \$190,000 to \$192,000.

6. The variances are interrelated and should be judged together. The cheaper material saved \$12,000 on price but cost \$15,000 in extra usage, a net \$3,000 U on materials alone, before the unfavorable labor efficiency variance, which likely comes from working with the poorer material. The supplier switch made the company worse off, so the favorable price variance does not justify a bonus. Management should evaluate the decision as a whole and consider returning to the original supplier or tightening quality specifications.

7. (a) The **sales volume variance**, measured at budgeted contribution margin. (b) The **variable overhead spending variance**. (c) The **labor efficiency variance** (and with it the variable overhead efficiency variance if overhead is applied on labor hours). (d) The **production volume variance**. (e) The **materials mix and yield variances** together, which make up the materials quantity variance: the mix variance shows the saving from the cheaper recipe, and the yield variance shows whether it took more input to make the same output.

:::
