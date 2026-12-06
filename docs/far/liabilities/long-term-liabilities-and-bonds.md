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

A note given in exchange for property, goods, or services follows the same idea. When the note bears no interest, or a rate that is unreasonably low, the note and the asset are recorded at the **fair value of the property, goods, or services** or at the **market value of the note**, whichever is more clearly determinable. A cash price for the asset is usually the clearer measure. Only when neither amount can be determined does the buyer impute an interest rate, one close to what an independent lender would charge it, and record the present value of the note. Grizzly Inc. gives a 2-year, \$60,000 noninterest-bearing note for a truck with a cash price of \$50,000. The truck and the note are recorded at \$50,000, and the \$10,000 discount is amortized to interest expense over the two years using the effective interest method:

```journal
Dr. Truck[a] 50,000
Dr. Discount on notes payable[cl] 10,000
    Cr. Notes payable[l] 60,000
```

<MultipleChoice>

On January 1, Year 1, Bear Co. bought a machine by giving the seller a \$150,000 noninterest-bearing note due December 31, Year 3. The machine's cash price was \$118,000, and the seller's list price was \$125,000. Bear's incremental borrowing rate is 9%, and the present value of \$1 at 9% for three periods is 0.772183. At what amount should Bear record the machine?

- \$115,827
  > This imputes the 9% rate (\$150,000 × 0.772183). A rate is imputed only when neither the fair value of the property nor the market value of the note can be determined, and here the machine's cash price is known.
- [o] \$118,000
  > The machine's cash price is its fair value, the more clearly determinable amount, so the machine and the note are both recorded at \$118,000.
- \$125,000
  > This uses the list price. A list price is an asking price, not necessarily what buyers pay; the \$118,000 cash price is the machine's fair value.
- \$150,000
  > This records the machine at the note's face amount. The face includes interest for three years, which is separated as a discount and charged to interest expense over the note's life.

A noninterest-bearing note exchanged for property is recorded at the fair value of the property or the market value of the note, whichever is more clearly determinable. The cash price gives the machine's fair value, so Bear records the machine and the note at \$118,000. The other \$32,000 of the face amount is interest: Bear records it as a discount and amortizes it by the effective interest method over the three years, at the rate implicit in the exchange (about 8.3%).

```journal
Jan 1, Year 1
Dr. Machine[a] 118,000
Dr. Discount on notes payable[cl] 32,000
    Cr. Notes payable[l] 150,000
```

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Polar Co. issued \$500,000 of 10-year bonds with a stated interest rate of 9%, payable each December 31. On that date, the market rate for bonds of similar risk and maturity was 8%. Did Polar issue the bonds at a premium or at a discount, and what amount of interest will it pay in cash each December 31, respectively?

- Discount; \$40,000
  > This swaps the roles of the two rates, as if the coupon were 8% and investors demanded 9%. The stated rate fixes the cash interest, and the market rate sets the price.
- Discount; \$45,000
  > The cash interest is right, but the direction is backward. A bond that pays more than the market rate is worth more than its face value, so it sells at a premium.
- Premium; \$40,000
  > The bonds do sell at a premium, but the cash interest comes from the stated rate, not the market rate: \$500,000 × 9% = \$45,000.
- [o] Premium; \$45,000
  > The 9% coupon is above the 8% market rate, so investors pay more than face value, and Polar pays the stated 9% on the face amount each year.

The stated rate and the face amount fix the cash Polar pays: \$500,000 × 9% = \$45,000 each December 31, whatever the bonds sold for. The market rate sets the price. Investors who can earn only 8% on similar bonds will pay more than \$500,000 for bonds that pay 9%, so the bonds sell at a premium, and their carrying value starts above face value.

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Panda Industries issued \$200,000 of five-year, 10% bonds that pay interest each June 30 and December 31. The market rate for similar bonds was 8%. Present value factors are:

| Factor | 4%, 10 periods | 8%, 5 periods |
|---|---:|---:|
| Present value of \$1 | 0.675564 | 0.680583 |
| Present value of an ordinary annuity of \$1 | 8.110896 | 3.992710 |
| Present value of an annuity due of \$1 | 8.435332 | 4.312127 |

What amount did Panda receive for the bonds?

- \$200,000
  > This treats the bonds as issued at par, which happens only when the coupon rate equals the market rate. Both the face amount and the coupons are discounted at the 8% market rate, and a 10% coupon makes the bonds worth more than face.
- \$215,971
  > This uses annual factors (8% for five periods) and a \$20,000 annual coupon. Interest is paid semiannually, so the bonds have 10 periods at 4%, with a \$10,000 coupon each period.
- [o] \$216,222
  > The face amount is worth \$135,113 (\$200,000 × 0.675564) and the ten \$10,000 coupons \$81,109 (\$10,000 × 8.110896), both discounted at 4% per half-year.
- \$219,466
  > This values the coupons with the annuity due factor, as if each were paid at the start of a period. Bond interest is paid at the end of each period, so the ordinary annuity factor applies.

With semiannual payments, the 8% market rate becomes 4% per period over 10 periods, and each coupon is \$200,000 × 10% ÷ 2 = \$10,000. The issue price is the present value of the face amount plus the present value of the coupons: \$135,113 + \$81,109 = \$216,222. The 10% coupon is above the 8% market rate, so the bonds sell at a premium of \$16,222:

```journal
Jan 1, Year 1
Dr. Cash[a] 216,222
    Cr. Bonds payable[l] 200,000
    Cr. Premium on bonds payable[l] 16,222
```

</MultipleChoice>

### Carrying Value and Issue Costs {/* #carrying-value-and-issue-costs */}

The bonds' **carrying value** is face value minus any unamortized discount, or plus any unamortized premium. It moves toward face value as the discount or premium is amortized, and it equals face value at maturity.

**Debt issue costs** (legal, accounting, and underwriting fees) are presented as a **direct deduction** from the carrying amount of the debt, just like a discount, not as a deferred asset. They are amortized to interest expense over the life of the debt using the effective interest method, so they raise the effective rate of the borrowing. If Grizzly Inc. pays \$12,000 of fees to issue its bonds, it records:

```journal
Dr. Debt issue costs[cl]       12,000
    Cr. Cash[a]                        12,000
```

The bonds' net carrying amount is then \$449,391 (\$461,391 - \$12,000). The effective rate becomes the rate that discounts the bond payments to that amount, about 5.33% per half-year instead of 5%, so first-period interest expense would be about \$23,960 (\$449,391 × 5.332%) rather than the \$23,070 computed below. To keep the numbers simple, the rest of the Grizzly example ignores issue costs.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp. issued \$400,000 of 10-year, 6% bonds that pay interest each June 30 and December 31, when the market rate for similar bonds was 8%. Kodiak paid \$8,000 of underwriting and legal fees to issue the bonds. Present value factors at 4% for 20 periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.456387 |
| Present value of an ordinary annuity of \$1 | 13.590326 |
| Present value of an annuity due of \$1 | 14.133939 |

What amount should Kodiak report as the carrying amount of the bonds immediately after issuance?

- [o] \$337,639
  > The bonds sell for \$345,639 (\$400,000 × 0.456387 + \$12,000 × 13.590326), and the \$8,000 of issue costs is deducted directly from that carrying amount.
- \$344,162
  > This values the coupons with the annuity due factor, as if each were paid at the start of a period. Bond interest is paid at the end of each period, so the ordinary annuity factor applies.
- \$345,639
  > This is the issue price before issue costs. Debt issue costs are presented as a direct deduction from the carrying amount of the debt, like a discount, not as a separate asset.
- \$392,000
  > This treats the bonds as issued at par. The 6% coupon is below the 8% market rate, so the bonds sell at a discount: both the face amount and the coupons are discounted at the market rate.

The issue price is the present value of the face amount plus the present value of the 20 semiannual coupons of \$12,000 (\$400,000 × 6% ÷ 2), both at the market rate of 4% per half-year: \$182,555 + \$163,084 = \$345,639. Debt issue costs reduce the carrying amount, so the bonds start at \$345,639 - \$8,000 = \$337,639. The discount and the issue costs are both amortized to interest expense by the effective interest method, at a rate a little above 4% per half-year.

```journal
Jan 1, Year 1
Dr. Cash[a] 337,639
Dr. Discount on bonds payable[cl] 54,361
Dr. Debt issue costs[cl] 8,000
    Cr. Bonds payable[l] 400,000
```

</MultipleChoice>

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

<MultipleChoice>

On April 1, Year 1, Polar Co. issued 500 of its \$1,000, 6% bonds at 103 plus accrued interest. The bonds are dated January 1, Year 1, mature in 10 years, and pay interest each January 1 and July 1. What amount of cash did Polar receive from the bond issue?

- \$507,500
  > This adds the accrued interest to the face amount but leaves out the premium. The bonds sold at 103% of face, \$515,000.
- \$515,000
  > This is the price of the bonds alone. Because they were sold between interest dates, the buyers also paid three months of accrued interest, which Polar returns to them in the July 1 payment.
- [o] \$522,500
  > The buyers paid the \$515,000 price (103% of \$500,000) plus \$7,500 of interest accrued from January 1 to April 1 (\$500,000 × 6% × 3/12).
- \$530,000
  > This adds a full six months of interest (\$15,000). The buyers pay only the interest accrued from the last interest date, January 1, to the date of sale, which is three months.

Bonds sold between interest dates are priced as a percentage of face, and the buyers also pay the interest accrued since the last interest date, because Polar will pay a full six months of interest on July 1. Polar receives \$515,000 + \$7,500 = \$522,500:

```journal
Apr 1, Year 1
Dr. Cash[a] 522,500
    Cr. Bonds payable[l] 500,000
    Cr. Premium on bonds payable[l] 15,000
    Cr. Interest payable[l] 7,500
```

</MultipleChoice>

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

<MultipleChoice>

On March 1, Year 1, Bear Co. issued \$400,000 of 6% bonds at par. The bonds are dated March 1, Year 1, mature in 10 years, and pay interest each March 1 and September 1. Bear's fiscal year ends December 31. What amount should Bear report as interest expense on the bonds for Year 1?

- \$8,000
  > This is only the interest accrued from September 1 to December 31. Year 1 expense also includes the six months of interest Bear paid on September 1.
- \$12,000
  > This is the cash Bear paid on September 1. The four months of interest from September 1 to December 31 have been incurred but not paid, so Bear accrues them at year-end.
- [o] \$20,000
  > The bonds were outstanding for ten months of Year 1: \$12,000 paid on September 1 plus \$8,000 accrued for September through December.
- \$24,000
  > This is a full year of interest. The bonds were issued on March 1, so Year 1 bears only ten months of it.

Bear pays \$400,000 × 6% × 6/12 = \$12,000 on September 1 for March through August. At December 31, four more months of interest have accrued, \$400,000 × 6% × 4/12 = \$8,000, and Bear records it:

```journal
Dec 31, Year 1
Dr. Interest expense[x] 8,000
    Cr. Interest payable[l] 8,000
```

Year 1 interest expense is \$12,000 + \$8,000 = \$20,000, and the \$8,000 is reported as interest payable. The bonds were issued at par, so there is no premium or discount to amortize.

</MultipleChoice>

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

<MultipleChoice>

At December 31, Year 1, Bear Co. violated a covenant in its loan agreement, which made its \$2,000,000 long-term note payable callable by the lender on demand. Bear will issue its Year 1 financial statements on March 15, Year 2. Which of the following would allow Bear to continue to report the note as a noncurrent liability at December 31, Year 1?

- A waiver, signed February 20, Year 2, of the lender's right to demand repayment until December 1, Year 2
  > The waiver must cover more than one year from the balance sheet date. Through December 1, Year 2, is only 11 months, so the note is still a current liability.
- A waiver, signed April 10, Year 2, of the lender's right to demand repayment until April 1, Year 3
  > This waiver runs long enough, but it was signed after Bear issued its statements. Only a waiver obtained before the statements are issued can change the classification.
- A 60-day grace period to cure the violation, which Bear does not expect to be able to cure in time
  > A grace period keeps the debt noncurrent only if it is probable that the borrower will cure the violation within it.
- [o] A waiver, signed February 20, Year 2, of the lender's right to demand repayment until April 1, Year 3
  > The lender gave up its right to demand repayment for more than one year from December 31, Year 1, and did so before the statements were issued.

Debt that is callable at the balance sheet date because of a covenant violation is a current liability unless, before the statements are issued, the lender waives or loses its right to demand repayment for more than one year from the balance sheet date, or the agreement provides a grace period in which a cure is probable. Only the waiver signed February 20, Year 2, and running to April 1, Year 3, meets the test: Bear obtained it before March 15, Year 2, and it covers 15 months from December 31, Year 1.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s loan agreement requires times interest earned of at least 3.0, defined as earnings before interest and taxes divided by interest expense. For Year 1, Kodiak reported net income of \$180,000 after deducting income tax expense of \$60,000 and interest expense of \$80,000. Kodiak also paid dividends of \$50,000 during Year 1, and its current ratio at December 31, Year 1, was 1.6. What is Kodiak's times interest earned for Year 1 under the agreement?

- 2.25
  > This divides net income by interest expense. The agreement uses earnings before interest and taxes, so both the interest and the income tax expense are added back first.
- 3.00
  > This divides pretax income (\$180,000 + \$60,000) by interest expense. Pretax income is already after interest, so the \$80,000 of interest must be added back as well.
- 3.25
  > This adds back the interest but not the income tax expense. Earnings before interest and taxes is before both.
- [o] 4.00
  > Earnings before interest and taxes are \$320,000 (\$180,000 + \$60,000 + \$80,000), and \$320,000 ÷ \$80,000 = 4.00.

Compliance is measured with the definitions in the agreement. Earnings before interest and taxes are net income plus income tax expense plus interest expense: \$180,000 + \$60,000 + \$80,000 = \$320,000. Times interest earned is \$320,000 ÷ \$80,000 = 4.00, above the required 3.0, so Kodiak meets the covenant. A candidate who divided net income by interest (2.25) would wrongly conclude that the covenant was violated and the debt might be callable. The dividends and the current ratio do not enter this calculation.

</MultipleChoice>

---

## Changing the Terms of Debt {/* #changing-the-terms-of-debt */}

Borrowers and lenders often renegotiate debt: a lower rate, a longer maturity, a smaller principal. The accounting depends on two questions, asked in order. First, is the change a **troubled debt restructuring**? If not, is it a **modification** or an **extinguishment**?

### Troubled Debt Restructuring {/* #troubled-debt-restructuring */}

A **troubled debt restructuring (TDR)** occurs when the creditor, because of the debtor's **financial difficulty**, grants a **concession** it would not otherwise consider. Both elements are required. Signs of financial difficulty include a current or probable default, bankruptcy proceedings, substantial doubt about the debtor's ability to continue as a going concern, and an inability to obtain funds elsewhere at market rates. A concession exists when the debtor's effective borrowing rate on the restructured debt is **lower** than the effective rate on the old debt. The debtor accounts for a TDR under ASC 470-60, and the method depends on how the debt is settled or changed.

<MultipleChoice>

Which of the following is a troubled debt restructuring for the borrower?

- A borrower with a strong credit rating has its rate lowered to the market rate
  > A lower rate alone is not enough. The borrower must also be in financial difficulty, and a borrower with strong credit is not; the change is tested as a modification or an extinguishment instead.
- [o] A borrower in default has its rate lowered below the old note's effective rate
  > Both elements are present: a default is a sign of financial difficulty, and an effective rate lower than on the old debt is a concession.
- A borrower in default has its maturity extended at a higher effective rate
  > The borrower is in financial difficulty, but the lender grants no concession: the effective rate on the restructured debt is higher than on the old debt, not lower.
- A borrower in default repays the note with a market-rate loan from another bank
  > The original lender is repaid in full and grants nothing, and a borrower that can borrow elsewhere at market rates has received no concession. The old note is simply extinguished.

A troubled debt restructuring requires both financial difficulty on the debtor's part and a concession by the creditor that it would not otherwise grant. The concession test compares the debtor's effective borrowing rate on the restructured debt with the effective rate on the old debt: a lower rate is a concession. Only the borrower in default whose rate is cut below the old effective rate has both elements, so only that change is accounted for as a troubled debt restructuring. Changes that are not troubled debt restructurings go to the test for modification or extinguishment.

</MultipleChoice>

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

<MultipleChoice>

Panda Industries is in financial difficulty and owes its bank a \$600,000 note plus \$60,000 of accrued interest. The bank agrees to accept land in full settlement of the debt. Panda carries the land at \$350,000, and its fair value is \$480,000. What amount should Panda report as a gain on restructuring?

- \$120,000
  > This compares the land's fair value with the \$600,000 principal alone. The carrying amount of the debt settled also includes the \$60,000 of accrued interest.
- \$130,000
  > This is the gain on disposing of the land (\$480,000 - \$350,000), which Panda reports separately. The gain on restructuring is the excess of the debt's carrying amount over the land's fair value.
- [o] \$180,000
  > The \$660,000 carrying amount of the debt, including accrued interest, exceeds the \$480,000 fair value of the land by \$180,000.
- \$310,000
  > This is Panda's total gain, measured against the land's book value. Panda first adjusts the land to fair value, which produces a separate \$130,000 gain on disposition, and only the rest is a gain on restructuring.

When a debtor settles debt by transferring an asset, it first remeasures the asset to fair value and recognizes the \$130,000 gain on disposition. It then recognizes a gain on restructuring for the excess of the debt's carrying amount, including accrued interest, over that fair value: \$660,000 - \$480,000 = \$180,000.

```journal
Dr. Notes payable[l] 600,000
Dr. Interest payable[l] 60,000
    Cr. Land[a] 350,000
    Cr. Gain on disposition of land[g] 130,000
    Cr. Gain on restructuring[g] 180,000
```

</MultipleChoice>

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

<MultipleChoice>

Grizzly Inc. has a \$1,000,000, 9% note payable that it issued at par and that has four years remaining. Grizzly is not in financial difficulty. On January 1, Year 3, the lender agrees to lower the interest rate to 6.5% for the rest of the term, and no fees are paid. Discounted at the note's original 9% effective rate, the cash flows under the new terms have a present value of \$919,000. At the 7% current market rate, the fair value of the modified note is \$983,000. What amount, if any, should Grizzly recognize as a gain on the change in terms?

- [o] \$0
  > The present value of the new cash flows at the original rate is 8.1% below the \$1,000,000 present value of the old ones, short of 10%, so the change is a modification: no gain, and a new effective rate applies from now on.
- \$17,000
  > This treats the change as an extinguishment and records the new note at its \$983,000 fair value. Extinguishment accounting applies only when the present values differ by at least 10%.
- \$81,000
  > This is the difference in present values at the original rate. That difference decides whether the terms are substantially different; it is never itself recorded as a gain.
- \$100,000
  > This is the undiscounted interest Grizzly will save (2.5% × \$1,000,000 × 4 years). In a modification, the lower interest shows up over the remaining term through a new effective rate, not as a gain now.

Because Grizzly is not in financial difficulty, the change is not a troubled debt restructuring, so the 10% test decides between modification and extinguishment. The note was issued at par, so the remaining cash flows under the original terms are worth \$1,000,000 at 9%. The new cash flows are worth \$919,000 at the same rate, a difference of \$81,000, or 8.1%. That is less than 10%, so the terms are not substantially different. Grizzly keeps the note at its \$1,000,000 carrying amount, recognizes no gain, and from now on uses the effective rate that equates the new payments with that amount (here 6.5%). The note's fair value would matter only in an extinguishment.

</MultipleChoice>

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

<MultipleChoice>

On July 1, Year 4, immediately after an interest payment, the holders of all \$500,000 face amount of Polar Co.'s convertible bonds converted them under the original terms. Each \$1,000 bond converts into 30 shares of Polar's \$5 par common stock. On that date, the unamortized discount on the bonds was \$12,000, and Polar's stock traded at \$40 per share. What amount should Polar credit to additional paid-in capital for the conversion?

- [o] \$413,000
  > Polar moves the bonds' \$488,000 carrying amount (\$500,000 - \$12,000) into equity: \$75,000 to common stock for the par value of the 15,000 shares and \$413,000 to additional paid-in capital.
- \$425,000
  > This moves the \$500,000 face amount into equity and ignores the unamortized discount. The amount transferred is the carrying amount of the bonds.
- \$488,000
  > This credits the whole carrying amount to additional paid-in capital. The \$75,000 par value of the 15,000 shares issued goes to common stock.
- \$525,000
  > This measures the shares at their \$600,000 market value, which would require recognizing a loss. A conversion under the original terms is recorded at the bonds' carrying amount, with no gain or loss.

When convertible bonds are converted under their original terms, the issuer removes the bonds' carrying amount, including any unamortized discount or premium, and records the shares at that amount. No gain or loss is recognized, and the stock's market price is not used. Polar issues 500 × 30 = 15,000 shares with a par value of \$75,000, so additional paid-in capital is \$488,000 - \$75,000 = \$413,000.

```journal
Jul 1, Year 4
Dr. Bonds payable[l] 500,000
    Cr. Discount on bonds payable[cl] 12,000
    Cr. Common stock[e] 75,000
    Cr. Additional paid-in capital[e] 413,000
```

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. had \$2,000,000 face amount of convertible bonds outstanding with a carrying amount of \$1,950,000. Each \$1,000 bond converts into 40 shares of Kodiak's \$1 par common stock. On March 1, Year 2, when the stock traded at \$25 per share, Kodiak offered holders 45 shares per bond for a limited time. On April 1, Year 2, when the stock traded at \$30 per share, all holders accepted the offer. What amount should Kodiak recognize as induced conversion expense?

- \$250,000
  > This values the 10,000 extra shares at the \$25 price on the date of the offer. The expense is measured at fair value on the date the holders accept, when the stock was \$30.
- [o] \$300,000
  > The holders received 10,000 shares more than the original terms required (2,000 bonds × 5 shares), and those shares were worth \$30 each when the holders accepted.
- \$700,000
  > This compares the \$2,700,000 fair value of all 90,000 shares issued with the bonds' face amount. The expense is only the fair value of what was transferred beyond the shares issuable under the original terms.
- \$750,000
  > This compares the fair value of all 90,000 shares issued with the bonds' \$1,950,000 carrying amount, as if the conversion were a settlement at a loss. Only the sweetener is expensed.

Under the original terms, the 2,000 bonds would convert into 2,000 × 40 = 80,000 shares. Kodiak issues 2,000 × 45 = 90,000 shares, so the inducement is 10,000 shares. Induced conversion expense is the fair value of that excess on the date the holders accept: 10,000 × \$30 = \$300,000. The bonds' carrying amount and the expense go to equity:

```journal
Apr 1, Year 2
Dr. Bonds payable[l] 2,000,000
Dr. Induced conversion expense[x] 300,000
    Cr. Discount on bonds payable[cl] 50,000
    Cr. Common stock[e] 90,000
    Cr. Additional paid-in capital[e] 2,160,000
```

</MultipleChoice>
