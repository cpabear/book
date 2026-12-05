---
uid: far-long-term-liabilities-and-bonds
---

# Long-Term Liabilities and Bonds Payable

A **long-term liability** is an obligation the entity does not expect to settle within one year or the operating cycle, whichever is longer. Notes and bonds payable are the main examples, and they are where FAR tests long-term debt most heavily: you will price a bond, build an amortization schedule, compute interest expense with discounts, premiums, and issue costs, check whether a borrower has met its debt covenants, and account for debt that is changed, restructured, or retired early. Everything rests on one idea, present value, so the chapter starts there and then moves from notes, to bonds, to what happens when the terms of debt change.

## Time Value of Money Review {/* #time-value-of-money-review */}

A dollar received today is worth more than a dollar received in the future, because today's dollar can earn a return. Debt is therefore recorded at the **present value (PV)** of the payments it requires, discounted at the market rate of interest on the date the debt is issued. Two formulas cover almost every case:

$$
\text{Present Value of a Single Sum} = \frac{FV}{(1 + r)^n}
$$

$$
\text{Present Value of an Ordinary Annuity} = PMT \times \frac{1 - (1 + r)^{-n}}{r}
$$

Here $FV$ is the future value, $PMT$ is the periodic payment, $r$ is the interest rate per period, and $n$ is the number of periods. A bond combines the two: its price is the PV of the face value (a single sum) plus the PV of the interest payments (an annuity).

---

## Notes Payable at Present Value {/* #notes-payable-at-present-value */}

Long-term notes payable are recorded at the **present value** of their future cash flows, discounted at the market rate at issuance. When the note's stated rate equals the market rate, the PV equals the face amount.

Bear Co. issues a 3-year, \$100,000 note at 8% annual interest when the market rate is also 8%:

$$
\text{PV} = \$100{,}000 \times \frac{1}{(1.08)^3} + \$8{,}000 \times \frac{1 - (1.08)^{-3}}{0.08} = \$100{,}000
$$

```journal
Dr. Cash[a]                   100,000
    Cr. Notes payable[l]              100,000
```

### Noninterest-Bearing Notes {/* #noninterest-bearing-notes */}

A **noninterest-bearing note** has no stated interest rate, but no lender actually lends for free. The interest is built into the face amount, so a market rate must be **imputed** to find the note's present value. The difference between face value and PV is recorded as a **discount** and amortized to interest expense over the note's life.

Polar Co. issues a 2-year, \$50,000 noninterest-bearing note for cash when the market rate is 10%:

$$
\text{PV} = \frac{\$50{,}000}{(1.10)^2} = \$41{,}322
$$

```journal
Dr. Cash[a]                    41,322
Dr. Discount on notes payable[cl]   8,678
    Cr. Notes payable[l]               50,000
```

Year 1 interest expense is \$41,322 × 10% = \$4,132:

```journal
Dr. Interest expense[x]         4,132
    Cr. Discount on notes payable[cl]   4,132
```

---

## Bonds Payable {/* #bonds-payable */}

A **bond** is a formal debt instrument in which the issuer promises to pay the holder the **face (par) value** at maturity, typically \$1,000 per bond, plus periodic **interest payments** (coupons) at the **stated (coupon) rate**. Bonds come in several forms:

| Type            | Description                                   |
| --------------- | --------------------------------------------- |
| **Debenture**   | Unsecured; backed only by issuer's credit     |
| **Secured**     | Backed by specific collateral                 |
| **Convertible** | Can be converted into common stock            |
| **Callable**    | Issuer can retire early at a call price       |
| **Zero-coupon** | No periodic interest; issued at deep discount |

The stated rate fixes the cash interest. The **effective (market or yield) rate** is the return investors demand, and it sets the price. When the two differ, the bond sells at whatever price makes its yield equal the market rate:

| Coupon vs. Market | Issued At | Carrying Value |
|---|---|---|
| Coupon = Market | **Par** | Face value |
| Coupon > Market | **Premium** | Above face value |
| Coupon < Market | **Discount** | Below face value |

### Bond Pricing {/* #bond-pricing */}

A bond's issue price is the PV of its face value plus the PV of its interest payments, both discounted at the **market rate**.

Grizzly Inc. issues \$500,000 of 5-year, 8% bonds with semiannual interest payments when the market rate is 10%.

- Semiannual coupon: \$500,000 × 8% ÷ 2 = \$20,000
- Periods: 5 × 2 = 10
- Market rate per period: 10% ÷ 2 = 5%

$$
\text{PV of face} = \frac{\$500{,}000}{(1.05)^{10}} = \$306{,}956.63
$$

$$
\text{PV of interest payments} = \$20{,}000 \times \frac{1 - (1.05)^{-10}}{0.05} = \$154{,}434.70
$$

$$
\text{Issue price} = \$306{,}956.63 + \$154{,}434.70 = \$461{,}391.33 \approx \$461{,}391
$$

The coupon rate is below the market rate, so the bonds are issued at a **discount** of \$38,609 (\$500,000 - \$461,391).

```journal
Dr. Cash[a]                   461,391
Dr. Discount on bonds payable[cl]  38,609
    Cr. Bonds payable[l]              500,000
```

### Carrying Value and Issue Costs {/* #carrying-value-and-issue-costs */}

The bonds' **carrying value** is face value minus any unamortized discount, or plus any unamortized premium. It moves toward face value as the discount or premium is amortized, and it equals face value at maturity.

**Debt issue costs** (legal, accounting, and underwriting fees) are presented as a **direct deduction** from the carrying amount of the debt, just like a discount, not as a deferred asset. They are amortized to interest expense over the life of the debt using the effective interest method, so they raise the effective rate of the borrowing. If Grizzly Inc. pays \$12,000 of fees to issue its bonds, it records:

```journal
Dr. Debt issue costs[cl]       12,000
    Cr. Cash[a]                        12,000
```

The bonds' net carrying amount is then \$449,391 (\$461,391 - \$12,000). The effective rate becomes the rate that discounts the bond payments to that amount, about 5.33% per half-year instead of 5%, so first-period interest expense would be about \$23,960 (\$449,391 × 5.332%) rather than the \$23,070 computed below. To keep the numbers simple, the rest of the Grizzly example ignores issue costs.

### Amortizing a Discount or Premium {/* #amortizing-a-discount-or-premium */}

GAAP requires the **effective interest method**. It applies a constant rate (the market rate at issuance) to the carrying value each period, so interest expense always reflects the true cost of the borrowing:

$$
\text{Interest Expense} = \text{Carrying Value} \times \text{Market Rate per Period}
$$

$$
\text{Amortization} = \text{Interest Expense} - \text{Cash Interest Paid}
$$

**Period 1 for Grizzly Inc.:**

$$
\text{Interest Expense} = \$461{,}391 \times 5\% = \$23{,}070
$$

$$
\text{Amortization} = \$23{,}070 - \$20{,}000 = \$3{,}070
$$

```journal
Dr. Interest expense[x]        23,070
    Cr. Discount on bonds payable[cl]   3,070
    Cr. Cash[a]                        20,000
```

New carrying value = \$461,391 + \$3,070 = \$464,461. The schedule continues the same way:

| Period | Beginning Carrying Value | Interest Expense (5%) | Cash Paid (4%) | Discount Amortized | Ending Carrying Value |
|---|--:|--:|--:|--:|--:|
| 1 | \$461,391 | \$23,070 | \$20,000 | \$3,070 | \$464,461 |
| 2 | \$464,461 | \$23,223 | \$20,000 | \$3,223 | \$467,684 |
| 3 | \$467,684 | \$23,384 | \$20,000 | \$3,384 | \$471,068 |

The carrying value keeps rising until it reaches the \$500,000 face value at maturity. Because the carrying value grows, interest expense on a **discount** bond **increases** each period. For a **premium** bond the pattern reverses: the carrying value shrinks, so interest expense **decreases**.

The **straight-line method**, which allocates the same amount of discount or premium to each period, is permitted only if the results are **not materially different** from the effective interest method. For Grizzly Inc., straight-line amortization would be \$38,609 ÷ 10 = \$3,861 per period, giving interest expense of \$23,861 every period.

<MultipleChoice>

On January 1, Year 1, Polar Co. issued \$1,000,000 of five-year, 8% bonds for \$924,184, a price that yields 10%. Interest is payable each December 31. Polar amortizes the discount using the effective interest method. What amount should Polar report as interest expense on the bonds for Year 2?

- [o] \$93,660
  > Year 1 amortization of \$12,418 (\$92,418 - \$80,000) raises the carrying amount to \$936,602, and 10% of that is \$93,660.
- \$95,026
  > This applies 10% to the carrying amount at the end of Year 2 (\$950,262). Interest for a year accrues on the balance outstanding during it, which is the carrying amount at the start of the year.
- \$95,163
  > This is straight-line amortization: \$80,000 of cash interest plus one-fifth of the \$75,816 discount. Straight-line is allowed only when it is not materially different from the effective interest method, and Polar uses the effective interest method.
- \$100,000
  > This applies the 10% market rate to the \$1,000,000 face amount. The effective interest method applies the market rate to the carrying amount, which is below face while a discount remains.

Under the effective interest method, interest expense is the carrying amount at the start of the period times the market rate. Year 1 expense is \$92,418 (\$924,184 × 10%), of which \$80,000 is paid in cash and \$12,418 amortizes the discount, so the carrying amount at December 31, Year 1, is \$936,602. Year 2 expense is \$936,602 × 10% = \$93,660:

```journal
Dec 31, Year 2
Dr. Interest expense[x]        93,660
    Cr. Discount on bonds payable[cl]   13,660
    Cr. Cash[a]                        80,000
```

Because the carrying amount of a discount bond rises each year, so does its interest expense.

</MultipleChoice>

---

## Bonds Issued Between Interest Dates {/* #bonds-issued-between-interest-dates */}

When bonds are issued between interest payment dates, the buyer pays the issuer **accrued interest** from the last interest date to the issue date. The issuer then pays a full interest payment on the next interest date, so the buyer gets its money back and ends up with interest only for the time it actually held the bond.

Kodiak Partners issues \$200,000 of 6% bonds (interest paid semiannually on January 1 and July 1) at par on March 1. Accrued interest is \$200,000 × 6% × 2/12 = \$2,000:

```journal
Dr. Cash[a]                   202,000
    Cr. Bonds payable[l]              200,000
    Cr. Interest payable[l]             2,000
```

On July 1, Kodiak Partners pays the full semiannual interest of \$6,000. Only \$4,000 (four months) is interest expense:

```journal
Dr. Interest payable[l]         2,000
Dr. Interest expense[x]         4,000
    Cr. Cash[a]                         6,000
```

## Year-End Accrual {/* #year-end-accrual */}

If the fiscal year-end falls between interest payment dates, accrue interest from the last payment date to year-end. Bear Co. has \$300,000 of 8% bonds (interest paid semiannually on April 1 and October 1) and a December 31 year-end. Accrued interest from October 1 to December 31 (3 months):

$$
\$300{,}000 \times 8\% \times \frac{3}{12} = \$6{,}000
$$

```journal
Dr. Interest expense[x]         6,000
    Cr. Interest payable[l]             6,000
```

If the bonds were issued at a premium or discount, the issuer also records amortization for the three months.

---

## Debt Covenants {/* #debt-covenants */}

Lenders protect themselves with **covenants**, which are conditions written into the debt agreement. Some limit what the borrower may do (for example, pay dividends above a set amount). Others require the borrower to maintain financial ratios, such as a minimum current ratio or a maximum debt-to-equity ratio. Violating a covenant is a **technical default**, even if every payment has been made on time.

Checking compliance is a calculation exercise: compute each ratio using the **definitions in the agreement**, which may differ from textbook definitions, and compare it with the required level.

Bear Co.'s loan agreement requires a current ratio of at least 1.5, a debt-to-equity ratio of no more than 2.0, and times interest earned of at least 3.0. At year-end, Bear Co. reports current assets of \$900,000, current liabilities of \$500,000, total liabilities of \$1,800,000, total equity of \$1,000,000, earnings before interest and taxes of \$300,000, and interest expense of \$120,000.

| Covenant | Calculation | Result | Required | Met? |
|---|---|---|---|---|
| Current ratio | \$900,000 ÷ \$500,000 | 1.8 | At least 1.5 | Yes |
| Debt-to-equity | \$1,800,000 ÷ \$1,000,000 | 1.8 | No more than 2.0 | Yes |
| Times interest earned | \$300,000 ÷ \$120,000 | 2.5 | At least 3.0 | No |

Bear Co. has violated the interest coverage covenant. A violation matters for classification when it makes the debt **callable** by the lender. In that case the entire debt is reclassified as a **current liability**, unless one of two exceptions applies:

1. **Waiver.** Before the financial statements are issued (or available to be issued), the lender waives or loses its right to demand repayment for more than one year from the balance sheet date.
2. **Grace period.** The agreement gives the borrower a grace period to cure the violation, and it is probable that the borrower will cure it within that period.

---

## Changing the Terms of Debt {/* #changing-the-terms-of-debt */}

Borrowers and lenders often renegotiate debt: a lower rate, a longer maturity, a smaller principal. The accounting depends on two questions, asked in order. First, is the change a **troubled debt restructuring**? If not, is it a **modification** or an **extinguishment**?

### Troubled Debt Restructuring {/* #troubled-debt-restructuring */}

A **troubled debt restructuring (TDR)** occurs when the creditor, because of the debtor's **financial difficulty**, grants a **concession** it would not otherwise consider. Both elements are required. Signs of financial difficulty include a current or probable default, bankruptcy proceedings, substantial doubt about the debtor's ability to continue as a going concern, and an inability to obtain funds elsewhere at market rates. A concession exists when the debtor's effective borrowing rate on the restructured debt is **lower** than the effective rate on the old debt. The debtor accounts for a TDR under ASC 470-60, and the method depends on how the debt is settled or changed.

#### Transfer of Assets {/* #transfer-of-assets */}

The debtor first adjusts the transferred asset to fair value, recognizing an ordinary gain or loss on disposition. It then recognizes a **gain on restructuring** for the excess of the debt's carrying amount over the asset's fair value.

Panda Industries settles a \$500,000 note by transferring land with a book value of \$300,000 and a fair value of \$350,000:

- Gain on disposition of land: \$350,000 - \$300,000 = \$50,000
- Gain on restructuring: \$500,000 - \$350,000 = \$150,000

```journal
Dr. Notes payable[l]          500,000
    Cr. Land[a]                       300,000
    Cr. Gain on disposition of land[g]    50,000
    Cr. Gain on restructuring[g]      150,000
```

#### Equity Transfer {/* #equity-transfer */}

If the debtor issues equity instead, it records the shares at fair value. The difference between the carrying amount of the debt and the fair value of the shares is a gain on restructuring.

#### Modification of Terms {/* #modification-of-terms */}

When the terms are modified, the debtor compares the **total undiscounted future cash payments** under the new terms with the **carrying amount** of the debt (including accrued interest):

- **Future payments exceed the carrying amount:** no gain is recognized. The debtor computes a new effective interest rate that equates the future payments with the carrying amount and applies it prospectively.
- **Future payments are less than the carrying amount:** the debtor recognizes a gain for the difference and reduces the carrying amount to the total future payments. Every later payment then reduces the liability, so no interest expense is recognized for the rest of the term.

Sloth Security owes a \$500,000 note plus \$50,000 of accrued interest. Because Sloth is in financial difficulty, the lender reduces the principal to \$400,000, forgives the accrued interest, and lowers the rate to 5% for the remaining 2 years. Future payments total \$440,000 (\$400,000 principal + 2 × \$20,000 interest), which is less than the \$550,000 carrying amount, so Sloth recognizes a \$110,000 gain:

```journal
Dr. Notes payable[l]          500,000
Dr. Interest payable[l]        50,000
    Cr. Restructured note payable[l]  440,000
    Cr. Gain on restructuring[g]      110,000
```

Creditors no longer apply separate TDR accounting. ASU 2022-02 eliminated the creditor TDR recognition and measurement guidance for entities that apply the current expected credit loss (CECL) model in ASC 326. A creditor now accounts for the change under the general loan modification guidance and measures credit losses under CECL. The rules above are for the **debtor**.

<MultipleChoice>

At December 31, Year 1, Grizzly Inc. owes its bank an \$800,000 note plus \$80,000 of accrued interest. Because Grizzly is in financial difficulty, the bank agrees on that date to forgive the accrued interest, reduce the principal to \$600,000, and lower the interest rate to 6%, payable each December 31, for the remaining three years. The current market rate for similar loans is 10%. What amount should Grizzly report as a gain on restructuring for Year 1?

- \$92,000
  > This compares the \$708,000 of future payments with the \$800,000 principal alone. The carrying amount of the debt also includes the \$80,000 of accrued interest.
- [o] \$172,000
  > The \$880,000 carrying amount, including accrued interest, exceeds the \$708,000 of total future payments (\$600,000 of principal plus three payments of \$36,000) by \$172,000.
- \$200,000
  > This is only the reduction in principal. The gain compares the whole carrying amount, including the forgiven interest, with all the payments still due, including interest.
- \$280,000
  > This compares the carrying amount with the new \$600,000 principal and leaves out the \$108,000 of interest still to be paid, which is part of the future cash payments.

In a troubled debt restructuring by modification of terms, Grizzly compares the total undiscounted future cash payments under the new terms with the carrying amount of the debt. The future payments are \$600,000 + 3 × \$36,000 = \$708,000, less than the \$880,000 carrying amount, so Grizzly recognizes a \$172,000 gain and carries the restructured debt at \$708,000. Each later payment reduces that liability, so Grizzly recognizes no interest expense for the rest of the term. The 10% market rate is not used, because the test uses undiscounted payments.

```journal
Dec 31, Year 1
Dr. Notes payable[l] 800,000
Dr. Interest payable[l] 80,000
    Cr. Restructured note payable[l] 708,000
    Cr. Gain on restructuring[g] 172,000
```

</MultipleChoice>

### Modification or Extinguishment {/* #modification-or-extinguishment */}

If the change is not a TDR, ASC 470-50 asks whether the new terms are **substantially different** from the old ones. They are if the present value of the cash flows under the new terms differs by **at least 10%** from the present value of the remaining cash flows under the original terms, with both discounted at the **original effective interest rate**.

| | Extinguishment (difference of 10% or more) | Modification (difference under 10%) |
|---|---|---|
| Old debt | Derecognized | Kept on the books |
| New debt | Recorded at fair value | Carrying amount continues; a new effective rate is applied prospectively |
| Gain or loss | Recognized now | None |
| Fees paid to the lender | Included in the gain or loss | Amortized as an adjustment of interest expense |
| Third-party costs | Treated as issue costs of the new debt | Expensed as incurred |

For example, if the remaining cash flows on Grizzly Inc.'s note have a present value of \$1,000,000 and the cash flows under the proposed new terms have a present value of \$880,000 (both at the original rate), the 12% difference makes the change an extinguishment.

---

## Extinguishment of Debt {/* #extinguishment-of-debt */}

When bonds are retired before maturity (called, or repurchased on the open market), the difference between the **reacquisition price** and the **net carrying amount** is a gain or loss. The net carrying amount is face value plus any unamortized premium, or minus any unamortized discount and issue costs.

$$
\text{Gain (Loss)} = \text{Net Carrying Amount} - \text{Reacquisition Price}
$$

Cub Entertainment retires \$100,000 face value bonds (carrying value \$97,200) at 102:

- Reacquisition price = \$100,000 × 102% = \$102,000
- Unamortized discount = \$100,000 - \$97,200 = \$2,800
- Loss = \$97,200 - \$102,000 = \$4,800

```journal
Dr. Bonds payable[l]          100,000
Dr. Loss on extinguishment[lo]  4,800
    Cr. Discount on bonds payable[cl]   2,800
    Cr. Cash[a]                       102,000
```

The gain or loss is reported in **income from continuing operations**. The extraordinary item classification no longer exists.

<MultipleChoice>

On July 1, Year 3, immediately after paying semiannual interest, Polar Co. called all \$500,000 face amount of its outstanding bonds at 101. On that date, the unamortized discount on the bonds was \$12,000, the unamortized debt issue costs were \$3,000, and the bonds were trading at 99. What amount should Polar report as a loss on extinguishment of debt for Year 3?

- \$5,000
  > This compares the call price with face value. The loss is measured against the net carrying amount, which is below face by the unamortized discount and issue costs.
- \$8,000
  > This deducts the issue costs but not the \$12,000 unamortized discount in computing the net carrying amount.
- \$17,000
  > This deducts the discount but not the \$3,000 of unamortized issue costs, which are presented as a direct deduction from the debt, like a discount.
- [o] \$20,000
  > The reacquisition price of \$505,000 exceeds the net carrying amount of \$485,000 (\$500,000 - \$12,000 - \$3,000) by \$20,000.

The reacquisition price is \$500,000 × 101% = \$505,000. The net carrying amount is face value less the unamortized discount and debt issue costs: \$500,000 - \$12,000 - \$3,000 = \$485,000. The \$20,000 difference is a loss, reported in income from continuing operations. The market price of 99 is not used, because Polar paid the call price.

```journal
Jul 1, Year 3
Dr. Bonds payable[l] 500,000
Dr. Loss on extinguishment[lo] 20,000
    Cr. Discount on bonds payable[cl] 12,000
    Cr. Debt issue costs[cl] 3,000
    Cr. Cash[a] 505,000
```

</MultipleChoice>

---

## Convertible Bonds and Induced Conversions {/* #convertible-bonds-and-induced-conversions */}

**Convertible bonds** let the holder exchange the bonds for a fixed number of the issuer's common shares. For most convertible debt, the issuer records the entire proceeds as a single liability, exactly like ordinary bonds. (The main exceptions are a conversion feature that must be separated as a derivative and debt issued at a substantial premium.) When holders convert under the original terms, the issuer moves the carrying amount of the debt, including any unamortized discount or premium, into equity. **No gain or loss** is recognized.

Sometimes an issuer wants holders to convert early, so it sweetens the deal for a limited time, for example by offering more shares than the original terms require. This is an **induced conversion**. The issuer recognizes an **expense** equal to the fair value of all securities and other consideration transferred in excess of the fair value of the securities issuable under the original conversion terms, measured on the date the holder accepts the offer.

Polar Co. has \$1,000,000 of convertible bonds outstanding with a carrying amount of \$980,000. Each \$1,000 bond converts into 20 shares of \$1 par common stock. To induce conversion, Polar offers 25 shares per bond, and all holders accept when the stock's fair value is \$60 per share.

- Shares under the original terms: 1,000 bonds × 20 = 20,000 shares
- Shares issued: 1,000 bonds × 25 = 25,000 shares
- Induced conversion expense: 5,000 extra shares × \$60 = \$300,000

```journal
Dr. Bonds payable[l]              1,000,000
Dr. Induced conversion expense[x]   300,000
    Cr. Discount on bonds payable[cl]       20,000
    Cr. Common stock[e]                     25,000
    Cr. Additional paid-in capital[e]    1,255,000
```

ASU 2024-04, eligible for testing since January 1, 2026, clarifies which settlements qualify. A settlement is accounted for as an induced conversion only if the offer gives the holder at least the consideration, in form and amount, issuable under the existing conversion privileges, tested on the date the holder accepts. If the conversion terms were changed within the past year in a modification that was not accounted for as an extinguishment, the comparison uses the terms that existed one year earlier. The guidance also applies to debt with cash conversion features and to debt that is not currently convertible, as long as the conversion feature was substantive both when the debt was issued and when the offer is accepted. A settlement that fails the test is accounted for as a debt extinguishment.
