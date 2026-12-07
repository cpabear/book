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

<MultipleChoice id="q-d649ea">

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

<MultipleChoice id="q-4yz8wm">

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

<MultipleChoice id="q-3wam6s">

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

#### Inflation: Keep the Cash Flows and the Rate Consistent {/* #inflation-keep-the-cash-flows-and-the-rate-consistent */}

A required return such as Bear Co.'s 10% is almost always a **nominal** rate: it includes compensation for the inflation investors expect. Cash flows can be stated two ways as well: in **nominal** dollars, the amounts the company actually expects to receive after prices rise, or in **real** dollars, at today's prices. The rule is consistency. Discount nominal cash flows at the nominal rate, or real cash flows at the real rate, where (1 + nominal rate) = (1 + real rate) × (1 + inflation rate). Mixing the two is the error. Discounting savings stated at today's prices with a nominal rate charges the project for inflation in the rate but never credits it in the cash flows, so it understates the NPV.

**Example (Bear Co.):** Suppose wages rise 3% a year. A labor saving of \$100,000 at today's wages becomes \$103,000 at the end of Year 1. Discounted at the nominal 10%, it is worth \$103,000 ÷ 1.10 = \$93,636. Discounting the real \$100,000 at the real rate gives the same answer: \$100,000 ÷ (1.10 ÷ 1.03) = \$93,636. Discounting \$100,000 at 10% gives only \$90,909, understating the saving by \$2,727.

Not every cash flow rises with prices. Tax depreciation is based on what the asset cost when it was bought, so the \$30,000 of tax that depreciation saves Bear Co. each year stays \$30,000 in nominal dollars, whatever happens to wages. In a nominal analysis, inflate the amounts that follow prices, such as wages and selling prices, and leave amounts that are fixed in dollars, such as depreciation tax savings, as they are.

<MultipleChoice id="q-qm8b4w">

Kodiak Partners expects a new scheduling system to save \$50,000 a year after tax at today's prices, at the end of each of the next two years. Kodiak expects the savings to grow with inflation, at 5% a year. The system costs \$85,000, and Kodiak's 10% required return is a nominal rate. Present value of \$1 factors at 10% are 0.909091 for one period and 0.826446 for two periods. What is the present value of the savings?

- \$86,777
  > This discounts savings stated at today's prices at a nominal rate that includes inflation. Either inflate the savings or use the real rate.
- \$91,116
  > This inflates both years' savings by one year of inflation, using \$52,500 for each. By Year 2, prices have risen twice, so the saving is \$52,500 × 1.05 = \$55,125.
- [o] \$93,285
  > The nominal savings are \$52,500 in Year 1 and \$55,125 in Year 2, worth \$47,727 + \$45,558 = \$93,285 at the nominal 10%.
- \$107,625
  > This adds the nominal savings, \$52,500 + \$55,125, without discounting them.

Because the 10% rate is nominal, the cash flows must be nominal too: \$50,000 × 1.05 = \$52,500 in Year 1 and \$50,000 × 1.05 × 1.05 = \$55,125 in Year 2. Their present value is \$52,500 × 0.909091 + \$55,125 × 0.826446 = \$47,727 + \$45,558 = \$93,285. Compared with the \$85,000 cost, the NPV is \$8,285. Discounting the uninflated savings would give \$86,777 and an NPV of only \$1,777.

</MultipleChoice>

<MultipleChoice id="q-7vkaw5">

Polar Inc. is evaluating a five-year automation project with a nominal required return of 11%. The project would save labor of \$80,000 a year after tax at today's wage rates, and Polar expects wage rates to rise 3% each year, beginning in Year 1. Straight-line depreciation on the project's \$400,000 machine would save \$20,000 of income tax a year. In a nominal analysis, what amounts should Polar use for the Year 2 labor savings and the Year 2 depreciation tax savings, respectively?

- \$80,000; \$20,000
  > This uses the labor savings at today's wage rates. With a nominal rate, the labor savings must be inflated to the wages Polar will actually pay in Year 2.
- \$82,400; \$20,000
  > This applies only one year of wage growth. By Year 2, wages have risen twice, so the saving is \$80,000 × 1.03 × 1.03.
- [o] \$84,872; \$20,000
  > The labor savings follow wages, \$80,000 × 1.03 × 1.03 = \$84,872, while the depreciation tax savings are fixed by the machine's cost and stay at \$20,000.
- \$84,872; \$21,218
  > This also inflates the depreciation tax savings. Depreciation is based on the machine's cost when bought, so its tax savings do not rise with prices.

A nominal rate calls for nominal cash flows. The labor savings rise with wages, to \$82,400 in Year 1 and \$84,872 in Year 2. Depreciation is fixed in dollars by the \$400,000 cost, so it saves \$20,000 of tax every year whatever inflation does. Inflating it would overstate the project's value.

</MultipleChoice>

### Intangible and Nonfinancial Factors {/* #intangible-and-nonfinancial-factors */}

Some effects of automation are real but hard to price. On the benefit side, machines make more consistent coolers (perhaps fewer warranty returns) and reduce Bear Co.'s exposure to a tight labor market and to workplace injuries. On the cost side, the line is less flexible if designs change, Bear Co. will depend on one vendor for service, connected equipment brings cybersecurity risk, job cuts affect morale and the company's standing in its community, and installation will disrupt production for a while.

Quantify what you reasonably can (warranty costs have a history) and describe the rest. To weigh the rest, turn the NPV into an annual amount: \$110,773 ÷ 3.79079 = \$29,222 a year after tax, or about \$38,962 before tax. The factors left out would have to cost Bear Co. more than about \$39,000 a year to reverse the decision, a threshold management can judge even when it cannot price each factor.

<MultipleChoice id="q-7exq49">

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

<MultipleChoice id="q-kf6y8c">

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

<MultipleChoice id="q-sbqhzr">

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

<MultipleChoice id="q-evuz7t">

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

<MultipleChoice id="q-p2auqa">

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

<MultipleChoice id="q-8ryd8s">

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

<MultipleChoice id="q-7t3q7v">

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

#### Targets Stated as a Percentage of Sales {/* #targets-stated-as-a-percentage-of-sales */}

Some goals are stated as a percentage of sales rather than a fixed amount, such as operating income equal to 10% of revenue. A target like that grows with every unit sold, so it behaves like a variable cost: each unit must earn its share of the profit before it can help cover fixed costs. Subtract the target from the contribution margin per unit instead of adding it to fixed costs:

$$
\text{Required Units} = \frac{\text{Fixed Costs}}{\text{Contribution Margin per Unit} - (\text{Target \%} \times \text{Price})}
$$

**Example (Panda Industries):** Panda's lantern sells for \$40, its contribution margin is \$16, and fixed costs are \$240,000. To earn operating income of 10% of sales, each lantern must keep \$4 as profit, leaving \$16 - \$4 = \$12 to cover fixed costs, so Panda needs \$240,000 ÷ \$12 = 20,000 lanterns. To check, sales of \$800,000 produce contribution margin of \$320,000 and operating income of \$80,000, which is 10% of sales. In sales dollars, the same answer is \$240,000 ÷ (40% - 10%) = \$800,000.

An after-tax target is grossed up first, as before. If Panda's goal were net income of 7% of sales, at its 30% tax rate it would need pretax income of 7% ÷ 0.70 = 10% of sales, so the answer would again be 20,000 lanterns.

<MultipleChoice id="q-v5zm23">

Sun Bear Co. sells a camp lamp for \$50. Variable costs are \$30 a lamp, fixed costs are \$300,000 a year, and Sun Bear's income tax rate is 20%. Sun Bear sold 17,000 lamps last year. How many lamps must Sun Bear sell to earn net income equal to 8% of sales?

- 15,000 lamps
  > This is the breakeven volume, \$300,000 ÷ \$20. It covers the fixed costs but earns no profit.
- 16,667 lamps
  > This applies the 10% pretax target to the \$20 contribution margin instead of the \$50 price. The target is a percentage of sales, so each lamp must keep \$5 of profit.
- 18,750 lamps
  > This uses the 8% after-tax target as if it were pretax, keeping \$4 a lamp as profit. Income tax takes 20% of pretax income, so the pretax target is 8% ÷ 0.80 = 10% of sales.
- [o] 20,000 lamps
  > Pretax income must be 8% ÷ (1 - 20%) = 10% of sales, or \$5 a lamp, which leaves \$20 - \$5 = \$15 a lamp to cover fixed costs: \$300,000 ÷ \$15 = 20,000 lamps.

The contribution margin is \$50 - \$30 = \$20 a lamp. Net income of 8% of sales requires pretax income of 8% ÷ 0.80 = 10% of sales, or \$5 a lamp, so the volume needed is \$300,000 ÷ (\$20 - \$5) = 20,000 lamps. To check: sales of \$1,000,000 produce contribution margin of \$400,000 and pretax income of \$100,000; tax of \$20,000 leaves net income of \$80,000, which is 8% of sales.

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

<MultipleChoice id="q-gtvtn3">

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

<MultipleChoice id="q-qetb74">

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

<MultipleChoice id="q-4y3c45">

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

<MultipleChoice id="q-gv88hq">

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

<MultipleChoice id="q-yx9j3e">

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

### Testing a Price Change {/* #testing-a-price-change */}

CVP analysis is also the quickest way to test a proposed price change. A price cut usually sells more units, but it lowers the margin on every unit, including the ones the company would have sold anyway. A price increase does the reverse: more margin on each unit kept, and the whole margin lost on each unit no longer sold. When fixed costs do not change, the comparison comes down to total contribution margin before and after.

Two questions are worth asking. First, given marketing's forecast of the new volume, does total contribution margin rise or fall? Second, what volume would the company need at the new price just to hold operating income where it is?

$$
\text{Volume to Hold Operating Income} = \frac{\text{Current Total Contribution Margin}}{\text{New Contribution Margin per Unit}}
$$

If the price change also changes fixed costs, such as an advertising campaign to announce it, add the change in fixed costs to the numerator.

**Example (Bear Co.):** At the current plant, the Standard cooler sells for \$120 with a contribution margin of \$40, and the budget of 6,000 coolers earns \$240,000 of contribution margin. Marketing proposes cutting the price \$10, to \$110, which cuts the margin to \$30. To hold its \$240,000, Bear must sell \$240,000 ÷ \$30 = 8,000 Standard coolers, a third more than the budget. A price cut of about 8% needs a third more volume just to stand still, because the whole \$10 comes out of a \$40 margin. Unless marketing expects sales to rise by more than 2,000 coolers, the cut lowers operating income.

<MultipleChoice id="q-cedk4z">

Grizzly Inc. sells 20,000 camp stoves a year at \$50 each. Variable costs are \$30 a stove, and fixed costs are \$250,000 a year. Grizzly is considering raising the price 10%, which its marketing staff expects would cut unit sales by 15%. Fixed costs would not change. By how much would the price increase change Grizzly's annual operating income?

- (\$60,000)
  > This counts the \$20 margin lost on each of the 3,000 stoves no longer sold but leaves out the extra \$5 earned on each of the 17,000 stoves still sold.
- [o] \$25,000
  > At \$55, the margin is \$25 a stove, and 17,000 × \$25 = \$425,000 of contribution margin, \$25,000 more than the current 20,000 × \$20 = \$400,000.
- \$85,000
  > This counts the extra \$5 on the 17,000 stoves still sold but leaves out the \$60,000 of margin lost on the 3,000 stoves no longer sold.
- \$100,000
  > This applies the extra \$5 to all 20,000 stoves, as if the price increase cost no sales. Marketing expects volume to fall to 17,000.

The price rises to \$55, so the contribution margin rises from \$20 to \$25 a stove, and volume falls to 20,000 × 85% = 17,000 stoves. Total contribution margin becomes 17,000 × \$25 = \$425,000, against \$400,000 now. Because fixed costs do not change, operating income rises by \$25,000, from \$150,000 to \$175,000. The same answer comes from the two pieces: \$5 more on 17,000 stoves (\$85,000) less \$20 lost on 3,000 stoves (\$60,000).

</MultipleChoice>

<MultipleChoice id="q-xyeput">

Polar Inc. sells 12,000 water filters a year at \$80 each. Variable costs are \$56 a filter, and fixed costs are \$180,000 a year. Polar is considering a 10% price cut, which would not change its variable cost per filter or its fixed costs. How many filters would Polar have to sell at the lower price to keep its operating income at the current level?

- 11,250 filters
  > This is the breakeven volume at the new price, \$180,000 ÷ \$16. Holding operating income at its current \$108,000 takes far more.
- 13,200 filters
  > This assumes volume must rise by the same 10% that the price falls. The cut takes \$8 out of a \$24 margin, a third of it, so volume must rise by half.
- 13,333 filters
  > This keeps total revenue the same, \$960,000 ÷ \$72. With variable costs unchanged per filter, the same revenue on more filters earns less margin, so income falls.
- [o] 18,000 filters
  > The current contribution margin is 12,000 × \$24 = \$288,000. At \$72, the margin is \$16 a filter, so Polar must sell \$288,000 ÷ \$16 = 18,000 filters.

The contribution margin falls from \$80 - \$56 = \$24 to \$72 - \$56 = \$16 a filter. To earn the same \$288,000 of total contribution margin, and so the same operating income of \$288,000 - \$180,000 = \$108,000, Polar must sell \$288,000 ÷ \$16 = 18,000 filters, 50% more than now. A 10% price cut pays only if it lifts volume by more than half.

</MultipleChoice>

### Cash Breakeven {/* #cash-breakeven */}

Breakeven as computed so far covers all fixed costs, including depreciation. A company worried about running short of cash, rather than about reporting a loss, may ask a narrower question: what volume covers the fixed costs it must pay in cash? Depreciation and amortization use no cash, so they drop out:

$$
\text{Cash Breakeven Units} = \frac{\text{Fixed Costs} - \text{Noncash Fixed Costs}}{\text{Contribution Margin per Unit}}
$$

**Example (Bear Co.):** The automated plant's fixed costs of \$570,000 include \$120,000 of depreciation, so its cash fixed costs are \$450,000. At the budgeted mix, the contribution margin is \$90 a cooler, so the cash breakeven point is \$450,000 ÷ \$90 = 5,000 coolers, against an accounting breakeven point of \$570,000 ÷ \$90 = 6,333. Between 5,000 and 6,333 coolers, the plant would report an operating loss but still bring in more cash than it pays out. Income taxes do not enter the calculation: below the accounting breakeven point there is no operating income to tax.

Cash breakeven measures liquidity, not profitability. A plant that only breaks even in cash is not earning back the \$600,000 Bear spent on the line, so cash breakeven is a floor for surviving a bad year, not a target.

<MultipleChoice id="q-paswdr">

Kodiak Partners sells a tent for \$60, and its variable costs are \$36 a tent. Its fixed costs of \$900,000 a year include \$300,000 of depreciation. Kodiak's income tax rate is 25%. What is Kodiak's cash breakeven point?

- 12,500 tents
  > This divides the \$300,000 of depreciation by the margin. Depreciation is the part of fixed costs to remove; cash breakeven covers the other \$600,000.
- [o] 25,000 tents
  > The cash fixed costs are \$900,000 - \$300,000 = \$600,000, and \$600,000 ÷ \$24 = 25,000 tents.
- 33,333 tents
  > This applies the 25% tax rate to the \$24 margin, dividing by \$18. At cash breakeven Kodiak has an operating loss, so it pays no income tax.
- 37,500 tents
  > This is the accounting breakeven point, \$900,000 ÷ \$24. It includes depreciation, which uses no cash.

The contribution margin is \$60 - \$36 = \$24 a tent. Depreciation uses no cash, so the cash fixed costs are \$600,000, and the cash breakeven point is \$600,000 ÷ \$24 = 25,000 tents. Between 25,000 and 37,500 tents, Kodiak would report an operating loss but still cover its cash costs. The tax rate does not matter, because there is no operating income to tax below 37,500 tents.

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

<MultipleChoice id="q-xzbu65">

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

<MultipleChoice id="q-smx24s">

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

<MultipleChoice id="q-3aguyf">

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

<MultipleChoice id="q-mrynhs">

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

<MultipleChoice id="q-pu2q4z">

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

<MultipleChoice id="q-whkphj">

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

<MultipleChoice id="q-mgx9sm">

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

#### Measuring Dispersion: Standard Deviation and the Coefficient of Variation {/* #measuring-dispersion-standard-deviation-and-the-coefficient-of-variation */}

An expected value says nothing about how widely the outcomes spread around it, and the spread is the risk. The **standard deviation** measures it: square each outcome's difference from the expected value, weight the squares by their probabilities, add them, and take the square root.

$$
\sigma = \sqrt{\sum \text{Probability}_i \times (\text{NPV}_i - E(\text{NPV}))^2}
$$

A larger standard deviation means a wider range of likely results. But a large project naturally has larger swings in dollars than a small one, so to compare the risk of projects of different sizes, divide the standard deviation by the expected value. The result, the **coefficient of variation** (CV), is the risk carried for each dollar of expected NPV, and the project with the lower CV offers less risk per dollar.

$$
CV = \frac{\sigma}{E(\text{NPV})}
$$

**Example (Bear Co.):** Automation's three NPVs differ from the expected \$95,136 by -\$240,242 in the worst case, \$15,637 in the base case, and \$208,967 in the best case. Squaring those differences, weighting them 25%, 50%, and 25%, adding, and taking the square root gives a standard deviation of about \$159,600, so the CV is \$159,600 ÷ \$95,136 = 1.68. A smaller project with an expected NPV of \$40,000 and a standard deviation of \$50,000 swings less in dollars, and it also carries less risk per dollar, with a CV of 1.25.

<MultipleChoice id="q-nc4vs4">

Grizzly Inc. estimates the NPV of a new store at -\$200,000 (25% probability), \$100,000 (50%), or \$200,000 (25%), for an expected NPV of \$50,000. Grizzly's required return is 12%. What is the standard deviation of the store's NPV?

- \$125,000
  > This weights the differences from the expected NPV without squaring them: 0.25 × \$250,000 + 0.50 × \$50,000 + 0.25 × \$150,000. The standard deviation squares the differences first and takes the square root at the end.
- [o] \$150,000
  > The squared differences from \$50,000, weighted by probability, add up to 22,500 in thousands of dollars squared, and the square root of 22,500 is 150, or \$150,000.
- \$158,114
  > This squares the NPVs themselves rather than their differences from the expected NPV of \$50,000. The standard deviation measures spread around the expected value.
- \$169,967
  > This gives the three outcomes equal weight, as a simple average would. The base case is twice as likely as either of the others, so the weights must be the probabilities.

The differences from the expected NPV of \$50,000 are -\$250,000, \$50,000, and \$150,000. Working in thousands of dollars, the weighted squares are 0.25 × 62,500 + 0.50 × 2,500 + 0.25 × 22,500 = 15,625 + 1,250 + 5,625 = 22,500, and the square root is 150, so the standard deviation is \$150,000. The required return is already reflected in the NPVs and is not needed. With a CV of \$150,000 ÷ \$50,000 = 3.0, the store is risky for the value it is expected to add.

</MultipleChoice>

<MultipleChoice id="q-35328w">

Panda Industries is choosing between two projects. The North project has an expected NPV of \$200,000 and a standard deviation of \$160,000. The South project has an expected NPV of \$80,000 and a standard deviation of \$96,000. Which project carries less risk for each dollar of expected NPV, and what is that project's coefficient of variation, respectively?

- [o] North; 0.80
  > North's CV is \$160,000 ÷ \$200,000 = 0.80, lower than South's \$96,000 ÷ \$80,000 = 1.20, so it carries less risk per dollar even though it swings more in dollars.
- North; 1.25
  > This divides the expected NPV by the standard deviation, \$200,000 ÷ \$160,000. The CV divides the standard deviation by the expected NPV.
- South; 0.83
  > This inverts the ratio for both projects, expected NPV over standard deviation, and then picks the lower. Inverted, the lower number marks the riskier project.
- South; 1.20
  > South has the smaller standard deviation, but it is also a much smaller project. Its CV of 1.20 is higher than North's 0.80, so it carries more risk per dollar.

The coefficient of variation is the standard deviation divided by the expected value. North's is \$160,000 ÷ \$200,000 = 0.80 and South's is \$96,000 ÷ \$80,000 = 1.20. South's standard deviation is smaller in dollars only because the project is smaller. Per dollar of expected NPV, North is the less risky project, and it also has the higher expected NPV.

</MultipleChoice>

#### Decision Trees and the Value of Information {/* #decision-trees-and-the-value-of-information */}

A **decision tree** lays out a choice in the order it unfolds: a decision, then the uncertain outcomes that can follow it, each with a probability and a payoff. To solve it, work backward from the payoffs. At each uncertain point, take the expected value of the outcomes; at each decision, choose the branch with the highest expected value.

Trees make it easy to put a price on information. Information is valuable when it could change the decision. The **expected value of perfect information** (EVPI) is the expected value of deciding after learning the outcome, less the expected value of deciding now. It is the most the company should pay for a perfectly reliable forecast, and because real forecasts are imperfect, it is a ceiling on what any forecast is worth.

**Example (Bear Co.):** Bear is deciding whether to launch a new cooler line. There is a 40% chance the line succeeds, with an NPV of \$500,000, and a 60% chance it fails, with an NPV of -\$200,000. Launching has an expected NPV of 0.40 × \$500,000 + 0.60 × (-\$200,000) = \$80,000, better than the \$0 of not launching, so Bear would launch. A market test that revealed the outcome for certain would let Bear launch only if the line will succeed, for an expected NPV of 0.40 × \$500,000 = \$200,000. The EVPI is \$200,000 - \$80,000 = \$120,000, which equals the expected loss the test lets Bear avoid, 0.60 × \$200,000. If such a test costs \$30,000, buying it leaves Bear with an expected NPV of \$170,000, well above the \$80,000 of launching blind.

<MultipleChoice id="q-8pyf5w">

Kodiak Partners is deciding whether to launch a new product. It estimates a 30% chance of an NPV of \$600,000 and a 70% chance of an NPV of -\$150,000. For \$40,000, Kodiak can run a market test that will tell it for certain which outcome will occur, and it would then launch only if the test shows success. What is Kodiak's expected NPV if it buys the test?

- \$35,000
  > This subtracts the test's cost from the expected NPV of launching without it. The test changes the decision: Kodiak would not launch when it shows failure, which avoids the expected loss.
- \$75,000
  > This is the expected NPV of launching without the test, 0.30 × \$600,000 - 0.70 × \$150,000. With the test, Kodiak avoids launching a product that will fail.
- [o] \$140,000
  > With the test, Kodiak launches only on success, for an expected NPV of 0.30 × \$600,000 = \$180,000, and pays \$40,000 for the test.
- \$180,000
  > This is the expected NPV of deciding with perfect information, but it leaves out the \$40,000 Kodiak pays for the test.

Without the test, launching has an expected NPV of 0.30 × \$600,000 + 0.70 × (-\$150,000) = \$180,000 - \$105,000 = \$75,000. With the test, Kodiak launches only when the product will succeed, so the expected NPV is 0.30 × \$600,000 + 0.70 × \$0 = \$180,000, less the \$40,000 test, or \$140,000. The test is worth buying: the information is worth \$105,000, the expected loss it avoids, and costs only \$40,000.

</MultipleChoice>

<MultipleChoice id="q-r44zj8">

Grizzly Inc. is deciding whether to build a plant. It estimates a 40% chance that demand will be strong, giving the plant an NPV of \$800,000, and a 60% chance that demand will be weak, giving an NPV of -\$300,000. A consulting firm offers a study that would tell Grizzly for certain which level of demand will occur before it decides. What is the most Grizzly should pay for the study?

- \$120,000
  > This weights the \$300,000 loss avoided by the 40% probability of strong demand. The study avoids the loss only when demand is weak, which has a 60% probability.
- \$140,000
  > This is the expected NPV of building without the study. The study is worth the improvement it makes to that expected value.
- [o] \$180,000
  > Deciding with the study is worth 0.40 × \$800,000 = \$320,000, against \$140,000 for building now, so perfect information is worth \$180,000.
- \$300,000
  > This is the loss the study avoids if demand is weak, but weak demand has only a 60% probability. The study's value is the expected loss avoided.

Without the study, building has an expected NPV of 0.40 × \$800,000 + 0.60 × (-\$300,000) = \$320,000 - \$180,000 = \$140,000, so Grizzly would build. With perfect information, it builds only when demand will be strong: 0.40 × \$800,000 = \$320,000. The expected value of perfect information is \$320,000 - \$140,000 = \$180,000, the same as the expected loss avoided, 0.60 × \$300,000. Grizzly should pay no more than \$180,000.

</MultipleChoice>

### Sensitivity Analysis Versus Scenario Analysis {/* #sensitivity-analysis-versus-scenario-analysis */}

| Feature | Sensitivity analysis | Scenario (what-if) analysis |
|---|---|---|
| What changes | One assumption at a time | Several assumptions together |
| Question answered | Which assumption matters most, and where does the decision flip? | What happens if a coherent set of conditions occurs? |
| Typical output | Sensitivity table, tornado ranking, flip values | Base, best, and worst cases; expected value |
| Weakness | Ignores assumptions that move together | Covers only the few stories chosen |

The two work best together. Sensitivity analysis tells Bear Co. that volume drives the decision, and the scenarios show what volume looks like alongside everything that moves with it in a recession.

<MultipleChoice id="q-dc6bd7">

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

### Monte Carlo Simulation {/* #monte-carlo-simulation */}

Three scenarios are a coarse picture of risk. **Monte Carlo simulation** fills in the picture. Instead of one estimate or three cases, the analyst gives each uncertain input a probability distribution: volume might center on 10,000 coolers with most outcomes between 8,000 and 12,000, and the labor saving might fall anywhere from \$27 to \$33 a cooler. The analyst also specifies which inputs move together, such as volume and mix in a recession. A computer then draws a value for every input, computes the NPV, and repeats the process thousands of times. The output is a distribution of NPVs, from which the analyst can read the average, the spread, and the probability of any result, such as a negative NPV.

Suppose Bear Co. runs 10,000 trials and 1,700 of them produce a negative NPV. The estimated probability that automation fails to earn its 10% return is about 17%. The three scenarios gave only a rough version of that answer: one case in four, the worst case, was negative, but the scenarios say nothing about the many outcomes between the cases.

Simulation does not remove judgment. The distributions and the links between inputs are estimates, so a model built on poor inputs produces a precise-looking but unreliable answer. And like an expected value, the result informs the decision rather than making it: management still has to decide whether a 17% chance of losing value is acceptable.

<MultipleChoice id="q-pyqs25">

Polar Inc.'s analyst has prepared base, best, and worst cases for a project's NPV, each built around a coherent story. The CFO asks the analyst to run a Monte Carlo simulation as well, with a probability distribution for each uncertain input. What will the simulation add to the analysis?

- [o] A distribution of NPVs drawn from thousands of trials
  > The simulation computes the NPV thousands of times with inputs drawn from their distributions, so it shows the whole range of outcomes and the probability of each, such as a negative NPV.
- An NPV that does not depend on management's estimates
  > The distributions and the links between inputs are management's estimates, so the simulation is only as good as they are.
- The NPV when several assumptions change together
  > Polar's scenarios already change several assumptions together. The simulation adds thousands of combinations and their probabilities, not just a few stories.
- A decision that no longer needs management's judgment
  > Like an expected value, a simulation informs the decision. Management still decides whether the chance of a loss is acceptable.

Scenario analysis shows a few coherent stories. Monte Carlo simulation draws each uncertain input from its probability distribution, computes the NPV, and repeats the process thousands of times, producing a distribution of NPVs. From it the analyst can read the average, the spread, and the probability of results such as a negative NPV. Its inputs are still estimates, and the decision is still management's.

</MultipleChoice>

---

## Predictive Analytics {/* #predictive-analytics */}

Predictive analytics uses historical data and statistical or machine-learning models to predict an outcome that is not yet known. It follows **descriptive** analytics (what happened) and **diagnostic** analytics (why), and it comes before **prescriptive** analytics (what to do about it). The two models you will meet most often are **regression**, which predicts a number such as next year's unit sales, and **classification**, which predicts a category such as whether a dealer will leave. Simple regression (intercept, slope, correlation, and $R^2$) is introduced in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md#forecasting-techniques). This section reads a full regression output and uses it to test the assumption the sensitivity analysis flagged: Bear Co.'s volume.

<MultipleChoice id="q-scnj2e">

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

<MultipleChoice id="q-cwjfha">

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

<MultipleChoice id="q-5wrqy5">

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

<MultipleChoice id="q-f2z6mr">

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

<MultipleChoice id="q-q93u7w">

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

<MultipleChoice id="q-6kx8y6">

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

<MultipleChoice id="q-y43mzw">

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

#### Drivers That Move Together: Multicollinearity {/* #drivers-that-move-together-multicollinearity */}

A regression works out each driver's coefficient from the times that driver changes while the others do not. When two drivers almost always rise and fall together, the data give it almost nothing to go on, and it cannot tell their effects apart. This is **multicollinearity**. Bear Co.'s model separates dealers and advertising cleanly because its territories' budgets vary independently of their dealer counts. Had Bear set every territory's budget at a fixed amount per dealer, the two drivers would move in lockstep, and the model could not say how much of a territory's sales came from its dealers and how much from its advertising.

The symptoms are distinctive. R Square is high and the model as a whole fits well, yet the correlated drivers have large standard errors and low t statistics, so neither looks significant on its own. Their coefficients can take signs that make no business sense and can swing sharply when a few observations are added or dropped.

Multicollinearity does not ruin the model for every use. Its predictions remain reasonable as long as the drivers keep moving together as they did in the data. What cannot be trusted is any one coefficient, such as the effect of raising advertising alone. The usual remedies are to drop one of the correlated drivers, to combine them into a single measure, or to gather data in which they move independently.

<MultipleChoice id="q-2dnk32">

Panda Industries regressed the monthly sales of its 36 stores on two drivers: each store's television advertising budget and its online advertising budget. Panda sets each store's online budget at about half of its television budget. The model's R Square is 0.91, but the t statistics of the two advertising coefficients are only 1.1 and 0.9, and the online coefficient is negative. What is the most likely explanation for these results?

- Advertising has no reliable link to Panda's monthly sales
  > A model that explains 91% of the variation in sales with these two drivers shows that advertising, taken together, is strongly linked to sales. What the data cannot do is split the effect between the two budgets.
- Online advertising lowers sales, so Panda should cut it
  > The negative sign is a symptom of the two budgets moving together, not evidence that online advertising hurts sales. With correlated drivers, individual coefficients are unreliable.
- The model is being applied outside the range of its data
  > Nothing in the facts involves predicting beyond the data. Extrapolation affects predictions, not the t statistics of a model fitted to the data.
- [o] The two advertising budgets move too closely together
  > Because the online budget is set at about half the television budget, the model cannot separate their effects. That produces a high R Square with low t statistics and an odd sign.

A high R Square with low t statistics and a coefficient whose sign makes no sense is the classic sign of multicollinearity. Panda's two budgets rise and fall together, so the regression cannot tell how much of the sales each one explains. The model may still predict well as long as Panda keeps setting the budgets the same way, but it cannot say what would happen if Panda changed one budget alone. Dropping one driver or combining the two into a total advertising budget would fix it.

</MultipleChoice>

### Classification Models {/* #classification-models */}

A classification model predicts a category. Bear Co.'s sales team uses one to score each dealer's risk of dropping the line, since lost dealers mean lost volume. Tested against what actually happened to its 300 dealers in 2026, the model's results were:

| Prediction | Actually left | Actually stayed | Total |
|---|---:|---:|---:|
| Flagged as at risk | 27 | 18 | 45 |
| Not flagged | 9 | 246 | 255 |
| **Total** | **36** | **264** | **300** |

**Accuracy**, the share of all predictions that were right, is (27 + 246) ÷ 300 = 91%. **Precision**, the share of flagged dealers that actually left, is 27 ÷ 45 = 60%. **Recall**, the share of departing dealers that the model caught, is 27 ÷ 36 = 75%. Accuracy alone flatters the model: because most dealers stay, a rule that predicts nobody will ever leave is right 264 ÷ 300 = 88% of the time and catches no one. Precision and recall show what the model is worth. If the sales team visits the 45 flagged dealers, 60% of the visits go to dealers who really are at risk, and the visits reach three of every four dealers who would otherwise leave.

<MultipleChoice id="q-shkgrs">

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

<MultipleChoice id="q-q7k3jq">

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

#### Choosing a Cutoff: The Cost of Each Error {/* #choosing-a-cutoff-the-cost-of-each-error */}

A classification model usually produces a score, such as each dealer's estimated chance of leaving, and the user chooses the cutoff above which a case is flagged. Lowering the cutoff flags more cases. Every case flagged before is still flagged, so recall can only rise, but the added flags are cases the model is less sure of, so precision usually falls. Raising the cutoff does the reverse. No cutoff is right in general: the best one depends on what each kind of error costs.

The model can be wrong in two ways. A **false positive** flags a case that turns out fine, such as a visit to a dealer who would have stayed. A **false negative** misses a real case, such as a dealer who leaves without a visit. Compare cutoffs by their total cost:

$$
\text{Total Cost} = \text{Cases Flagged} \times \text{Cost of Acting on a Flag} + \text{False Negatives} \times \text{Cost of a Miss}
$$

**Example (Bear Co.):** Suppose a sales visit costs \$1,000 and keeps a dealer who would otherwise leave, and each lost dealer costs Bear \$20,000 of contribution margin. At the current cutoff, the model flags 45 dealers and misses 9 who leave, for a total cost of 45 × \$1,000 + 9 × \$20,000 = \$225,000. At a lower cutoff, it flags 70 dealers and catches 33 of the 36 who would leave, missing only 3, for a total cost of 70 × \$1,000 + 3 × \$20,000 = \$130,000. Precision falls from 60% to 47% (33 ÷ 70), but recall rises from 75% to 92% (33 ÷ 36): the 25 extra visits cost \$25,000 and save 6 dealers worth \$120,000. When a miss costs far more than a false alarm, a lower cutoff pays.

<MultipleChoice id="q-gj252z">

Sun Bear Co. uses a classification model to flag customers likely to pay late, so that its staff can call them before their invoices are due. To reach more of the late payers, Sun Bear lowers the score at which the model flags a customer. Compared with the old cutoff, what will most likely happen to the model's precision and recall, respectively?

- [o] Decrease; increase
  > Every customer flagged before is still flagged, so the model catches at least as many late payers, and recall rises. The added flags are customers the model is less sure of, so a larger share of all flags are false alarms.
- Increase; decrease
  > This is the effect of raising the cutoff, which flags fewer customers, each more likely to pay late. Lowering it flags more.
- Increase; increase
  > Recall rises, but the added flags go to customers with lower scores, more of whom will pay on time, so precision usually falls rather than rises.
- Decrease; decrease
  > Recall cannot fall when the cutoff is lowered. The model still flags every customer it flagged before, so it catches at least as many late payers.

Lowering the cutoff flags more customers. Recall, the share of actual late payers the model catches, rises because the model now flags every customer it flagged before plus more. Precision, the share of flagged customers who actually pay late, usually falls, because the added customers have lower scores and more of them will pay on time. Whether the trade is worth making depends on what a call costs and what a late payment costs.

</MultipleChoice>

<MultipleChoice id="q-vuwdmg">

Polar Inc. tested two fraud-detection models on last year's 2,000 vendor invoices, 40 of which were fraudulent. Model A flagged 60 invoices, 30 of which were fraudulent. Model B flagged 140 invoices, 38 of which were fraudulent. Investigating a flagged invoice costs \$250 and stops any fraud it finds, while each fraudulent invoice that is not flagged costs Polar \$4,000. Model A has the higher accuracy. If last year's results are typical, what is the total yearly cost of investigations and missed fraud under the model Polar should choose?

- \$33,500
  > This charges the \$250 only for the 102 false alarms under Model B. Every flagged invoice must be investigated, including the 38 that prove fraudulent.
- \$35,000
  > This is the cost of investigating Model B's 140 flags, but it leaves out the 2 frauds Model B misses, which cost \$8,000.
- [o] \$43,000
  > Model B costs 140 × \$250 + 2 × \$4,000 = \$43,000, less than Model A's 60 × \$250 + 10 × \$4,000 = \$55,000, so Polar should choose Model B.
- \$55,000
  > This is the cost of Model A, the more accurate model. Model A misses 10 frauds at \$4,000 each, so its total cost is higher despite its fewer flags.

Total cost is the number of flags times the cost of investigating each, plus the number of missed frauds times the cost of each. Model A: 60 × \$250 + (40 - 30) × \$4,000 = \$15,000 + \$40,000 = \$55,000. Model B: 140 × \$250 + (40 - 38) × \$4,000 = \$35,000 + \$8,000 = \$43,000. Model A is more accurate (98.0% against 94.8%) and more precise (50% against 27%), but a missed fraud costs 16 times as much as an investigation, so Model B's higher recall makes it cheaper.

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

<MultipleChoice id="q-j77aaf">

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

1. {/* #q-4mqjtm */} **Grizzly Inc.** sells two products in a fixed ratio of 3 Trail units to 1 Summit unit. Trail sells for \$50 with a variable cost of \$30, and Summit sells for \$100 with a variable cost of \$55. Fixed costs are \$315,000, and the tax rate is 25%. (a) Compute breakeven in units of each product and in sales dollars. (b) How many units of each must Grizzly sell to earn net income of \$126,000? (c) If the mix became 1 to 1, would breakeven in total units rise or fall?

2. {/* #q-veaesh */} **Sun Bear Co.** reports contribution margin of \$800,000 and operating income of \$200,000. What is its DOL, what operating income should it expect if sales rise 5%, and what is its margin of safety percentage?

3. {/* #q-ju54sz */} **Panda Industries** is evaluating a \$190,000 machine that would produce after-tax cash flows of \$50,000 a year for six years. Its required return is 8%, and the six-year annuity factor is 4.6229. Compute the NPV and the annual cash flow at which the decision flips.

4. {/* #q-cdsqyk */} **Kodiak Partners** estimates the NPV of a new product line at -\$80,000 in a worst case (30% probability), \$60,000 in a base case (50%), and \$150,000 in a best case (20%). Compute the expected NPV. What else should management consider, and what would a sensitivity analysis add?

5. {/* #q-rzatx6 */} Using Bear Co.'s regression output: (a) Predict sales for a territory with 8 dealers, \$10,000 of advertising, and a rep with 10 years' experience. (b) Should rep experience stay in the model? (c) A manager wants to use the model for a new territory with 25 dealers. How do you respond?

6. {/* #q-5hatfk */} **Polar Inc.** uses a model to flag customers likely to default. Of 400 customers, the model flagged 50. Twenty of the flagged customers defaulted, and 10 customers who were not flagged also defaulted. Compute accuracy, precision, and recall, and compare the model's accuracy with a rule that predicts no one will default.

7. {/* #q-mrtzeg */} **Cub Entertainment** is considering a customer portal with an NPV of -\$37,908 over five years at 10% (annuity factor 3.7908). Management believes the portal will improve customer satisfaction in ways it cannot price. How large must the annual after-tax value of those benefits be to justify the portal?

8. {/* #q-fqwemg */} **Moon Bear Outdoors** can make a product on a manual line (fixed costs of \$200,000 a year and variable cost of \$30 a unit) or an automated line (fixed costs of \$320,000 and variable cost of \$22). The price is \$50. At what volume do the two lines earn the same operating income? Which line should it choose if it expects to sell 18,000 units, and what is each line's DOL at that volume?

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

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-swqamg">

Grizzly Inc. is considering a \$320,000 robotic welder with a four-year life and no salvage value, which it would depreciate straight-line. The welder would cut labor costs by \$140,000 a year and add \$30,000 a year of maintenance. Grizzly's accounting system would also allocate \$25,000 a year of existing plant overhead to the welder. Grizzly's income tax rate is 25%. What is the welder's payback period?

- 1.97 years
  > This adds back the full \$80,000 of depreciation to the after-tax savings. Depreciation is not a cash flow; it adds only the \$20,000 of tax it saves.
- 2.91 years
  > This ignores income taxes, using the \$110,000 of pre-tax net savings. The savings are taxed, and depreciation saves tax, so the annual cash flow is \$102,500.
- [o] 3.12 years
  > The annual cash flow is (\$140,000 - \$30,000) × 75% + \$80,000 × 25% = \$82,500 + \$20,000 = \$102,500, and \$320,000 ÷ \$102,500 = 3.12 years.
- 3.82 years
  > This charges the \$25,000 of allocated overhead against the welder. That overhead exists whether or not Grizzly buys the welder, so it is not an incremental cost.

Only incremental cash flows count. The labor savings and the added maintenance change with the decision; the allocated overhead does not. Depreciation is \$320,000 ÷ 4 = \$80,000 a year and enters only through the \$20,000 of tax it saves. The annual cash flow is \$82,500 + \$20,000 = \$102,500, so payback is \$320,000 ÷ \$102,500 = 3.12 years.

</MultipleChoice>

<MultipleChoice id="q-7hdyvw">

Panda Industries is evaluating a \$250,000 warehouse system that would produce after-tax benefits of \$60,000 in Year 1, \$110,000 in Year 2, and \$130,000 in Year 3, received at the end of each year, with nothing after that. Last year Panda spent \$12,000 on a feasibility study. Its required return is 10%. Present value factors at 10% are:

| Factor | 1 period | 2 periods | 3 periods |
|---|---:|---:|---:|
| Present value of \$1 | 0.909091 | 0.826446 | 0.751315 |
| Present value of an ordinary annuity of \$1 | 0.909091 | 1.735537 | 2.486852 |

What is the net present value of the system?

- [o] (\$6,875)
  > Each year's benefit is discounted with its own factor: \$54,545 + \$90,909 + \$97,671 = \$243,125, which is \$6,875 less than the \$250,000 cost.
- (\$1,315)
  > This discounts the average benefit of \$100,000 with the three-year annuity factor. The benefits are uneven, and the largest arrive last, so each year must be discounted separately.
- \$50,000
  > This adds the benefits without discounting them, \$300,000 - \$250,000. The \$250,000 is spent today, and the benefits arrive over three years.
- \$243,125
  > This is the present value of the benefits. The NPV subtracts the \$250,000 cost.

The present value of the benefits is \$60,000 × 0.909091 + \$110,000 × 0.826446 + \$130,000 × 0.751315 = \$54,545 + \$90,909 + \$97,671 = \$243,125. The NPV is \$243,125 - \$250,000 = (\$6,875), so the system does not earn Panda's 10% return; its benefit-cost ratio is just under 1 (0.97). The feasibility study is sunk and stays out.

</MultipleChoice>

<MultipleChoice id="q-g5qg67">

Sun Bear Co. sells two backpacks in a constant mix of three Trail packs for every Summit pack. The Trail sells for \$100 and has a variable cost of \$70. The Summit sells for \$200 and has a variable cost of \$80. Fixed costs are \$840,000 a year. Sun Bear's budget calls for 15,000 Trail packs and 5,000 Summit packs. What is Sun Bear's budgeted margin of safety in sales dollars?

- [o] \$500,000
  > Budgeted sales are \$2,500,000 and contribution margin \$1,050,000, a 42% ratio, so breakeven sales are \$840,000 ÷ 42% = \$2,000,000 and the margin of safety is \$500,000.
- \$633,333
  > This uses the simple average of the two contribution margin ratios, (30% + 60%) ÷ 2 = 45%. The ratio must be weighted by the sales mix: the Trail is 60% of sales revenue.
- \$1,100,000
  > This uses the simple average contribution margin per pack, (\$30 + \$120) ÷ 2 = \$75. The mix has three Trail packs for each Summit, so the weighted margin is \$52.50 a pack.
- \$2,000,000
  > This is breakeven sales. The margin of safety is how far budgeted sales of \$2,500,000 exceed that amount.

Budgeted sales are 15,000 × \$100 + 5,000 × \$200 = \$2,500,000, and contribution margin is 15,000 × \$30 + 5,000 × \$120 = \$1,050,000, a weighted ratio of 42%. Breakeven sales are \$840,000 ÷ 42% = \$2,000,000 (4,000 bundles of three Trail packs and one Summit). The margin of safety is \$2,500,000 - \$2,000,000 = \$500,000, or 20% of budgeted sales.

</MultipleChoice>

<MultipleChoice id="q-mkk54v">

Polar Inc.'s budget shows sales of \$2,000,000 and breakeven sales of \$1,600,000. Its contribution margin ratio is 35%. If actual sales fall 8% short of the budget, with prices, cost structure, and sales mix unchanged, by what percentage will operating income fall below the budgeted amount?

- 1.6%
  > This multiplies the 8% drop by the 20% margin of safety. The degree of operating leverage is the reciprocal of the margin of safety percentage, 1 ÷ 20% = 5.0, so the drop is multiplied by 5.
- 8.0%
  > This assumes operating income moves in proportion to sales. Fixed costs make it move by more: a 20% margin of safety means a DOL of 5.0.
- 10.0%
  > This divides the 8% drop by the 80% share of budgeted sales needed to break even. The DOL is 1 divided by the margin of safety percentage, 20%, not by 80%.
- [o] 40.0%
  > The margin of safety is \$400,000 ÷ \$2,000,000 = 20%, so DOL is 1 ÷ 20% = 5.0, and an 8% drop in sales cuts operating income by 5.0 × 8% = 40%.

The margin of safety is \$2,000,000 - \$1,600,000 = \$400,000, or 20% of budgeted sales, so the degree of operating leverage is 1 ÷ 20% = 5.0. An 8% shortfall cuts operating income by 5.0 × 8% = 40%. To check: budgeted operating income is \$400,000 × 35% = \$140,000; at sales of \$1,840,000 it is \$240,000 × 35% = \$84,000, which is \$56,000, or 40%, lower.

</MultipleChoice>

<MultipleChoice id="q-74xjda">

Grizzly Inc. can make a new product on a manual line, with fixed costs of \$150,000 a year and a variable cost of \$36 a unit, or on an automated line, with fixed costs of \$330,000 a year and a variable cost of \$24 a unit. The product sells for \$60, and Grizzly expects to sell 12,000 units a year. At the expected volume, which line would earn more operating income, and which would have the higher degree of operating leverage, respectively?

- Automated; automated
  > The automated line does have the higher DOL, but 12,000 units is below the 15,000-unit indifference point, where the line with lower fixed costs earns more: \$138,000 against \$102,000.
- Automated; manual
  > This reverses both parts. Below the indifference point the manual line earns more, and the automated line's higher fixed costs give it the higher DOL.
- [o] Manual; automated
  > At 12,000 units, the manual line earns \$288,000 - \$150,000 = \$138,000 with a DOL of 2.09, and the automated line \$432,000 - \$330,000 = \$102,000 with a DOL of 4.24.
- Manual; manual
  > The manual line earns more, but its DOL is only 2.09. The automated line's higher fixed costs give it a DOL of 4.24.

The lines earn the same operating income at (\$330,000 - \$150,000) ÷ (\$36 - \$24) = 15,000 units. Below that volume the manual line, with lower fixed costs, earns more: \$138,000 against \$102,000 at 12,000 units. The automated line still has the higher operating leverage, \$432,000 ÷ \$102,000 = 4.24 against \$288,000 ÷ \$138,000 = 2.09, so its income would swing harder if volume moved.

</MultipleChoice>

<MultipleChoice id="q-xtgd4x">

Moon Bear Outdoors computed the breakeven point for its tents with the standard cost-volume-profit formula. A cost study then found that its setup and inspection costs rise with the number of production batches and the number of tent styles it makes, not with the number of tents. Which cost-volume-profit assumption does the study call into question?

- The sales mix of the products stays constant
  > Nothing in the study concerns the mix of tents sold. It concerns what causes setup and inspection costs to rise.
- Units produced during the period equal units sold
  > The study says nothing about building or drawing down inventory. It concerns what drives the costs.
- The selling price is the same at every volume
  > The study is about costs, not prices. Nothing suggests that Moon Bear must cut prices to sell more tents.
- [o] Volume is the only driver of costs
  > Setup and inspection costs that follow batches and styles are driven by something other than units, so a formula that treats every cost as fixed or variable with volume misstates them.

Cost-volume-profit analysis assumes that costs split cleanly into fixed and variable and that volume is the only cost driver. Moon Bear's setup and inspection costs depend on how many batches and styles it runs, so a change in the number of tents does not move them as the formula assumes. When a fact pattern breaks an assumption, recompute rather than adjust the old answer.

</MultipleChoice>

<MultipleChoice id="q-hqs2dt">

Kodiak Partners' budget shows sales of \$2,000,000, variable costs of \$1,200,000, and fixed costs of \$600,000. Its analyst tests the budget one assumption at a time. Holding everything else at budget, by what percentage would operating income fall if the selling price were 10% lower, and by what percentage would it fall if unit volume were 10% lower, respectively?

- 10%; 10%
  > This assumes operating income moves in proportion to the change. Fixed costs magnify both changes, and a price cut does not reduce variable costs at all.
- 40%; 40%
  > This treats the price cut like a volume drop, as if variable costs fell with revenue. A lower price leaves variable cost per unit unchanged, so all \$200,000 of lost revenue comes out of operating income.
- 100%; 10%
  > The price effect is right, but a 10% drop in volume cuts contribution margin by \$80,000, which is 40% of operating income, not 10%.
- [o] 100%; 40%
  > A 10% lower price cuts revenue by \$200,000 with no change in variable costs, wiping out all \$200,000 of operating income. A 10% lower volume cuts contribution margin by \$80,000, or 40%.

Budgeted operating income is \$2,000,000 - \$1,200,000 - \$600,000 = \$200,000. A 10% price cut lowers revenue by \$200,000 but leaves variable costs where they are, so operating income falls to \$0, a 100% drop. A 10% volume drop lowers revenue by \$200,000 and variable costs by \$120,000, cutting contribution margin by \$80,000, so operating income falls 40%, to \$120,000. Price is the more sensitive assumption, because a price change goes straight to the bottom line.

</MultipleChoice>

<MultipleChoice id="q-vuzkfk">

Panda Industries sells two lamps. The Basic has a contribution margin of \$20 a lamp and the Deluxe \$60. Panda's base case is 10,000 lamps in a 50/50 mix, with fixed costs of \$250,000, for operating income of \$150,000. Its worst-case scenario for a recession has total unit sales falling 20% and the mix shifting to 75% Basic and 25% Deluxe, with prices, variable cost per lamp, and fixed costs unchanged. What is Panda's operating income in the worst case?

- [o] (\$10,000)
  > At the new mix, the weighted contribution margin is 75% × \$20 + 25% × \$60 = \$30 a lamp, and 8,000 × \$30 - \$250,000 = (\$10,000).
- \$50,000
  > This shifts the mix but leaves volume at 10,000 lamps. The scenario changes both together: 10,000 × \$30 - \$250,000.
- \$70,000
  > This cuts volume to 8,000 but keeps the 50/50 mix and its \$40 weighted margin. The scenario also shifts the mix toward the lower-margin Basic.
- \$120,000
  > This cuts operating income by the same 20% as volume. Fixed costs do not fall with volume, and the mix shift lowers the margin on every lamp, so income falls much further.

A scenario changes several assumptions together. Fewer lamps and a mix weighted toward the Basic both lower contribution margin: 8,000 lamps at a weighted \$30 gives \$240,000, which does not cover the \$250,000 of fixed costs. Operating income falls from \$150,000 to a loss of \$10,000. Changing either assumption alone would still show a profit, which is why scenario analysis matters when assumptions move together.

</MultipleChoice>

<MultipleChoice id="q-enb6dr">

Cub Entertainment's ticket sales for the third quarter fell 12% below the same quarter last year. An analyst breaks the decline down by venue, event type, and sales channel, and finds that most of it came from one venue that was closed for repairs. Which type of analytics has the analyst performed?

- Descriptive analytics
  > Descriptive analytics reports what happened, such as the 12% decline itself. The analyst went further and found its cause.
- Predictive analytics
  > Predictive analytics forecasts what will happen. The analyst explained a decline that has already happened.
- Prescriptive analytics
  > Prescriptive analytics recommends what to do. The analyst has explained the decline but has not recommended an action.
- [o] Diagnostic analytics
  > Diagnostic analytics asks why something happened. Breaking the decline down to find its cause, the closed venue, is diagnostic work.

Analytics runs from descriptive (what happened) to diagnostic (why it happened), predictive (what will happen), and prescriptive (what to do about it). The 12% decline is a descriptive fact. Tracing it to the closed venue explains why it happened, so the analysis is diagnostic.

</MultipleChoice>

<MultipleChoice id="q-msegj4">

Moon Bear Outdoors regressed the annual unit sales of its 40 sales territories, which have 5 to 18 dealers and \$10,000 to \$50,000 of advertising each, on two drivers:

Units = 150 + 30 × Dealers + 4 × Advertising (in thousands of dollars)

Both drivers are statistically significant, R Square is 0.85, and the standard error of the estimate is 25 units. Which statement best describes the intercept of 150?

- [o] It predicts sales for a territory unlike any in the data
  > The intercept is the prediction for a territory with no dealers and no advertising. Every territory in the data has at least 5 dealers, so it has no business meaning on its own.
- Every territory sells 150 units before dealers or advertising
  > This reads the intercept as a base level of sales every territory earns. No territory in the data has zero dealers or zero advertising, so the data cannot say what such a territory would sell.
- It is the typical size of the model's prediction misses
  > That is the standard error of the estimate, 25 units. The intercept is part of the prediction itself.
- It shows 150 units of sales that the drivers cannot explain
  > The share of sales the model leaves unexplained is 1 - R Square, 15%. The intercept is part of the prediction, not a measure of what the model misses.

The intercept is the predicted value when every driver is zero: a territory with no dealers and no advertising. The territories in the data have 5 to 18 dealers, so that prediction lies far outside the range of the data and has no business meaning on its own. It matters only as part of the equation. A territory with 10 dealers and \$30,000 of advertising, for example, is predicted to sell 150 + 300 + 120 = 570 units, give or take about 50.

</MultipleChoice>

<MultipleChoice id="q-98ehmx">

Polar Inc. is considering a \$400,000 machine with a five-year life and no salvage value, depreciated straight-line, that would save \$16 of direct labor on every unit Polar sells. Polar's analyst regressed last year's unit sales of its territories on two drivers: Units = 60 + 25 × Dealers + 4 × Advertising (in thousands of dollars). Both drivers are significant. Last year the territories sold 8,000 units in total. Next year Polar plans to add 20 dealers and \$50,000 of advertising, spread so that every territory stays within the range of the data, with nothing else changing. The sales team forecasts 10,000 units. Polar's income tax rate is 25%, its required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. Using the regression forecast for each of the five years, what is the machine's NPV?

- (\$4,242)
  > This discounts only the after-tax labor savings of \$104,400 a year and leaves out the \$20,000 of tax saved each year by depreciation.
- [o] \$71,574
  > The model forecasts 8,000 + 25 × 20 + 4 × 50 = 8,700 units, so the annual cash flow is 8,700 × \$16 × 75% + \$80,000 × 25% = \$124,400, worth \$471,574 today.
- \$130,710
  > This uses the sales team's forecast of 10,000 units. The question asks for the NPV at the regression forecast of 8,700 units.
- \$299,021
  > This adds the full \$80,000 of depreciation to the after-tax savings. Depreciation is not a cash flow; only the \$20,000 of tax it saves is.

A regression with an intercept reproduces the total of the data it was fitted on, so next year's forecast is last year's 8,000 units plus the effect of the changes: 25 × 20 dealers + 4 × 50 = 700 units, for 8,700. The annual after-tax cash flow is 8,700 × \$16 × 75% = \$104,400 of savings plus \$20,000 of depreciation tax savings, or \$124,400. NPV = \$124,400 × 3.790787 - \$400,000 = \$71,574. At the sales team's 10,000 units, the NPV would be \$130,710, so the forecast matters.

</MultipleChoice>

<MultipleChoice id="q-b3xsv6">

Cub Entertainment receives about 1,000 refund requests a month, and about 25 of them are fraudulent, averaging \$400 each. A classification model would flag 30 requests a month for review, 20 of them fraudulent, for an accuracy of 98.5%. Reviewing a flagged request costs \$50 and stops any fraud it finds, and running the model costs \$3,000 a month. Today Cub pays every refund without review. What is the model's net monthly benefit?

- \$1,500
  > This also subtracts the \$2,000 of fraud the model misses. Cub loses that fraud with or without the model, so it is not a cost of using it.
- [o] \$3,500
  > The model stops 20 × \$400 = \$8,000 of fraud a month. Reviews cost 30 × \$50 = \$1,500 and the model \$3,000, so the net benefit is \$3,500.
- \$5,000
  > This subtracts the model's \$3,000 cost but leaves out the \$1,500 of reviews. Every flagged request must be reviewed, including the 10 false alarms.
- \$6,500
  > This subtracts the cost of the reviews but leaves out the \$3,000 a month it costs to run the model.

Only the costs and benefits that change with the decision count. Without the model, Cub loses 25 × \$400 = \$10,000 a month to fraud. With it, Cub loses only the 5 frauds the model misses, \$2,000, but pays \$1,500 for reviews and \$3,000 to run the model, \$6,500 in all. The net benefit is \$10,000 - \$6,500 = \$3,500 a month, the same as the \$8,000 of fraud stopped less the \$4,500 of added costs.

</MultipleChoice>

<MultipleChoice id="q-ry8ybq">

Kodiak Partners is considering a \$500,000 machine with a five-year life and no salvage value, depreciated straight-line. The machine would save \$40 of direct labor per unit. It needs a service contract, which the vendor will price at either \$80,000 a year or \$8 per unit; Kodiak plans to take the per-unit price. Kodiak budgets 7,000 units a year, its income tax rate is 25%, and it requires a 10% return. The present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. At approximately what annual volume would the machine's NPV be zero?

- 4,122 units
  > This ignores income taxes, dividing the \$131,899 needed each year by the \$32 net saving per unit. The savings are taxed, and depreciation saves \$25,000 of tax a year.
- [o] 4,454 units
  > The machine must return \$500,000 ÷ 3.790787 = \$131,899 a year after tax. Depreciation saves \$25,000, so the after-tax savings must be \$106,899, or \$32 × 75% = \$24 a unit, and \$106,899 ÷ \$24 = 4,454.
- 5,496 units
  > This leaves out the \$25,000 a year of tax saved by depreciation (\$100,000 × 25%), so it asks the after-tax savings to cover all \$131,899.
- 5,563 units
  > This uses the fixed price of \$80,000 a year. Kodiak plans to take the per-unit price, which makes the contract a variable cost of \$8 a unit.

The NPV is zero when the annual after-tax cash flow equals \$500,000 ÷ 3.790787 = \$131,899. With the per-unit contract, each unit saves \$40 - \$8 = \$32 before tax:

$$
\$32Q \times 0.75 + \$100{,}000 \times 0.25 = \$131{,}899
\qquad
Q = 4{,}454 \text{ units}
$$

Under the fixed price, the flip point would be 5,563 units. Turning the contract into a variable cost lowers the volume Kodiak needs, so the decision survives a deeper fall in sales below the 7,000-unit budget.

</MultipleChoice>
