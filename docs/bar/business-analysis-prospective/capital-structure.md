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

<MultipleChoice>

Cub Entertainment can finance a new arena with bonds, preferred stock, or common stock. Which of the following best explains why the bonds would usually be its cheapest source of capital?

- [o] Interest is tax-deductible, and lenders rank ahead of owners
  > The government in effect pays part of the interest through the deduction, and lenders accept a lower return because they are paid before shareholders and have a claim on assets in liquidation.
- Bond interest can be skipped in a year when earnings fall short
  > Interest is a mandatory payment, and missing it is a default. It is preferred and common dividends that the company has no legal obligation to pay.
- Bondholders accept less because they share in the company's growth
  > Lenders receive fixed interest, not a share of growth. Common shareholders share in growth and bear the most risk, which is why they require the highest return.
- Each added dollar of debt lowers the risk of financial distress
  > It works the other way: each added dollar of debt raises the risk of financial distress, which eventually pushes up the cost of both debt and equity.

Debt is usually the cheapest source of capital for two reasons. Interest is tax-deductible, so its after-tax cost is lower than its stated rate, while preferred and common dividends are paid from after-tax income. And lenders take less risk than owners: they are paid first and have a claim on assets in liquidation, so they accept a lower return. The catch is that debt's fixed payments add financial risk, which is why the cheapest source cannot simply be used without limit.

</MultipleChoice>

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

<MultipleChoice>

Polar Inc.'s common stock has a beta of 1.4. The risk-free rate is 4%, and the expected return on the market is 9%. Polar's bonds yield 6%, and its income tax rate is 25%. Using the capital asset pricing model, what is Polar's cost of common equity?

- 8.25%
  > This takes the cost of equity after tax, 11% × (1 - 25%). Dividends are not deductible, so only the cost of debt gets a tax adjustment.
- 9.00%
  > This is the expected market return, which is the cost of equity only for a stock with a beta of 1.0. Polar's beta of 1.4 means its stock carries more systematic risk than the market.
- [o] 11.00%
  > The market risk premium is 9% - 4% = 5%, so the cost of equity is 4% + 1.4 × 5% = 11%.
- 16.60%
  > This multiplies beta by the full 9% market return (12.6%) and then adds the 4% risk-free rate. CAPM multiplies beta by the market risk premium, the market return less the risk-free rate.

CAPM gives the cost of equity as the risk-free rate plus beta times the market risk premium. The question gives the expected market return, so subtract the risk-free rate first: 9% - 4% = 5%. The cost of equity is 4% + 1.4 × 5% = 11%. The 6% bond yield and the 25% tax rate belong in the after-tax cost of debt, 6% × 75% = 4.5%, not in the cost of equity.

</MultipleChoice>

### Cost of Preferred Stock {/* #cost-of-preferred-stock */}

Preferred stock usually pays a fixed dividend with no maturity, so its cost is the dividend divided by the net proceeds from issuing it:

$$
k_p = \frac{D_p}{P_p}
$$

$D_p$ is the annual preferred dividend and $P_p$ is the net issuance price. Preferred dividends are **not** tax-deductible, so there is no tax adjustment. A preferred share that pays \$7 a year and nets the company \$100 costs \$7 ÷ \$100 = 7%.

<MultipleChoice>

Panda Industries plans to issue preferred stock with a \$100 par value and an 8% annual dividend. It expects to sell the shares at \$96 each and to pay flotation costs of \$4 a share. Panda's income tax rate is 25%. What is Panda's cost of the new preferred stock?

- 6.52%
  > This takes the cost after tax, 8.70% × (1 - 25%). Preferred dividends are not tax-deductible, so there is no tax adjustment.
- 8.00%
  > This is the dividend rate on par value. The cost is the dividend divided by what Panda actually receives for each share.
- 8.33%
  > This divides by the \$96 selling price but ignores the \$4 of flotation costs. Panda nets only \$92 a share.
- [o] 8.70%
  > The dividend is 8% × \$100 = \$8, and Panda nets \$96 - \$4 = \$92 a share, so the cost is \$8 ÷ \$92 = 8.70%.

The cost of preferred stock is the annual dividend divided by the net proceeds of issuing a share. The dividend is fixed by the par value, 8% × \$100 = \$8. The net proceeds are the \$96 price less \$4 of flotation costs, or \$92. The cost is \$8 ÷ \$92 = 8.70%. Because preferred dividends are paid from after-tax income, the 25% tax rate does not enter the calculation.

</MultipleChoice>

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

<MultipleChoice>

Moon Bear Outdoors has current assets of \$900,000 and current liabilities of \$450,000. It borrows \$1,000,000 on a five-year note, repayable in five equal annual principal installments of \$200,000, the first due one year from now, and immediately spends all of the proceeds on new equipment. Ignore interest. What is Moon Bear's current ratio right after these transactions?

- 0.62
  > This classifies the whole \$1,000,000 note as current. Only the \$200,000 installment due within a year is a current liability; the rest is long-term.
- [o] 1.38
  > Current assets are back to \$900,000 once the cash is spent, and current liabilities rise by the \$200,000 current maturity to \$650,000: \$900,000 ÷ \$650,000 = 1.38.
- 2.00
  > This is the ratio before the borrowing. It misses the \$200,000 of the note due within a year, which is a current liability as soon as the note is signed.
- 2.92
  > This keeps the \$1,000,000 of borrowed cash in current assets. The cash was spent on equipment, a long-term asset, so current assets are back to \$900,000.

Borrowing long-term raises cash, and with it the current ratio, only while the cash is held. Once Moon Bear spends the proceeds on equipment, current assets return to \$900,000. Meanwhile the first \$200,000 installment is due within a year, so it is a current liability, and current liabilities rise to \$650,000. The current ratio falls from 2.00 to \$900,000 ÷ \$650,000 = 1.38, even though the new debt is mostly long-term.

</MultipleChoice>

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

<MultipleChoice>

At December 31, Year 1, Kodiak Partners was in violation of the debt-to-equity covenant in its \$3,000,000 long-term loan, which made the loan callable by the lender. Kodiak has made every interest payment on time, and no principal is due until Year 5. Before Kodiak issued its Year 1 financial statements, the lender waived its right to demand repayment for 18 months from December 31, Year 1. How should Kodiak classify the loan in its December 31, Year 1, balance sheet?

- As current, because the covenant was breached at the balance sheet date
  > A violation at the balance sheet date normally makes callable debt current, but there is an exception: a waiver, obtained before the statements are issued, that lasts more than one year.
- As current, because any covenant breach is a technical default
  > A breach is a technical default, but classification turns on whether the lender can demand repayment within a year. The waiver takes that right away for 18 months.
- As noncurrent, because every payment on the loan has been made on time
  > Payment history does not decide the classification. Without the waiver, the loan would be current despite the on-time payments, because the lender could call it.
- [o] As noncurrent, because the lender waived its right for over a year
  > The lender gave up its right to demand repayment for more than one year from the balance sheet date, before the statements were issued, so the loan is not due within a year.

When a covenant violation at the balance sheet date makes long-term debt callable, GAAP classifies the debt as current, because the lender could demand repayment at once. The exception applies when, before the statements are issued, the lender waives or loses the right to demand repayment for more than one year from the balance sheet date, or a grace period will probably cure the violation. Kodiak's 18-month waiver meets the exception, so the loan stays noncurrent and its working capital and current ratio are not hit by a reclassification.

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

<MultipleChoice>

Moon Bear Outdoors can raise \$5,000,000 by issuing either straight 10-year bonds at 7% or convertible 10-year bonds at 4.5%. Each \$1,000 convertible bond could be exchanged for 40 shares of common stock, which now trades at \$20. Moon Bear's income tax rate is 25%. Which of the following best explains the lower coupon on the convertible bonds?

- Interest on convertible bonds is deductible, while interest on straight bonds is not
  > Interest on both kinds of bonds is deductible, so taxes do not explain the difference in coupons.
- Convertible bondholders are paid before straight bondholders in a liquidation
  > The conversion feature does not give the bonds a higher claim on assets. The lower coupon pays for the option to convert, not for priority.
- [o] Investors give up current income for the chance to share in a stock price rise
  > The conversion option has value to investors, so they accept a lower coupon than on straight debt in exchange for the chance to convert into common stock.
- The conversion feature protects existing shareholders against later dilution
  > Conversion creates new common shares, so convertibles expose existing shareholders to dilution. That is the price the company pays for cheaper financing now.

A convertible bond is a straight bond plus an option to exchange it for common stock. Investors pay for the option by accepting a lower coupon, here 4.5% rather than 7%. Moon Bear gets cheaper financing now, but if the stock rises well above the \$25 conversion price (\$1,000 ÷ 40 shares), the bonds will convert and the new shares will dilute existing shareholders. Convertibles appeal most to management that expects the stock price to rise.

</MultipleChoice>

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

<MultipleChoice>

Grizzly Industries has stockholders' equity of \$4,000,000, no debt, and net income of \$600,000. It plans to borrow \$2,000,000 at 8% to buy equipment that will add \$240,000 a year to earnings before interest and taxes. Grizzly's income tax rate is 25%. Measuring return on equity against the \$4,000,000 of equity, what will Grizzly's return on equity be after the expansion?

- 11.00%
  > This divides net income of \$660,000 by total capital of \$6,000,000, debt included. Return on equity measures income against the owners' investment only.
- [o] 16.50%
  > Net income rises by (\$240,000 - \$160,000) × 75% = \$60,000, to \$660,000, and \$660,000 ÷ \$4,000,000 = 16.5%.
- 17.00%
  > This adds the \$80,000 of added pretax income without taxing it. At a 25% tax rate, net income rises by only \$60,000.
- 19.50%
  > This adds the new earnings after tax (\$240,000 × 75% = \$180,000) but leaves out the \$160,000 of interest on the new debt.

The new equipment earns \$240,000 before interest and taxes, and the debt costs \$2,000,000 × 8% = \$160,000 of interest, so pretax income rises \$80,000 and net income \$60,000, to \$660,000. Return on equity rises from 15% to \$660,000 ÷ \$4,000,000 = 16.5%. It rises because the new assets earn 9% after tax (\$180,000 ÷ \$2,000,000), more than the 6% after-tax cost of the debt. The price is more risk: debt-to-equity goes from 0 to 0.5, and net income now swings more with operating income.

</MultipleChoice>

---

## Modigliani-Miller and the Trade-Off Theory {/* #modigliani-miller-and-the-trade-off-theory */}

The Modigliani-Miller (M&M) propositions are the theoretical starting point for capital structure.

| Proposition | Assumption | Conclusion |
|---|---|---|
| **Without taxes** | Perfect capital markets, no taxes, no bankruptcy costs | Capital structure is **irrelevant**; firm value does not depend on the debt-equity mix |
| **With taxes** | Corporate taxes exist | Debt adds value through the **interest tax shield**; in theory the optimal structure is all debt |

Real companies do not borrow without limit, and the **trade-off theory** explains why. The tax benefit of debt must be weighed against the rising expected costs of **financial distress**: bankruptcy costs, conflicts between lenders and owners, and lost flexibility. The optimal structure is where the marginal benefit of the tax shield equals the marginal cost of distress. The exam tests this intuition, not M&M calculations.

<MultipleChoice>

Sloth Security's board is debating how much debt the company should carry. Under the trade-off theory, at what point does Sloth reach its optimal capital structure?

- [o] Where the marginal tax benefit of debt equals the marginal cost of distress
  > The trade-off theory weighs the tax shield of each added dollar of debt against the rising expected costs of financial distress. The optimum is where the two are equal at the margin.
- Where it is financed entirely with debt, which maximizes the interest tax shield
  > This is the conclusion of M&M with corporate taxes and no costs of distress. The trade-off theory adds those costs, which is why real companies stop well short of all debt.
- Where it has no debt and so faces no risk of financial distress at all
  > Avoiding debt gives up the interest tax shield. Under the trade-off theory, some debt adds value until the costs of distress catch up with the tax benefit.
- Where the debt-equity mix no longer has any effect on the value of the firm
  > This is M&M without taxes, in perfect markets with no bankruptcy costs, where capital structure is irrelevant at every mix.

Modigliani and Miller showed that without taxes, capital structure does not affect firm value, and that with corporate taxes, debt adds value through the interest tax shield, so in theory the best structure is all debt. The trade-off theory explains why companies do not borrow without limit: each added dollar of debt raises the expected costs of financial distress, such as bankruptcy costs, conflicts between lenders and owners, and lost flexibility. The optimal structure balances the two at the margin.

</MultipleChoice>
