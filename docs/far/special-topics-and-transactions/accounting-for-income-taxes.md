---
uid: far-accounting-for-income-taxes
---

# Accounting for Income Taxes

A company keeps two sets of rules in mind when it reports income: generally accepted accounting principles (GAAP) for its financial statements and the Internal Revenue Code (IRC) for its tax return. The two often recognize the same revenue or expense in different years, and sometimes one recognizes an item the other never does. Accounting Standards Codification (ASC) 740 reconciles them. The result is income tax expense that has two parts: the tax actually owed for the year, and the future tax effects of differences that will reverse later. FAR tests this topic through calculation: current and deferred tax, the journal entry for the provision, valuation allowances, and uncertain tax positions. The chapter closes with the income tax disclosures introduced by ASU 2023-09.

## Why Book Income and Taxable Income Differ {/* #why-book-income-and-taxable-income-differ */}

**Pretax financial income** (book income) is computed under GAAP. **Taxable income** is computed under the IRC. The bridge between them is:

$$
\text{Taxable Income} = \text{Pretax Financial Income} \pm \text{Permanent Differences} \pm \text{Temporary Differences}
$$

The two kinds of differences are treated very differently, so the first job in any tax question is to sort them.

---

## Permanent vs. Temporary Differences {/* #permanent-vs-temporary-differences */}

### Permanent Differences {/* #permanent-differences */}

**Permanent differences** never reverse. They affect book income or taxable income, but not both, so they never create deferred taxes. They do change the effective tax rate.

| Example | Effect |
|---|---|
| Municipal bond interest | Included in book income; never taxable |
| Life insurance premiums (company is the beneficiary) | Book expense; never deductible |
| Fines and penalties | Book expense; never deductible |
| Life insurance proceeds (company is the beneficiary) | Included in book income; never taxable |

<MultipleChoice>

Kodiak Corp. reported pretax financial income of \$600,000 for Year 1. That amount includes \$50,000 of proceeds from a life insurance policy on an officer who died during the year, and it is after deducting \$8,000 of premiums on life insurance policies on Kodiak's other officers. Kodiak is the beneficiary of all the policies. It has no temporary differences, the enacted tax rate is 21%, and Kodiak made \$100,000 of estimated tax payments during Year 1. What amount should Kodiak report as income tax expense for Year 1?

- \$17,180
  > This is the tax still owed after the \$100,000 of estimated payments. Income tax expense is the full tax on the year's taxable income, however much of it has been paid.
- \$115,500
  > This removes the nontaxable insurance proceeds but leaves the premiums deducted. Premiums on a policy that names the company as beneficiary are never deductible, so they are added back.
- [o] \$117,180
  > Taxable income is \$558,000 (\$600,000 - \$50,000 + \$8,000), and with no temporary differences, all of the expense is current: \$558,000 × 21%.
- \$126,000
  > This applies the rate to pretax financial income, as if the two items were temporary differences. Permanent differences never reverse, so no deferred tax offsets them.

Both items are permanent differences. The \$50,000 of life insurance proceeds is book income that is never taxed, and the \$8,000 of premiums is a book expense that is never deductible. Taxable income is \$600,000 - \$50,000 + \$8,000 = \$558,000, and income tax expense is \$558,000 × 21% = \$117,180. Because permanent differences create no deferred taxes, they change the effective tax rate: \$117,180 ÷ \$600,000 is about 19.5%, not 21%. The estimated payments reduce the amount payable to \$17,180 but do not change the expense.

</MultipleChoice>

### Temporary Differences {/* #temporary-differences */}

**Temporary differences** arise when the book basis of an asset or liability differs from its tax basis. They reverse in future periods, and they create **deferred tax assets (DTAs)** or **deferred tax liabilities (DTLs)**. To classify one, ask what it will do when it reverses. If it will **increase** future taxable income (a future taxable amount), it creates a **DTL**. If it will **decrease** future taxable income (a future deductible amount), it creates a **DTA**.

| Example | Timing | Creates |
|---|---|---|
| Depreciation (straight-line for books, accelerated for tax) | Larger tax deduction now, larger book expense later | **DTL** |
| Installment sales | Book income now, taxable when collected | **DTL** |
| Allowance for credit losses | Book expense now, tax deduction when the receivable is written off | **DTA** |
| Estimated warranty liability | Book expense now, tax deduction when paid | **DTA** |
| Rent collected in advance (unearned rent) | Taxable when received, book income when earned | **DTA** |
| Inventory costs capitalized for tax but expensed for books (uniform capitalization rules) | Book expense now, tax deduction when the inventory is sold | **DTA** |
| Inventory obsolescence reserve | Book write-down now, tax deduction when the goods are sold or scrapped | **DTA** |

<MultipleChoice>

Which of the following, arising in the current year, creates a deferred tax asset for Panda Industries?

- Depreciation that is larger on the tax return than in the books
  > Deducting more for tax now means smaller deductions, and more taxable income, when the difference reverses. That is a future taxable amount, which creates a deferred tax liability.
- Interest earned on municipal bonds held as an investment
  > Municipal bond interest is never taxable, so it is a permanent difference. It changes the effective tax rate but creates no deferred taxes.
- Gross profit on an installment sale, taxed as the cash is collected
  > The profit is book income now and taxable income later, so it is a future taxable amount, which creates a deferred tax liability.
- [o] Rent collected in advance, taxed when it is received
  > The rent is taxed now but becomes book income later, when it is earned. In those later years Panda's taxable income will be lower than its book income, a future deductible amount, which creates a deferred tax asset.

Classify a temporary difference by what it will do when it reverses. A difference that will increase future taxable income creates a deferred tax liability; one that will decrease it creates a deferred tax asset. Unearned rent is taxed before it is recognized in the books, so when Panda earns it, it will be book income that is not taxed again, and Panda records a deferred tax asset now. Municipal bond interest never reverses, so it creates neither.

</MultipleChoice>

---

## Computing Tax Expense {/* #computing-tax-expense */}

Total income tax expense has two components:

$$
\text{Total Tax Expense} = \text{Current Tax Expense} + \text{Deferred Tax Expense (Benefit)}
$$

**Current tax expense** is the tax on this year's return:

$$
\text{Current Tax Expense} = \text{Taxable Income} \times \text{Enacted Tax Rate}
$$

Current tax expense is not always what the company still owes at year-end. Companies make estimated tax payments during the year, so **income taxes payable** is the current tax expense less those payments. If the payments exceed the current tax, the difference is an **income tax receivable**. A company with current tax expense of \$90,000 that made \$100,000 of estimated payments reports a \$10,000 receivable.

**Deferred tax expense** is the change in the deferred tax balances during the year. ASC 740 uses a balance sheet approach: compute the deferred tax balances that should exist at year-end (each temporary difference times the **enacted** rate expected to apply when it reverses), then compare them with the beginning balances.

$$
\text{Deferred Tax Expense} = \Delta \text{DTL} - \Delta \text{DTA}
$$

An increase in a DTL adds to tax expense. An increase in a DTA reduces it.

<MultipleChoice>

Bear Co. reported pretax financial income of \$800,000 for Year 1. That amount includes \$40,000 of interest on municipal bonds and a \$10,000 fine paid to a regulator, which is not deductible. Tax depreciation exceeded book depreciation by \$60,000, and warranty expense accrued in the books exceeded the warranty costs Bear paid by \$25,000; warranty costs are deductible when paid. The enacted tax rate is 21%, and Bear made \$120,000 of estimated tax payments during Year 1. What amount should Bear report as income taxes payable at December 31, Year 1?

- [o] \$34,350
  > Taxable income is \$735,000 (\$800,000 - \$40,000 + \$10,000 - \$60,000 + \$25,000), so current tax is \$154,350, of which Bear has already paid \$120,000.
- \$42,750
  > This taxes the municipal bond interest. That interest is a permanent difference that is never taxable, so it is subtracted from book income.
- \$48,000
  > This applies the 21% rate to pretax financial income. The tax owed is based on taxable income, which removes the permanent differences and reflects the temporary ones.
- \$154,350
  > This is current tax expense for the year. Bear has already paid \$120,000 of it in estimated payments, so only the rest is still owed.

Taxable income starts from book income, subtracts the municipal bond interest (never taxable), adds back the fine (never deductible), subtracts the extra tax depreciation, and adds back the warranty expense not yet deductible: \$800,000 - \$40,000 + \$10,000 - \$60,000 + \$25,000 = \$735,000. Current tax expense is \$735,000 × 21% = \$154,350, and after \$120,000 of estimated payments, \$34,350 is still payable. The temporary differences also create a \$12,600 deferred tax liability and a \$5,250 deferred tax asset, which affect deferred tax expense but not the amount payable.

</MultipleChoice>

---

## DTL and DTA Calculations {/* #dtl-and-dta-calculations */}

### Deferred Tax Liability {/* #deferred-tax-liability */}

Bear Co. buys equipment for \$100,000. Book depreciation is straight-line over 5 years (\$20,000 per year). Tax depreciation in Year 1 is \$33,000. The enacted tax rate is 21%.

| | Book | Tax | Difference |
|---|---|---|---|
| Year 1 depreciation | \$20,000 | \$33,000 | \$13,000 |

At year-end the equipment's book basis (\$80,000) exceeds its tax basis (\$67,000) by \$13,000. Bear Co. has deducted more for tax than for books, so it will have smaller tax deductions, and pay **more tax**, in later years when the difference reverses:

$$
\text{DTL} = \$13{,}000 \times 21\% = \$2{,}730
$$

```journal
Dr. Income tax expense[x]       2,730
    Cr. Deferred tax liability[l]       2,730
```

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. bought equipment for \$400,000. For its books, it uses the straight-line method over 8 years with no salvage value. Tax depreciation is \$120,000 in Year 1 and \$40,000 in Year 2. The enacted tax rate is 21% for all years, and the equipment's fair value at December 31, Year 2, is \$320,000. What amount should Grizzly report as its deferred tax liability at December 31, Year 2?

- \$2,100
  > This is the decrease in the liability during Year 2, when book depreciation exceeded tax depreciation by \$10,000. The balance at year-end rests on the whole cumulative difference.
- [o] \$12,600
  > The equipment's book basis is \$300,000 and its tax basis \$240,000, a \$60,000 taxable temporary difference, and \$60,000 × 21% = \$12,600.
- \$14,700
  > This measures the liability on Year 1's \$70,000 difference alone. In Year 2, tax depreciation was \$10,000 less than book depreciation, so part of that difference reversed.
- \$16,800
  > This adds Year 2's \$10,000 to Year 1's difference, as if tax depreciation had again been larger. It was smaller, which reduces the cumulative difference.

Book depreciation is \$400,000 ÷ 8 = \$50,000 a year, so the book basis at December 31, Year 2, is \$400,000 - \$100,000 = \$300,000. The tax basis is \$400,000 - \$120,000 - \$40,000 = \$240,000. The book basis exceeds the tax basis by \$60,000, which will produce taxable amounts as it reverses, so the deferred tax liability is \$60,000 × 21% = \$12,600. It was \$70,000 × 21% = \$14,700 at the end of Year 1, so Grizzly records a \$2,100 deferred tax benefit in Year 2. Fair value plays no part in either basis.

</MultipleChoice>

### Deferred Tax Asset {/* #deferred-tax-asset */}

Grizzly Inc. records credit loss expense of \$30,000, building its allowance for credit losses to \$30,000. For tax purposes, bad debts are deductible only when specific accounts are written off, and none were written off this year. The \$30,000 will be deductible in the future:

$$
\text{DTA} = \$30{,}000 \times 21\% = \$6{,}300
$$

```journal
Dr. Deferred tax asset[a]       6,300
    Cr. Income tax expense[x]           6,300
```

An accrued warranty liability works the same way: the expense is recorded for books now and deducted for tax when the repairs are paid.

<MultipleChoice>

Grizzly Inc.'s allowance for credit losses was \$30,000 at January 1, Year 2. During Year 2, Grizzly recorded credit loss expense of \$90,000 and wrote off \$50,000 of specific accounts. For tax purposes, bad debts are deductible only when written off. Gross accounts receivable were \$1,200,000 at December 31, Year 2, and the enacted tax rate is 21%. What amount should Grizzly report as the deferred tax asset related to the allowance at December 31, Year 2?

- \$8,400
  > This is the Year 2 increase in the deferred tax asset (\$40,000 × 21%), which is the deferred tax benefit for the year. The year-end balance also includes the \$6,300 carried in from Year 1.
- \$10,500
  > This is the tax effect of the \$50,000 of write-offs. Those accounts have now been deducted, so they no longer create a future deduction.
- [o] \$14,700
  > The allowance ends Year 2 at \$70,000 (\$30,000 + \$90,000 - \$50,000), all of it deductible when the accounts are written off, and \$70,000 × 21% = \$14,700.
- \$18,900
  > This applies the rate to the year's credit loss expense. The deferred tax asset rests on the year-end allowance, which is net of the accounts written off.

The future deduction is the balance in the allowance: amounts expensed in the books but not yet written off. The allowance ends Year 2 at \$30,000 + \$90,000 - \$50,000 = \$70,000, so the deferred tax asset is \$70,000 × 21% = \$14,700. It began the year at \$30,000 × 21% = \$6,300, so Grizzly records an \$8,400 deferred tax benefit for Year 2. The gross receivables do not enter the calculation.

</MultipleChoice>

---

## Comprehensive Example {/* #comprehensive-example */}

Panda Industries has pretax financial income of \$500,000 and a 21% tax rate. The following differences arose this year:

| Item | Amount | Type |
|---|--:|---|
| Municipal bond interest | \$20,000 | Permanent |
| Excess tax depreciation | \$40,000 | Temporary (DTL) |
| Warranty accrual (not yet paid) | \$15,000 | Temporary (DTA) |

**Step 1: Taxable income**

$$
\$500{,}000 - \$20{,}000 - \$40{,}000 + \$15{,}000 = \$455{,}000
$$

**Step 2: Current tax expense**

$$
\$455{,}000 \times 21\% = \$95{,}550
$$

**Step 3: Deferred taxes**

$$
\text{DTL increase} = \$40{,}000 \times 21\% = \$8{,}400
$$

$$
\text{DTA increase} = \$15{,}000 \times 21\% = \$3{,}150
$$

**Step 4: Total tax expense**

$$
\$95{,}550 + \$8{,}400 - \$3{,}150 = \$100{,}800
$$

Check: (\$500,000 - \$20,000) × 21% = \$100,800. Temporary differences shift tax between years but do not change total tax expense; only the permanent difference does.

```journal
Dr. Income tax expense[x]     100,800
Dr. Deferred tax asset[a]       3,150
    Cr. Income tax payable[l]          95,550
    Cr. Deferred tax liability[l]       8,400
```

<MultipleChoice>

Polar Co. reported pretax financial income of \$900,000 in its first year of operations, Year 1. It declared dividends of \$100,000 during the year. The enacted tax rate is 21% for all years, and the following differences arose:

| Item | Amount |
|---|---:|
| Interest on municipal bonds | \$30,000 |
| Tax depreciation in excess of book depreciation | 70,000 |
| Rent collected in advance, taxable when received and not yet earned | 25,000 |

What amount should Polar report as total income tax expense for Year 1?

- \$163,800
  > This reverses the signs of the deferred taxes, treating the new deferred tax liability as a benefit and the new deferred tax asset as an expense.
- \$168,000
  > This records the \$5,250 deferred tax benefit for the unearned rent but leaves out the \$14,700 deferred tax expense for the excess depreciation.
- \$173,250
  > This is current tax expense alone. Total tax expense also includes the deferred taxes on the two temporary differences.
- [o] \$182,700
  > Current tax of \$173,250 plus deferred tax expense of \$14,700 on the depreciation, less a \$5,250 deferred tax benefit on the rent collected in advance.

Taxable income is \$900,000 - \$30,000 - \$70,000 + \$25,000 = \$825,000, so current tax is \$825,000 × 21% = \$173,250. The excess tax depreciation will be taxed later, a \$14,700 deferred tax liability (\$70,000 × 21%). The rent was taxed before it was earned, so it will be book income that is not taxed again, a \$5,250 deferred tax asset (\$25,000 × 21%). Total expense is \$173,250 + \$14,700 - \$5,250 = \$182,700. Check: only the permanent difference changes total expense, and (\$900,000 - \$30,000) × 21% = \$182,700. Dividends do not affect income tax expense.

```journal
Dec 31, Year 1
Dr. Income tax expense[x] 182,700
Dr. Deferred tax asset[a] 5,250
    Cr. Income taxes payable[l] 173,250
    Cr. Deferred tax liability[l] 14,700
```

</MultipleChoice>

---

## Valuation Allowance {/* #valuation-allowance */}

A DTA is worth something only if the company will have enough taxable income in the future to use the deductions. A **valuation allowance** reduces a DTA to the amount that is **more likely than not** (a likelihood of more than 50%) to be realized. If it is more likely than not that some or all of the DTA will **not** be realized, an allowance is required for that portion.

The judgment weighs all available evidence. Realization depends on future taxable income from four possible sources:

1. Future reversals of existing taxable temporary differences (existing DTLs)
2. Future taxable income from operations, excluding reversing differences
3. Taxable income in prior carryback years, if carryback is permitted
4. Tax-planning strategies the company would use to keep the benefit from expiring

Negative evidence points toward an allowance: cumulative losses in recent years, losses expected in the near future, a history of carryforwards expiring unused, and uncertainties that could hurt future profits. Objectively verifiable negative evidence, such as recent cumulative losses, is hard to overcome.

Kodiak Partners has a DTA of \$60,000 but determines that only \$40,000 is more likely than not to be realized:

```journal
Dr. Income tax expense[x]      20,000
    Cr. Valuation allowance[ca]        20,000
```

The DTA is presented net: \$60,000 - \$20,000 = \$40,000. The allowance is reassessed every period. If the evidence later improves, the allowance is reduced, and the reduction lowers income tax expense.

<MultipleChoice>

At December 31, Year 1, Grizzly Inc. had a deferred tax asset of \$60,000 and no valuation allowance. At December 31, Year 2, its deferred tax asset is \$100,000, and it has no deferred tax liabilities. Grizzly expects \$30,000 of the deferred tax asset, which relates to a capital loss carryforward, to expire unused, and it is more likely than not that the rest will be realized. Grizzly's current income tax expense for Year 2 is \$50,000. What amount should Grizzly report as total income tax expense for Year 2?

- \$10,000
  > This records the \$40,000 increase in the deferred tax asset but no valuation allowance. The \$30,000 that is more likely than not to go unused must be reduced by an allowance, which increases tax expense.
- [o] \$40,000
  > Current tax of \$50,000, less the \$40,000 deferred tax benefit from the larger deferred tax asset, plus \$30,000 for the new valuation allowance.
- \$50,000
  > This is current tax expense alone. Total income tax expense also includes the deferred tax benefit from the larger asset and the expense from the new valuation allowance.
- \$80,000
  > This adds the valuation allowance to current tax but leaves out the \$40,000 increase in the deferred tax asset, which reduces tax expense.

Total income tax expense is current tax expense plus the change in net deferred taxes. The deferred tax asset rose by \$40,000, a deferred tax benefit. The \$30,000 that Grizzly expects to expire unused fails the more-likely-than-not test, so Grizzly records a valuation allowance for it, which adds \$30,000 of expense. Total expense is \$50,000 - \$40,000 + \$30,000 = \$40,000, and the deferred tax asset is reported at \$70,000, net of the allowance.

```journal
Dec 31, Year 2
Dr. Income tax expense[x] 40,000
Dr. Deferred tax asset[a] 40,000
    Cr. Income taxes payable[l] 50,000
    Cr. Valuation allowance[ca] 30,000
```

</MultipleChoice>

---

## Enacted Tax Rate Changes {/* #enacted-tax-rate-changes */}

Deferred taxes are measured using **enacted** rates, never rates that are only proposed. When a new rate is enacted, the deferred tax balances are remeasured, and the entire effect goes to income tax expense from continuing operations in the **period of enactment**.

$$
\text{Adjustment} = \text{Temporary Difference Balance} \times (\text{New Rate} - \text{Old Rate})
$$

Bear Co. has a cumulative taxable temporary difference of \$200,000. The enacted rate for future years falls from 35% to 21%:

$$
\text{Reduction in DTL} = \$200{,}000 \times (35\% - 21\%) = \$28{,}000
$$

```journal
Dr. Deferred tax liability[l]  28,000
    Cr. Income tax expense[x]          28,000
```

<MultipleChoice>

At December 31, Year 1, Bear Co. had a cumulative taxable temporary difference of \$60,000 from depreciation and a deferred tax liability of \$12,000, measured at the enacted rate of 20%. During Year 2, a law is enacted that raises the tax rate to 25% for Year 3 and later years; the rate for Year 2 stays at 20%. At December 31, Year 2, the cumulative difference is \$90,000, all of which will reverse in Year 3 or later. Bear's taxable income for Year 2 is \$400,000. What amount should Bear report as deferred income tax expense for Year 2?

- \$6,000
  > This measures the year-end liability at the old 20% rate (\$90,000 × 20% = \$18,000). Deferred taxes use the enacted rate for the years the difference reverses, 25%.
- \$7,500
  > This taxes only the \$30,000 of new difference at 25% and leaves the opening liability at 20%. When a new rate is enacted, the whole balance is remeasured, and the \$3,000 effect is part of Year 2 deferred tax expense.
- [o] \$10,500
  > The year-end liability is \$22,500 (\$90,000 × 25%), up from \$12,000, so deferred tax expense is \$10,500, including \$3,000 from remeasuring the opening balance at the new rate.
- \$22,500
  > This is the deferred tax liability at year-end. Deferred tax expense is the change in the liability during the year.

Deferred tax expense is the change in the deferred tax balances. At year-end, the liability is the cumulative temporary difference times the enacted rate for the years it reverses: \$90,000 × 25% = \$22,500. It was \$12,000 at the start of the year, so deferred tax expense is \$10,500. Of that, \$7,500 comes from the new \$30,000 of difference and \$3,000 from applying the higher rate to the \$60,000 that existed when the law was enacted; the whole effect of an enacted rate change goes to income tax expense in the period of enactment. Taxable income affects only current tax expense (\$400,000 × 20% = \$80,000).

</MultipleChoice>

---

## Net Operating Losses {/* #net-operating-losses */}

A **net operating loss (NOL)** occurs when allowable tax deductions exceed gross income. Under current federal law, an NOL arising in a tax year beginning after 2020 cannot be carried back (apart from narrow exceptions such as farming losses). It is carried forward indefinitely, but the NOL deduction in any year is limited to **80% of taxable income** computed before the deduction. Older losses followed different rules, such as a 2-year carryback and 20-year carryforward for losses arising before 2018.

Because an NOL carryforward will reduce future taxes, it creates a **DTA** in the year of the loss, subject to the same valuation allowance assessment as any other DTA.

Sloth Security has a 2024 NOL of \$100,000 and records a DTA of \$100,000 × 21% = \$21,000:

```journal
Dr. Deferred tax asset[a]      21,000
    Cr. Income tax benefit[cx]         21,000
```

In 2025, Sloth has taxable income of \$110,000 before the NOL deduction. The deduction is limited to \$110,000 × 80% = \$88,000, so taxable income after the deduction is \$22,000 and \$12,000 of the NOL carries forward. Sloth uses \$88,000 × 21% = \$18,480 of the DTA:

```journal
Dr. Income tax expense[x]      18,480
    Cr. Deferred tax asset[a]          18,480
```

The remaining DTA is \$2,520 (\$12,000 × 21%). Sloth also records current tax expense on the \$22,000 of taxable income that the NOL could not shelter (\$22,000 × 21% = \$4,620), so its total 2025 tax expense is \$18,480 + \$4,620 = \$23,100, the same as \$110,000 × 21%.

<MultipleChoice>

Panda Industries began Year 2 with a \$500,000 federal net operating loss carryforward from Year 1, which is subject to current federal tax law, and a related deferred tax asset of \$105,000 with no valuation allowance. For Year 2, Panda's taxable income before the NOL deduction is \$400,000. The tax rate is 21%. What amount, if any, should Panda report as current income tax expense for Year 2?

- \$0
  > This lets the NOL shelter all \$400,000 of Year 2 income. Under current federal law, the NOL deduction is limited to 80% of taxable income computed before the deduction.
- [o] \$16,800
  > The NOL deduction is limited to \$320,000 (80% of \$400,000), so \$80,000 of income remains taxable, and current tax is \$80,000 × 21%.
- \$67,200
  > This is the part of the deferred tax asset Panda uses up (\$320,000 × 21%). It is deferred tax expense, not current tax.
- \$84,000
  > This is total income tax expense, current plus deferred (\$400,000 × 21%). The question asks only for the current part.

An NOL under current federal law is carried forward indefinitely, but the deduction in any year cannot exceed 80% of taxable income computed before it. Panda deducts \$320,000, leaving \$80,000 of taxable income and current tax of \$16,800. It also reduces its deferred tax asset by \$67,200 for the part of the carryforward used, leaving \$37,800 for the \$180,000 still available. Total income tax expense is \$84,000.

```journal
Dec 31, Year 2
Dr. Income tax expense[x] 84,000
    Cr. Income taxes payable[l] 16,800
    Cr. Deferred tax asset[a] 67,200
```

</MultipleChoice>

---

## Uncertain Tax Positions {/* #uncertain-tax-positions */}

A company sometimes takes a position on its return that the tax authority might challenge, such as an aggressive deduction. ASC 740-10 lets the company recognize the benefit of the position in its financial statements only to the extent the benefit is likely to survive an examination. It uses a **two-step approach**:

1. **Recognition:** recognize a benefit only if the position is **more likely than not** (more than 50%) to be sustained on examination, based on its technical merits. Assume the tax authority will examine the position with full knowledge of all relevant information.
2. **Measurement:** recognize the **largest amount** of benefit that has a cumulative probability of more than 50% of being realized on settlement.

Polar Co. takes a deduction worth \$21,000 of tax on its return and concludes the position is more likely than not to be sustained. It estimates these possible outcomes:

| Benefit Realized | Probability | Cumulative Probability |
|--:|---|---|
| \$21,000 | 30% | 30% |
| \$15,000 | 30% | 60% |
| \$8,000 | 40% | 100% |

The largest benefit with a cumulative probability above 50% is \$15,000, so Polar recognizes \$15,000. Because it claimed the full \$21,000 on its return, it records a **liability for unrecognized tax benefits** for the \$6,000 difference:

```journal
Dr. Income tax expense[x]       6,000
    Cr. Liability for unrecognized tax benefits[l] 6,000
```

If the position had failed step 1, Polar would recognize no benefit at all and the liability would be the full \$21,000. Both steps use the information available at the balance sheet date. A settlement with the tax authority or other new information that arrives after year-end, even before the statements are issued, is recorded in the period it occurs, not in the year-end statements (see [Subsequent Events](./subsequent-events.md)). Interest and penalties on unrecognized tax benefits are accrued. The company elects, as a policy applied consistently, whether to classify them as income tax expense or as interest and other expense.

<MultipleChoice>

On its Year 1 tax return, Polar Co. takes a deduction that reduces its income taxes by \$50,000. Polar concludes that the position is more likely than not to be sustained on examination, based on its technical merits, and estimates these possible outcomes on settlement:

| Tax benefit realized | Probability |
|---:|---:|
| \$50,000 | 45% |
| 30,000 | 15% |
| 0 | 40% |

What amount should Polar report as a liability for unrecognized tax benefits at December 31, Year 1?

- [o] \$20,000
  > Polar recognizes \$30,000, the largest benefit with a cumulative probability above 50% (45% + 15% = 60%), so the other \$20,000 it claimed is a liability.
- \$23,000
  > This measures the benefit at its probability-weighted expected value of \$27,000. The measurement step uses the largest amount with a cumulative probability of more than 50%, not an average.
- \$30,000
  > This is the benefit Polar recognizes, not the part it does not. The liability is the \$50,000 claimed on the return less the \$30,000 recognized.
- \$50,000
  > This recognizes no benefit, which would be right only if the position failed the more-likely-than-not recognition test. Polar concluded that it passes.

The position passes step 1, so Polar measures the benefit in step 2: the largest amount with a cumulative probability of more than 50% of being realized. The probability of realizing at least \$50,000 is 45%, and of realizing at least \$30,000 is 60%, so Polar recognizes \$30,000. It claimed \$50,000 on its return, so it records a \$20,000 liability for unrecognized tax benefits:

```journal
Dec 31, Year 1
Dr. Income tax expense[x] 20,000
    Cr. Liability for unrecognized tax benefits[l] 20,000
```

</MultipleChoice>

---

## Balance Sheet Presentation {/* #balance-sheet-presentation */}

All deferred tax assets and liabilities are classified as **noncurrent**. Within each tax-paying component (an entity or group of entities that files one tax return) and tax jurisdiction, DTAs and DTLs are netted and presented as a single noncurrent amount. Income taxes payable for the current year are a current liability.

<MultipleChoice>

Grizzly Inc. files a federal income tax return and a state income tax return. At December 31, Year 1, it has the following deferred tax balances:

| Item | Amount |
|---|---:|
| Federal deferred tax liability, depreciation | \$90,000 |
| Federal deferred tax asset, warranty liability | 24,000 |
| State deferred tax asset, net operating loss carryforward | 11,000 |

Of the federal deferred tax asset, \$15,000 relates to warranty costs that Grizzly expects to pay in Year 2. No valuation allowance is needed. What amount should Grizzly report as a deferred tax liability in its December 31, Year 1, balance sheet?

- \$55,000
  > This also nets the state deferred tax asset against the federal liability. Deferred tax assets and liabilities of different tax jurisdictions are not offset.
- [o] \$66,000
  > Within the federal jurisdiction, the \$90,000 liability and the \$24,000 asset are netted into one noncurrent liability; the state asset is reported separately.
- \$81,000
  > This nets only the \$9,000 of the federal asset expected to reverse after Year 2, as if the rest were current. All deferred taxes are noncurrent, so the whole \$24,000 is netted.
- \$90,000
  > This reports the federal liability gross. Within one tax-paying component and jurisdiction, deferred tax assets and liabilities are offset and shown as a single amount.

All deferred tax balances are classified as noncurrent, and within each tax-paying component and tax jurisdiction they are netted. The federal balances net to a \$66,000 noncurrent deferred tax liability (\$90,000 - \$24,000). The \$11,000 state asset belongs to a different jurisdiction, so Grizzly reports it separately, as a noncurrent deferred tax asset. When the warranty costs will be paid does not affect the classification.

</MultipleChoice>

---

## Investee Undistributed Earnings {/* #investee-undistributed-earnings */}

Under the equity method, the investor's share of investee earnings is book income, but only dividends are taxable. The undistributed earnings are therefore a temporary difference that creates a DTL:

$$
\text{DTL} = \text{Undistributed Earnings} \times \text{Tax Rate}
$$

This simplified formula ignores any dividends-received deduction (DRD). If a DRD applies, use only the taxable portion of the undistributed earnings. The **indefinite reversal** exception, which allows a company to skip the DTL when it can show the earnings will be reinvested indefinitely, applies only to the undistributed earnings of **foreign subsidiaries and foreign corporate joint ventures** that are essentially permanent in duration. It does not apply to an ordinary equity-method investee.

<MultipleChoice>

Grizzly Inc. owns 30% of Kodiak Corp., a domestic corporation, and accounts for the investment by the equity method. For Year 1, Kodiak reported net income of \$500,000 and paid dividends of \$200,000. Dividends Grizzly receives from Kodiak qualify for a 65% dividends-received deduction, and Grizzly expects to recover its share of Kodiak's undistributed earnings through future dividends. The tax rate is 21%. What amount should Grizzly report as the deferred tax liability for its share of Kodiak's Year 1 undistributed earnings?

- [o] \$6,615
  > Grizzly's share of undistributed earnings is \$90,000 (30% of \$300,000). Only 35% of it will be taxable after the deduction, so the liability is \$90,000 × 35% × 21%.
- \$11,025
  > This uses Grizzly's whole \$150,000 share of Kodiak's income. The \$60,000 of dividends Grizzly received were taxed in Year 1; only the undistributed \$90,000 is a temporary difference.
- \$18,900
  > This ignores the dividends-received deduction. When the earnings are expected to come back as dividends, only the taxable 35% of them is a future taxable amount.
- \$22,050
  > This uses all \$300,000 of Kodiak's undistributed earnings. Grizzly's temporary difference is only its 30% share, the amount by which its investment account grew beyond the dividends it received.

Under the equity method, Grizzly's book income from Kodiak is 30% × \$500,000 = \$150,000, but only the \$60,000 of dividends it received is taxable in Year 1. The other \$90,000 raises the investment's book basis above its tax basis, a temporary difference that will be taxed when it comes back as dividends. After the 65% dividends-received deduction, 35% of it, \$31,500, will be taxable, so the deferred tax liability is \$31,500 × 21% = \$6,615. The indefinite reversal exception does not apply, because Kodiak is a domestic equity-method investee, not a foreign subsidiary.

</MultipleChoice>

---

## Income Tax Disclosures (ASU 2023-09) {/* #income-tax-disclosures-asu-2023-09 */}

ASU 2023-09 rewrote the income tax footnote to give investors more detail about where a company pays tax and why its effective rate differs from the statutory rate. It took effect for public business entities for annual periods beginning after December 15, 2024, and for all other entities a year later, so these are the disclosures the exam tests.

**All entities** disclose:

- **Income taxes paid** (net of refunds), split among federal, state, and foreign, and further split by any individual jurisdiction that accounts for at least 5% of total income taxes paid
- **Pretax income (loss) from continuing operations**, split between domestic and foreign
- **Income tax expense (benefit) from continuing operations**, split among federal, state, and foreign

**Public business entities** also present a tabular **rate reconciliation**, in both percentages and dollar amounts, from the statutory rate to the effective rate. It uses eight specific categories:

1. State and local income tax, net of federal income tax effect
2. Foreign tax effects
3. Effect of changes in tax laws or rates enacted in the current period
4. Effect of cross-border tax laws
5. Tax credits
6. Changes in valuation allowances
7. Nontaxable or nondeductible items
8. Changes in unrecognized tax benefits

Any reconciling item equal to at least **5%** of the amount computed by multiplying pretax income by the statutory rate must be shown separately by its nature, whether it falls within one of these categories or outside all of them; smaller items outside the categories are grouped as other adjustments. Entities that are not public business entities instead describe the nature and effect of their significant reconciling items in words.

If Panda Industries in the comprehensive example is a public business entity, its rate reconciliation has one reconciling item, the nontaxable municipal bond interest:

| | Amount | Percent |
|---|--:|--:|
| Tax at the U.S. federal statutory rate (\$500,000 × 21%) | \$105,000 | 21.00% |
| Nontaxable or nondeductible items (municipal bond interest) | (4,200) | (0.84%) |
| **Income tax expense and effective rate** | **\$100,800** | **20.16%** |

ASU 2023-09 also removed two older disclosures: the estimate of how unrecognized tax benefits could reasonably change within the next 12 months, and the cumulative amount of temporary differences for which no DTL was recognized on investments in subsidiaries and corporate joint ventures.

<MultipleChoice>

Panda Industries is not a public business entity. Which of the following must Panda include in its income tax disclosures?

- A tabular reconciliation of the statutory tax rate to its effective tax rate
  > Only public business entities present the tabular rate reconciliation. Other entities describe the nature and effect of their significant reconciling items in words.
- An estimate of how its unrecognized tax benefits may change within 12 months
  > The updated income tax disclosure rules removed this disclosure for all entities.
- The cumulative temporary differences on subsidiaries with no deferred tax liability
  > The updated rules also removed the cumulative amount of these temporary differences from the disclosures of all entities.
- [o] Income taxes paid, net of refunds, split among federal, state, and foreign
  > Every entity discloses income taxes paid, net of refunds, split among federal, state, and foreign, and further by any jurisdiction that accounts for at least 5% of the total.

The current income tax disclosures come in two tiers. Every entity discloses income taxes paid by jurisdiction, pretax income from continuing operations split between domestic and foreign, and income tax expense split among federal, state, and foreign. Only public business entities add the tabular rate reconciliation in percentages and amounts; other entities describe their significant reconciling items in words. The 12-month estimate of changes in unrecognized tax benefits and the cumulative temporary differences on subsidiaries with no recognized liability are no longer disclosed by anyone.

</MultipleChoice>
