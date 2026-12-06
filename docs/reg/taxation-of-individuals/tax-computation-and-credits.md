---
uid: reg-tax-computation-and-credits
---

# Tax Computation and Credits

Once taxable income is known, two steps remain: compute the tax, then subtract credits. The tax comes from the rate schedule, with lower rates for long-term capital gains and qualified dividends, and with the alternative minimum tax as a backstop. Credits then reduce the tax dollar for dollar, and some of them can produce a refund even when no tax is owed.

This chapter covers the rate structure, the AMT, and the individual credits the exam tests most. It reflects the One Big Beautiful Bill Act (OBBBA, P.L. 119-21), whose provisions with 2024 or 2025 effective dates have been eligible for REG testing since July 1, 2026. Two related topics live elsewhere: the QBI deduction is in [Adjustments and Deductions](./adjustments-and-deductions.md), and the other taxes on Form 1040 (self-employment tax, the additional Medicare tax, the net investment income tax, the kiddie tax) and the estimated tax safe harbors are in [Other Individual Taxes](./other-individual-taxes.md).

---

## Regular Tax {/* #regular-tax */}

### Ordinary Income Rates {/* #ordinary-income-rates */}

Ordinary income is taxed under a progressive schedule of seven rates: **10%, 12%, 22%, 24%, 32%, 35%, and 37%**. OBBBA made these rates permanent. The bracket thresholds differ by filing status and are indexed every year, so an exam question supplies the schedule; what you need is the mechanics.

Each rate applies only to the income that falls within its bracket. The **marginal rate** is the rate on the next dollar of income. The **average (effective) rate** is total tax divided by taxable income.

> **Example:** For 2026, a single taxpayer's 10% bracket runs to \$12,400 and the 12% bracket to \$50,400. A single taxpayer with \$45,000 of taxable income owes:
>
> - 10% × \$12,400 = \$1,240
> - 12% × (\$45,000 - \$12,400) = 12% × \$32,600 = \$3,912
> - Total tax: **\$5,152**
>
> The marginal rate is 12%, and the average rate is \$5,152 ÷ \$45,000 = 11.4%.

<MultipleChoice>

In 2026, Nate, who files single, has AGI of \$96,100 and takes the \$16,100 standard deduction, so his taxable income is \$80,000, all of it ordinary income. For 2026, a single filer's 10% bracket runs to \$12,400 of taxable income, the 12% bracket to \$50,400, and the 22% bracket to \$105,700. What is Nate's regular income tax for 2026?

- [o] \$12,312
  > Each rate applies only to the income within its bracket: \$1,240 + \$4,560 + \$6,512.
- \$12,560
  > This taxes the first \$12,400 at 12% instead of 10%. The 12% rate applies only to taxable income from \$12,400 to \$50,400.
- \$15,854
  > This computes the tax on AGI of \$96,100 instead of on taxable income. The rate schedule applies to taxable income, after the standard deduction.
- \$17,600
  > This applies the 22% marginal rate to all \$80,000. The marginal rate applies only to the income in the top bracket reached.

The tax is built up bracket by bracket: 10% × \$12,400 = \$1,240; 12% × (\$50,400 - \$12,400) = \$4,560; and 22% × (\$80,000 - \$50,400) = \$6,512, for a total of \$12,312. Nate's marginal rate is 22%, the rate on his next dollar of income, but his average rate is only \$12,312 ÷ \$80,000 = 15.4%.

</MultipleChoice>

### Net Capital Gain and Qualified Dividends {/* #net-capital-gain-and-qualified-dividends */}

**Net capital gain** (net long-term capital gain minus any net short-term capital loss) and **qualified dividends** are taxed at lower rates. They are stacked on top of ordinary income, so ordinary income fills the lower brackets first.

| Type of Income | Rate |
|---|---|
| Most long-term capital gain and qualified dividends | 0%, 15%, or 20%, depending on taxable income |
| Unrecaptured §1250 gain (depreciation on real estate) | Maximum 25% |
| Collectibles gain (art, coins, and NFTs that are collectibles) | Maximum 28% |
| Short-term capital gain | Ordinary rates |

The 0%, 15%, and 20% rates are statutory, but the breakpoints are indexed. For 2026, the 0% rate applies up to taxable income of \$49,450 (single) or \$98,900 (MFJ), and the 20% rate applies above \$545,500 (single) or \$613,700 (MFJ). For 2027, the 0% rate applies up to \$51,050 or \$102,100, and the 20% rate above \$563,200 or \$633,600.

> **Example:** In 2026, Rosa, who files single, has \$40,000 of ordinary taxable income and \$20,000 of qualified dividends, for taxable income of \$60,000. The ordinary income is taxed first: \$1,240 + 12% × (\$40,000 - \$12,400) = \$4,552. The dividends sit on top. The first \$9,450 of them fills the rest of the 0% range (up to \$49,450) and is taxed at 0%; the remaining \$10,550 is taxed at 15%, or \$1,582.50. Total tax is **\$6,134.50**.

<MultipleChoice>

In 2027, Hal, who files single, has taxable income of \$59,050. It includes \$15,000 of long-term capital gain from selling stock he held for three years; the rest is ordinary income. Hal has no other capital gains or losses and no qualified dividends. For 2027, the 0% rate on net capital gain applies up to taxable income of \$51,050 for a single filer, and the 15% rate applies above that up to \$563,200. What is the tax on Hal's long-term capital gain?

- \$0
  > This stacks the gain at the bottom of taxable income. Ordinary income fills the lower brackets first, and the gain sits on top, so only part of it falls in the 0% range.
- \$1,050
  > This reverses the two layers, taxing the \$7,000 that falls in the 0% range at 15%. The first \$7,000 of gain is taxed at 0% and the remaining \$8,000 at 15%.
- [o] \$1,200
  > Ordinary income of \$44,050 leaves \$7,000 of room in the 0% range, so \$7,000 of the gain is taxed at 0% and \$8,000 at 15%, or \$1,200.
- \$2,250
  > This taxes all \$15,000 of gain at 15%. Part of the gain falls below the \$51,050 breakpoint and is taxed at 0%.

Net capital gain is stacked on top of ordinary income. Hal's ordinary income is \$59,050 - \$15,000 = \$44,050, which leaves \$51,050 - \$44,050 = \$7,000 of the 0% range for the gain. That \$7,000 is taxed at 0%, and the remaining \$8,000 at 15%: \$8,000 × 15% = \$1,200. The ordinary income is taxed separately under the regular rate schedule.

</MultipleChoice>

---

## Alternative Minimum Tax (AMT) {/* #alternative-minimum-tax-amt */}

The **alternative minimum tax** is a parallel tax system that keeps taxpayers with large preferences and deductions from paying too little. The taxpayer computes the regular tax and a **tentative minimum tax (TMT)**, and pays the AMT only if the TMT is higher:

1. Start with regular taxable income.
2. Add **AMT adjustments and preferences** to get alternative minimum taxable income (AMTI).
3. Subtract the **AMT exemption**, which phases out at higher AMTI.
4. Apply the AMT rates (26%, then 28% above an indexed breakpoint of \$244,500 for 2026, or \$252,500 for 2027) to get the TMT. Net capital gain and qualified dividends keep their lower rates.
5. **AMT = TMT - regular tax**, if positive.

OBBBA made the larger exemptions permanent (indexed; \$90,100 single and \$140,200 MFJ for 2026, and \$93,000 and \$144,700 for 2027). Starting in 2026, it also reset the point where the exemption begins to phase out to \$500,000 (single) and \$1,000,000 (MFJ), indexed after 2026 (\$515,950 and \$1,031,900 for 2027), and doubled the phase-out rate: the exemption now shrinks by **50 cents** for each dollar of AMTI above that point, instead of 25 cents.

| Common Adjustment or Preference | AMT Treatment |
|---|---|
| Itemized deduction for state and local taxes | Not allowed (added back) |
| Standard deduction | Not allowed (added back) |
| Interest on private activity bonds | Added back |
| Exercise of an incentive stock option | The bargain element (FMV minus exercise price) is added at exercise |
| 200% declining balance MACRS on personal property | Recomputed using 150% declining balance (no adjustment for bonus depreciation or straight-line property) |

Not everything changes. Home mortgage interest on debt used to buy, build, or improve the home and charitable contributions are deductible for the AMT as well, and interest on a state's or city's general obligation bonds stays tax-exempt; only private activity bond interest is a preference. The incentive stock option adjustment applies only if the taxpayer still holds the shares at the end of the year of exercise.

> **Example:** Taylor, who files single, has 2026 AMTI of \$600,000. The exemption is \$90,100 - 50% × (\$600,000 - \$500,000) = \$40,100, leaving \$559,900 subject to AMT. The TMT is 26% × \$244,500 + 28% × (\$559,900 - \$244,500) = \$63,570 + \$88,312 = \$151,882. If Taylor's regular tax is \$145,000, the AMT is **\$6,882**.

<MultipleChoice>

In 2026, Iris, who files single, has regular taxable income of \$420,000. Her itemized deductions include \$25,000 of state and local taxes and \$20,000 of interest on the mortgage she used to buy her home. During the year she received \$15,000 of interest on private activity bonds and \$5,000 of interest on her city's general obligation bonds. She also exercised incentive stock options with a bargain element of \$60,000 and still holds the shares at year-end. For 2026, the AMT exemption for a single filer is \$90,100, and its phase-out begins at AMTI of \$500,000. What is Iris's AMT exemption for 2026?

- \$70,100
  > This also adds back the mortgage interest. Interest on debt used to buy the home remains deductible for the AMT, so it is not an adjustment.
- \$77,600
  > This also adds the general obligation bond interest. Only interest on private activity bonds is an AMT preference.
- [o] \$80,100
  > AMTI is \$420,000 + \$25,000 + \$15,000 + \$60,000 = \$520,000, and the exemption shrinks by 50% of the \$20,000 excess over \$500,000.
- \$85,100
  > This uses the old phase-out rate of 25 cents per dollar. Starting in 2026, the exemption shrinks by 50 cents for each dollar of AMTI above the threshold.

AMTI starts with regular taxable income and adds back the state and local tax deduction (\$25,000), the private activity bond interest (\$15,000), and the incentive stock option bargain element (\$60,000), for \$520,000. The mortgage interest and the general obligation bond interest need no adjustment. AMTI exceeds the \$500,000 phase-out threshold by \$20,000, so the exemption is \$90,100 - 50% × \$20,000 = \$80,100.

</MultipleChoice>

---

## Tax Credits {/* #tax-credits */}

A **credit** reduces tax dollar for dollar, so a \$1,000 credit is worth \$1,000 to anyone, while a \$1,000 deduction is worth only \$1,000 times the taxpayer's marginal rate.

### Refundable and Nonrefundable Credits {/* #refundable-and-nonrefundable-credits */}

A **nonrefundable** credit can reduce tax to zero but no further; any excess is lost unless the credit has its own carryforward. A **refundable** credit is paid out even when it exceeds the tax, so it can produce a refund for someone who owes nothing.

| Refundable | Nonrefundable |
|---|---|
| Earned income credit | Child tax credit (the part that is not refundable) |
| Additional child tax credit (the refundable part of the child tax credit) | Credit for other dependents |
| 40% of the American opportunity credit | Child and dependent care credit |
| Up to \$5,000 of the adoption credit (indexed after 2025) | Lifetime learning credit |
| Premium tax credit | The rest of the adoption credit (5-year carryforward) |
| Excess Social Security withholding from two or more employers | Foreign tax credit |

Most people receive the premium tax credit in advance, paid to their health insurer, and reconcile it on the return. Starting in 2026, OBBBA requires any excess advance payment to be repaid in full; the old income-based caps on repayment no longer apply.

Order matters when a taxpayer has both kinds. Nonrefundable credits are subtracted from the tax first, and any part that exceeds the tax is lost (or carried forward, if the credit allows it). Refundable credits are then treated like tax payments, alongside withholding, so whatever exceeds the remaining tax is refunded. A credit that is partly refundable, such as the AOTC, is split first: 40% is refundable and 60% is nonrefundable.

<MultipleChoice>

In 2026, Vic, who is 30 and single, enrolls full time in a degree program for his first year of college and pays \$4,000 of tuition. His AGI is \$25,000, his tax before credits is \$890, and his employer withheld \$1,100 of federal income tax. Vic qualifies for the full American opportunity credit, and he has no other credits. What is Vic's refund for 2026?

- \$1,100
  > This treats the whole AOTC as nonrefundable, so it only wipes out the tax. Forty percent of the AOTC is refundable.
- \$1,210
  > This applies the refundable \$1,000 against the tax first, which leaves the nonrefundable \$1,500 nothing to offset. Nonrefundable credits come off the tax before refundable credits and payments.
- [o] \$2,100
  > The \$1,500 nonrefundable part of the \$2,500 credit eliminates the \$890 tax, and the \$1,000 refundable part is paid out with the \$1,100 withheld.
- \$2,710
  > This treats the whole \$2,500 AOTC as refundable. Only 40% of it, \$1,000, is refundable; the \$610 of the nonrefundable part above the tax is lost.

The AOTC is 100% of the first \$2,000 of expenses plus 25% of the next \$2,000, or \$2,500, and Vic's AGI is far below the phase-out range. Forty percent (\$1,000) is refundable and the other \$1,500 is nonrefundable. The nonrefundable part reduces the \$890 tax to zero, and the unused \$610 is lost. The refundable \$1,000 and the \$1,100 of withholding are then treated as payments against a tax of zero, so Vic's refund is \$2,100.

</MultipleChoice>

### Child Tax Credit and Credit for Other Dependents {/* #child-tax-credit-and-credit-for-other-dependents */}

| Feature | Rule |
|---|---|
| Amount | \$2,200 per qualifying child under age 17 at year-end (set by OBBBA for 2025 and indexed after; still \$2,200 for 2026, and \$2,300 for 2027) |
| Refundable portion | Up to an indexed amount per child (\$1,700 for 2026, \$1,800 for 2027), limited to 15% of earned income above \$2,500 |
| Phase-out | \$50 for each \$1,000 (or part) of MAGI over \$200,000 (\$400,000 MFJ); fixed by statute |
| SSN rules | The child needs an SSN valid for employment, issued by the return's due date; the taxpayer (or at least one spouse on a joint return) must also have an SSN |
| Credit for other dependents | \$500, nonrefundable, for each dependent who is not a qualifying child for this credit, such as a 17-year-old child or a dependent parent |

> **Example:** Jordan and Alex file jointly with MAGI of \$410,000. They have two children under 17 and a dependent 18-year-old in college. Their tentative credit is 2 × \$2,200 + \$500 = \$4,900. MAGI exceeds \$400,000 by \$10,000, so the credit is reduced by 10 × \$50 = \$500. They claim **\$4,400**.

<MultipleChoice>

In 2026, Ken and Lucy file jointly with modified AGI of \$423,500. They have three children, ages 4, 10, and 17 at year-end, who live with them all year, have SSNs valid for employment, and are their dependents. For 2026, the child tax credit is \$2,200 per qualifying child, and the credit for other dependents is \$500. What is the total of Ken and Lucy's child tax credit and credit for other dependents for 2026?

- [o] \$3,700
  > Two children under 17 give \$4,400 and the 17-year-old \$500, for \$4,900. MAGI exceeds \$400,000 by \$23,500, which counts as 24 steps of \$1,000, so the reduction is \$1,200.
- \$3,750
  > This counts only the 23 full \$1,000 steps (\$1,150). The reduction is \$50 for each \$1,000 or part of \$1,000, so the last \$500 counts as a 24th step.
- \$4,900
  > This skips the phase-out. The credits shrink by \$50 for each \$1,000 (or part) of MAGI over \$400,000 on a joint return.
- \$5,400
  > This treats the 17-year-old as a qualifying child (\$6,600 less \$1,200). The child tax credit requires a child under 17 at year-end; a 17-year-old dependent gets the \$500 credit instead.

The children ages 4 and 10 are qualifying children for the child tax credit (\$2,200 each), and the 17-year-old qualifies only for the \$500 credit for other dependents, for \$4,900 in all. The combined credits phase out by \$50 for each \$1,000, or part of \$1,000, of MAGI over \$400,000. The excess of \$23,500 counts as 24 steps, a reduction of \$1,200, leaving \$3,700.

</MultipleChoice>

<MultipleChoice>

In 2026, Mia files as head of household. Her two children, ages 5 and 8, are her qualifying children for the child tax credit and have SSNs valid for employment. Her only income is \$12,500 of wages, and her tax before credits is \$0. For 2026, the child tax credit is \$2,200 per qualifying child, and the refundable portion is up to \$1,700 per child, limited to 15% of earned income above \$2,500. What amount of the child tax credit is refundable to Mia for 2026?

- [o] \$1,500
  > The refundable portion is limited to 15% × (\$12,500 - \$2,500) = \$1,500, which is less than the \$3,400 per-child maximum for two children.
- \$1,875
  > This applies the 15% to all of Mia's earned income. Only earned income above \$2,500 counts.
- \$3,400
  > This allows the \$1,700 per-child maximum for both children without the earned income limit, which caps the refundable portion at \$1,500.
- \$4,400
  > This treats the whole credit as refundable. Only the refundable portion, up to \$1,700 per child, can be paid out to a taxpayer who owes no tax.

Mia's tentative credit is 2 × \$2,200 = \$4,400, but she owes no tax, so the nonrefundable part has nothing to offset. The refundable portion is the lesser of the per-child maximum, 2 × \$1,700 = \$3,400, or 15% of earned income above \$2,500: 15% × \$10,000 = \$1,500. She receives \$1,500, and the rest of the credit is lost.

</MultipleChoice>

### Child and Dependent Care Credit {/* #child-and-dependent-care-credit */}

This nonrefundable credit covers care for a child under 13, or a disabled spouse or dependent, so that the taxpayer (and spouse) can work or look for work. Eligible expenses are capped at **\$3,000** for one qualifying individual or **\$6,000** for two or more, cannot exceed the earned income of the lower-earning spouse, and are reduced by any excluded employer-provided dependent care assistance.

Starting in 2026, OBBBA raised the credit rate. The rate is **50%** for AGI of \$15,000 or less. It drops 1 percentage point for each \$2,000 (or part) of AGI above \$15,000 until it reaches **35%**, and stays at 35% until AGI reaches \$75,000 (\$150,000 MFJ). Above that, it drops 1 point for each \$2,000 (\$4,000 MFJ) of additional AGI, but never below **20%**. These amounts are statutory. The maximum credit is therefore \$1,500 for one qualifying individual and \$3,000 for two or more.

> **Example:** In 2026, Ellen and Raj file jointly with AGI of \$130,000 and pay \$8,000 for day care for their two young children. Eligible expenses are capped at \$6,000, and their AGI is in the 35% range, so the credit is \$6,000 × 35% = **\$2,100**. If their AGI were \$250,000, the rate would fall to the 20% floor and the credit would be \$1,200.

<MultipleChoice>

In 2026, Paula and Ray file jointly with AGI of \$110,000. Both work, and each earns more than \$40,000. They pay \$9,000 for day care for their two children, ages 3 and 6, so that they can work. Ray's employer also provides \$2,000 of dependent care assistance, which is excluded from Ray's income. What is Paula and Ray's child and dependent care credit for 2026?

- \$800
  > This applies a 20% rate, which the law before 2026 used at this income. Starting in 2026, the rate is 35% for joint filers with AGI from just over \$43,000 to \$150,000.
- [o] \$1,400
  > The \$6,000 limit for two children is reduced by the \$2,000 of excluded employer assistance, leaving \$4,000 of eligible expenses, and the rate at \$110,000 of AGI is 35%.
- \$2,000
  > This applies the top 50% rate, which is for AGI of \$15,000 or less. At \$110,000 of AGI on a joint return, the rate is 35%.
- \$2,100
  > This ignores the employer's dependent care assistance. Excluded assistance reduces the \$6,000 limit on eligible expenses dollar for dollar.

Eligible expenses are capped at \$6,000 for two or more qualifying children, and the cap is reduced by excluded employer-provided dependent care assistance: \$6,000 - \$2,000 = \$4,000. Both spouses earn more than that, so the earned income limit does not bind. With AGI of \$110,000 on a joint return, the 2026 rate is 35%, which applies from just over \$43,000 of AGI until AGI passes \$150,000. The credit is \$4,000 × 35% = \$1,400.

</MultipleChoice>

### Earned Income Credit (EIC) {/* #earned-income-credit-eic */}

The **earned income credit** is a **refundable** credit for low- and moderate-income workers. Its amount depends on earned income, AGI, filing status, and the number of qualifying children, and every phase-in and phase-out amount is indexed. A taxpayer loses the credit entirely if investment income exceeds an indexed limit. A worker with no qualifying child must be at least 25 and under 65. An MFS filer can claim the credit only if separated from his or her spouse.

<MultipleChoice>

Assume each of the following taxpayers meets the 2026 earned income and AGI limits for the earned income credit and has a valid SSN. Which of them may claim the credit for 2026?

- Ava, age 23, single, with wages and no qualifying child
  > A worker with no qualifying child must be at least 25 and under 65 at the end of the year, and Ava is 23.
- Ben, age 40, married filing separately, who lived with his spouse all year
  > A married taxpayer filing separately can claim the credit only if separated from his or her spouse, and Ben lived with his spouse all year.
- Cleo, age 35, head of household, with investment income above the limit
  > A taxpayer whose investment income exceeds the indexed limit loses the credit entirely, whatever his or her earned income.
- [o] Dev, age 45, single, with wages and no qualifying child
  > A worker with no qualifying child may claim the credit from age 25 through 64, and Dev meets the income limits.

The earned income credit is available to a worker with no qualifying child, but only one who is at least 25 and under 65 at the end of the year, which rules out Ava and allows Dev. Even with qualifying children, a taxpayer loses the credit if investment income exceeds the indexed limit (Cleo) or if he or she files separately while living with a spouse (Ben).

</MultipleChoice>

### Education Credits {/* #education-credits */}

| Feature | American Opportunity (AOTC) | Lifetime Learning (LLC) |
|---|---|---|
| Maximum | \$2,500 per student (100% of the first \$2,000 of expenses plus 25% of the next \$2,000) | \$2,000 per return (20% of up to \$10,000 of expenses) |
| Refundable? | 40% (up to \$1,000) | No |
| Years available | First 4 years of postsecondary education | Unlimited |
| Enrollment | At least half time, in a degree program | Any course load, including courses to improve job skills |
| MAGI phase-out (single) | \$80,000 to \$90,000 | \$80,000 to \$90,000 |
| MAGI phase-out (MFJ) | \$160,000 to \$180,000 | \$160,000 to \$180,000 |
| Felony drug conviction | Disqualifies | No effect |

The phase-out ranges are fixed by statute. Books and supplies count for the AOTC even if they are not bought from the school. Starting in 2026, both credits require the taxpayer's SSN on the return (and the student's name and SSN, if the student is not the taxpayer or spouse). The AOTC has long required the school's employer identification number as well. A missing number is treated as a math error.

<MultipleChoice>

In 2026, Rhea, a 35-year-old accountant who finished her bachelor's degree 12 years ago, pays \$3,000 of tuition for two evening courses at a community college to improve her job skills. She is not enrolled in a degree program. Rhea files single, her MAGI is \$70,000, and no one else claims her. What amount of education credit may Rhea claim for 2026?

- \$0
  > This applies the AOTC's enrollment rules to both credits. The lifetime learning credit covers courses taken to improve job skills, with no degree program or course load required.
- [o] \$600
  > Rhea qualifies only for the lifetime learning credit, which is 20% of her \$3,000 of tuition. Her MAGI is below the phase-out range.
- \$2,000
  > This is the most the lifetime learning credit can be for a return. The credit is 20% of up to \$10,000 of expenses, and Rhea paid only \$3,000.
- \$2,250
  > This computes the AOTC (\$2,000 plus 25% of the next \$1,000). The AOTC is limited to the first four years of postsecondary education, in a degree program at least half time.

Rhea fails the AOTC twice over: she has already completed four years of postsecondary education, and she is not enrolled at least half time in a degree program. The lifetime learning credit has no such limits and covers courses taken to acquire or improve job skills. It is 20% of up to \$10,000 of qualified expenses per return: 20% × \$3,000 = \$600, with no reduction because her MAGI is below the \$80,000 start of the single phase-out range.

</MultipleChoice>

<MultipleChoice>

In 2026, Leo and Kim file jointly with modified AGI of \$164,000. Their two children, ages 18 and 20, are their dependents and attend college full time in degree programs, and both are eligible students for the American opportunity credit (AOTC). Each child's tuition is \$4,000, and each also pays \$9,000 for room and board. For 2026, both education credits phase out between MAGI of \$160,000 and \$180,000 on a joint return. What is the largest total education credit the couple may claim for 2026?

- \$1,000
  > This is the reduction from the phase-out (20% of \$5,000), not the credit that remains.
- \$1,280
  > This computes the lifetime learning credit: 20% of the \$8,000 of tuition, reduced by the phase-out. For eligible students the AOTC is larger, and only one credit may be claimed for each student.
- \$2,000
  > This treats the AOTC as a credit per return, like the lifetime learning credit. The AOTC is up to \$2,500 for each eligible student.
- [o] \$4,000
  > Each child's \$4,000 of tuition gives a \$2,500 AOTC, or \$5,000 in all, and MAGI \$4,000 into the \$20,000 phase-out range cuts it by 20%.

The AOTC is 100% of the first \$2,000 of qualified expenses plus 25% of the next \$2,000, or \$2,500 for each child; room and board are not qualified expenses. For two children the credit is \$5,000. MAGI of \$164,000 is \$4,000 into the \$20,000 phase-out range, so the credit is reduced by 20% to \$4,000, of which 40% (\$1,600) is refundable. The lifetime learning credit would give only \$1,280.

</MultipleChoice>

### Adoption Credit {/* #adoption-credit */}

The adoption credit covers qualified adoption expenses up to an indexed maximum per child (\$17,670 for 2026, \$18,250 for 2027), and it phases out over an indexed MAGI range. For a child with special needs, the full credit is allowed whatever the actual expenses. Starting in 2025, up to \$5,000 of the credit is **refundable** (indexed after 2025; \$5,120 for 2026 and \$5,280 for 2027). The rest is nonrefundable and carries forward up to 5 years. The refundable part comes first: it is paid out whether or not the taxpayer owes tax, and only the nonrefundable part is applied against the tax and carried forward.

<MultipleChoice>

In 2026, Sam and Kay, who file jointly, finalize their adoption of a U.S. child whom the state has determined to have special needs. They paid \$4,000 of qualified adoption expenses. For 2026, the maximum adoption credit is \$17,670, of which up to \$5,120 is refundable, and their MAGI is below the phase-out range. Their tax before credits is \$6,000, and they have no other credits. What amount of the adoption credit carries forward to 2027?

- \$0
  > This limits the credit to the \$4,000 of expenses actually paid, all of which would be refundable. For a child with special needs, the full credit is allowed whatever the expenses.
- [o] \$6,550
  > The \$17,670 credit splits into \$5,120 refundable and \$12,550 nonrefundable. The nonrefundable part offsets the \$6,000 tax, and \$6,550 carries forward.
- \$11,670
  > This applies the whole credit against the tax and carries forward the rest. The first \$5,120 is refundable and paid out in 2026, so it does not carry forward.
- \$12,550
  > This is the whole nonrefundable part. It first reduces the couple's \$6,000 tax to zero, and only the remainder carries forward.

Because the child has special needs, the couple's credit is the full \$17,670 regardless of their \$4,000 of actual expenses. The first \$5,120 is refundable and is treated like a tax payment. The remaining \$12,550 is nonrefundable: it reduces their \$6,000 tax to zero, so the refundable \$5,120 comes back to them in full, and the other \$6,550 of the nonrefundable part carries forward for up to five years.

</MultipleChoice>

### Energy Credits That Have Ended {/* #energy-credits-that-have-ended */}

OBBBA ended the main individual energy credits early. The energy efficient home improvement credit (§25C) is not available for property placed in service after December 31, 2025, and the residential clean energy credit (§25D, for solar panels and similar systems) is not available for expenditures made after that date. An expenditure is "made" when installation is complete, so a 2025 payment for a system installed in 2026 gets no credit. The new and previously owned clean vehicle credits (§§30D and 25E) are not available for vehicles acquired after September 30, 2025, and the credit for alternative fuel vehicle refueling property (§30C), which covered home electric vehicle chargers, is not available for property placed in service after June 30, 2026.

<MultipleChoice>

Assume each of the following items would otherwise meet every requirement of the individual energy credit that covers it. Which of them produces a credit on its owner's 2026 return?

- A heat pump placed in service in the owner's home in March 2026
  > The energy efficient home improvement credit (§25C) is not available for property placed in service after December 31, 2025.
- Solar panels paid for in December 2025 and installed in February 2026
  > An expenditure for the residential clean energy credit (§25D) is made when installation is complete, here in 2026, after the credit ended. Paying in 2025 does not help.
- A new electric car bought and placed in service in January 2026
  > The new clean vehicle credit (§30D) is not available for vehicles acquired after September 30, 2025.
- [o] A home electric vehicle charger placed in service in April 2026
  > The credit for alternative fuel vehicle refueling property (§30C) covers property placed in service through June 30, 2026, so an April 2026 charger still qualifies.

OBBBA ended the individual energy credits on different dates. The §25C credit stopped for property placed in service after 2025, the §25D credit for expenditures made after 2025 (and an expenditure is made when installation is complete), and the clean vehicle credits for vehicles acquired after September 30, 2025. The §30C credit for refueling property, which covers a home charger, lasted longest: it applies to property placed in service through June 30, 2026.

</MultipleChoice>

### A Credit That Starts in 2027 {/* #a-credit-that-starts-in-2027 */}

For tax years ending after 2026, new §25F allows a credit of up to \$1,700 per taxpayer for cash contributions to scholarship granting organizations in states that choose to participate. Under the AICPA's six-month rule, it should become eligible for testing on July 1, 2027.

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Ordinary rates | Seven rates from 10% to 37%, permanent; brackets indexed |
| Capital gains and qualified dividends | 0%, 15%, or 20% (25% unrecaptured §1250; 28% collectibles), stacked on top of ordinary income |
| AMT | Tentative minimum tax minus regular tax, if positive; exemption phases out at 50 cents per dollar starting in 2026 |
| Refundable vs. nonrefundable | Refundable credits can create a refund; nonrefundable credits stop at zero tax |
| Child tax credit | \$2,200 per child under 17; partly refundable; phase-out at \$200,000 (\$400,000 MFJ) |
| Child and dependent care credit | 50% to 20% of up to \$3,000 or \$6,000 of expenses (starting in 2026) |
| AOTC | \$2,500 per student; 40% refundable |
| Lifetime learning credit | \$2,000 per return; nonrefundable |
| EIC | Fully refundable; indexed income and investment income limits |
| Adoption credit | Up to \$5,000 refundable starting in 2025; rest carries forward 5 years |
| Energy credits | §§25C and 25D ended after 2025; clean vehicle credits ended for vehicles acquired after September 30, 2025; §30C ended for property placed in service after June 30, 2026 |

:::info

Credit questions often turn on the phase-out. Confirm the filing status and MAGI first, then compute the reduction, watching whether the statute counts each \$1,000 of excess or "each \$1,000 or part of \$1,000."

:::
