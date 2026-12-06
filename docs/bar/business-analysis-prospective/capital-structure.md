---
uid: bar-capital-structure
---

# Capital Structure

Every company has to pay for its assets somehow. **Capital structure** is the mix of **debt** and **equity** it uses to do so. The choice matters because it sets the company's cost of capital, its financial risk, its earnings per share, and how close it runs to the limits in its loan agreements.

The BAR section tests whether you can calculate the cost of capital, work out how a change in capital structure affects leverage, liquidity, and loan covenants, compare ways of financing a new initiative, and interpret the effect on the financial statements. This chapter builds up in that order: the sources of capital and their costs, the weighted average cost of capital, leverage, solvency and liquidity measures, covenants, and the comparison of financing strategies. It closes with the theory behind an optimal capital structure.

---

## Sources of Capital {/* #sources-of-capital */}

A company raises capital from lenders and from owners. Each source has a different cost and a different kind of risk for the company.

| Component | Examples | Cost to the Firm | Risk to the Firm |
|---|---|---|---|
| Debt | Bonds, bank loans, notes payable | Interest expense (tax-deductible) | Mandatory payments; default risk |
| Preferred equity | Preferred stock | Preferred dividends (not tax-deductible) | No legal obligation, but expected |
| Common equity | Common stock, retained earnings | Return required by shareholders | No fixed obligation; dilution risk |

Debt is usually the cheapest source, for two reasons. Interest is tax-deductible, and lenders accept a lower return because they are paid before shareholders and have a claim on assets in liquidation. The catch is that each added dollar of debt raises the risk of financial distress, which eventually pushes up the cost of both debt and equity. The **optimal capital structure** is the mix that minimizes the weighted average cost of capital while keeping financial risk acceptable.

---

## Cost of Capital {/* #cost-of-capital */}

The cost of capital is the minimum return a company must earn on its investments to satisfy the people who provide its funds. It is calculated for each source and then blended.

### Cost of Debt (After-Tax) {/* #cost-of-debt-after-tax */}

Because interest is deductible, the government in effect pays part of it. The **after-tax cost of debt** is therefore lower than the interest rate:

$$
k_d = r_d \times (1 - T)
$$

Here $k_d$ is the after-tax cost of debt, $r_d$ is the pre-tax rate (the market yield on the debt), and $T$ is the marginal tax rate.

**Example (Bear Co.):** Bear Co. issues bonds at par with a 6% interest rate. Its marginal tax rate is 25%.

$$
k_d = 0.06 \times (1 - 0.25) = 0.045 = 4.5\%
$$

The rate that matters is the yield lenders require today, not the coupon printed on bonds issued years ago. If Bear Co. also has older 8% bonds that now trade above par at a price that yields 6%, its pre-tax cost of debt is still 6%, the rate it would pay to borrow now.

<MultipleChoice>

Kodiak Partners has 10-year bonds outstanding with a 9% coupon rate. Market rates have fallen since the bonds were issued, and they now trade at 114, a yield to maturity of 7%. Kodiak could issue new bonds of the same risk at par, and its marginal income tax rate is 25%. What after-tax cost of debt should Kodiak use in computing its weighted average cost of capital?

- [o] 5.25%
  > The yield to maturity of 7% is the market's current required return on Kodiak's debt, and 7% × (1 - 25%) = 5.25%.
- 5.92%
  > This starts from the current yield, the \$90 annual coupon on a \$1,000 bond divided by its \$1,140 price (7.89%), and takes it after tax. The current yield ignores the premium that will disappear by maturity; the yield to maturity includes it.
- 6.75%
  > This uses the 9% coupon rate after tax. The coupon reflects market rates when the bonds were issued, not what lenders require now.
- 7.00%
  > This is the pre-tax yield. Interest is deductible, so the cost of debt is the yield times (1 - tax rate).

The cost of debt in WACC is the after-tax rate the company would pay on new borrowing, measured by the yield to maturity on its existing debt (or the rate on new debt of the same risk, which here is the same 7%). The coupon rate is historical and the current yield leaves out the premium. After tax, 7% × 0.75 = 5.25%.

</MultipleChoice>

### Cost of Common Equity {/* #cost-of-common-equity */}

Shareholders have no contract that states their return, so the cost of equity has to be estimated. The exam uses two models. If a question gives you a beta and market data, use CAPM. If it gives you dividends and a growth rate, use the dividend growth model.

**Capital Asset Pricing Model (CAPM).** Shareholders demand the risk-free rate plus a premium for the stock's systematic (market) risk:

$$
k_e = R_f + \beta \times (R_m - R_f)
$$

$R_f$ is the risk-free rate, $\beta$ (beta) measures the stock's systematic risk relative to the market, and $R_m - R_f$ is the market risk premium.

**Example (Bear Co.):** The risk-free rate is 3%, Bear Co.'s beta is 1.2, and the market risk premium is 7%.

$$
k_e = 0.03 + 1.2 \times 0.07 = 0.03 + 0.084 = 0.114 = 11.4\%
$$

Read the question carefully: if it gives the expected **market return** rather than the market risk premium, subtract the risk-free rate first. A market return of 10% with a 3% risk-free rate is a 7% premium, which gives the same 11.4%. Multiplying beta by the full 10% is a common trap.

**Dividend growth (Gordon growth) model.** If dividends grow at a constant rate, the return to shareholders is the dividend yield plus the growth rate:

$$
k_e = \frac{D_1}{P_0} + g
$$

$D_1$ is next year's expected dividend, $P_0$ is the current stock price, and $g$ is the constant growth rate. If a question gives the dividend just paid ($D_0$) instead, grow it one year first: $D_1 = D_0 \times (1 + g)$.

**Example (Polar Inc.):** Polar Inc. stock trades at \$50 per share. It expects to pay a \$2.50 dividend next year, and dividends are expected to grow 4% a year.

$$
k_e = \frac{2.50}{50} + 0.04 = 0.05 + 0.04 = 0.09 = 9.0\%
$$

That is the cost of retained earnings. **Newly issued** shares cost more, because the company receives the price less flotation (issuance) costs, so divide by the net proceeds instead of $P_0$. If Polar Inc. pays flotation costs of 5% on new shares, it nets \$47.50 a share, and the cost of new equity is \$2.50 ÷ \$47.50 + 4% = 5.26% + 4% = 9.26%.

<MultipleChoice>

Panda Industries' common stock sells for \$40 a share. Panda just paid an annual dividend of \$1.60 a share, and dividends are expected to grow 5% a year. To finance an expansion, Panda will issue new common shares and pay flotation costs of 10% of the price. Using the dividend growth model, what is Panda's cost of the new common equity?

- 9.00%
  > This divides the dividend just paid by the full market price. It misses both the growth in next year's dividend and the flotation costs on new shares.
- 9.20%
  > This uses next year's dividend of \$1.68 over the \$40 market price, which is the cost of retained earnings. New shares net only \$36 after flotation costs.
- 9.44%
  > This uses the net proceeds of \$36 but the \$1.60 dividend already paid. The model uses next year's dividend, \$1.60 × 1.05 = \$1.68.
- [o] 9.67%
  > Next year's dividend is \$1.60 × 1.05 = \$1.68, and new shares net \$40 × 90% = \$36. The cost is \$1.68 ÷ \$36 + 5% = 4.67% + 5%.

The dividend growth model is $k_e = D_1 \div P_0 + g$. For new shares, the company receives the price less flotation costs, so the denominator is \$40 × (1 - 10%) = \$36. The dividend just paid must be grown one year: \$1.60 × 1.05 = \$1.68. The cost of new equity is \$1.68 ÷ \$36 + 5% = 4.67% + 5% = 9.67%, higher than the 9.20% cost of retained earnings because of the flotation costs.

</MultipleChoice>

### Cost of Preferred Stock {/* #cost-of-preferred-stock */}

Preferred stock usually pays a fixed dividend with no maturity, so its cost is the dividend divided by the net proceeds from issuing it:

$$
k_p = \frac{D_p}{P_p}
$$

$D_p$ is the annual preferred dividend and $P_p$ is the net issuance price. Preferred dividends are **not** tax-deductible, so there is no tax adjustment. A preferred share that pays \$7 a year and nets the company \$100 costs \$7 ÷ \$100 = 7%.

### Weighted Average Cost of Capital (WACC) {/* #weighted-average-cost-of-capital-wacc */}

WACC blends the cost of each source, weighted by its share of total capital:

$$
\text{WACC} = w_d \times k_d + w_p \times k_p + w_e \times k_e
$$

$w_d$, $w_p$, and $w_e$ are the weights of debt, preferred stock, and common equity. Use **market value** weights unless the question says to use book values, because market values reflect what investors currently require.

**Example: Grizzly Industries**

| Component | Market Value | Weight | Cost |
|---|--:|---|---|
| Debt | \$4,000,000 | 40% | 5.0% (after-tax) |
| Preferred Stock | \$1,000,000 | 10% | 7.0% |
| Common Equity | \$5,000,000 | 50% | 12.0% |
| **Total** | **\$10,000,000** | **100%** | |

$$
\text{WACC} = (0.40 \times 0.05) + (0.10 \times 0.07) + (0.50 \times 0.12) = 0.020 + 0.007 + 0.060 = 8.7\%
$$

Grizzly must earn at least **8.7%** on new investments of similar risk to create value for its shareholders. WACC is the discount rate used in the net present value analysis covered in [Investment Alternatives](investment-alternatives.md).

<MultipleChoice>

Panda Industries is financed with bonds and common stock. The bonds have a book value of \$5,000,000, a market value of \$6,000,000, and a yield to maturity of 8%. The common stock has a book value of \$8,000,000 and a market value of \$14,000,000. The risk-free rate is 4%, the expected market return is 12%, Panda's beta is 1.25, and its income tax rate is 25%. What is Panda's weighted average cost of capital?

- 10.9%
  > This weights the costs by book values, about 38.5% debt and 61.5% equity. Market values show what investors require today, so WACC uses market value weights unless a question says otherwise.
- [o] 11.6%
  > Debt costs 8% × (1 - 25%) = 6% after tax, and equity costs 4% + 1.25 × (12% - 4%) = 14%. With market value weights of 30% and 70%, WACC is 1.8% + 9.8% = 11.6%.
- 12.2%
  > This uses the 8% pre-tax yield on the bonds. Interest is deductible, so the cost of debt is 8% × (1 - 25%) = 6%.
- 15.1%
  > This multiplies beta by the full 12% market return, which gives a 19% cost of equity. CAPM multiplies beta by the market risk premium, 12% - 4% = 8%.

Total capital at market value is \$6,000,000 + \$14,000,000 = \$20,000,000, so debt is 30% and equity 70%. The after-tax cost of debt is the bonds' yield times (1 - tax rate), 6%. The cost of equity from CAPM is the risk-free rate plus beta times the market risk premium: 4% + 1.25 × 8% = 14%. WACC = (30% × 6%) + (70% × 14%) = 1.8% + 9.8% = 11.6%. The book values are not used.

</MultipleChoice>

---

## Operating and Financial Leverage {/* #operating-and-financial-leverage */}

Leverage describes how strongly earnings react to a change in sales. Fixed costs create it. Fixed operating costs create operating leverage, and fixed interest costs create financial leverage.

**Degree of operating leverage (DOL)** measures how a change in sales affects operating income (EBIT). It is equal to the percentage change in EBIT divided by the percentage change in sales, and at a given level of sales it can be computed as:

$$
\text{DOL} = \frac{\text{Contribution Margin}}{\text{EBIT}}
$$

A high DOL means a large share of the company's operating costs are fixed.

**Degree of financial leverage (DFL)** measures how a change in EBIT affects earnings per share (EPS). It equals the percentage change in EPS divided by the percentage change in EBIT:

$$
\text{DFL} = \frac{\text{EBIT}}{\text{EBIT} - \text{Interest Expense}}
$$

The more interest a company pays, the more its EPS swings with operating income.

**Degree of total (combined) leverage (DTL)** combines the two:

$$
\text{DTL} = \text{DOL} \times \text{DFL} = \frac{\text{Contribution Margin}}{\text{EBIT} - \text{Interest Expense}}
$$

**Example (Cub Entertainment):** Cub Entertainment has a contribution margin of \$600,000, EBIT of \$200,000, and interest expense of \$50,000.

| Measure | Calculation | Result |
|---|---|---|
| DOL | \$600,000 ÷ \$200,000 | 3.0x |
| DFL | \$200,000 ÷ (\$200,000 - \$50,000) | 1.33x |
| DTL | \$600,000 ÷ \$150,000 | 4.0x |

A DTL of 4.0x means a 1% increase in sales produces roughly a 4% increase in EPS. Leverage works in both directions, so a 10% drop in sales would cut EPS by roughly 40%.

<MultipleChoice>

Moon Bear Outdoors expects contribution margin of \$900,000, earnings before interest and taxes of \$300,000, and interest expense of \$60,000 for Year 2. Its income tax rate is 25%, and it has 100,000 shares of common stock outstanding. If sales turn out 10% higher than expected, with no change in prices or cost structure, by what percentage will earnings per share exceed the expected amount?

- 12.5%
  > This applies only the degree of financial leverage, \$300,000 ÷ \$240,000 = 1.25, to the 10% change in sales. Financial leverage magnifies the change in EBIT, which here is 30%, not 10%.
- 30.0%
  > This applies only the degree of operating leverage, \$900,000 ÷ \$300,000 = 3.0. That gives the change in EBIT; fixed interest magnifies the effect on EPS further.
- [o] 37.5%
  > The degree of total leverage is \$900,000 ÷ (\$300,000 - \$60,000) = 3.75, so a 10% rise in sales raises EPS by 37.5%.
- 42.5%
  > This adds the degrees of operating and financial leverage (3.0 + 1.25). Total leverage is their product, 3.0 × 1.25 = 3.75.

Total leverage combines operating and financial leverage: DTL = DOL × DFL = 3.0 × 1.25 = 3.75, or contribution margin ÷ (EBIT - interest) = \$900,000 ÷ \$240,000. A direct check confirms it. Expected EPS is (\$300,000 - \$60,000) × 75% ÷ 100,000 = \$1.80. With 10% more sales, contribution margin rises \$90,000 and EBIT becomes \$390,000, so EPS is (\$390,000 - \$60,000) × 75% ÷ 100,000 = \$2.475, which is 37.5% higher.

</MultipleChoice>

---

## Solvency and Liquidity Measures {/* #solvency-and-liquidity-measures */}

Lenders and analysts judge the risk in a capital structure with a handful of ratios. The general ratio families are covered in [Financial Statement Analysis](../business-analysis-historical/financial-statement-analysis.md). The ones most tied to capital structure are:

| Ratio | Formula | Interpretation |
|---|---|---|
| Debt-to-Equity | Total Debt ÷ Total Equity | Higher means more financial risk |
| Debt-to-Total Capital | Total Debt ÷ (Total Debt + Total Equity) | Share of capital supplied by lenders |
| Equity Multiplier | Total Assets ÷ Total Equity | Degree to which assets are financed with debt |
| Times Interest Earned | EBIT ÷ Interest Expense | Ability to cover interest |

**Example (Kodiak Partners):** Kodiak Partners has total debt of \$3,000,000, total equity of \$5,000,000, total assets of \$8,000,000, EBIT of \$1,200,000, and interest expense of \$240,000.

| Ratio | Calculation | Result |
|---|---|---|
| Debt-to-Equity | \$3,000,000 ÷ \$5,000,000 | 0.60 |
| Debt-to-Total Capital | \$3,000,000 ÷ \$8,000,000 | 0.375 |
| Equity Multiplier | \$8,000,000 ÷ \$5,000,000 | 1.60 |
| Times Interest Earned | \$1,200,000 ÷ \$240,000 | 5.0x |

Capital structure decisions also affect **liquidity**, measured by working capital, the current ratio, and the quick ratio. New long-term debt raises cash and the current ratio at first. If the proceeds are spent on long-term assets, though, the cash is gone while the **current maturities** of the debt start to add to current liabilities. Always look at the repayment schedule of new debt, not just its total.

---

## Loan Covenants {/* #loan-covenants */}

Lenders protect themselves with **covenants**: contractual promises the borrower makes in the loan agreement. A capital structure decision has to fit within existing covenants and any a new lender would require.

| Type | Description | Examples |
|---|---|---|
| **Affirmative** | Actions the borrower **must** take | Maintain insurance, provide audited financial statements, comply with laws |
| **Negative** | Actions the borrower **must not** take | Pay dividends above a limit, sell major assets, take on more debt without consent |
| **Financial** | Ratio thresholds the borrower must maintain | Maximum debt-to-equity of 2.0, minimum interest coverage of 3.0x, minimum current ratio of 1.5, a cap on capital spending |

**Example (Kodiak Partners):** Kodiak Partners, from the ratio example above, has covenants requiring a debt-to-equity ratio no higher than 1.0 and times interest earned of at least 4.0x. Today it is at 0.60 and 5.0x. It wants \$2,000,000 for a project expected to add \$100,000 of EBIT in its first year.

| Measure | Borrow all \$2,000,000 at 7% | Borrow \$1,000,000 at 7%, issue \$1,000,000 of stock |
|---|---|---|
| Debt-to-equity | \$5,000,000 ÷ \$5,000,000 = 1.00 | \$4,000,000 ÷ \$6,000,000 = 0.67 |
| Interest | \$240,000 + \$140,000 = \$380,000 | \$240,000 + \$70,000 = \$310,000 |
| Times interest earned | \$1,300,000 ÷ \$380,000 = 3.4x | \$1,300,000 ÷ \$310,000 = 4.2x |

All-debt financing leaves debt-to-equity right at the limit and pushes interest coverage below 4.0x, a covenant breach. The mixed plan keeps both ratios inside the limits, at the cost of some dilution. Kodiak could also ask the lender to amend the covenant before it borrows.

Breaking a covenant is a **technical default**, even if every payment has been made on time. The lender may then accelerate the loan (make the full balance due at once), charge a penalty rate, or freeze credit lines.

:::warning[Financial Statement Impact]

If a covenant violation at the balance sheet date makes long-term debt callable by the lender, GAAP requires the debt to be classified as **current**. The exception is when, before the statements are issued, the lender waives or loses the right to demand repayment for more than one year from the balance sheet date, or the loan has a grace period during which the violation will probably be cured. Reclassification can sharply reduce the current ratio and working capital.

:::

<MultipleChoice>

Grizzly Industries has total debt of \$4,000,000, stockholders' equity of \$5,000,000, earnings before interest and taxes of \$1,500,000, and interest expense of \$300,000. Its loan agreement requires a debt-to-equity ratio no higher than 1.2 and times interest earned of at least 3.0. Grizzly plans to borrow at 8% to buy equipment that will not add to earnings until the following year. What is the most Grizzly can borrow without breaching either covenant?

- \$500,000
  > This is the total interest the coverage covenant allows (\$1,500,000 ÷ 3.0), not an amount of borrowing. Grizzly already pays \$300,000 of it, which leaves room for \$200,000 more interest.
- [o] \$2,000,000
  > Debt can rise to 1.2 × \$5,000,000 = \$6,000,000, or \$2,000,000 more. The coverage covenant would allow \$2,500,000, so the debt-to-equity limit binds first.
- \$2,500,000
  > This applies only the coverage covenant: \$200,000 of added interest ÷ 8%. Borrowing that much would push debt-to-equity to 1.3, above the 1.2 limit.
- \$6,000,000
  > This is the total debt the debt-to-equity covenant allows. Grizzly already owes \$4,000,000, so only \$2,000,000 more is available.

Check each covenant and take the lower limit. Debt-to-equity: equity stays at \$5,000,000 because borrowing does not change it, so debt may reach \$6,000,000, an increase of \$2,000,000. Times interest earned: with EBIT unchanged at \$1,500,000, interest may reach \$500,000, an increase of \$200,000, which supports \$200,000 ÷ 8% = \$2,500,000 of new debt. The debt-to-equity covenant binds at \$2,000,000. After borrowing that amount, debt-to-equity is exactly 1.2 and times interest earned is \$1,500,000 ÷ \$460,000 = 3.26.

</MultipleChoice>

---

## Financing Strategies {/* #financing-strategies */}

When a company needs capital, management compares the alternatives against its target capital structure.

| Factor | Debt Financing | New Equity | Retained Earnings |
|---|---|---|---|
| Cost | Lower (tax-deductible interest) | Higher (shareholders' required return plus issuance costs) | Shareholders' required return, but no issuance costs |
| Dilution | No ownership dilution | Dilutes existing shareholders | No dilution |
| Obligation | Fixed payments required | No mandatory payments | No obligation |
| Risk | Increases financial risk | Decreases financial risk | No added risk |
| Covenants | May add or tighten restrictions | Generally improves covenant ratios | No effect |
| EPS | Increases EPS if earnings on the funds exceed the cost of debt | Lowers EPS through more shares | No new shares |

**Convertible securities** sit between the two. Convertible bonds or convertible preferred stock carry a lower coupon than straight debt because investors accept less current income in exchange for the chance to convert into common stock. The company gets cheaper financing now, at the risk of dilution later. They appeal to management that expects the stock price to rise.

### Comparing Debt and Equity: EPS Analysis {/* #comparing-debt-and-equity-eps-analysis */}

**Example:** Sloth Security, which has 500,000 shares outstanding, needs \$2,000,000 for an expansion. It can borrow at 6% or issue 100,000 new shares at \$20. Expected EBIT after the expansion is \$800,000, and the tax rate is 25%.

| Scenario | Method | Shares Outstanding | EBIT | Interest | Tax (25%) | Net Income | EPS |
|---|---|--:|--:|--:|--:|--:|--:|
| A | Borrow at 6% | 500,000 | \$800,000 | \$120,000 | \$170,000 | \$510,000 | \$1.02 |
| B | Issue 100,000 shares at \$20 | 600,000 | \$800,000 | \$0 | \$200,000 | \$600,000 | \$1.00 |

Debt produces higher EPS here. Borrowing costs 4.5% after tax, while each new share sold at \$20 gives away \$1.00 of earnings a year, an earnings yield of 5%. The advantage depends on EBIT staying high. At the **indifference point**, both plans give the same EPS:

$$
\frac{(\text{EBIT} - 120{,}000)(1 - 0.25)}{500{,}000} = \frac{\text{EBIT}(1 - 0.25)}{600{,}000} \quad\text{so}\quad \text{EBIT} = \$720{,}000
$$

Above \$720,000 of EBIT, debt gives higher EPS. Below it, equity does. Management has to weigh that higher expected EPS against the added risk, the lower interest coverage, and any covenant limits.

If the company already has debt, subtract its interest on both sides of the equation, because it is paid under either plan. Only the new debt's interest belongs to the debt plan alone.

<MultipleChoice>

Cub Entertainment has 400,000 common shares outstanding and \$750,000 of existing debt at 8%. It needs \$3,000,000 for an expansion and can either borrow the full amount at 8% or issue 100,000 new shares at \$30. Its income tax rate is 25%. At what level of earnings before interest and taxes would the two plans give the same earnings per share?

- \$300,000
  > This is the total interest under the debt plan, the EBIT at which its EPS would fall to zero. The indifference point is where the two plans' EPS are equal.
- \$1,200,000
  > This leaves out the \$60,000 of interest on the existing debt. Cub pays it under both plans, so it is subtracted on both sides.
- [o] \$1,260,000
  > Setting (EBIT - \$300,000) ÷ 400,000 equal to (EBIT - \$60,000) ÷ 500,000 gives EBIT = \$1,260,000, where both plans earn \$1.80 a share.
- \$1,500,000
  > This subtracts the existing \$60,000 of interest under the debt plan but not under the stock plan. Cub pays that interest whichever way it raises the new money.

Under the debt plan, interest is \$60,000 on the existing debt plus \$240,000 on the new debt, and 400,000 shares stay outstanding. Under the stock plan, interest is only the \$60,000, and 500,000 shares are outstanding. The tax rate is the same under both plans, so it cancels: (EBIT - \$300,000) ÷ 400,000 = (EBIT - \$60,000) ÷ 500,000. Cross-multiplying, 5 × (EBIT - \$300,000) = 4 × (EBIT - \$60,000), so 5 EBIT - \$1,500,000 = 4 EBIT - \$240,000, and EBIT = \$1,260,000. At that level, EPS is \$960,000 × 75% ÷ 400,000 = \$1.80 under debt and \$1,200,000 × 75% ÷ 500,000 = \$1.80 under stock. Above \$1,260,000 of EBIT, borrowing gives the higher EPS.

</MultipleChoice>

### Effects on the Financial Statements {/* #effects-on-the-financial-statements */}

Each choice flows through the statements differently. Debt adds a liability and creates interest expense, which lowers pretax income but also lowers taxes (the **interest tax shield**). New equity adds to common stock and additional paid-in capital, has no income statement cost, and spreads earnings over more shares. Retaining earnings instead of paying dividends keeps cash in the business and leaves retained earnings higher than it would otherwise be. In every case, more leverage makes net income and EPS more variable.

| Ratio | Effect of More Debt | Effect of More Equity |
|---|---|---|
| Debt-to-Equity | Increases | Decreases |
| Times Interest Earned | Decreases | No new interest; unchanged or higher |
| Return on Equity (ROE) | Increases if the after-tax return on the new assets exceeds the after-tax cost of debt | Decreases unless the new assets earn more than the existing ROE |
| EPS | Increases if earnings on the funds exceed the after-tax interest | Decreases from dilution unless earnings grow enough |
| Current Ratio | Rises while proceeds are held as cash; falls as current maturities come due | Rises while proceeds are held as cash |

---

## Modigliani-Miller and the Trade-Off Theory {/* #modigliani-miller-and-the-trade-off-theory */}

The Modigliani-Miller (M&M) propositions are the theoretical starting point for capital structure.

| Proposition | Assumption | Conclusion |
|---|---|---|
| **Without taxes** | Perfect capital markets, no taxes, no bankruptcy costs | Capital structure is **irrelevant**; firm value does not depend on the debt-equity mix |
| **With taxes** | Corporate taxes exist | Debt adds value through the **interest tax shield**; in theory the optimal structure is all debt |

Real companies do not borrow without limit, and the **trade-off theory** explains why. The tax benefit of debt must be weighed against the rising expected costs of **financial distress**: bankruptcy costs, conflicts between lenders and owners, and lost flexibility. The optimal structure is where the marginal benefit of the tax shield equals the marginal cost of distress. The exam tests this intuition, not M&M calculations.
