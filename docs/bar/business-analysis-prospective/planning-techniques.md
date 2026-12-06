---
uid: bar-planning-techniques
---

# Planning Techniques

A budget is a single set of numbers, and every one of them is an estimate. Before management commits money to a plan, it needs to know whether the plan is worth doing, how much room for error it has, and which estimates could sink it. Cost-benefit analysis asks whether a proposal pays for itself. Breakeven analysis asks how far sales can fall before the plan loses money. Sensitivity analysis asks which assumption matters most, and what-if scenarios ask what happens when several change together. Predictive analytics uses statistical models to forecast the inputs that the other techniques depend on.

The BAR blueprint tests these in one task at the **Analysis** skill level: "Prepare and interpret the results of planning techniques including cost benefit analysis, sensitivity analysis, what-if scenarios, breakeven analysis and predictive analytics." Preparing the numbers is half the task. The other half is saying what they mean: which assumption to check first, whether a decision survives a bad year, and what management should conclude.

This chapter runs one decision through every technique, so that each builds on the last: Bear Co. is deciding whether to automate its plant. The chapter costs the project, works out how automation changes breakeven and operating leverage, ranks the assumptions, builds base, best, and worst cases, and tests the sales forecast with a regression model. A review checklist and an integrated case pull the results into a recommendation, followed by a summary, common traps, and practice questions. Single-product cost-volume-profit analysis is in [Managerial and Cost Accounting](../business-analysis-historical/managerial-and-cost-accounting.md#cost-volume-profit-cvp-analysis), budgets and forecasting methods are in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md), and net present value is taught in [Investment Alternatives](./investment-alternatives.md#net-present-value-npv).

---

## The Running Case: Bear Co. Considers Automation {/* #the-running-case-bear-co-considers-automation */}

**Bear Co.** makes two insulated coolers. Its 2027 budget, before any change to the plant, looks like this:

| Item | Standard | Premium |
|---|---:|---:|
| Selling price | \$120 | \$240 |
| Variable cost per cooler | \$80 | \$150 |
| Contribution margin per cooler | \$40 | \$90 |
| Budgeted units | 6,000 | 4,000 |

Fixed costs are \$360,000 a year, so the budgeted 10,000 coolers produce contribution margin of \$600,000 (6,000 × \$40 + 4,000 × \$90) and operating income of \$240,000. Bear Co. has no debt, and its combined income tax rate is 25%.

The proposal is an automated molding and assembly line. It costs \$600,000 installed and would last five years with no salvage value, so straight-line depreciation is \$120,000 a year. It would cut direct labor by \$30 per cooler on both models, and it needs a service contract and a technician that together cost \$90,000 a year. Bear Co. requires a 10% return on investments of this kind.

| Item | Current plant | Automated plant |
|---|---:|---:|
| Variable cost, Standard | \$80 | \$50 |
| Variable cost, Premium | \$150 | \$120 |
| Contribution margin, Standard | \$40 | \$70 |
| Contribution margin, Premium | \$90 | \$120 |
| Annual fixed costs | \$360,000 | \$570,000 |

The automated plant's fixed costs are the current \$360,000 plus the \$90,000 contract and \$120,000 of depreciation. Automation trades variable cost for fixed cost, and almost every result in this chapter follows from that trade.

<MultipleChoice>

Sun Bear Co. makes one product, which sells for \$90 and has a variable cost of \$55 a unit. Its fixed costs are \$400,000 a year. Sun Bear is considering a machine that costs \$500,000, would last five years with no salvage value, and would be depreciated straight-line. The machine would cut variable cost by \$12 a unit and requires a maintenance contract of \$60,000 a year. Sun Bear's income tax rate is 25%. If Sun Bear buys the machine, what will its annual fixed costs and its contribution margin per unit be, respectively?

- \$460,000; \$47
  > This leaves out depreciation because it is not a cash cost. It is still a fixed cost of running the machine, so breakeven and operating income must cover it.
- \$560,000; \$23
  > This subtracts the \$12 saving from the contribution margin. The saving lowers variable cost, which raises the contribution margin from \$35 to \$47.
- [o] \$560,000; \$47
  > Fixed costs rise by the \$60,000 contract and \$100,000 of depreciation, and variable cost falls to \$43, so the contribution margin is \$90 - \$43 = \$47.
- \$900,000; \$47
  > This charges the machine's whole \$500,000 cost to one year. Its cost is spread over its five-year life as straight-line depreciation of \$100,000 a year.

Fixed costs become \$400,000 + \$60,000 + (\$500,000 ÷ 5) = \$560,000, and variable cost falls from \$55 to \$43, so the contribution margin rises from \$35 to \$47. The machine trades variable cost for fixed cost, as Bear Co.'s automated line does: breakeven rises from about 11,429 units (\$400,000 ÷ \$35) to about 11,915 (\$560,000 ÷ \$47). The tax rate does not affect either amount.

</MultipleChoice>

---

## Cost-Benefit Analysis {/* #cost-benefit-analysis */}

Cost-benefit analysis compares what a decision costs with what it returns. The work is in listing every cost and benefit that changes because of the decision, placing each in the year it happens, and allowing for the fact that costs usually come first and benefits later.

### Identify and Time the Costs and Benefits {/* #identify-and-time-the-costs-and-benefits */}

Only **incremental** amounts count: costs and benefits that differ between automating and not automating. The cost of the existing plant, or of an engineering study already paid for, is the same either way and stays out. For Bear Co., the relevant cash flows are:

| Item | Year 0 | Each of Years 1-5 |
|---|---:|---:|
| Automated line, installed | (\$600,000) | |
| Labor savings (10,000 coolers × \$30) | | \$300,000 |
| Service contract and technician | | (\$90,000) |
| Pre-tax cash savings | | \$210,000 |
| Income tax on the cash savings (25%) | | (\$52,500) |
| Tax saved by depreciation (\$120,000 × 25%) | | \$30,000 |
| **Net cash flow** | **(\$600,000)** | **\$187,500** |

Depreciation is not a cash cost, so it appears only through the \$30,000 of tax it saves each year. This is the after-tax cash flow method taught in [Investment Alternatives](./investment-alternatives.md#estimating-the-cash-flows).

### Discount the Benefits {/* #discount-the-benefits */}

Added up without regard to timing, five years of savings (\$937,500) exceed the \$600,000 cost by \$337,500. That overstates the case, because the \$600,000 is spent now and the savings arrive over five years. Discounting the savings at Bear Co.'s 10% required return puts them in today's dollars:

$$
\text{PV of Savings} = \$187{,}500 \times 3.79079 = \$710{,}773
\qquad
\text{NPV} = \$710{,}773 - \$600{,}000 = \$110{,}773
$$

Here 3.79079 is the present value factor for a five-year ordinary annuity at 10%. The positive NPV means the savings repay the investment and the 10% return Bear Co. requires on it, with \$110,773 to spare. Related measures say the same thing in other units: the **benefit-cost ratio** (the profitability index) is \$710,773 ÷ \$600,000 = 1.18, the internal rate of return is about 17%, and the payback period is \$600,000 ÷ \$187,500 = 3.2 years.

<MultipleChoice>

Polar Inc. is considering a \$240,000 inventory system that would cut cash operating costs by \$100,000 a year, before tax, for four years. The system would be depreciated straight-line over four years with no salvage value. Polar has already paid a consultant \$15,000 to evaluate the system. Its income tax rate is 25%, and it requires an 8% return. The savings arrive at the end of each year. Present value factors at 8% for four periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 |
| Present value of an annuity due of \$1 | 3.577097 |

What is the net present value of the system?

- (\$140,636)
  > This discounts the \$30,000 a year of added net income, (\$100,000 - \$60,000) × 75%, as if it were the cash flow. Depreciation is not a cash cost, so the annual cash flow is \$90,000.
- \$8,410
  > This discounts only the after-tax savings of \$75,000 a year. Depreciation of \$60,000 a year also saves \$15,000 of tax, which belongs in the cash flow.
- \$43,091
  > This also subtracts the \$15,000 consultant's fee. That cost is sunk: Polar has paid it whether or not it buys the system.
- [o] \$58,091
  > The annual cash flow is \$75,000 of after-tax savings plus \$15,000 of tax saved by depreciation, or \$90,000. Its present value is \$90,000 × 3.312127 = \$298,091, less the \$240,000 cost.

The relevant cash flows are the \$240,000 outlay now and, for four years, after-tax savings of \$100,000 × (1 - 25%) = \$75,000 plus the depreciation tax shield of \$60,000 × 25% = \$15,000. Discounting \$90,000 a year with the ordinary annuity factor gives \$298,091, so NPV = \$298,091 - \$240,000 = \$58,091 and the benefit-cost ratio is about 1.24. The annuity due factor does not apply, because the savings come at the end of each year; using it would overstate the NPV at \$81,939.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. is evaluating a \$400,000 project that would produce after-tax cash flows of \$125,000 at the end of each of the next five years. Its required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. What is the project's benefit-cost ratio?

- 0.18
  > This divides the NPV of \$73,848 by the cost. The benefit-cost ratio divides the present value of all the benefits, \$473,848, by the cost.
- 0.84
  > This inverts the ratio, dividing the cost by the present value of the benefits. Benefits go on top, so a ratio above 1 means the project pays for itself.
- [o] 1.18
  > The benefits are worth \$125,000 × 3.790787 = \$473,848 today, and \$473,848 ÷ \$400,000 = 1.18.
- 1.56
  > This divides the undiscounted total of \$625,000 by the cost. The benefits arrive over five years, so they must be discounted before they are compared with a cost paid today.

The benefit-cost ratio, also called the profitability index, is the present value of the benefits divided by the present value of the costs. The cash flows are worth \$125,000 × 3.790787 = \$473,848 today, so the ratio is \$473,848 ÷ \$400,000 = 1.18: each dollar invested returns about \$1.18 in present value. A ratio above 1 says the same thing as the positive NPV of \$73,848.

</MultipleChoice>

### Intangible and Nonfinancial Factors {/* #intangible-and-nonfinancial-factors */}

Some effects of automation are real but hard to price. On the benefit side, machines make more consistent coolers (perhaps fewer warranty returns) and reduce Bear Co.'s exposure to a tight labor market and to workplace injuries. On the cost side, the line is less flexible if designs change, Bear Co. will depend on one vendor for service, connected equipment brings cybersecurity risk, job cuts affect morale and the company's standing in its community, and installation will disrupt production for a while.

Quantify what you reasonably can (warranty costs have a history) and describe the rest. To weigh the rest, turn the NPV into an annual amount: \$110,773 ÷ 3.79079 = \$29,222 a year after tax, or about \$38,962 before tax. The factors left out would have to cost Bear Co. more than about \$39,000 a year to reverse the decision, a threshold management can judge even when it cannot price each factor.

<MultipleChoice>

Cub Entertainment is evaluating a ticketing system with a net present value of -\$47,548 over its four-year life at Cub's 10% required return. Management believes the system would also raise customer satisfaction and cut ticket fraud in ways it cannot price. Cub's income tax rate is 25%, and the present value of an ordinary annuity of \$1 for four periods at 10% is 3.169865. What is the smallest annual pretax value those unpriced benefits must have for the system to be worth buying?

- \$15,000
  > This is the annual amount after tax, \$47,548 ÷ 3.169865. Benefits such as fraud savings would be taxed, so before tax they must be worth \$15,000 ÷ (1 - 25%).
- [o] \$20,000
  > Spreading the shortfall over four years gives \$47,548 ÷ 3.169865 = \$15,000 a year after tax, which is \$15,000 ÷ 0.75 = \$20,000 a year before tax.
- \$47,548
  > This is the whole shortfall in present value terms. The benefits would arrive each year for four years, so the shortfall must be turned into an annual amount.
- \$63,397
  > This grosses up the whole present value shortfall for tax (\$47,548 ÷ 0.75) but does not spread it over the four years.

To reverse a negative NPV, the unpriced benefits need a present value of at least \$47,548. Over four years at 10%, that is \$47,548 ÷ 3.169865 = \$15,000 a year after tax, or \$15,000 ÷ (1 - 25%) = \$20,000 a year before tax. Management cannot price the benefits exactly, but it can judge whether happier customers and less fraud are plausibly worth \$20,000 a year.

</MultipleChoice>

### Reading the Result {/* #reading-the-result */}

A positive NPV says the project creates value **if the assumptions hold**. It says nothing about how likely they are to hold, and every number in the cash flow table is an estimate. The rest of the chapter asks how far each estimate can move before the answer changes. The same logic reaches beyond capital projects: a new internal control, for example, is worth adding when the expected losses it prevents exceed its cost.

<MultipleChoice>

Polar Inc. is considering a new control over vendor payments that would cost \$45,000 a year to run. Without the control, Polar estimates a 20% chance each year of losing \$400,000 to a fraudulent payment. With the control, the chance falls to 5%. Polar pays its vendors about \$30,000,000 a year. What is the annual net benefit (cost) of the control?

- (\$25,000)
  > This treats the 5% chance that remains as the reduction in risk (5% × \$400,000 = \$20,000). The control lowers the chance by 15 points, from 20% to 5%.
- [o] \$15,000
  > The control lowers expected losses from \$80,000 (20% × \$400,000) to \$20,000 (5% × \$400,000), preventing \$60,000 a year at a cost of \$45,000.
- \$35,000
  > This assumes the control removes the whole \$80,000 of expected loss. A 5% chance of the loss remains, so the control prevents \$60,000.
- \$355,000
  > This compares the cost with the full \$400,000 loss, as if the loss were certain without the control and impossible with it. Each outcome must be weighted by its probability.

A control is worth adding when the expected losses it prevents exceed its cost. Expected annual losses are 20% × \$400,000 = \$80,000 without the control and 5% × \$400,000 = \$20,000 with it, so the control prevents \$60,000 a year. Against its \$45,000 cost, the net benefit is \$15,000 a year. The \$30,000,000 of vendor payments does not enter the calculation.

</MultipleChoice>

---

## Breakeven Analysis Beyond the Basics {/* #breakeven-analysis-beyond-the-basics */}

Cost-benefit analysis looks at all five years. Breakeven analysis looks at one year's operating income and asks how automation changes the plan's room for error. Bear Co. sells two products, pays income tax, and is choosing between two cost structures, and each of those takes the single-product formulas a step further.

### Several Products and the Sales Mix {/* #several-products-and-the-sales-mix */}

With more than one product, there is no single breakeven volume until you fix the **sales mix**, the proportion in which the products sell. Bear Co. plans a 60/40 mix of Standard and Premium. Weight each product's contribution margin by its share of units:

$$
\text{Weighted-Average CM per Unit} = (0.60 \times \$40) + (0.40 \times \$90) = \$60
\qquad
\text{Breakeven} = \frac{\$360{,}000}{\$60} = 6{,}000 \text{ coolers}
$$

Split the total by the mix: 3,600 Standard and 2,400 Premium. To check, 3,600 × \$40 + 2,400 × \$90 = \$360,000, exactly the fixed costs.

The **composite unit** method gives the same answer and is handy when the mix is stated as a ratio. A 60/40 mix is 3 Standard for every 2 Premium, so one composite unit is a bundle of 3 Standard and 2 Premium with contribution margin of 3 × \$40 + 2 × \$90 = \$300. Breakeven is \$360,000 ÷ \$300 = 1,200 bundles, which is 3,600 Standard and 2,400 Premium.

For breakeven in sales dollars, use the **weighted-average CM ratio**, total contribution margin divided by total revenue at the planned mix. A bundle sells for 3 × \$120 + 2 × \$240 = \$840, so the ratio is \$300 ÷ \$840 = 35.71%, and breakeven sales are \$360,000 ÷ (\$300 ÷ \$840) = \$1,008,000. Shortcuts that skip the weighting go wrong in both directions. A simple average of the two products' margins (\$65) ignores that Bear Co. sells more of the cheaper cooler and understates breakeven at 5,538 coolers. A simple average of their CM ratios (35.42%) ignores that the Premium cooler, with the higher ratio, brings in more of the revenue, and overstates breakeven sales at about \$1,016,000.

Under automation, the weighted-average CM is 0.60 × \$70 + 0.40 × \$120 = \$90, and breakeven is \$570,000 ÷ \$90 = 6,333 coolers (3,800 Standard and 2,533 Premium), or \$1,064,000 of sales. Breakeven rises because fixed costs rise 58% while contribution margin per cooler rises only 50%.

<MultipleChoice>

Panda Industries sells two lanterns in a constant mix of four Standard lanterns for every Deluxe lantern. The Standard sells for \$20 and has a variable cost of \$12. The Deluxe sells for \$50 and has a variable cost of \$20. Fixed costs are \$310,000 a year. What amount of total sales revenue does Panda need to break even?

- \$620,000
  > This uses a simple average of the two contribution margin ratios, (40% + 60%) ÷ 2 = 50%. The Standard lantern brings in most of the revenue, so the weighted ratio is lower.
- [o] \$650,000
  > A bundle of four Standard and one Deluxe earns \$62 of contribution margin on \$130 of revenue. Breakeven is \$310,000 ÷ \$62 = 5,000 bundles, or 5,000 × \$130 of revenue.
- \$704,545
  > This weights the CM ratios by units (80% × 40% + 20% × 60% = 44%). A CM ratio applies to sales dollars, so its weights must be shares of revenue: the Standard brings in \$80 of every \$130, about 62%.
- \$875,000
  > This multiplies the 25,000 lanterns sold at breakeven by a simple average price of \$35. At the four-to-one mix, the average price is \$26 (\$130 ÷ 5).

A bundle of four Standard lanterns and one Deluxe has contribution margin of 4 × \$8 + \$30 = \$62 and revenue of 4 × \$20 + \$50 = \$130, so the weighted-average CM ratio is \$62 ÷ \$130, about 47.7%. Breakeven is \$310,000 ÷ \$62 = 5,000 bundles (20,000 Standard and 5,000 Deluxe lanterns), or \$310,000 ÷ (\$62 ÷ \$130) = \$650,000 of sales. Any shortcut that averages the two products without weighting them by the mix gets a different, wrong answer.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners sells two backpacks in a constant mix of two Day packs for every three Expedition packs. The Day pack sells for \$30 and has a variable cost of \$18. The Expedition pack sells for \$50 and has a variable cost of \$30. Fixed costs are \$336,000 a year. How many Expedition packs must Kodiak sell to break even?

- 4,000 packs
  > This is the number of bundles. Each bundle holds three Expedition packs, so breakeven is 12,000 of them.
- [o] 12,000 packs
  > A bundle of two Day packs and three Expedition packs earns \$84 of contribution margin, so breakeven is \$336,000 ÷ \$84 = 4,000 bundles, or 12,000 Expedition packs.
- 12,600 packs
  > This uses a simple average contribution margin of \$16, giving 21,000 packs in all, 60% of them Expedition. Weighted by the mix, the average is \$84 ÷ 5 = \$16.80 a pack.
- 20,000 packs
  > This is the total breakeven volume of both products. Only three of every five packs sold are Expedition packs.

The contribution margins are \$12 for the Day pack and \$20 for the Expedition pack. A bundle of two Day packs and three Expedition packs has contribution margin of 2 × \$12 + 3 × \$20 = \$84, so breakeven is \$336,000 ÷ \$84 = 4,000 bundles: 8,000 Day packs and 12,000 Expedition packs. To check, 8,000 × \$12 + 12,000 × \$20 = \$336,000, exactly the fixed costs.

</MultipleChoice>

### When the Mix Shifts {/* #when-the-mix-shifts */}

A breakeven point is only as good as the mix behind it. Suppose a recession pushes buyers toward the cheaper model and the mix becomes 70/30. Under the current plant, the weighted-average CM falls to 0.70 × \$40 + 0.30 × \$90 = \$55, so breakeven rises to \$360,000 ÷ \$55 = 6,545 coolers, and operating income at 10,000 coolers falls from \$240,000 to \$190,000. Under automation, the weighted-average CM falls from \$90 to \$85, breakeven rises to 6,706 coolers, and operating income at 10,000 coolers falls from \$330,000 to \$280,000.

So when a company sells as many units as planned and still misses its profit target, look at the mix. Variance analysis measures the same effect after the fact as the [sales mix variance](../business-analysis-historical/variance-analysis.md#sales-variances-price-volume-mix-and-quantity).

<MultipleChoice>

Kodiak Partners sells two camp chairs. The Basic sells for \$80 and has a variable cost of \$50, and the Pro sells for \$150 and has a variable cost of \$80. Fixed costs are \$450,000 a year. Kodiak's budget assumes it will sell 12,000 chairs in a mix of 60% Basic and 40% Pro. If Kodiak sells the 12,000 chairs but the mix shifts to 75% Basic and 25% Pro, what will its operating income be?

- [o] \$30,000
  > At the new mix, the weighted-average contribution margin is 0.75 × \$30 + 0.25 × \$70 = \$40, so operating income is 12,000 × \$40 - \$450,000 = \$30,000.
- \$102,000
  > This is the budgeted operating income at the 60/40 mix, where the weighted-average contribution margin is \$46. The shift toward the lower-margin Basic chair lowers it.
- \$150,000
  > This uses a simple average of the two contribution margins, (\$30 + \$70) ÷ 2 = \$50. The average must be weighted by the mix, which is now three Basic chairs for every Pro.
- \$270,000
  > This reverses the weights, applying 75% to the Pro chair's \$70 margin. The 75% share belongs to the Basic chair.

The contribution margins are \$30 for the Basic (\$80 - \$50) and \$70 for the Pro (\$150 - \$80). At the budgeted mix, the weighted-average contribution margin is \$46 and operating income is \$102,000. At the new mix it is \$40, so operating income falls to 12,000 × \$40 - \$450,000 = \$30,000, even though unit sales meet the budget. Breakeven rises too, from about 9,783 chairs to 11,250.

</MultipleChoice>

<MultipleChoice>

Moon Bear Outdoors sells two tents. The Scout has a budgeted contribution margin of \$40 a tent, and the Summit \$110. In Year 2, Moon Bear sold exactly the 8,000 tents it had budgeted, at its budgeted selling prices, and its variable cost per tent and its fixed costs matched the budget. Even so, its operating income was \$84,000 below budget. Which variance explains the shortfall?

- [o] An unfavorable sales mix variance
  > With total units, prices, and costs all on budget, only the proportion of the two tents can have changed. Selling more Scouts and fewer Summits lowers the weighted-average contribution margin.
- An unfavorable sales price variance
  > Moon Bear sold at its budgeted prices, so the sales price variance is zero.
- An unfavorable sales quantity variance
  > The quantity variance measures selling more or fewer units in total at the budgeted mix. Moon Bear sold exactly the 8,000 tents it planned, so it is zero.
- An unfavorable fixed overhead spending variance
  > Fixed costs matched the budget, so there is no fixed cost spending variance.

When a company sells as many units as planned, at planned prices and costs, and still misses its profit target, the mix has shifted. The sales volume variance splits into a quantity variance, which is zero here, and a mix variance, which carries the whole \$84,000. A shift of 15 percentage points of the mix toward the Scout, 1,200 tents, would do it: each tent switched from the Summit to the Scout gives up \$70 of contribution margin, and 1,200 × \$70 = \$84,000.

</MultipleChoice>

### Target Profit After Tax {/* #target-profit-after-tax */}

Managers usually state goals as net income, but CVP formulas run on pre-tax income. Convert first:

$$
\text{Required Pre-Tax Income} = \frac{\text{Target Net Income}}{1 - \text{Tax Rate}}
$$

Bear Co. wants net income of \$180,000, which requires \$180,000 ÷ 0.75 = \$240,000 before tax. The current plant needs (\$360,000 + \$240,000) ÷ \$60 = 10,000 coolers, exactly the budget. The automated plant needs (\$570,000 + \$240,000) ÷ \$90 = 9,000 coolers (5,400 Standard and 3,600 Premium). Adding the \$180,000 straight to fixed costs, without grossing it up, would understate the current plant's requirement at 9,000 coolers.

<MultipleChoice>

Panda Industries sells a lantern for \$40. Variable costs are \$24 a lantern, fixed costs are \$240,000 a year, and Panda's income tax rate is 30%. How many lanterns must Panda sell to earn net income of \$84,000?

- 15,000 lanterns
  > This is the breakeven volume, \$240,000 ÷ \$16. It covers the fixed costs but leaves no profit.
- 20,250 lanterns
  > This adds the \$84,000 after-tax target straight to fixed costs. CVP formulas run on pretax income, so the target must first be grossed up to \$120,000.
- 21,825 lanterns
  > This grosses up the target by multiplying it by 1.30 (\$109,200). Pretax income must be the target divided by 1 - 30%, or \$120,000, because tax takes 30% of pretax income, not 30% of net income.
- [o] 22,500 lanterns
  > Required pretax income is \$84,000 ÷ (1 - 30%) = \$120,000, so Panda needs (\$240,000 + \$120,000) ÷ \$16 = 22,500 lanterns.

The contribution margin is \$40 - \$24 = \$16 a lantern. Pretax income must be \$84,000 ÷ 0.70 = \$120,000, so the volume needed is (\$240,000 + \$120,000) ÷ \$16 = 22,500 lanterns. To check: contribution margin of \$360,000 less fixed costs of \$240,000 is \$120,000 before tax; tax of \$36,000 leaves \$84,000.

</MultipleChoice>

### Margin of Safety and Operating Leverage {/* #margin-of-safety-and-operating-leverage */}

The **margin of safety** is how far budgeted sales can fall before the company reaches breakeven. **Operating leverage** describes how sharply operating income responds to a change in sales, and the **degree of operating leverage** (DOL) measures it at a given level of sales:

$$
\text{DOL} = \frac{\text{Contribution Margin}}{\text{Operating Income}} = \frac{\%\ \text{Change in Operating Income}}{\%\ \text{Change in Sales}} = \frac{1}{\text{Margin of Safety \%}}
$$

| At 10,000 coolers | Current plant | Automated plant |
|---|---:|---:|
| Contribution margin | \$600,000 | \$900,000 |
| Operating income | \$240,000 | \$330,000 |
| Margin of safety (coolers) | 4,000 | 3,667 |
| Margin of safety (%) | 40.0% | 36.7% |
| DOL | 2.50 | 2.73 |

DOL is a multiplier. With a DOL of 2.73, a 10% drop in volume cuts the automated plant's operating income by 27.3%, from \$330,000 to \$240,000, while the current plant's falls 25%, from \$240,000 to \$180,000. It works upward too: a 10% rise lifts automated income to \$420,000. The last form of the formula shows that DOL and the margin of safety are two views of the same risk: the thinner the margin, the higher the leverage.

DOL is not a constant. It climbs steeply as sales approach breakeven: at 7,000 coolers, the current plant's DOL is 7.0 and the automated plant's is 10.5. [Capital Structure](./capital-structure.md#operating-and-financial-leverage) pairs operating leverage with financial leverage.

<MultipleChoice>

Cub Entertainment's Year 2 budget shows sales of \$1,500,000, contribution margin of \$600,000, and fixed costs of \$450,000. What is Cub's budgeted margin of safety as a percentage of sales?

- 10%
  > This is operating income of \$150,000 as a percentage of sales, the operating margin. The margin of safety measures how far sales can fall before operating income reaches zero.
- [o] 25%
  > Breakeven sales are \$450,000 ÷ 40% = \$1,125,000, so sales can fall \$375,000, or 25% of \$1,500,000, before Cub breaks even.
- 40%
  > This is the contribution margin ratio (\$600,000 ÷ \$1,500,000). It is used to find breakeven sales, but it is not the margin of safety.
- 75%
  > This is breakeven sales as a percentage of budgeted sales (\$1,125,000 ÷ \$1,500,000). The margin of safety is the remaining 25%.

The contribution margin ratio is \$600,000 ÷ \$1,500,000 = 40%, so breakeven sales are \$450,000 ÷ 40% = \$1,125,000. The margin of safety is \$1,500,000 - \$1,125,000 = \$375,000, or 25% of budgeted sales. The shortcut gives the same answer: operating income is \$150,000, so DOL is \$600,000 ÷ \$150,000 = 4.0, and the margin of safety percentage is 1 ÷ 4.0 = 25%.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. budgets Year 2 sales of \$2,400,000, a contribution margin ratio of 30%, and fixed costs of \$540,000. If sales instead come in 10% above budget, with no change in prices, cost structure, or sales mix, what will Grizzly's operating income be?

- \$184,500
  > This inverts the degree of operating leverage, using operating income ÷ contribution margin (0.25), so a 10% rise in sales lifts income only 2.5%.
- \$198,000
  > This raises operating income by the same 10% as sales. Fixed costs do not rise with sales, so operating income rises by a larger percentage.
- [o] \$252,000
  > The degree of operating leverage is \$720,000 ÷ \$180,000 = 4.0, so a 10% rise in sales lifts operating income 40%, from \$180,000 to \$252,000.
- \$420,000
  > This measures operating leverage as sales ÷ operating income (13.3), which would lift income 133%. The degree of operating leverage uses contribution margin, not sales.

The budgeted contribution margin is 30% × \$2,400,000 = \$720,000, and operating income is \$720,000 - \$540,000 = \$180,000, so the degree of operating leverage is 4.0. A 10% rise in sales raises operating income 4.0 × 10% = 40%, to \$252,000. The direct check agrees: contribution margin of 30% × \$2,640,000 = \$792,000, less \$540,000 of fixed costs, is \$252,000.

</MultipleChoice>

### Comparing Cost Structures: The Indifference Point {/* #comparing-cost-structures-the-indifference-point */}

When two alternatives have different cost structures, there is a volume, the **indifference point**, at which they earn the same operating income. Below it, the alternative with lower fixed costs earns more; above it, the one with the higher contribution margin does. Set the two profit equations equal and solve for volume, Q:

$$
\$60Q - \$360{,}000 = \$90Q - \$570{,}000
\qquad
Q = \frac{\$570{,}000 - \$360{,}000}{\$90 - \$60} = 7{,}000 \text{ coolers}
$$

| Coolers sold | Current plant | Automated plant | Difference |
|---:|---:|---:|---:|
| 6,000 | \$0 | (\$30,000) | (\$30,000) |
| 7,000 | \$60,000 | \$60,000 | \$0 |
| 8,000 | \$120,000 | \$150,000 | \$30,000 |
| 10,000 | \$240,000 | \$330,000 | \$90,000 |
| 12,000 | \$360,000 | \$510,000 | \$150,000 |

Each cooler above 7,000 adds \$30 more to the automated plant's income than to the current plant's, and each cooler below takes \$30 away. The indifference point compares operating income, which charges the investment as depreciation and ignores the time value of money, so it is not the volume at which automating stops paying. The sensitivity analysis below finds that volume, and it is higher.

<MultipleChoice>

Polar Inc. can process a product in one of two ways. Leasing its own machine would cost \$180,000 a year in fixed costs plus \$14 a unit. Outsourcing the processing would cost \$60,000 a year in fixed costs plus \$20 a unit. Each unit sells for \$35. At what annual volume would the two methods produce the same operating income, and which method would earn more at Polar's expected volume of 18,000 units, respectively?

- 10,000 units; leasing
  > This divides only outsourcing's \$60,000 of fixed costs by the \$6 difference in variable cost. The indifference point divides the difference in fixed costs, \$120,000.
- [o] 20,000 units; outsourcing
  > (\$180,000 - \$60,000) ÷ (\$21 - \$15) = 20,000 units. At 18,000 units, outsourcing earns \$210,000 and leasing \$198,000.
- 20,000 units; leasing
  > The indifference point is right, but 18,000 units is below it, and below the indifference point the method with lower fixed costs earns more.
- 30,000 units; outsourcing
  > This divides leasing's full \$180,000 of fixed costs by the \$6 difference, forgetting that outsourcing has fixed costs of its own. Only the difference in fixed costs must be made up.

The contribution margin is \$35 - \$14 = \$21 a unit with leasing and \$35 - \$20 = \$15 with outsourcing. Setting \$21Q - \$180,000 = \$15Q - \$60,000 gives Q = 20,000 units. Above that volume, leasing's higher margin wins; below it, outsourcing's lower fixed costs win. At 18,000 units, leasing earns 18,000 × \$21 - \$180,000 = \$198,000 and outsourcing 18,000 × \$15 - \$60,000 = \$210,000. Outsourcing also has the lower breakeven (4,000 units against 8,571) and lower operating leverage.

</MultipleChoice>

### The Assumptions Behind Breakeven {/* #the-assumptions-behind-breakeven */}

Every result above rests on CVP's simplifying assumptions, and an Analysis question may ask which one a scenario breaks. Revenue and costs are assumed linear within the **relevant range**, so the price does not fall to move more units and variable cost per unit does not change with volume. Costs split cleanly into fixed and variable, and fixed costs stay fixed (a second shift would add a step). The **sales mix is constant**. Volume is the only cost driver. And production equals sales, so no fixed overhead is deferred in inventory. When a fact pattern breaks one of these, recompute rather than adjust the old answer.

<MultipleChoice>

Sun Bear Co. computed a breakeven point of 7,500 units for its single product with the standard cost-volume-profit formula. Its plant can make up to 12,000 units a year with its current staff and equipment. Marketing now reports that to sell more than 9,000 units a year, Sun Bear would have to cut the price of every unit by 5%. For volumes above 9,000 units, which assumption of the cost-volume-profit model does the report call into question?

- Fixed costs stay the same throughout the relevant range
  > The plant can make 12,000 units with its current staff and equipment, so fixed costs do not step up at the volumes being considered.
- The sales mix of the company's products stays constant
  > Sun Bear sells a single product, so it has no sales mix to change.
- Units produced during the period equal units sold
  > Nothing in the report concerns building up or drawing down inventory. The report is about the price needed to sell more units.
- [o] The selling price per unit is the same at every volume
  > A price cut on every unit once sales pass 9,000 makes revenue nonlinear: contribution margin per unit falls above that volume, so results there must be recomputed.

Cost-volume-profit analysis assumes that revenue and costs are linear within the relevant range: the price does not fall to move more units, and variable cost per unit does not change with volume. Above 9,000 units, Sun Bear's contribution margin per unit would drop, so any target profit, margin of safety, or operating income computed at those volumes with the old price would be overstated. The 7,500-unit breakeven still holds, because it lies below 9,000 units.

</MultipleChoice>

<MultipleChoice>

Panda Industries sells one product for \$50 a unit, and its variable cost is \$30 a unit. With one shift, its plant can make up to 10,000 units a year, and fixed costs are \$180,000. Making more requires a second shift, which raises capacity to 20,000 units and adds \$60,000 a year of fixed costs. How many units must Panda sell to earn operating income of \$50,000?

- 9,000 units
  > This is the breakeven volume with one shift, \$180,000 ÷ \$20. It covers fixed costs but earns no profit.
- 11,500 units
  > This uses the fixed costs of one shift. But 11,500 units is more than one shift can make, so the second shift's \$60,000 must be covered too.
- 12,000 units
  > This is the breakeven volume with two shifts, \$240,000 ÷ \$20. It leaves out the \$50,000 profit target.
- [o] 14,500 units
  > Above 10,000 units, fixed costs step up to \$240,000, so Panda needs (\$240,000 + \$50,000) ÷ \$20 = 14,500 units, within the second shift's capacity.

The contribution margin is \$50 - \$30 = \$20 a unit. With one shift, the target calls for (\$180,000 + \$50,000) ÷ \$20 = 11,500 units, which lies outside that shift's relevant range: one shift can make only 10,000 units and earn at most \$20,000. The second shift adds a step to fixed costs, so recompute with \$240,000: (\$240,000 + \$50,000) ÷ \$20 = 14,500 units. To check, 14,500 × \$20 - \$240,000 = \$50,000.

</MultipleChoice>

---

## Sensitivity Analysis {/* #sensitivity-analysis */}

Sensitivity analysis changes **one assumption at a time**, holds the others at their base values, and watches the result. It answers three questions: how much does the result move, which assumption moves it most, and how far can an assumption move before the decision changes? For Bear Co., the result is the NPV of automating, and every assumption enters through one formula, where Q is annual volume:

$$
\text{NPV} = \big[(\$30 \times Q - \$90{,}000) \times (1 - 0.25) + \$120{,}000 \times 0.25\big] \times 3.79079 - \$600{,}000
$$

### One Assumption at a Time {/* #one-assumption-at-a-time */}

The simplest sensitivity table moves each assumption 10% in each direction:

| Assumption | Base | NPV, 10% lower | NPV, 10% higher | NPV change |
|---|---:|---:|---:|---:|
| Annual volume | 10,000 | \$25,480 | \$196,065 | ±77.0% |
| Labor savings per cooler | \$30 | \$25,480 | \$196,065 | ±77.0% |
| Investment | \$600,000 | \$159,400 | \$62,145 | ±43.9% |
| Service contract | \$90,000 | \$136,360 | \$85,185 | ±23.1% |
| Discount rate | 10% | \$129,310 | \$92,981 | +16.7%, -16.1% |

Volume and savings per cooler tie for first because the labor benefit is their product: a 10% miss on either cuts the \$300,000 benefit by \$30,000. Each 1,000 coolers is worth \$85,293 of NPV (1,000 × \$30 × 0.75 × 3.79079). The NPV is **highly sensitive** to both: a 10% miss on either wipes out more than three-quarters of it.

<MultipleChoice>

Cub Entertainment is evaluating a \$600,000 system of ticket kiosks with a five-year life and no salvage value. Each ticket sold through the kiosks saves \$6 of cash cost before tax, and Cub expects to sell 30,000 tickets a year that way. Straight-line depreciation of \$120,000 a year saves \$30,000 of tax at Cub's 25% rate. At Cub's 10% required return, with a five-year annuity factor of 3.790787, the base-case NPV is \$25,480. Holding every other assumption at its base value, what is the NPV if ticket volume is 10% below the base case?

- (\$42,754)
  > This takes the lost savings before tax, 3,000 × \$6 = \$18,000 a year. The savings are taxed, so Cub loses only \$13,500 a year after tax.
- (\$37,068)
  > This cuts the whole annual cash flow by 10%, including the \$30,000 depreciation tax shield. The shield depends on the investment, not on volume.
- [o] (\$25,696)
  > Selling 3,000 fewer tickets costs 3,000 × \$6 × 75% = \$13,500 a year after tax, worth \$51,176 today, so the NPV falls from \$25,480 to (\$25,696).
- \$22,932
  > This lowers the NPV by 10%, as if it moved in proportion to volume. The investment is fixed, so a 10% drop in volume moves the NPV by far more than 10%.

At 27,000 tickets, the annual after-tax cash flow is 27,000 × \$6 × 75% + \$30,000 = \$151,500, and the NPV is \$151,500 × 3.790787 - \$600,000 = (\$25,696). A 10% miss on volume swings the NPV by \$51,176, about twice the base-case NPV, and turns the decision from accept to reject. Volume is an assumption Cub should verify before it commits.

</MultipleChoice>

### Ranking the Assumptions: A Tornado Table {/* #ranking-the-assumptions-a-tornado-table */}

Equal percentage changes treat every assumption as equally uncertain, and they are not. Bear Co.'s engineers can measure labor time per cooler closely, but next year's volume depends on the economy and on dealers. A better ranking moves each assumption across its own plausible range, listed below from the unfavorable end to the favorable end, and sorts the results by the **swing** between the two ends. Drawn as a bar chart, the widest bar sits on top and the chart looks like a tornado, which gives the method its name.

| Assumption | Range tested | NPV, unfavorable end | NPV, favorable end | Swing |
|---|---|---:|---:|---:|
| Annual volume | 7,500 to 11,500 | (\$102,459) | \$238,712 | \$341,171 |
| Labor savings per cooler | \$28 to \$32 | \$53,911 | \$167,634 | \$113,723 |
| Discount rate | 12% to 8% | \$75,896 | \$148,633 | \$72,737 |
| Investment | \$650,000 to \$580,000 | \$70,249 | \$126,982 | \$56,733 |
| Service contract | \$100,000 to \$85,000 | \$82,342 | \$124,988 | \$42,646 |

Read the table from the top. Volume's swing is three times the next one, and **volume is the only assumption whose plausible range crosses zero**. Any other assumption could land at its worst value and the project would still have a positive NPV. Management should check the volume forecast first, then the labor savings, and spend little effort on the service contract.

<MultipleChoice>

Grizzly Inc.'s analyst prepared this sensitivity analysis for a proposed product line with a base-case net present value of \$80,000. The selling price is set by a three-year contract with Grizzly's largest customer, so its plausible range is narrow.

| Assumption | NPV change for a 10% move | NPV at unfavorable end of plausible range | NPV at favorable end of plausible range |
|---|---:|---:|---:|
| Selling price | ±\$95,000 | \$35,000 | \$125,000 |
| Unit sales | ±\$45,000 | (\$50,000) | \$170,000 |
| Labor cost | ±\$30,000 | \$20,000 | \$115,000 |
| Discount rate | ±\$12,000 | \$60,000 | \$98,000 |

Which assumption should management verify first?

- [o] Unit sales
  > Unit sales have the widest swing over their plausible range, \$220,000, and they are the only assumption whose range turns the NPV negative.
- Selling price
  > Price has the largest effect of a 10% move, but a 10% table treats every assumption as equally uncertain. Over its narrow plausible range, price moves the NPV by \$90,000 and never turns it negative.
- Labor cost
  > Labor cost swings the NPV by \$95,000 over its plausible range, well under half the swing for unit sales, and the NPV stays positive even at the unfavorable end.
- Discount rate
  > The discount rate has the narrowest swing, \$38,000, and the smallest effect in the 10% table, so it deserves the least attention.

A tornado ranking sorts the assumptions by the swing in NPV between the two ends of each one's plausible range: unit sales \$220,000, labor cost \$95,000, selling price \$90,000, and discount rate \$38,000. Unit sales lead the ranking, and theirs is the only range that crosses zero, so they are the assumption that could reverse the decision. The 10% table ranks price first only because it moves every assumption by the same percentage, which ignores how uncertain each one really is.

</MultipleChoice>

### Where the Decision Flips {/* #where-the-decision-flips */}

The most useful sensitivity result is often a breakeven of a different kind: the value of each assumption at which the NPV is exactly zero. For volume, the annual after-tax cash flow must reach \$600,000 ÷ 3.79079 = \$158,278, so:

$$
(\$30Q - \$90{,}000) \times 0.75 + \$30{,}000 = \$158{,}278
\qquad
Q = 8{,}701 \text{ coolers}
$$

| Assumption | Base | NPV is zero at | Change from base |
|---|---:|---:|---:|
| Annual volume | 10,000 | 8,701 | -13.0% |
| Labor savings per cooler | \$30 | \$26.10 | -13.0% |
| Investment | \$600,000 | \$736,678 | +22.8% |
| Service contract | \$90,000 | \$128,962 | +43.3% |
| Discount rate | 10% | 17.0% | +7.0 points |

The flip value for the discount rate is the project's IRR. The table turns an abstract NPV into a question management can judge: how confident are we that Bear Co. will sell at least 8,701 coolers a year for five years? Notice that 8,701 is well above the 7,000-cooler indifference point. At 7,000 coolers, automation only gets its \$600,000 back over five years; at 8,701, it also earns the 10% the money could earn elsewhere.

<MultipleChoice>

Grizzly Inc. is considering a \$400,000 machine with a five-year life and no salvage value, depreciated straight-line. The machine would save \$25 of direct labor per unit and add \$50,000 a year of cash fixed costs for a service contract. Grizzly budgets 8,000 units a year, its income tax rate is 25%, and it requires a 10% return. The present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. At approximately what annual volume would the machine's net present value be zero?

- 5,200 units
  > At this volume the machine adds no operating income: \$25 × 5,200 = \$130,000 just covers the \$50,000 contract and \$80,000 of depreciation. The cash flows then only return the \$400,000, with nothing earned on it, so the NPV at 10% is negative.
- 6,221 units
  > This ignores income taxes: it sets the pre-tax savings, less the \$50,000 contract, equal to the \$105,519 needed each year. The savings are taxed at 25%, and depreciation saves tax.
- [o] 6,561 units
  > The machine must return \$400,000 ÷ 3.790787 = \$105,519 a year after tax. Depreciation saves \$20,000 of tax, so after-tax savings must be \$85,519, or \$114,025 before tax, and (\$114,025 + \$50,000) ÷ \$25 = 6,561.
- 7,628 units
  > This leaves out the \$20,000 a year of tax saved by depreciation (\$80,000 × 25%), so it asks the after-tax savings, net of the contract, to cover all \$105,519.

The NPV is zero when the annual after-tax cash flow equals \$400,000 ÷ 3.790787 = \$105,519:

$$
(\$25Q - \$50{,}000) \times 0.75 + \$80{,}000 \times 0.25 = \$105{,}519
\qquad
Q = 6{,}561 \text{ units}
$$

Volume could fall about 18% from the budgeted 8,000 units before the machine stops earning its 10% return. The 5,200-unit volume, where the machine's added operating income is zero, is lower because it ignores the time value of money.

</MultipleChoice>

<MultipleChoice>

Sun Bear Co. has been quoted \$300,000 for a machine with a five-year life and no salvage value, which it would depreciate straight-line. The machine would save \$100,000 a year of cash operating costs before tax. Sun Bear's income tax rate is 25%, its required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. Sun Bear is negotiating the price. What is the highest price, approximately, at which the machine's NPV would still be zero or more?

- \$284,309
  > This discounts only the \$75,000 of after-tax savings and leaves out the tax saved by depreciation, which is part of the cash flow at any price.
- \$341,171
  > This holds the depreciation tax shield at \$15,000 a year, its amount at the quoted price. A higher price raises depreciation and the tax it saves.
- [o] \$350,799
  > At a price of P, the annual cash flow is \$75,000 + 25% × P ÷ 5. Its present value equals P when P = \$284,309 ÷ (1 - 0.05 × 3.790787) = \$350,799.
- \$379,079
  > This ignores income taxes, discounting the \$100,000 of pre-tax savings. The savings are taxed at 25%, and the depreciation tax shield gives back only part of that tax.

At the quoted price, the annual cash flow is \$75,000 of after-tax savings plus \$15,000 of tax saved by depreciation, and the NPV is \$90,000 × 3.790787 - \$300,000 = \$41,171. To find where the decision flips, let the price be P. Depreciation is P ÷ 5, so the tax shield is 0.05P, and the NPV is zero when (\$75,000 + 0.05P) × 3.790787 = P, or \$284,309 + 0.189539P = P. Then P = \$284,309 ÷ 0.810461 = \$350,799, about 17% above the quote. Because the shield grows with the price, the flip value is higher than the \$341,171 present value of the cash flows at the quoted price.

</MultipleChoice>

---

## What-If Scenarios {/* #what-if-scenarios */}

Sensitivity analysis moves one assumption and freezes the rest. Real outcomes rarely behave that way: a recession lowers volume, pushes buyers toward the cheaper model, and loosens the labor market all at once. **What-if scenario analysis** changes several assumptions together, each set built around a coherent story.

### Base, Best, and Worst Cases {/* #base-best-and-worst-cases */}

Bear Co.'s worst case is a recession: fewer coolers, a mix that shifts to 70/30, and softer wages that shrink the labor saving to \$28 a cooler. The best case is a strong economy with a tight labor market, which raises both volume and the saving. The service contract has a fixed price, so it stays at \$90,000 in all three.

| Item | Worst | Base | Best |
|---|---:|---:|---:|
| Probability | 25% | 50% | 25% |
| Annual volume (coolers) | 7,500 | 10,000 | 11,500 |
| Mix, Standard to Premium | 70/30 | 60/40 | 60/40 |
| Labor savings per cooler | \$28 | \$30 | \$32 |
| After-tax cash flow from automating | \$120,000 | \$187,500 | \$238,500 |
| **NPV of automating** | **(\$145,106)** | **\$110,773** | **\$304,103** |
| Operating income, current plant | \$52,500 | \$240,000 | \$330,000 |
| Operating income, automated plant | \$52,500 | \$330,000 | \$488,000 |

Three readings stand out. The decision does not survive the worst case. Automation widens the range of operating income, to \$52,500 to \$488,000 from \$52,500 to \$330,000, as its higher operating leverage predicts. And the mix shift lowers operating income under either plant but does not change the NPV of automating, because the labor saving is the same on both models. A scenario can include assumptions that matter for the budget but not for the decision, and the analyst should say which are which.

The worst case also shows why accounting profit is the wrong test for an investment. Both plants earn \$52,500, so automating adds nothing to operating income. The \$120,000 a year it adds to cash flow is just the depreciation coming back, which returns the \$600,000 over five years with nothing earned on it, a negative NPV at 10%.

<MultipleChoice>

Kodiak Partners is evaluating a machine that would cut \$12 of direct labor from every unit of both of its products, a backpack and a tent. The backpack has the lower contribution margin. Kodiak's worst-case scenario for a recession makes four changes to the base case: total unit sales fall 20%, the sales mix shifts toward the backpack, softer wages cut the labor saving to \$10 a unit, and Kodiak's required return rises by one percentage point. Which of these changes would lower the scenario's operating income but leave the machine's NPV unchanged?

- The 20% drop in total unit sales
  > Fewer units mean less total labor saving each year, so the drop lowers the machine's NPV as well as operating income.
- The fall in the labor saving to \$10 a unit
  > A smaller saving per unit lowers the machine's annual cash flow, and with it the NPV, as well as operating income.
- The one-point rise in the required return
  > A higher discount rate lowers the NPV but has no effect on operating income, the reverse of what the question asks.
- [o] The shift in mix toward the backpack
  > The machine saves the same amount on each product, so the mix does not change its total savings or its NPV. The mix lowers operating income because the backpack earns less.

A scenario can include assumptions that matter for the budget but not for the decision. Because the labor saving is the same on both products, the machine's cash flow depends on total units and the saving per unit, not on which products are sold. The shift toward the lower-margin backpack lowers operating income whether or not Kodiak buys the machine, so it does not change the NPV of buying it. The analyst should say which assumptions drive the decision and which only affect the budget.

</MultipleChoice>

### Probability-Weighted Expected Value {/* #probability-weighted-expected-value */}

When management can attach probabilities to the scenarios, the **expected value** combines them into one number:

$$
E(\text{NPV}) = \sum (\text{Probability}_i \times \text{NPV}_i)
$$

For Bear Co., the expected NPV is 0.25 × (-\$145,106) + 0.50 × \$110,773 + 0.25 × \$304,103 = -\$36,276 + \$55,386 + \$76,026 = **\$95,136**. On average, automation creates value. But the average hides a one-in-four chance of an NPV of about -\$145,000, and whether Bear Co. can accept that is a judgment the numbers inform but do not make. The probabilities are estimates too, so an expected value is only as good as the judgment behind them.

<MultipleChoice>

Panda Industries is evaluating a \$300,000 investment with a five-year life. Its analyst prepared three scenarios for the annual after-tax cash flow:

| Scenario | Probability | Annual after-tax cash flow |
|---|---:|---:|
| Worst | 30% | \$40,000 |
| Base | 50% | 90,000 |
| Best | 20% | 120,000 |

Panda's required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. What is the expected net present value of the investment?

- [o] \$7,054
  > The expected annual cash flow is 0.30 × \$40,000 + 0.50 × \$90,000 + 0.20 × \$120,000 = \$81,000, and \$81,000 × 3.790787 - \$300,000 = \$7,054.
- \$15,899
  > This gives each scenario equal weight, using a simple average cash flow of \$83,333. The worst case is more likely (30%) than the best case (20%), so the weights must be the probabilities.
- \$41,171
  > This is the NPV of the base case alone. The expected value weights all three scenarios by their probabilities.
- \$105,000
  > This does not discount the cash flows: \$81,000 × 5 - \$300,000. Cash received over five years is worth less than \$300,000 spent today.

The scenario NPVs are -\$148,369 for the worst case, \$41,171 for the base case, and \$154,894 for the best case. Weighting them by their probabilities gives 0.30 × (-\$148,369) + 0.50 × \$41,171 + 0.20 × \$154,894 = \$7,054, the same as discounting the expected cash flow. The expected NPV is barely positive, and it hides a 30% chance of losing about \$148,000 in present value, which management must decide whether it can accept.

</MultipleChoice>

<MultipleChoice>

Sun Bear Co. estimates the NPV of a new product line at -\$120,000 in a worst case (30% probability), \$60,000 in a base case (50%), and \$230,000 in a best case (20%). The expected NPV is \$40,000. Which conclusion is best supported?

- It will create \$40,000 of value, the amount the analysis predicts
  > An expected value is a probability-weighted average, not an outcome. The product line will produce something like one of the three results, and none of them is \$40,000.
- It should be rejected, because one of its scenarios has a negative NPV
  > One bad scenario does not make a project unacceptable. The expected NPV is positive; the downside is a risk for management to weigh, not an automatic reason to reject.
- [o] It creates value on average but has a 30% chance of a large loss
  > The expected NPV is positive, but the average hides a 30% chance of losing about \$120,000 in present value, which management must decide whether it can accept.
- Its base-case NPV of \$60,000 is the best single estimate of its value
  > The base case ignores the other two scenarios. The expected value weights all three by their probabilities, and here the worst case is more likely than the best.

The expected NPV is 0.30 × (-\$120,000) + 0.50 × \$60,000 + 0.20 × \$230,000 = -\$36,000 + \$30,000 + \$46,000 = \$40,000. On average, the product line creates value. But the average combines very different outcomes, including a 30% chance of a loss of about \$120,000, and whether Sun Bear can accept that is a judgment the numbers inform but do not make. The probabilities are estimates too.

</MultipleChoice>

### Sensitivity Analysis Versus Scenario Analysis {/* #sensitivity-analysis-versus-scenario-analysis */}

| Feature | Sensitivity analysis | Scenario (what-if) analysis |
|---|---|---|
| What changes | One assumption at a time | Several assumptions together |
| Question answered | Which assumption matters most, and where does the decision flip? | What happens if a coherent set of conditions occurs? |
| Typical output | Sensitivity table, tornado ranking, flip values | Base, best, and worst cases; expected value |
| Weakness | Ignores assumptions that move together | Covers only the few stories chosen |

The two work best together. Sensitivity analysis tells Bear Co. that volume drives the decision, and the scenarios show what volume looks like alongside everything that moves with it in a recession.

<MultipleChoice>

Polar Inc.'s analyst tested a project's NPV by moving each assumption 10% up and down while holding the others at their base values. Polar's CFO points out that in a recession, unit sales, selling prices, and wage rates would all fall at the same time. Which technique addresses the CFO's concern, and what is that technique's main weakness, respectively?

- [o] Scenario analysis; it covers only the few stories chosen
  > Scenario analysis changes several assumptions together around a coherent story such as a recession. Its weakness is that it covers only the stories the analyst chooses to build.
- Scenario analysis; it ignores assumptions that move together
  > Scenario analysis is the right technique, but ignoring assumptions that move together is the weakness of sensitivity analysis, the very problem the CFO raised.
- Sensitivity analysis; it covers only the few stories chosen
  > Sensitivity analysis is what the analyst already did. It moves one assumption at a time, so it cannot show the combined effect the CFO describes.
- A tornado ranking; it ignores assumptions that move together
  > A tornado ranking is a form of sensitivity analysis. It moves each assumption across its own range, but still one at a time.

Sensitivity analysis changes one assumption at a time and holds the rest at their base values, so it misses assumptions that move together, as sales, prices, and wages do in a recession. Scenario analysis changes several assumptions together, each set built around a coherent story, but it covers only the few stories chosen. The two work best together: sensitivity analysis finds the assumptions that matter, and scenarios show how they move in combination.

</MultipleChoice>

---

## Predictive Analytics {/* #predictive-analytics */}

Predictive analytics uses historical data and statistical or machine-learning models to predict an outcome that is not yet known. It follows **descriptive** analytics (what happened) and **diagnostic** analytics (why), and it comes before **prescriptive** analytics (what to do about it). The two models you will meet most often are **regression**, which predicts a number such as next year's unit sales, and **classification**, which predicts a category such as whether a dealer will leave. Simple regression (intercept, slope, correlation, and $R^2$) is introduced in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md#forecasting-techniques). This section reads a full regression output and uses it to test the assumption the sensitivity analysis flagged: Bear Co.'s volume.

<MultipleChoice>

Moon Bear Outdoors wants to predict, for each of its 500 dealers, whether the dealer will stop carrying its products next year, so that its sales team can visit those most at risk. Which tool fits that question best?

- A descriptive report of the dealers that left last year
  > Descriptive analytics reports what happened. It can show which dealers left, but it does not predict which ones will leave next.
- A regression model that predicts each dealer's unit purchases
  > Regression predicts a number, such as unit purchases. The question asks for a category for each dealer: leaves or stays.
- A prescriptive model that chooses which dealers to visit
  > Prescriptive analytics comes after prediction: it recommends what to do once the risk is known. Moon Bear first needs the prediction.
- [o] A classification model that flags dealers likely to leave
  > Whether a dealer will leave is a category, and predicting a category for each case is what a classification model does.

Analytics runs from descriptive (what happened) to diagnostic (why), predictive (what will happen), and prescriptive (what to do about it). Moon Bear's question is predictive, and its answer for each dealer is a category, leave or stay, so it calls for a classification model. A regression model would fit a question whose answer is a number, such as how many units each dealer will buy.

</MultipleChoice>

### Reading Regression Output {/* #reading-regression-output */}

Bear Co. sells through dealers in 30 sales territories. To test the sales team's forecast of 10,000 coolers, an analyst regressed each territory's 2026 unit sales on three possible drivers: the number of dealers, the advertising budget in thousands of dollars, and the sales rep's years of experience. The territories had 6 to 15 dealers and \$6,000 to \$20,000 of advertising each, and together they sold 9,355 coolers through 300 dealers on \$376,000 of advertising. The output, as an exam exhibit would show it:

**Regression statistics**

| Statistic | Value |
|---|---:|
| Multiple R | 0.936 |
| R Square | 0.876 |
| Adjusted R Square | 0.862 |
| Standard Error | 19.31 |
| Observations | 30 |

**Coefficients**

| Variable | Coefficient | Standard Error | t Stat | P-value |
|---|---:|---:|---:|---:|
| Intercept | 57.13 | 24.91 | 2.29 | 0.030 |
| Dealers | 19.64 | 1.55 | 12.64 | 0.000 |
| Advertising (\$000) | 5.06 | 0.81 | 6.22 | 0.000 |
| Rep experience (years) | -0.57 | 0.94 | -0.60 | 0.551 |

Read it in this order:

- **Coefficients** give the predicted change in sales for a one-unit change in each driver, holding the others constant: about 19.64 more coolers a year for each additional dealer and 5.06 more for each additional \$1,000 of advertising. The prediction equation is Units = 57.13 + 19.64 × Dealers + 5.06 × Advertising - 0.57 × Experience. The intercept is the prediction for a territory with no dealers and no advertising, which does not exist in the data, so it has no business meaning on its own.
- **R Square** (0.876) is the share of the variation in territory sales that the model explains, 87.6%. **Multiple R** (0.936) is its square root. **Adjusted R Square** (0.862) charges a penalty for each added variable, so use it to compare models with different numbers of variables.
- **Standard Error** (19.31) is the standard error of the estimate, the typical size of a prediction miss in coolers. Roughly 95% of actual results fall within two standard errors (about 39 coolers) of the prediction.
- **t Stat** is the coefficient divided by its standard error, and the **P-value** is the probability of a t that large if the true coefficient were zero. A p-value below 0.05, or a t above about 2, is the usual test for a **statistically significant** driver. Dealers and advertising pass easily. Rep experience fails (p = 0.551): the data give no reason to think it predicts sales, and its negative sign does not mean that experienced reps sell less.

Dropping rep experience leaves R Square almost unchanged (0.874) and raises adjusted R Square to 0.865, so the simpler model is the better one.

<MultipleChoice>

Sun Bear Co. regressed the monthly shipping cost of its 36 warehouses on three possible drivers. The output shows:

| Statistic | Value |
|---|---:|
| Multiple R | 0.900 |
| R Square | 0.810 |
| Adjusted R Square | 0.792 |
| Standard Error | 4,200 |

| Variable | Coefficient | Standard Error | t Stat | P-value |
|---|---:|---:|---:|---:|
| Intercept | 12,500 | 5,100 | 2.45 | 0.020 |
| Orders shipped | 3.20 | 0.40 | 8.00 | 0.000 |
| Average package weight (pounds) | 450 | 120 | 3.75 | 0.001 |
| Temporary workers | 150 | 300 | 0.50 | 0.620 |

Which of the following conclusions does the output support?

- The model explains 90% of the variation in monthly shipping cost.
  > 0.900 is Multiple R. The share of the variation explained is R Square, 0.810, or 81%.
- Each added temporary worker raises monthly shipping cost by about \$150.
  > The p-value of 0.620 is far above 0.05, so the data give no reason to think temporary workers affect cost at all.
- Adding more drivers would improve the model, because R Square would rise.
  > R Square rises whenever a variable is added, even one that is pure noise. Adjusted R Square and the p-values are the tests of whether a variable belongs.
- [o] Each added order shipped is associated with about \$3.20 of added cost.
  > The orders coefficient is 3.20, with a t of 8.00 and a p-value below 0.001, so it is significant. It measures the change in cost per order with the other drivers held constant.

Read each coefficient with its p-value. Orders shipped (p = 0.000) and package weight (p = 0.001) are significant drivers; temporary workers (p = 0.620) are not. The orders coefficient means each added order is associated with about \$3.20 more monthly cost, holding package weight and staffing constant. R Square of 0.810 means the model explains 81% of the variation in cost, and Multiple R is its square root. The standard error of 4,200 means a typical prediction misses by about \$4,200.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. regressed the monthly maintenance cost of its plants on four possible drivers. Part of the output:

| Variable | Coefficient | Standard Error |
|---|---:|---:|
| Intercept | 2,400 | 900 |
| Machine hours | 4.20 | 0.70 |
| Batches run | 85.00 | 25.00 |
| Average batch size (units) | -9.00 | 3.00 |
| Overtime hours | 6.50 | 4.10 |

Using the usual rule of thumb for statistical significance, which driver should Grizzly consider dropping from the model?

- Machine hours
  > Its coefficient is the smallest, but a coefficient's size depends on the units the driver is measured in. Its t statistic is 4.20 ÷ 0.70 = 6.0, well above 2.
- Batches run
  > It has the largest standard error, but significance depends on the coefficient relative to its standard error: 85.00 ÷ 25.00 = 3.4.
- Average batch size
  > Its coefficient is negative, but the test looks at the size of t, not its sign. A t of -3.0 is significant: cost falls as batches get larger.
- [o] Overtime hours
  > Its t statistic is 6.50 ÷ 4.10 = 1.6, below the rule-of-thumb 2, so the data give no reliable evidence that overtime drives maintenance cost.

The t statistic is each coefficient divided by its standard error: 6.0 for machine hours, 3.4 for batches run, -3.0 for average batch size, and 1.6 for overtime hours. A t above about 2 in absolute value (or a p-value below 0.05) marks a significant driver, so only overtime hours fails. Grizzly should consider dropping it and check that adjusted R Square holds up or improves without it.

</MultipleChoice>

### Using the Model to Predict {/* #using-the-model-to-predict */}

The sales team's 2027 plan adds 10 dealers (to 310) and raises advertising by \$24,000 (to \$400,000), with the same reps. A regression with an intercept reproduces the total of the data it was fitted on, so the model's 2027 forecast is the 2026 total plus the predicted effect of the changes:

$$
9{,}355 + (19.64 \times 10) + (5.06 \times 24) = 9{,}355 + 196.4 + 121.4 = 9{,}672.8 \text{, or } 9{,}673 \text{ coolers}
$$

The model supports 9,673 coolers, about 3% below the sales team's 10,000 but above the 8,701-cooler flip point. The same equation predicts a single territory: one with 12 dealers, \$15,000 of advertising, and a rep with 5 years' experience should sell 57.13 + 235.68 + 75.90 - 2.85 = 366 coolers, with a rough 95% range of 327 to 404 (two standard errors either side).

<MultipleChoice>

Polar Inc. fitted the following regression to the unit sales of its 40 sales territories, which have 5 to 20 dealers and \$10,000 to \$40,000 of advertising each:

Units = 80 + 18 × Dealers + 4.5 × Advertising (in thousands of dollars)

Both drivers are statistically significant. The intercept's standard error is 30, and the standard error of the estimate is 22. Using the rough rule that about 95% of actual results fall within two standard errors of the prediction, in what range should sales fall for a territory with 12 dealers and \$20,000 of advertising?

- 262 to 350 units
  > This leaves out the intercept of 80 and centers the range on 306 units. The prediction includes the intercept: 80 + 216 + 90 = 386 units.
- 326 to 446 units
  > This uses the intercept's standard error of 30. The spread of actual results around a prediction is measured by the standard error of the estimate, 22.
- [o] 342 to 430 units
  > The prediction is 80 + 18 × 12 + 4.5 × 20 = 386 units, and two standard errors of the estimate are 2 × 22 = 44 units.
- 364 to 408 units
  > This is one standard error either side of 386, which covers only about two-thirds of actual results. The rough 95% range is two standard errors either side.

The prediction is 80 + (18 × 12) + (4.5 × 20) = 80 + 216 + 90 = 386 units; advertising is measured in thousands, so \$20,000 enters as 20. Two standard errors of the estimate are 2 × 22 = 44 units, so the rough 95% range is 342 to 430 units. The territory's 12 dealers and \$20,000 of advertising lie inside the range of the data, so the prediction is not an extrapolation.

</MultipleChoice>

<MultipleChoice>

Sun Bear Co. regressed the Year 1 unit sales of its 25 sales territories on two drivers:

Units = 200 + 20 × Reps + 3 × Advertising (in thousands of dollars)

Both drivers are statistically significant, and R Square is 0.82. In Year 1, the territories had 300 reps and \$2,400,000 of advertising in total and sold 18,200 units. For Year 2, Sun Bear plans to add 10 reps and \$100,000 of advertising, spread across the territories so that each stays within the range of the data, with nothing else changing. What total unit sales does the model forecast for Year 2?

- 13,900 units
  > This applies the territory equation once to the company totals: 200 + 20 × 310 + 3 × 2,500. That counts the intercept once instead of once for each of the 25 territories.
- [o] 18,700 units
  > The model reproduces the Year 1 total, so the forecast is 18,200 + (20 × 10) + (3 × 100) = 18,700 units.
- 18,900 units
  > This adds the intercept to the effect of the changes. The intercept is already in each territory's prediction; only the added reps and advertising add units.
- 23,700 units
  > This adds the intercept for every territory, 25 × 200 = 5,000 units, on top of the Year 1 total, which already includes it.

A regression with an intercept reproduces the total of the data it was fitted on: 25 × 200 + 20 × 300 + 3 × 2,400 = 18,200 units. The Year 2 forecast is that total plus the predicted effect of the changes: 10 more reps add 200 units, and \$100,000 more advertising, entered as 100, adds 300, for 18,700 units. Summing the equation over the 25 territories with the new totals gives the same answer: 5,000 + 6,200 + 7,500 = 18,700.

</MultipleChoice>

### Limits: Extrapolation, Causation, and Overfitting {/* #limits-extrapolation-causation-and-overfitting */}

**Extrapolation.** A model is reliable only within the range of its data. Change the territory above to 25 dealers and the model returns 621 coolers, but nothing in data drawn from 6 to 15 dealers says the relationship stays linear that far out; dealers crowded into one territory may take sales from each other. The same caution applies across time: a model fitted on one year's territories says nothing about a recession that lowers sales everywhere at once.

**Correlation is not causation.** The advertising coefficient says territories with bigger budgets sold more, not that the budgets caused the sales. If Bear Co. sets each territory's budget from its past sales, strong territories get more advertising because they are strong, and the coefficient overstates what an extra \$24,000 will buy. A controlled test, raising advertising in some comparable territories and not in others, is the way to find out.

**Overfitting.** Adding a variable always raises R Square, even when the variable is noise, because the model bends to fit the quirks of the sample. A model with many variables and few observations can match the past closely and predict the future badly. The defenses are to prefer the simpler model when adjusted R Square supports it, drop variables that are not significant, and test the model on data it was not fitted on (a holdout sample) before relying on it.

<MultipleChoice>

Moon Bear Outdoors fitted two regression models to 24 months of sales data. Model 1 uses two drivers, both statistically significant. Model 2 adds six more drivers, none of them significant at the 5% level.

| Statistic | Model 1 | Model 2 |
|---|---:|---:|
| R Square | 0.78 | 0.80 |
| Adjusted R Square | 0.76 | 0.69 |

Which conclusion is best supported?

- Model 2 is better, because it explains more of the variation in past sales.
  > R Square always rises when a variable is added, even one that is pure noise, so Model 2's higher R Square does not show that the six drivers help.
- [o] Model 1 is better, because adjusted R Square penalizes the six added drivers.
  > Adjusted R Square charges for each added variable, and Model 2's falls to 0.69 from Model 1's 0.76. None of the six drivers is significant, so Model 2 is fitting noise.
- Model 2 is better, because each added driver makes its forecasts more precise.
  > Variables that are not significant add noise, not precision. A model fitted closely to a small sample usually predicts new data worse.
- The two models are equally good, because their R Square values are nearly equal.
  > Comparing models with different numbers of variables calls for adjusted R Square, where Model 1 is clearly ahead.

Adding a variable always raises R Square, because the model bends to fit the quirks of the sample. Adjusted R Square charges a penalty for each variable, so it is the right measure for comparing models of different sizes: Model 1's 0.76 beats Model 2's 0.69. With eight drivers and only 24 observations, none of the six additions significant, Model 2 is overfitted: it matches the past slightly better and is likely to predict the future worse. Testing both models on months they were not fitted on would confirm it.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners regressed the unit sales of its 40 territories on their advertising budgets and found a coefficient of 6.0 units per \$1,000 of advertising, with a p-value of 0.001. Budgets ranged from \$20,000 to \$90,000 a territory. Kodiak sets each territory's advertising budget at 3% of that territory's sales in the prior year. A manager proposes adding \$5,000 of advertising in each of 10 territories, all of which would stay within the range of the data, and expects 300 more units. Which response is best supported?

- [o] The coefficient may overstate the effect, because budgets follow past sales
  > Strong territories get bigger budgets because they are strong, so part of the link between advertising and sales runs from sales to advertising. A controlled test would measure the true effect.
- The forecast is reliable, because the coefficient is statistically significant
  > A low p-value shows that advertising and sales move together, not that advertising causes the sales. Here the budgets are set from past sales.
- The model should add drivers until its R Square is as high as possible
  > R Square rises with every added variable, even pure noise, so chasing it leads to overfitting. It does not answer whether advertising causes sales.
- The forecast cannot be used, because the added spending is an extrapolation
  > Every territory stays within the \$20,000 to \$90,000 range of the data, so the forecast is not an extrapolation. The problem is cause and effect.

Correlation is not causation. Because Kodiak sets advertising from each territory's past sales, territories that sell more get more advertising, and the regression picks up that link along with any effect of advertising on sales. The coefficient therefore probably overstates what an extra \$50,000 will buy. Raising advertising in some comparable territories and not in others would show how much of the 6.0 units per \$1,000 is real.

</MultipleChoice>

### Classification Models {/* #classification-models */}

A classification model predicts a category. Bear Co.'s sales team uses one to score each dealer's risk of dropping the line, since lost dealers mean lost volume. Tested against what actually happened to its 300 dealers in 2026, the model's results were:

| Prediction | Actually left | Actually stayed | Total |
|---|---:|---:|---:|
| Flagged as at risk | 27 | 18 | 45 |
| Not flagged | 9 | 246 | 255 |
| **Total** | **36** | **264** | **300** |

**Accuracy**, the share of all predictions that were right, is (27 + 246) ÷ 300 = 91%. **Precision**, the share of flagged dealers that actually left, is 27 ÷ 45 = 60%. **Recall**, the share of departing dealers that the model caught, is 27 ÷ 36 = 75%. Accuracy alone flatters the model: because most dealers stay, a rule that predicts nobody will ever leave is right 264 ÷ 300 = 88% of the time and catches no one. Precision and recall show what the model is worth. If the sales team visits the 45 flagged dealers, 60% of the visits go to dealers who really are at risk, and the visits reach three of every four dealers who would otherwise leave.

<MultipleChoice>

Moon Bear Outdoors tested a model that flags dealers likely to stop carrying its products. Of its 500 dealers, the model flagged 60, and 36 of the flagged dealers left. In all, 48 dealers left. What is the model's precision?

- [o] 60.0%
  > Precision is the share of flagged dealers that actually left: 36 ÷ 60.
- 75.0%
  > This is recall, the share of departing dealers the model caught: 36 ÷ 48. Precision looks at the flagged dealers instead.
- 90.4%
  > This is the accuracy of a rule that predicts no dealer will leave: 452 ÷ 500. It is a benchmark for accuracy, not the model's precision.
- 92.8%
  > This is accuracy: the 36 departing dealers flagged plus the 428 staying dealers not flagged, 464 of 500. Accuracy counts every correct prediction, not only the flags.

Of the 60 flagged dealers, 36 left and 24 stayed; of the 440 not flagged, 12 left and 428 stayed. Precision is 36 ÷ 60 = 60%, recall is 36 ÷ 48 = 75%, and accuracy is (36 + 428) ÷ 500 = 92.8%, only a little better than the 90.4% a rule predicting that nobody leaves would score. Precision tells the sales team that 60% of its visits to flagged dealers would go to dealers who really are at risk.

</MultipleChoice>

<MultipleChoice>

Cub Entertainment is choosing between two models that flag corporate customers likely to default on their accounts. About 5% of customers default. Missing a customer who later defaults costs Cub about \$40,000 on average, while reviewing a flagged customer who would have paid costs about \$300. Which measure should Cub weigh most heavily in choosing a model?

- [o] Recall
  > Recall is the share of actual defaulters the model catches. Each miss costs far more than a false alarm, so catching defaulters matters most.
- Accuracy
  > With only 5% of customers defaulting, a model that flags no one is 95% accurate and catches no defaulters. Accuracy flatters a model when the event is rare.
- Adjusted R Square
  > Adjusted R Square judges regression models, which predict a number. Classification models are judged by accuracy, precision, and recall.
- Precision
  > Precision is the share of flagged customers who actually default. It matters most when reviewing a flag is costly, but here a false alarm costs only \$300.

Precision and recall trade off against each other: flagging more customers catches more defaulters (higher recall) but adds false alarms (lower precision). Which to favor depends on the costs. A missed defaulter costs Cub about \$40,000, more than a hundred times the \$300 cost of reviewing a customer who would have paid, so Cub should favor the model that catches more of the defaulters and accept the extra reviews.

</MultipleChoice>

---

## Reviewing a Planning Analysis {/* #reviewing-a-planning-analysis */}

Whether you prepared an analysis or someone else did, work through it in this order before drawing a conclusion:

1. **Frame the decision as a comparison.** State the alternatives and include only the costs and benefits that differ between them. Sunk costs stay out.
2. **Trace each key assumption to evidence:** history, a contract, an engineering study, or a documented management decision.
3. **Check the cost structure and the mix.** Are costs split correctly into fixed and variable within the relevant range? Is breakeven weighted by the planned mix?
4. **Time and discount the cash flows.** Use after-tax cash flows, count depreciation only through the tax it saves, and discount multi-year benefits.
5. **Stress the assumptions.** Rank them with a tornado table, find the values at which the decision flips, and build scenarios for conditions that move several assumptions together.
6. **Test the forecasting model.** Check significance, the range of the data, whether a correlation could be causal, and performance on data outside the sample.
7. **Weigh what the numbers leave out, and state the conclusion with its conditions.** "Automate, provided volume holds above a stated level" is more useful than "automate."

---

## Integrated Case: Bear Co.'s Recommendation {/* #integrated-case-bear-cos-recommendation */}

Bear Co.'s controller must recommend whether to automate. She has every result above and one new fact: if Bear Co. prefers, the vendor will price the service contract at \$9 per cooler instead of \$90,000 a year. These are the questions the board will ask, with her analysis.

**1. Using the regression forecast, what is automation worth, and how much room is there?** At 9,673 coolers, the annual after-tax cash flow is (\$30 × 9,673 - \$90,000) × 0.75 + \$30,000 = \$180,143, and the NPV is \$180,143 × 3.79079 - \$600,000 = \$82,882. That is still positive, but the cushion above the 8,701-cooler flip point is only 972 coolers, about 10% of the forecast.

**2. Which assumption should management verify first?** Volume. It has the widest swing in the tornado table, it is the only assumption whose plausible range crosses zero, and the worst case shows what a recession would do to it. Verifying it means testing what drives the regression forecast: are the 10 new dealers signed or only hoped for, and will the extra advertising really produce 121 coolers when the coefficient may overstate cause and effect? The sales team should also visit the 45 dealers the classification model flagged. The labor savings come second, because the two assumptions compound: if the saving is \$28 rather than \$30, the flip point rises to 9,323 coolers and the cushion below the forecast shrinks to 350.

**3. How does automation change the risk in the 2027 budget?** Breakeven rises from 6,000 to 6,333 coolers, the margin of safety falls from 40.0% to 36.7%, and DOL rises from 2.50 to 2.73. Above 7,000 coolers the automated plant earns more than the current plant, and below it, less. Bear Co. would earn more in a normal year and swing harder in a bad one.

**4. Should Bear Co. take the per-cooler service price?** Yes. At 10,000 coolers the two prices cost the same, so the base NPV stays at \$110,773. But pricing per cooler turns a fixed cost into a variable one, which lowers operating leverage where it matters most. At 7,500 coolers, the NPV improves from (\$102,459) to (\$38,490); at the 9,673-cooler forecast, it rises to \$91,249; and the flip point falls from 8,701 to 8,145 coolers.

**5. What should management conclude?** Automate, with the per-cooler service contract, provided the volume check confirms sales comfortably above the flip point. The expected NPV is positive (\$95,136 even with the fixed contract), every assumption other than volume can land at its worst value without reversing the decision, and the intangible factors would have to cost about \$39,000 a year before tax to outweigh the base-case NPV. The recommendation should also state the downside plainly: in a recession, automation would leave Bear Co. worse off than doing nothing, and the board must decide whether it can accept that one-in-four risk.

<MultipleChoice>

Grizzly Inc. sells one product with a contribution margin of \$50 a unit. Its fixed costs of \$500,000 a year include a \$100,000 service contract. The vendor offers to price the contract at \$5 a unit instead, which costs the same as the fixed price at Grizzly's budgeted volume of 20,000 units. If Grizzly accepts the per-unit price, what will its breakeven volume be?

- 8,000 units
  > This drops the \$100,000 from fixed costs but does not add the \$5 a unit to variable cost, so it keeps the contribution margin at \$50.
- [o] 8,889 units
  > Fixed costs fall to \$400,000 and the contribution margin to \$45, so breakeven is \$400,000 ÷ \$45 = 8,889 units.
- 10,000 units
  > This is breakeven under the fixed price. The two prices cost the same only at 20,000 units, and the change in cost structure moves breakeven.
- 11,111 units
  > This adds the \$5 a unit but leaves the \$100,000 in fixed costs, so it counts the contract twice.

Pricing the contract per unit turns a fixed cost into a variable one. Fixed costs fall to \$400,000 and the contribution margin to \$45, so breakeven falls from 10,000 units to about 8,889. At the budgeted 20,000 units, operating income is \$500,000 either way, but the degree of operating leverage falls from 2.0 (\$1,000,000 ÷ \$500,000) to 1.8 (\$900,000 ÷ \$500,000). Grizzly gives up a little income above 20,000 units for less risk below it.

</MultipleChoice>

---

## Summary {/* #summary */}

| Technique | Question it answers | Key output or formula |
|---|---|---|
| Cost-benefit analysis | Is the proposal worth what it costs? | NPV of incremental after-tax cash flows; benefit-cost ratio above 1 |
| Multi-product breakeven | How many units, at this mix, cover fixed costs? | Fixed costs ÷ weighted-average CM, or composite units |
| Target profit after tax | What volume earns the net income goal? | (Fixed costs + Target ÷ (1 - tax rate)) ÷ CM |
| Margin of safety and DOL | How much room for error, and how much does income swing? | DOL = CM ÷ Operating income = 1 ÷ Margin of safety % |
| Indifference point | At what volume do two cost structures tie? | Difference in fixed costs ÷ difference in CM per unit |
| Sensitivity analysis | Which assumption matters most, and where does the decision flip? | Sensitivity table, tornado ranking, flip values |
| Scenario analysis | What if several conditions change together? | Base, best, and worst cases; expected value |
| Regression | What number should we expect? | Coefficients, $R^2$, standard error, p-values |
| Classification | Which category will each case fall in? | Accuracy, precision, recall |

---

## Common Traps {/* #common-traps */}

:::caution[Common Traps]

- **Averaging contribution margins without weighting.** Multi-product breakeven uses the CM weighted by the sales mix, not a simple average of the products' margins or ratios.
- **Stopping at composite units.** 1,200 bundles is not the answer. Multiply by the bundle's contents to get 3,600 Standard and 2,400 Premium.
- **Forgetting to gross up an after-tax target.** Divide target net income by (1 - tax rate) before adding it to fixed costs.
- **Using gross margin for breakeven.** Breakeven uses contribution margin. Gross margin can include fixed manufacturing overhead under absorption costing.
- **Treating DOL as a constant.** It applies at one level of sales and rises sharply near breakeven.
- **Comparing undiscounted benefits with today's costs,** or treating depreciation as a cash cost.
- **Confusing sensitivity and scenario analysis.** Sensitivity analysis moves one assumption at a time; scenario analysis moves several together.
- **Reading a regression coefficient as cause and effect,** or using a model outside the range of its data.
- **Keeping a variable because R Square went up.** R Square always rises when a variable is added. Look at adjusted R Square and the p-values.
- **Judging a classification model by accuracy alone** when the event it predicts is rare.

:::

---

## Practice Questions {/* #practice-questions */}

1. **Grizzly Inc.** sells two products in a fixed ratio of 3 Trail units to 1 Summit unit. Trail sells for \$50 with a variable cost of \$30, and Summit sells for \$100 with a variable cost of \$55. Fixed costs are \$315,000, and the tax rate is 25%. (a) Compute breakeven in units of each product and in sales dollars. (b) How many units of each must Grizzly sell to earn net income of \$126,000? (c) If the mix became 1 to 1, would breakeven in total units rise or fall?

2. **Sun Bear Co.** reports contribution margin of \$800,000 and operating income of \$200,000. What is its DOL, what operating income should it expect if sales rise 5%, and what is its margin of safety percentage?

3. **Panda Industries** is evaluating a \$190,000 machine that would produce after-tax cash flows of \$50,000 a year for six years. Its required return is 8%, and the six-year annuity factor is 4.6229. Compute the NPV and the annual cash flow at which the decision flips.

4. **Kodiak Partners** estimates the NPV of a new product line at -\$80,000 in a worst case (30% probability), \$60,000 in a base case (50%), and \$150,000 in a best case (20%). Compute the expected NPV. What else should management consider, and what would a sensitivity analysis add?

5. Using Bear Co.'s regression output: (a) Predict sales for a territory with 8 dealers, \$10,000 of advertising, and a rep with 10 years' experience. (b) Should rep experience stay in the model? (c) A manager wants to use the model for a new territory with 25 dealers. How do you respond?

6. **Polar Inc.** uses a model to flag customers likely to default. Of 400 customers, the model flagged 50. Twenty of the flagged customers defaulted, and 10 customers who were not flagged also defaulted. Compute accuracy, precision, and recall, and compare the model's accuracy with a rule that predicts no one will default.

7. **Cub Entertainment** is considering a customer portal with an NPV of -\$37,908 over five years at 10% (annuity factor 3.7908). Management believes the portal will improve customer satisfaction in ways it cannot price. How large must the annual after-tax value of those benefits be to justify the portal?

8. **Moon Bear Outdoors** can make a product on a manual line (fixed costs of \$200,000 a year and variable cost of \$30 a unit) or an automated line (fixed costs of \$320,000 and variable cost of \$22). The price is \$50. At what volume do the two lines earn the same operating income? Which line should it choose if it expects to sell 18,000 units, and what is each line's DOL at that volume?

:::tip[Answers]

1. (a) A bundle of 3 Trail and 1 Summit has contribution margin of 3 × \$20 + \$45 = \$105 and revenue of \$250. Breakeven is \$315,000 ÷ \$105 = **3,000 bundles: 9,000 Trail and 3,000 Summit**, and in dollars \$315,000 ÷ 42% = **\$750,000**. (b) Pre-tax income must be \$126,000 ÷ 0.75 = \$168,000, so Grizzly needs (\$315,000 + \$168,000) ÷ \$105 = **4,600 bundles: 13,800 Trail and 4,600 Summit**. Ignoring the tax would give 4,200 bundles and miss the goal. (c) It would **fall**, because the mix shifts toward Summit, the product with the higher margin. A 1-to-1 bundle has CM of \$65, so breakeven drops to 4,846 bundles, or about 9,692 units in total, from 12,000.

2. DOL = \$800,000 ÷ \$200,000 = **4.0**. A 5% rise in sales should raise operating income 20%, to **\$240,000** (fixed costs are \$600,000, and \$840,000 - \$600,000 = \$240,000). The margin of safety is 1 ÷ 4.0 = **25%**: sales can fall a quarter before Sun Bear breaks even.

3. NPV = \$50,000 × 4.6229 - \$190,000 = **\$41,145**. The NPV is zero when the annual cash flow is \$190,000 ÷ 4.6229 = **\$41,100**, a drop of \$8,900, or 17.8%. The project survives a moderate shortfall, but the drivers of that cash flow deserve a close look.

4. Expected NPV = -\$24,000 + \$30,000 + \$30,000 = **\$36,000**. It is positive, but there is a 30% chance of losing \$80,000 in present value, so management should ask whether Kodiak can absorb that and how reliable the probabilities are. A sensitivity analysis would show which single assumption drives the worst case and the value at which the NPV turns negative, so management knows what to verify or protect against.

5. (a) 57.13 + 157.12 + 50.60 - 5.70 = about **259 coolers**. (b) **No.** Its p-value of 0.551 is far above 0.05, and dropping it raises adjusted R Square from 0.862 to 0.865. (c) The model was fitted on territories with 6 to 15 dealers, so 25 dealers is **extrapolation**. The model will produce a number, but nothing supports it; look for other evidence, such as results in similar markets or a pilot.

6. The 340 customers who were neither flagged nor defaulted were correctly predicted. **Accuracy** is (20 + 340) ÷ 400 = **90%**, **precision** is 20 ÷ 50 = **40%**, and **recall** is 20 ÷ 30 = **66.7%**. A rule that predicts no defaults is right 370 ÷ 400 = **92.5%** of the time, more accurate than the model, but it catches no defaults. The model is worth using if the cost of a missed default outweighs the cost of reviewing 30 false alarms.

7. \$37,908 ÷ 3.7908 = **\$10,000 a year after tax**. If management believes the satisfaction benefits are worth at least that for five years, the portal is justified.

8. The automated line's CM is \$28 a unit against \$20. The lines tie at \$120,000 ÷ \$8 = **15,000 units**, where each earns \$100,000. At 18,000 units the **automated line** earns more: \$184,000 against \$160,000. Its DOL is \$504,000 ÷ \$184,000 = **2.74**, against \$360,000 ÷ \$160,000 = **2.25**, and its breakeven is higher (11,429 units against 10,000), so it earns more at the expected volume but carries more risk if sales fall short.

:::
