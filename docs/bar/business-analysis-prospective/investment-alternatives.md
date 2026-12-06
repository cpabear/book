---
uid: bar-investment-alternatives
---

# Investment Alternatives and Financial Valuation Decision Models

Should the company buy the new machine, replace the old system, make the part or buy it, lease the equipment or own it? Each question is a choice between investment alternatives, and each is answered the same basic way: estimate the cash flows of each choice, adjust for the time value of money, and compare. This process of evaluating long-term investments is called **capital budgeting**.

The BAR section tests whether you can calculate present values and net present value, compare alternatives with several metrics (payback, NPV, internal rate of return, economic value added, and cash flow analysis), and explain how a change in assumptions changes a valuation, including the inputs to the Black-Scholes option pricing model. This chapter reviews the time value of money, works through each decision model, applies them to make-or-buy and lease-or-buy decisions, and ends with a full comparison of two projects.

---

## Time Value of Money Review {/* #time-value-of-money-review */}

A dollar today is worth more than a dollar next year, because today's dollar can be invested to earn a return. Every capital budgeting technique except simple payback and the accounting rate of return builds on that idea.

### Present Value and Future Value {/* #present-value-and-future-value */}

$$
FV = PV \times (1 + r)^n
\qquad
PV = \frac{FV}{(1 + r)^n}
$$

Here $r$ is the discount rate per period and $n$ is the number of periods.

**Example (Bear Co.):** What is \$10,000 received in five years worth today at a 10% discount rate?

$$
PV = \frac{10{,}000}{(1.10)^5} = \frac{10{,}000}{1.6105} = \$6{,}209
$$

<MultipleChoice>

Bear Co. deposits \$300,000 today in an account that earns 8% interest, compounded annually, to help pay for a plant expansion it plans to start in five years. Factors at 8% are:

| Factor | 4 periods | 5 periods |
|---|---:|---:|
| Future value of \$1 | 1.360489 | 1.469328 |
| Present value of \$1 | 0.735030 | 0.680583 |

How much will the account hold at the end of five years?

- \$204,175
  > This multiplies by the present value factor, which discounts a future amount back to today. Growing today's deposit forward uses the future value factor.
- \$408,147
  > This uses the four-period factor. The deposit earns interest for five years.
- \$420,000
  > This adds simple interest of 8% × 5 = 40%. With annual compounding, each year's interest also earns interest in the years that follow.
- [o] \$440,798
  > The future value is \$300,000 × 1.469328 = \$440,798.

The future value is the deposit times $(1.08)^5$: \$300,000 × 1.469328 = \$440,798. The account earns \$140,798 of interest, \$20,798 more than simple interest of \$120,000, because interest compounds. The present value factor answers the opposite question: how much must be deposited today to have a given amount in five years.

</MultipleChoice>

### Annuities {/* #annuities */}

An **ordinary annuity** is a series of equal payments at the **end** of each period. Its present value is:

$$
PV_{\text{annuity}} = PMT \times \frac{1 - (1 + r)^{-n}}{r}
$$

**Example (Bear Co.):** Bear Co. expects to receive \$3,000 a year for four years. At an 8% discount rate:

$$
PV_{\text{annuity}} = 3{,}000 \times \frac{1 - (1.08)^{-4}}{0.08} = 3{,}000 \times 3.3121 = \$9{,}936
$$

An **annuity due** has payments at the **beginning** of each period, so each payment is discounted one period less. To convert, multiply the ordinary annuity PV by $(1 + r)$. Watch for which one a question describes.

<MultipleChoice>

Polar Inc. licenses a patent to another company for five annual payments of \$40,000. The first payment is received today, and the rest at the start of each of the next four years. Polar discounts the payments at 8%. Present value factors for an ordinary annuity of \$1 at 8% are 3.312127 for four periods and 3.992710 for five periods. What is the present value of the license payments?

- \$132,485
  > This values the four later payments with the four-period factor but leaves out the \$40,000 received today, which needs no discounting.
- \$147,878
  > This divides the ordinary annuity value by 1.08. Payments at the start of each period are discounted one period less, so the conversion multiplies by (1 + r).
- \$159,708
  > This treats the payments as an ordinary annuity, received at the end of each year. The first payment comes today, so this is an annuity due.
- [o] \$172,485
  > The ordinary annuity value, \$40,000 × 3.992710 = \$159,708, times 1.08 gives \$172,485.

Payments at the beginning of each period form an annuity due, and each one is discounted one period less than in an ordinary annuity. Convert by multiplying: \$40,000 × 3.992710 × 1.08 = \$172,485. A check gives the same answer: the payment today is worth \$40,000, and the four later payments form a four-year ordinary annuity worth \$40,000 × 3.312127 = \$132,485, for a total of \$172,485.

</MultipleChoice>

---

## Net Present Value (NPV) {/* #net-present-value-npv */}

NPV measures how much value a project creates. Discount every expected cash flow at the required rate of return, then subtract the initial investment.

$$
NPV = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t} - C_0
$$

$CF_t$ is the cash flow in period $t$, $r$ is the required rate of return (often the company's WACC), and $C_0$ is the initial investment. A positive NPV means the project earns more than the required return and should be accepted. A negative NPV means it should be rejected. At zero, the project earns exactly the required return.

**Example (Polar Inc.):** Polar Inc. is considering a \$50,000 equipment purchase that will generate cash flows of \$15,000 a year for five years. The required rate of return is 10%.

$$
NPV = 15{,}000 \times \frac{1 - (1.10)^{-5}}{0.10} - 50{,}000 = 15{,}000 \times 3.7908 - 50{,}000 = 56{,}862 - 50{,}000 = \$6{,}862
$$

The NPV is positive, so Polar Inc. should accept the project.

:::warning[Common Exam Pitfall]

NPV uses **incremental after-tax cash flows**, not accounting income. Depreciation is not a cash flow, but it reduces taxes, so include its tax savings (depreciation × tax rate). Also include changes in working capital and the after-tax salvage value. **Sunk costs** (money already spent) are irrelevant.

:::

<MultipleChoice>

Cub Entertainment is considering a \$120,000 sound system with a five-year life. The system would produce after-tax operating cash flows of \$32,000 a year, including the tax saved by depreciation. At the end of Year 5, Cub expects to sell the system for \$10,000. It will be fully depreciated by then, so the whole \$10,000 will be taxed at Cub's 25% rate. Last year Cub spent \$8,000 on an acoustic study for the project. Cub's required return is 10%, and the factors at 10% for five periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.620921 |
| Present value of an ordinary annuity of \$1 | 3.790787 |

What is the net present value of the sound system?

- (\$2,038)
  > This also subtracts the \$8,000 acoustic study. That cost is sunk: Cub has spent it whether or not it buys the system.
- \$1,305
  > This leaves out the salvage value. The \$7,500 Cub keeps after tax from selling the system is a terminal cash flow worth \$4,657 today.
- [o] \$5,962
  > The annual cash flows are worth \$32,000 × 3.790787 = \$121,305, and the after-tax salvage of \$7,500 is worth \$4,657, for \$125,962 against the \$120,000 cost.
- \$7,514
  > This discounts the full \$10,000 sale price. The system is fully depreciated, so the whole price is a taxable gain, and Cub keeps only \$7,500 after tax.

The after-tax salvage value is \$10,000 × (1 - 25%) = \$7,500, received at the end of Year 5. NPV = \$32,000 × 3.790787 + \$7,500 × 0.620921 - \$120,000 = \$121,305 + \$4,657 - \$120,000 = \$5,962. The NPV is positive, so Cub should buy the system. Charging the sunk study to the project would turn the NPV negative and reject a project that creates value.

</MultipleChoice>

### Estimating the Cash Flows {/* #estimating-the-cash-flows */}

Exam questions often give revenues, costs, and depreciation instead of cash flows, so you have to build the cash flows yourself. They fall into three groups. The **initial outlay** is the purchase price, installation, and any added working capital, less the after-tax proceeds from selling an asset being replaced. The **annual operating cash flows** are the incremental cash revenues less cash expenses, after tax, plus the tax saved by depreciation. The **terminal cash flows** at the end are the after-tax salvage value and the recovery of working capital.

$$
\text{Annual After-Tax Cash Flow} = (\text{Cash Revenues} - \text{Cash Expenses}) \times (1 - T) + \text{Depreciation} \times T
$$

**Example (Panda Industries):** A \$100,000 machine with a five-year life and no salvage value would add \$60,000 a year of revenue and \$20,000 of cash operating costs. Straight-line depreciation is \$20,000 a year, and the tax rate is 25%. The annual after-tax cash flow is (\$60,000 - \$20,000) × 0.75 + \$20,000 × 0.25 = \$30,000 + \$5,000 = **\$35,000**. Adding depreciation back to net income gives the same answer: net income is (\$60,000 - \$20,000 - \$20,000) × 0.75 = \$15,000, and \$15,000 + \$20,000 = \$35,000.

<MultipleChoice>

Kodiak Partners is considering a \$200,000 machine with a four-year life and no salvage value, depreciated straight-line. The machine would add \$150,000 a year of cash revenue and \$70,000 a year of cash operating costs. It also requires \$20,000 of added inventory at the start, which Kodiak will recover at the end of Year 4. Kodiak's income tax rate is 25%, and its required return is 10%. Present value factors at 10% for four periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.683013 |
| Present value of an ordinary annuity of \$1 | 3.169865 |

What is the net present value of the machine?

- \$9,815
  > This counts the \$20,000 of inventory as an outlay at the start but leaves out its recovery at the end of Year 4, which is worth \$20,000 × 0.683013 = \$13,660 today.
- [o] \$23,475
  > The annual cash flow is \$80,000 × 75% + \$50,000 × 25% = \$72,500, with a present value of \$229,815. Adding \$13,660 for the recovered inventory and subtracting the \$220,000 invested at the start leaves \$23,475.
- \$29,815
  > This leaves out the working capital, or recovers it at the end without discounting it. Tying up \$20,000 for four years has a cost, because the recovery is worth only \$13,660 today.
- \$47,249
  > This ignores income taxes. The \$80,000 a year of added pretax cash flow is taxed at 25%, and the depreciation tax shield offsets only part of that tax.

The initial outlay is the \$200,000 machine plus \$20,000 of working capital, \$220,000 in all. The annual after-tax cash flow is (\$150,000 - \$70,000) × (1 - 25%) + \$50,000 × 25% = \$60,000 + \$12,500 = \$72,500. NPV = \$72,500 × 3.169865 + \$20,000 × 0.683013 - \$220,000 = \$229,815 + \$13,660 - \$220,000 = \$23,475. Working capital is neither depreciated nor taxed: it goes out at the start and comes back at the end, so its cost is the time value of the money tied up.

</MultipleChoice>

---

## Internal Rate of Return (IRR) {/* #internal-rate-of-return-irr */}

The IRR is the discount rate that makes a project's NPV exactly zero. It is the project's expected rate of return.

$$
0 = \sum_{t=1}^{n} \frac{CF_t}{(1 + IRR)^t} - C_0
$$

Accept the project if its IRR exceeds the required rate of return, and reject it if the IRR is lower. When the cash flows are an even annuity, you can find the IRR from the annuity factor. For Polar Inc.'s project, the factor is \$50,000 ÷ \$15,000 = 3.3333. The five-year annuity factors are 3.3522 at 15% and 3.2743 at 16%, so the IRR is a little over 15% (about 15.2%). That beats the 10% required return, which agrees with the positive NPV.

IRR is easy to communicate, but it has weaknesses:

| Limitation | Explanation |
|---|---|
| Multiple IRRs | Cash flows that change sign more than once can produce more than one IRR |
| Scale | IRR ignores the size of the investment; a small project can have a higher IRR but a lower NPV |
| Reinvestment assumption | IRR assumes cash flows are reinvested at the IRR itself, which may be unrealistic |
| Mutually exclusive projects | IRR can rank projects differently from NPV when they differ in size or timing |

When NPV and IRR rank mutually exclusive projects differently, **follow NPV**. It measures the dollars of value added and assumes reinvestment at the required rate of return, which is more realistic.

<MultipleChoice>

Bear Co. must choose one of two mutually exclusive projects. Both have five-year lives and the same risk, and Bear's required return is 12%. Bear has enough capital for either one.

| Project | Initial investment | NPV at 12% | IRR |
|---|---:|---:|---:|
| North | \$100,000 | \$34,042 | 25% |
| South | 400,000 | 61,091 | 18% |

Which project should Bear choose, and why?

- North, because its IRR is higher
  > IRR ignores the size of the investment: North's higher rate is earned on only \$100,000. When IRR and NPV rank mutually exclusive projects differently, follow NPV.
- [o] South, because it adds more value
  > NPV measures the dollars of value a project adds, \$61,091 for South against \$34,042 for North, and assumes reinvestment at the required return.
- North, because it costs less to undertake
  > A smaller outlay matters only when capital is limited, and Bear can fund either project. What matters is the value each one adds.
- Both, because each IRR exceeds the required return
  > Accepting every project whose IRR beats the required return works for independent projects. These are mutually exclusive, so Bear can take only one.

Both projects clear the 12% required return, so the question is which one to take. IRR favors North, but a percentage says nothing about scale: North earns 25% on \$100,000, while South earns 18% on four times as much. NPV measures the dollars of value added, and South adds \$27,049 more. IRR also assumes that cash flows are reinvested at the IRR itself, which is less realistic than NPV's assumption of reinvestment at the required return. When the two rank mutually exclusive projects differently, follow NPV.

</MultipleChoice>

---

## Payback Period {/* #payback-period */}

The payback period is the time it takes to recover the initial investment from the project's cash flows. When cash flows are uneven, count the full years before recovery and then add the fraction of the next year needed:

$$
\text{Payback Period} = \text{Years before full recovery} + \frac{\text{Unrecovered cost at start of year}}{\text{Cash flow during that year}}
$$

**Example (Kodiak Partners):** Kodiak Partners invests \$40,000 in a project with these cash flows:

| Year | Cash Flow | Cumulative |
|---|--:|--:|
| 1 | \$12,000 | \$12,000 |
| 2 | \$14,000 | \$26,000 |
| 3 | \$16,000 | \$42,000 |
| 4 | \$10,000 | \$52,000 |

$$
\text{Payback} = 2 + \frac{40{,}000 - 26{,}000}{16{,}000} = 2 + \frac{14{,}000}{16{,}000} = 2.875 \text{ years}
$$

Payback is simple and highlights how quickly cash comes back, which matters to a cash-constrained company and serves as a rough risk screen. Its weaknesses are just as clear: it ignores everything after the payback date, and the simple version ignores the time value of money. The **discounted payback period** fixes the second problem by using the present values of the cash flows, but it still ignores cash flows after payback.

At a 10% discount rate, the present values of Kodiak's four cash flows are \$10,909, \$11,570, \$12,021, and \$6,830. After three years they total \$34,500, so the discounted payback period is 3 + (\$40,000 - \$34,500) ÷ \$6,830 = **3.81 years**, nearly a year longer than simple payback. A project that never pays back in present value terms has a negative NPV.

<MultipleChoice>

Panda Industries is considering a \$60,000 project with a required return of 10%. Its cash flows arrive at the end of each year:

| Year | Cash flow | Present value of \$1 at 10% |
|---|---:|---:|
| 1 | \$30,000 | 0.909091 |
| 2 | 20,000 | 0.826446 |
| 3 | 20,000 | 0.751315 |
| 4 | 15,000 | 0.683013 |

What is the project's discounted payback period?

- 2.50 years
  > This is the simple payback period: \$50,000 comes back in two years, and \$10,000 of Year 3's \$20,000 is needed. Discounted payback uses present values, which recover the cost more slowly.
- 3.08 years
  > This finds the right year but measures the fraction with Year 4's undiscounted \$15,000. The \$1,172 still to recover is a present value, so divide it by Year 4's present value, \$10,245.
- [o] 3.11 years
  > The present values reach \$58,828 by the end of Year 3, leaving \$1,172 to recover from Year 4's present value of \$10,245: 3 + 0.11 = 3.11 years.
- 3.47 years
  > This divides the \$60,000 by the average present value per year (\$69,073 ÷ 4). That shortcut works only for even cash flows, and these are uneven.

| Year | Present value | Cumulative |
|---|---:|---:|
| 1 | \$27,273 | \$27,273 |
| 2 | 16,529 | 43,802 |
| 3 | 15,026 | 58,828 |
| 4 | 10,245 | 69,073 |

Discounted payback = 3 + (\$60,000 - \$58,828) ÷ \$10,245 = 3.11 years. A project that pays back in present value terms within its life has a positive NPV, here \$9,073, but like simple payback, the measure ignores whatever comes after the cost is recovered.

</MultipleChoice>

---

## Accounting Rate of Return (ARR) {/* #accounting-rate-of-return-arr */}

ARR uses accounting income instead of cash flows. It divides average annual net income by the average investment:

$$
ARR = \frac{\text{Average Annual Net Income}}{\text{Average Investment}}
\qquad
\text{Average Investment} = \frac{\text{Initial Investment} + \text{Salvage Value}}{2}
$$

**Example (Bear Co.):** Bear Co. invests \$80,000 in equipment with no salvage value. Average annual net income is \$10,000.

$$
ARR = \frac{10{,}000}{(80{,}000 + 0) \div 2} = \frac{10{,}000}{40{,}000} = 25\%
$$

ARR is easy to compute from the accounting records, but it ignores the time value of money and is based on income rather than cash. It should not be the only basis for a decision.

<MultipleChoice>

Grizzly Industries is considering equipment that costs \$90,000, has a four-year life, and has a \$10,000 salvage value. Grizzly uses straight-line depreciation. The equipment would increase annual net cash inflows by \$32,000. Ignore income taxes. Based on the average investment, what is the equipment's accounting rate of return?

- [o] 24.00%
  > Annual net income is the \$32,000 cash inflow less \$20,000 of depreciation, or \$12,000. The average investment is (\$90,000 + \$10,000) ÷ 2 = \$50,000, and \$12,000 ÷ \$50,000 = 24%.
- 26.67%
  > This leaves the salvage value out of the average investment, using \$90,000 ÷ 2 = \$45,000. The equipment is never carried below \$10,000, so the average investment is \$50,000.
- 30.00%
  > This subtracts the salvage value in finding the average investment, (\$90,000 - \$10,000) ÷ 2 = \$40,000. The average of the starting and ending carrying amounts adds the two.
- 64.00%
  > This divides the \$32,000 cash inflow by the average investment. ARR uses accounting income, so the \$20,000 of annual depreciation must be subtracted first.

Depreciation is (\$90,000 - \$10,000) ÷ 4 = \$20,000 a year, so average annual net income is \$32,000 - \$20,000 = \$12,000. The carrying amount falls from \$90,000 to \$10,000, an average of \$50,000. ARR = \$12,000 ÷ \$50,000 = 24%. Unlike NPV and IRR, ARR uses income rather than cash flows and ignores when the returns arrive.

</MultipleChoice>

---

## Profitability Index (PI) {/* #profitability-index-pi */}

The profitability index is the present value of future cash flows per dollar invested. It is most useful under **capital rationing**, when a company has more positive-NPV projects than it can fund and must rank them.

$$
PI = \frac{PV \text{ of future cash flows}}{C_0}
$$

A PI above 1.0 means the project creates value (it is the same as a positive NPV). A PI below 1.0 means it does not.

**Example (Polar Inc.):** From the NPV example, the PV of future cash flows is \$56,862 and the investment is \$50,000.

$$
PI = \frac{56{,}862}{50{,}000} = 1.137
$$

Each dollar invested returns about \$1.14 in present value.

Under capital rationing, rank the projects by PI and fund them in that order until the budget runs out. When projects cannot be split, the ranking is only a starting point. If the next project in line does not fit, skip it and look for a smaller one that does, and check whether another combination that fits the budget has a higher total NPV. The goal is the largest total NPV the budget can buy, not the highest ratio.

<MultipleChoice>

Polar Inc. has \$500,000 to invest this year and four independent projects, none of which can be done in part:

| Project | Initial investment | Present value of future cash flows |
|---|---:|---:|
| Alder | \$200,000 | \$260,000 |
| Birch | 300,000 | 375,000 |
| Cedar | 100,000 | 140,000 |
| Dogwood | 200,000 | 240,000 |

If Polar chooses the projects that create the most value within its budget, what total net present value will it obtain?

- \$100,000
  > This takes Cedar and Alder, the two highest profitability indexes, then stops because Birch does not fit. Dogwood fits in the \$200,000 that is left and adds \$40,000.
- \$135,000
  > This ranks the projects by NPV and takes Birch and Alder, which use the whole budget. Cedar and Dogwood together cost the same as Birch and add \$5,000 more NPV.
- [o] \$140,000
  > Alder, Cedar, and Dogwood use exactly \$500,000 and have NPVs of \$60,000, \$40,000, and \$40,000.
- \$215,000
  > This adds the NPVs of all four projects, which would cost \$800,000. Under capital rationing, Polar can fund only \$500,000 of them.

The profitability indexes are Cedar 1.40, Alder 1.30, Birch 1.25, and Dogwood 1.20. Taking projects in that order, Cedar and Alder use \$300,000, Birch (\$300,000) no longer fits, and Dogwood (\$200,000) uses the rest. Their total NPV is \$40,000 + \$60,000 + \$40,000 = \$140,000, more than any other combination that fits, including Alder and Birch (\$135,000). When projects cannot be split, the PI ranking is a starting point; the test is the largest total NPV the budget can buy.

</MultipleChoice>

---

## Economic Value Added (EVA) {/* #economic-value-added-eva */}

EVA asks whether a business, division, or project earns more than the cost of the capital it uses. It is a form of **residual income**: profit left after charging for capital.

$$
EVA = NOPAT - (WACC \times \text{Invested Capital})
$$

NOPAT is net operating profit after taxes, usually operating income (EBIT) × (1 - tax rate). It is measured before interest, because the capital charge already covers the return lenders require as well as shareholders. WACC is the weighted average cost of capital, and invested capital is the total capital employed: the debt and equity that finance the business.

**Example (Polar Inc.):** Polar Inc. has NOPAT of \$500,000, invested capital of \$3,000,000, and a WACC of 12%.

$$
EVA = 500{,}000 - (0.12 \times 3{,}000{,}000) = 500{,}000 - 360{,}000 = \$140{,}000
$$

A positive EVA means Polar earns more than its investors require. A negative EVA means the company is destroying value, even if its accounting profit is positive. EVA is used mainly to evaluate the performance of existing operations, while NPV is used to choose new projects.

<MultipleChoice>

Bear Co.'s Northern division reports operating income (EBIT) of \$1,200,000 and interest expense of \$200,000. The division has total assets of \$7,000,000 and invested capital (debt plus equity) of \$6,000,000. Bear's income tax rate is 25%, its weighted average cost of capital is 11%, and its cost of equity is 12.5%. What is the division's economic value added?

- \$90,000
  > This starts from net income, (\$1,200,000 - \$200,000) × 75% = \$750,000, which has already been charged for interest. The capital charge at the WACC covers the lenders too, so EVA starts from NOPAT, before interest.
- \$130,000
  > This charges the 11% WACC on total assets of \$7,000,000. The capital charge applies to the invested capital supplied by lenders and shareholders, \$6,000,000.
- \$150,000
  > This charges the 12.5% cost of equity on all of the invested capital. The capital includes debt as well as equity, so the charge uses the weighted average cost of capital.
- [o] \$240,000
  > NOPAT is \$1,200,000 × (1 - 25%) = \$900,000, and the capital charge is 11% × \$6,000,000 = \$660,000, so EVA is \$900,000 - \$660,000.

EVA = NOPAT - (WACC × invested capital) = \$900,000 - \$660,000 = \$240,000. NOPAT is operating income after tax but before interest, because the charge for capital at the WACC already covers the return that both lenders and shareholders require. Subtracting interest as well would charge the lenders' return twice. The division earns \$240,000 more than its capital costs, so it is creating value.

</MultipleChoice>

---

## Comparison of Capital Budgeting Methods {/* #comparison-of-capital-budgeting-methods */}

| Method | Considers Time Value? | Uses Cash Flows? | Measures Value Created? | Best Use |
|---|---|---|---|---|
| NPV | Yes | Yes | Yes (dollar amount) | Primary accept-or-reject tool |
| IRR | Yes | Yes | Yes (percentage) | Quick return benchmark |
| Payback | No (simple version) | Yes | No | Liquidity screening |
| Discounted payback | Yes | Yes | No | Improved liquidity screening |
| ARR | No | No (uses income) | No | Accounting performance |
| PI | Yes | Yes | Yes (ratio) | Ranking under capital rationing |
| EVA | Yes (through WACC) | No (uses NOPAT) | Yes (dollar amount) | Performance of existing operations |

:::tip[Exam Strategy]

When a question asks which method is most appropriate, remember the pattern: **NPV** for accept-or-reject and mutually exclusive choices, **PI** when capital is limited, **payback** for liquidity and risk screening, and **EVA** for measuring the performance of operations already in place.

:::

<MultipleChoice>

Which capital budgeting method ignores the time value of money and measures returns with accounting income rather than cash flows?

- [o] Accounting rate of return
  > ARR divides average annual net income by the average investment, with no discounting, so it uses income and ignores when the returns arrive.
- Discounted payback period
  > Discounted payback uses the present values of cash flows, so it does consider the time value of money. Its weakness is that it ignores cash flows after payback.
- Economic value added (EVA)
  > EVA uses NOPAT, an income measure, but its capital charge at the WACC brings in the time value of money.
- Simple payback period
  > Simple payback ignores the time value of money, but it measures recovery with cash flows, not accounting income.

Of the common methods, only the accounting rate of return fails both tests: it uses accounting income and does no discounting. Simple payback fails only the first (it ignores the time value of money but uses cash), and EVA only the second (it uses NOPAT but charges for capital at the WACC). NPV, IRR, discounted payback, and the profitability index use discounted cash flows.

</MultipleChoice>

---

## Relevant Costs: Make, Buy, or Replace {/* #relevant-costs-make-buy-or-replace */}

Make-or-buy and system replacement decisions use the same principle: only **differential (incremental)** costs and revenues matter. Sunk costs, and fixed costs that will be incurred whichever option is chosen, are irrelevant.

**Example (Cub Entertainment):** Cub Entertainment makes a component at these per-unit costs:

| Cost Element | Per Unit |
|---|--:|
| Direct materials | \$8.00 |
| Direct labor | \$12.00 |
| Variable overhead | \$5.00 |
| Fixed overhead (avoidable) | \$3.00 |
| Fixed overhead (unavoidable) | \$7.00 |
| **Total cost to make** | **\$35.00** |

An outside supplier offers the component for \$27.00 per unit. The \$7.00 of unavoidable fixed overhead stays whichever option Cub chooses, so it is excluded. The relevant cost to make is \$8 + \$12 + \$5 + \$3 = **\$28.00**, which exceeds the \$27.00 price. On the numbers alone, Cub should buy.

An **opportunity cost** belongs in the comparison too. Suppose that buying would free factory space Cub could rent out for \$20,000 a year, and Cub uses 10,000 components a year. Making the component then also gives up \$2.00 of rent per unit, so the relevant cost to make rises to \$30.00. That is also the **highest price** Cub could pay a supplier without lowering its operating income: at \$30.00, buying and making leave Cub equally well off.

The numbers are not the whole decision. Management should also ask whether the supplier can meet quality standards and deliver reliably, whether the freed capacity can be used for other profitable work (an opportunity cost that would strengthen the case for buying), whether outsourcing would expose proprietary processes, and how the change affects the workforce.

A **system replacement** decision compares the incremental cash flows of the new system (its cost, operating savings, and any sale proceeds from the old system, all after tax) with those of keeping the old one. The book value of the old system is a sunk cost and does not matter, except for the tax effect of selling it.

<MultipleChoice>

Polar Inc. makes 20,000 units a year of a part used in its products, at these costs per unit:

| Cost | Per unit |
|---|---:|
| Direct materials | \$6 |
| Direct labor | 9 |
| Variable overhead | 4 |
| Fixed overhead | 8 |

Of the fixed overhead, \$2 per unit is the salary of a supervisor who would be let go if Polar stopped making the part; the rest is allocated plant cost that would continue. A supplier has offered the part at \$22 per unit. If Polar buys, it can rent out the freed space for \$50,000 a year. What is the highest price per unit Polar could pay the supplier without lowering its operating income?

- \$19.00
  > This counts only the variable costs of making the part. The \$2 supervisor's salary is also avoidable, and buying frees space worth \$50,000 a year.
- \$21.00
  > This counts every avoidable cost of making the part but leaves out the \$50,000 of rent Polar gives up by making it, or \$2.50 per unit.
- [o] \$23.50
  > Buying avoids \$21 per unit of cost (\$6 + \$9 + \$4 + \$2) and earns \$2.50 per unit of rent (\$50,000 ÷ 20,000), so Polar is equally well off buying at \$23.50.
- \$27.00
  > This is the full cost to make, including \$6 per unit of allocated fixed overhead that continues whether Polar makes or buys the part.

Making the part costs Polar \$420,000 a year that it could avoid (20,000 × \$21) plus the \$50,000 of rent it gives up, \$470,000 in all, or \$23.50 per unit. At any price below \$23.50, buying raises operating income. At the supplier's \$22 price, buying saves \$1.50 per unit, or \$30,000 a year, before qualitative factors such as quality and reliability of supply.

</MultipleChoice>

<MultipleChoice>

Panda Industries plans to replace its warehouse system. The new system costs \$180,000 installed. The old system has a book value of \$50,000 and can be sold today for \$30,000, and the loss on the sale is deductible at Panda's 25% income tax rate. Last year Panda paid a consultant \$12,000 to study the replacement. What is the net initial cash outlay for the replacement?

- \$130,000
  > This subtracts the old system's \$50,000 book value. Panda receives only \$30,000 for it, plus the tax saved on the loss; book value matters only through that tax effect.
- [o] \$145,000
  > The \$20,000 loss on the sale saves \$5,000 of tax, so the old system brings in \$35,000 after tax, and \$180,000 - \$35,000 = \$145,000.
- \$150,000
  > This ignores the tax effect of selling the old system. Selling it \$20,000 below book value creates a deductible loss that saves \$5,000 of tax.
- \$155,000
  > This treats the \$5,000 tax effect as a cost, as if the sale produced a taxable gain. Selling below book value produces a deductible loss, which saves tax.

The initial outlay is the cost of the new system less the after-tax proceeds from selling the old one. The sale brings in \$30,000, and the \$20,000 loss (\$50,000 - \$30,000) saves \$20,000 × 25% = \$5,000 of tax, so the old system contributes \$35,000. The net outlay is \$180,000 - \$35,000 = \$145,000. The old system's book value is sunk except for this tax effect, and the \$12,000 consultant's fee is sunk entirely.

</MultipleChoice>

---

## Lease or Buy Decisions {/* #lease-or-buy-decisions */}

A lease-or-buy analysis compares the cost of leasing an asset with the cost of buying it, often with borrowed money.

| Factor | Lease | Buy |
|---|---|---|
| Cash outflows | Periodic lease payments | Purchase price (or loan payments) |
| Tax benefits | Lease payments are deductible (for a lease treated as a true lease for tax purposes) | Depreciation and interest are deductible |
| Residual value | Returns to the lessor | Belongs to the buyer |
| Maintenance | Often included in the lease | Buyer's responsibility |
| Obsolescence risk | Borne by the lessor | Borne by the buyer |

**Decision approach:** Discount the after-tax cash flows of each alternative and choose the one with the **lower present value of cost**. Because leasing is a substitute for borrowing, the usual discount rate is the **after-tax cost of debt**.

**Example (Sloth Security):** Sloth Security needs equipment that costs \$100,000, has a five-year life, and has no salvage value. It can lease the equipment for \$24,000 a year, paid at the end of each year, or buy it with a five-year loan at 8%. Its tax rate is 25%, so its after-tax cost of debt is 8% × (1 - 0.25) = 6%. The five-year annuity factor at 6% is 4.2124.

- **Lease:** The after-tax payment is \$24,000 × (1 - 0.25) = \$18,000 a year. PV = \$18,000 × 4.2124 = **\$75,823**.
- **Buy:** Straight-line depreciation is \$20,000 a year, which saves \$20,000 × 25% = \$5,000 of tax a year, with a PV of \$5,000 × 4.2124 = \$21,062. Discounted at the after-tax borrowing rate, the after-tax loan payments have a PV equal to the \$100,000 borrowed. The PV cost of buying is \$100,000 - \$21,062 = **\$78,938**.

Leasing costs about \$3,100 less in present value terms, so Sloth Security should lease, before considering qualitative factors such as maintenance terms and the risk of obsolescence.

<MultipleChoice>

Sloth Security can lease delivery vans for \$50,000 a year for four years, paid at the end of each year, or buy them with a four-year loan at 8%. The lease payments are deductible, and Sloth's income tax rate is 25%. Present value factors for an ordinary annuity of \$1 for four periods are 3.465106 at 6% and 3.312127 at 8%. What is the present value of the after-tax cost of leasing?

- \$124,205
  > This discounts the after-tax payments at the 8% pre-tax borrowing rate. Leasing substitutes for borrowing, so the after-tax cash flows are discounted at the after-tax cost of debt, 8% × (1 - 25%) = 6%.
- [o] \$129,941
  > Each payment costs \$50,000 × (1 - 25%) = \$37,500 after tax, and \$37,500 × 3.465106 = \$129,941.
- \$165,606
  > This ignores taxes altogether, discounting the full \$50,000 payments at the pre-tax 8% rate. Both the payments and the discount rate should be after tax.
- \$173,255
  > This discounts the full \$50,000 payments. Lease payments are deductible, so each one costs Sloth only \$37,500 after tax.

The after-tax lease payment is \$50,000 × 75% = \$37,500. Because leasing is a substitute for borrowing, the discount rate is the after-tax cost of debt, 8% × 75% = 6%. The present value of the after-tax cost of leasing is \$37,500 × 3.465106 = \$129,941. Sloth would compare it with the present value of the after-tax cost of buying, discounted at the same 6%, and choose the lower.

</MultipleChoice>

---

## Black-Scholes Option Pricing Model {/* #black-scholes-option-pricing-model */}

The Black-Scholes model estimates the value of a European-style call option (one that can be exercised only at expiration). The exam does not ask you to solve the formula. It asks how a **change in one input** changes the option's value, with all other inputs held constant.

| Input | Symbol | Effect on Call Value | Why |
|---|---|---|---|
| Current stock price | $S$ | Higher price raises value | The option is closer to, or further into, the money |
| Strike (exercise) price | $K$ | Higher strike lowers value | The holder must pay more to exercise |
| Time to expiration | $T$ | More time raises value | More time for the stock price to rise |
| Risk-free interest rate | $r$ | Higher rate raises value | The present value of the strike price is lower |
| Volatility of the stock | $\sigma$ | Higher volatility raises value | Bigger swings raise the chance of a large payoff, while the loss is capped at the premium |
| Expected dividends | $q$ | Higher dividends lower value | Dividends reduce the stock price, and the option holder does not receive them |

Volatility raises the value of both calls and puts. The risk-free rate moves them in opposite directions: a higher rate raises call values and lowers put values. The basic model assumes that stock prices follow a lognormal distribution, that the option can be exercised only at expiration, that volatility and the risk-free rate are constant, and that markets are frictionless. The same inputs drive the fair value of employee stock options, covered in [Stock Compensation](../technical-accounting-assets-and-revenue/stock-compensation.md).

<MultipleChoice>

Grizzly Industries is estimating the value of a European call option on its common stock with the Black-Scholes model. Holding all other inputs constant, which of the following changes would decrease the option's value?

- [o] Higher expected dividends on the stock
  > Dividends lower the stock price when they are paid, and the holder of a call does not receive them, so higher expected dividends lower the call's value.
- Higher volatility of the stock's price
  > Volatility raises the value of a call. Bigger price swings raise the chance of a large payoff, while the holder's loss is limited to the premium paid.
- A higher risk-free interest rate
  > A higher rate lowers the present value of the exercise price the holder will pay, which raises the value of a call. It lowers the value of a put.
- A longer time until the option expires
  > More time gives the stock price more chance to rise above the exercise price, which raises the value of a call.

In the Black-Scholes model, a call option is worth more when the stock price, the time to expiration, the risk-free rate, or the volatility is higher, and less when the exercise price or the expected dividends are higher. Dividends work against the holder of a call because they move value out of the stock, through a lower share price, to the shareholders who receive them.

</MultipleChoice>

<MultipleChoice>

Polar Inc. holds a European call option and a European put option on the same stock, with the same exercise price and expiration date. Holding all other inputs constant, which of the following changes would increase the value of both options?

- [o] Higher volatility of the stock price
  > Bigger price swings raise the chance of a large payoff on either option, while each holder's loss is capped at the premium paid.
- A higher risk-free interest rate
  > A higher rate lowers the present value of the exercise price. That raises the value of the call but lowers the value of the put, whose holder receives the exercise price.
- A higher current stock price
  > A higher stock price moves the call further into the money and the put further out of it, so the call gains value and the put loses it.
- Higher expected dividends on the stock
  > Dividends lower the stock price when they are paid, which lowers the value of the call and raises the value of the put.

Most inputs move calls and puts in opposite directions, because a call pays off when the stock rises and a put when it falls. A higher stock price, a higher risk-free rate, and lower expected dividends help the call and hurt the put. Volatility is the exception: it raises the value of both, because the holder of either option gains from a large move in its favor and can lose no more than the premium if the move goes the other way.

</MultipleChoice>

---

## Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

Grizzly Industries is choosing between two mutually exclusive projects. Each costs \$200,000, and the required rate of return is 12%.

| Year | PV Factor at 12% | Alpha Cash Flow | PV of Alpha | Beta Cash Flow | PV of Beta |
|---|---|--:|--:|--:|--:|
| 1 | 0.8929 | \$80,000 | \$71,432 | \$30,000 | \$26,787 |
| 2 | 0.7972 | \$70,000 | \$55,804 | \$50,000 | \$39,860 |
| 3 | 0.7118 | \$60,000 | \$42,708 | \$70,000 | \$49,826 |
| 4 | 0.6355 | \$40,000 | \$25,420 | \$90,000 | \$57,195 |
| 5 | 0.5674 | \$20,000 | \$11,348 | \$110,000 | \$62,414 |
| **Total** | | **\$270,000** | **\$206,712** | **\$350,000** | **\$236,082** |

**NPV:** Alpha is \$206,712 - \$200,000 = **\$6,712**. Beta is \$236,082 - \$200,000 = **\$36,082**.

**Profitability index:** Alpha is \$206,712 ÷ \$200,000 = **1.034**. Beta is \$236,082 ÷ \$200,000 = **1.180**.

**Simple payback:** Alpha has recovered \$150,000 after two years and needs \$50,000 of Year 3's \$60,000, so payback is 2 + 50/60 = **2.83 years**. Beta has recovered \$150,000 after three years and needs \$50,000 of Year 4's \$90,000, so payback is 3 + 50/90 = **3.56 years**.

**IRR:** With uneven cash flows, the IRR comes from trial and error or a spreadsheet's IRR function. Alpha's is about **13.6%** and Beta's about **17.7%**, so both clear the 12% required return.

| Metric | Project Alpha | Project Beta | Preferred |
|---|---|---|---|
| NPV | \$6,712 | \$36,082 | Beta |
| PI | 1.034 | 1.180 | Beta |
| IRR | 13.6% | 17.7% | Beta |
| Payback | 2.83 years | 3.56 years | Alpha |

Alpha pays back faster because its cash flows come early. Beta's larger later cash flows create far more value even after discounting. Because the projects are mutually exclusive, **Grizzly Industries should choose Project Beta**. This is the classic exam scenario showing why payback should not override NPV.

The answer also depends on the assumptions. If Grizzly's required return rose to 14%, Alpha's NPV would turn negative (about -\$1,400) while Beta's would fall to about \$22,500. A higher discount rate shrinks distant cash flows the most, so projects whose cash arrives late, like Beta, are the most sensitive to the rate.

<MultipleChoice>

Kodiak Partners is comparing two mutually exclusive projects, each costing \$300,000. Project Early returns \$420,000 in total, most of it in Years 1 and 2. Project Late returns \$520,000 in total, most of it in Years 4 and 5. At Kodiak's 10% required return, both have positive NPVs, and Late's is slightly higher. If Kodiak's required return rises to 14%, which of the following is most likely?

- Both NPVs fall by the same amount, since both face the same higher rate
  > The same rate does not shrink every cash flow by the same amount. The higher rate is compounded over more periods for distant cash flows, so they lose more value.
- Early's NPV falls more, since its large early cash flows are discounted most
  > Early's cash flows are discounted the least, because they arrive soonest. Cash received in Years 1 and 2 loses little value when the rate rises.
- Neither NPV changes, since the projects' cash flows do not depend on the rate
  > The cash flows themselves do not change, but their present values do. NPV discounts every cash flow at the required return.
- [o] Late's NPV falls more, since its distant cash flows are discounted most
  > A higher rate shrinks cash flows in Years 4 and 5 far more than those in Years 1 and 2, so the project whose cash arrives late is the more sensitive.

A cash flow received in year $t$ is divided by $(1 + r)^t$, so raising the rate cuts the value of distant cash flows the most. Late's NPV falls further than Early's, and its small lead at 10% is likely to disappear: Early may well have the higher NPV at 14%. That is why a project whose cash arrives late, like Grizzly's Project Beta, deserves a careful look at the discount rate before it is chosen.

</MultipleChoice>
