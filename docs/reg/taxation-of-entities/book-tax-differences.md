---
uid: reg-book-tax-differences
---

# Book-Tax Differences

## Introduction {/* #introduction */}

A corporation keeps two sets of numbers. Its books follow **GAAP**, which aims to measure economic performance, while its tax return follows the **Internal Revenue Code**, which serves other goals, such as raising revenue and encouraging investment. The gap between **book income** and **taxable income** is reconciled on **Schedule M-1** or **Schedule M-3** of Form 1120. The REG blueprint asks you to classify each difference as **permanent** or **temporary**, compute the adjustments, and find them by reviewing a trial balance. This chapter explains the two kinds of differences, walks through the M-1 and M-3 formats, and finishes with a checklist for reviewing a trial balance and the traps the exam likes to set.

---

## Schedule M-1 or Schedule M-3? {/* #schedule-m-1-or-schedule-m-3 */}

| Schedule | Who Files It |
|---|---|
| **M-1** | Corporations with total assets of **less than \$10 million** at year end |
| **M-3** | Corporations with total assets of **\$10 million or more** |

A corporation with both total receipts and total assets under \$250,000 does not have to complete Schedule M-1. Schedule M-3 is far more detailed: it reconciles line by line and splits each difference into **temporary** and **permanent** parts, which helps the IRS spot issues for examination.

The test uses total assets on the **last day** of the tax year, as shown on Schedule L. A corporation below the threshold may file Schedule M-3 voluntarily, but filing it one year does not require it the next.

<MultipleChoice>

Kodiak Inc., a calendar-year C corporation, had total assets of \$10.6 million on January 1, 2026, and \$9.4 million on December 31, 2026. Its total receipts for 2026 were \$14 million, and it filed Schedule M-3 with its 2025 return. Which reconciliation must Kodiak file with its 2026 Form 1120, and why?

- Schedule M-3, because it filed Schedule M-3 for 2025
  > Filing Schedule M-3 in one year does not commit a corporation to it. The requirement is tested again each year on that year's total assets.
- Schedule M-3, because its total assets topped \$10 million on January 1
  > The test uses total assets at the end of the tax year, not the beginning. Kodiak's year-end total of \$9.4 million is under the threshold.
- Schedule M-3, because its total receipts are over \$10 million
  > For a corporation filing Form 1120, the \$10 million threshold applies to total assets, not receipts. Kodiak's receipts do not decide which schedule it files.
- [o] Schedule M-1, because its year-end total assets are under \$10 million
  > A corporation must file Schedule M-3 only if its total assets at the end of the year are \$10 million or more. Kodiak's are \$9.4 million, so it files Schedule M-1 (or Schedule M-3 voluntarily).

The Schedule M-3 requirement for Form 1120 turns on total assets at the end of the tax year: \$10 million or more requires Schedule M-3, and anything less allows Schedule M-1. Kodiak ended 2026 with \$9.4 million, so Schedule M-1 is enough, even though its assets were higher on January 1, its receipts are large, and it filed Schedule M-3 the year before. Only a corporation with total receipts and total assets both under \$250,000 may skip Schedule M-1 altogether.

</MultipleChoice>

---

## Permanent Differences {/* #permanent-differences */}

A **permanent difference** is an item that is counted for book purposes but never for tax purposes, or the reverse. It never reverses. Permanent differences change the corporation's effective tax rate, but they do **not** create deferred tax assets or liabilities.

| Permanent Difference | Book Treatment | Tax Treatment | M-1 Adjustment |
|---|---|---|---|
| **Tax-exempt interest** (municipal bonds) | Income | Excluded | Subtract |
| **Life insurance premiums** when the corporation is the beneficiary | Expense | Not deductible (§264) | Add back |
| **Life insurance proceeds** | Income | Excluded (§101) | Subtract |
| **Business meals** | 100% expense | Generally 50% deductible (§274) | Add back the nondeductible 50% |
| **Entertainment** | Expense | Not deductible | Add back |
| **Employer-provided meals** at an on-site eating facility or for the employer's convenience, from 2026 | Expense | Not deductible, with limited exceptions | Add back |
| **Fines and penalties** paid to a government | Expense | Not deductible (§162(f)) | Add back |
| **Political contributions and lobbying** | Expense | Not deductible (§162(e)) | Add back |
| **Interest on debt used to buy or carry tax-exempt bonds** | Expense | Not deductible (§265) | Add back |
| **Public company pay over \$1 million** to a covered employee | Expense | Not deductible (§162(m)) | Add back the excess |
| **Federal income tax expense** | Expense | Not deductible (§275) | Add back |

The **dividends-received deduction** is also a permanent difference. Because it is a special deduction taken after the line where Schedule M-1 ends, it does not appear in the M-1 reconciliation.

> **Example:** Bear Co. reports \$500,000 of book income after taxes. Its books include \$10,000 of municipal bond interest and \$20,000 of federal income tax expense. On Schedule M-1, Bear Co. subtracts the \$10,000 of tax-exempt interest and adds back the \$20,000 of federal income tax, a net increase of \$10,000, for taxable income of \$510,000 (before any other adjustments).

<MultipleChoice>

Bear Co., a calendar-year C corporation, is preparing its 2026 Schedule M-1, which starts with net income per books. Which of the following is a permanent difference that Bear adds to net income per books?

- [o] Interest on a loan used to buy tax-exempt municipal bonds
  > Section 265 disallows interest on debt incurred to buy or carry tax-exempt bonds. The books deduct it and the return never will, so it is a permanent difference added back on Schedule M-1.
- Accrued warranty expense in excess of warranty claims paid
  > This is added back, but it is a temporary difference: the accrued amount becomes deductible when the claims are paid, so it reverses in a later year.
- Life insurance proceeds received on the death of an officer
  > The proceeds are a permanent difference, but they work in the other direction. They are income on the books and excluded from taxable income (§101), so Bear subtracts them.
- State income tax expense accrued and paid during the year
  > State income tax accrued and paid in the same year is deductible for federal purposes that year, just as the books expense it, so it creates no book-tax difference. Only federal income tax is added back.

A permanent difference is an item the books count and the return never will, or the reverse. Interest on debt that carries tax-exempt bonds is expensed on the books but disallowed by §265, so Bear adds it back, and it never reverses. Warranty accruals are added back too, but they reverse when claims are paid. Life insurance proceeds are permanent but are subtracted. State income tax is deductible and creates no difference.

</MultipleChoice>

<MultipleChoice>

Panda Industries is a publicly held, calendar-year C corporation. Its 2026 books include the following expenses:

| Expense | Amount |
|---|---:|
| Salary and bonus paid to its chief executive officer, including a \$500,000 bonus tied to the stock price | \$1,800,000 |
| Salary paid to its chief financial officer | 900,000 |
| Premiums on a life insurance policy on the chief executive officer, with Panda as beneficiary | 15,000 |
| Fine paid to a state environmental agency | 25,000 |
| Meals with customers | 30,000 |

What is the total of the permanent differences that Panda adds to net income per books on its 2026 Schedule M-1 for these expenses?

- \$355,000
  > This excludes the \$500,000 performance bonus from the \$1 million limit. The exception for performance-based pay was repealed for tax years after 2017, so all of a covered employee's pay counts.
- \$840,000
  > This treats the customer meals as fully deductible. Only 50% of business meals is deductible, so \$15,000 is added back.
- [o] \$855,000
  > The chief executive officer's pay over \$1 million (\$800,000), the life insurance premiums (\$15,000), the fine (\$25,000), and the nondeductible half of the meals (\$15,000).
- \$870,000
  > This adds back all \$30,000 of the meals. Meals with customers remain 50% deductible; only entertainment is wholly nondeductible.

A publicly held corporation may deduct no more than \$1 million a year of pay to each covered employee, and since 2018 the limit covers bonuses and commissions of every kind, so \$800,000 of the chief executive officer's pay is added back. The chief financial officer is a covered employee too, but \$900,000 is under the limit. Premiums on a policy that names the corporation as beneficiary (§264), fines paid to a government (§162(f)), and half of business meals (§274) are also never deductible. The total is \$800,000 + \$15,000 + \$25,000 + \$15,000 = \$855,000. None of these reverses, so none creates deferred tax.

</MultipleChoice>

---

## Temporary Differences {/* #temporary-differences */}

A **temporary difference** arises when an item is recognized in **different years** for book and tax purposes. Over time, it reverses. Temporary differences create **deferred tax liabilities** (when taxable income is lower now and will be higher later) or **deferred tax assets** (when taxable income is higher now and will be lower later).

| Temporary Difference | Book Treatment | Tax Treatment | Effect on Taxable Income This Year |
|---|---|---|---|
| **Depreciation** | Straight-line over the useful life | MACRS, often with 100% bonus depreciation or Section 179 | Usually **lower** than book in early years |
| **Bad debts** | Allowance method (estimated expense) | Deducted only when specific accounts are written off | **Higher** than book while the allowance grows |
| **Warranty expense** | Accrued when products are sold | Deducted when costs are **paid** | **Higher** than book when accruals exceed payments |
| **Advance payments for goods or services** | Deferred and recognized as earned | Taxed when received, or deferred one year at most if the taxpayer elects | **Higher** than book in the year received |
| **Rent received in advance** | Recognized over the lease term | Taxable when received | **Higher** than book in the year received |
| **Installment sales** | Full gain at the time of sale | Gain recognized as payments are received (§453) | **Lower** than book in the year of sale |
| **Organizational and start-up costs** | Expensed when incurred | \$5,000 deducted, the rest amortized over 180 months | **Higher** than book in the first year |
| **Foreign research and experimental costs** | Expensed when incurred | Amortized over 15 years (§174) | **Higher** than book in the early years |
| **Business interest over the §163(j) limit** | Expense | Disallowed now, carried forward indefinitely | **Higher** than book in the year disallowed |
| **Net capital loss** | Reduces book income | Not deductible this year; carried back 3 years and forward 5 | **Higher** than book in the loss year |
| **Charitable contributions over the 10% limit** | Expense | Carried forward 5 years | **Higher** than book in the year given |
| **NOL carryforward** | No book deduction | Deducted in later years, up to 80% of taxable income | **Lower** than book in the carryforward year |

Starting in 2026, a corporation may deduct charitable contributions only to the extent they exceed **1%** of taxable income, still subject to the 10% cap. The part below the 1% floor carries forward only from a year in which contributions also exceeded the 10% cap; otherwise it is lost, which makes it a **permanent** difference. The details are in [C Corporation](./c-corporation.md#charitable-contributions).

**Domestic** research and experimental costs no longer create a difference for most corporations. For tax years beginning after 2024, §174A lets a corporation deduct them when paid or incurred, as the books expense them. From 2022 through 2024 they had to be capitalized and amortized over 5 years, so a corporation still deducting that older balance has a reversing temporary difference.

> **Example:** In 2026, Panda Industries buys equipment for \$100,000 and claims 100% bonus depreciation. For the books, it depreciates the equipment straight-line over 10 years, or \$10,000 a year (assume a full year). Tax depreciation of \$100,000 exceeds book depreciation by \$90,000, so taxable income is \$90,000 lower than book income this year. That temporary difference creates a **deferred tax liability**, which reverses over the next 9 years as Panda records \$10,000 of book depreciation each year with no tax depreciation left to claim.

When tax depreciation runs **ahead** of book depreciation, taxable income is lower now and will be higher later, so the corporation records a deferred tax liability.

**Advance payments** for goods and services have their own timing rule (§451(c)). An accrual-method corporation either includes the whole payment in income when it is received or, under the **deferral method**, includes in the year of receipt the part its financial statements recognize that year and **all** the rest in the next tax year, even if the books spread it over a longer period. Advance rent never qualifies for the deferral; it is taxed when received.

<MultipleChoice>

On October 1, 2026, Bear Co., an accrual-method, calendar-year C corporation, receives \$24,000 for a two-year support contract that begins that day. Bear's audited financial statements recognize the revenue ratably as the services are provided. For tax purposes, Bear uses the deferral method for advance payments. What amounts of the \$24,000 must Bear include in taxable income for 2026 and 2027, respectively?

- \$0; \$24,000
  > This defers the entire payment by one year. The deferral method defers only the part the books have not yet recognized; the \$3,000 recognized in 2026 is taxed in 2026.
- \$3,000; \$12,000
  > This follows the books into 2027 and beyond. The deferral method allows only one year of deferral, so everything not included in 2026 is taxed in 2027.
- [o] \$3,000; \$21,000
  > Bear includes the \$3,000 its financial statements recognize for October through December (\$24,000 × 3/24) in 2026, and the remaining \$21,000 in 2027.
- \$24,000; \$0
  > This is the full inclusion method, which Bear did not choose, and the rule for advance rent. Under the deferral method, Bear includes only the amount recognized in its financial statements in the year of receipt.

Under the deferral method of §451(c), the year-of-receipt inclusion is the amount recognized in the financial statements for that year, \$24,000 × 3/24 = \$3,000, and the entire remaining \$21,000 is included in the next tax year, although the books will recognize \$12,000 in 2027 and \$9,000 in 2028. The difference is temporary: taxable income exceeds book income by \$9,000 in 2027, which reverses in 2028, so Bear records a deferred tax asset at the end of 2027.

</MultipleChoice>

<MultipleChoice>

Polar Co., an accrual-method, calendar-year C corporation with audited financial statements, uses the deferral method for advance payments. On November 1, 2026, it receives \$36,000 of rent from a tenant for November 2026 through October 2027. On December 1, 2026, it receives \$12,000 for a one-year support contract that begins that day, which its financial statements recognize ratably. What amount of these receipts must Polar include in taxable income for 2026?

- \$7,000
  > This applies the deferral method to the rent as well, including only the \$6,000 earned in 2026. Advance rent never qualifies for the deferral; it is taxed when received.
- \$36,000
  > This defers the entire support payment to 2027. The deferral method defers only the part the financial statements have not recognized, so the \$1,000 recognized for December is taxed in 2026.
- [o] \$37,000
  > The \$36,000 of advance rent is taxed when received, and the support contract adds the \$1,000 its financial statements recognize for December.
- \$48,000
  > This applies the full inclusion method to the support contract. Polar uses the deferral method, which lets it include \$11,000 of the support payment in 2027.

Advance rent is taxable when received, whatever the books do, so all \$36,000 is included in 2026, although the books recognize only \$6,000 for November and December. The support contract is an advance payment for services, and under the deferral method Polar includes the amount its financial statements recognize in 2026, \$12,000 × 1/12 = \$1,000, and the remaining \$11,000 in 2027. The 2026 inclusion is \$36,000 + \$1,000 = \$37,000. Both differences are temporary and reverse in 2027.

</MultipleChoice>

---

## Schedule M-1 Format {/* #schedule-m-1-format */}

Schedule M-1 starts with net income per books and arrives at taxable income before the NOL deduction and special deductions:

$$\text{Taxable Income} = \text{Book Income} + \text{Additions} - \text{Subtractions}$$

| Direction | Category | Examples |
|---|---|---|
| **Add** | Federal income tax expense | Current and deferred federal tax expense on the books |
| **Add** | Expenses on the books **not deductible** for tax | Fines, nondeductible meals, life insurance premiums, excess capital losses, book depreciation in excess of tax depreciation |
| **Add** | Income taxable **but not on the books** | Advance payments taxed when received |
| **Subtract** | Income on the books **not taxable** | Tax-exempt interest, life insurance proceeds |
| **Subtract** | Deductions on the return **not on the books** | Tax depreciation in excess of book depreciation |

<MultipleChoice>

Panda Industries, a calendar-year C corporation, reports net income per books of \$300,000 for 2027, after deducting \$70,000 of federal income tax expense and \$15,000 of state income tax expense. Its books also include the following:

| Item | Amount |
|---|---:|
| Book depreciation on equipment fully deducted with bonus depreciation in 2026 (2027 tax depreciation is \$0) | \$10,000 |
| Interest on municipal bonds | 8,000 |
| Rent received in December 2027 for January 2028, recorded as unearned rent | 5,000 |

Panda has no other book-tax differences. What is Panda's 2027 taxable income before the NOL deduction and special deductions?

- \$307,000
  > This leaves out the \$70,000 of federal income tax expense. Net income per books is after that expense, and federal income tax is not deductible, so it is added back.
- \$357,000
  > This subtracts the book depreciation instead of adding it back. With no tax depreciation left, the \$10,000 of book depreciation is an expense on the books not deductible this year, so it is added.
- \$372,000
  > This leaves out the advance rent. Rent is taxable when received, so the \$5,000 the books hold as unearned is income taxable but not on the books.
- [o] \$377,000
  > Book income of \$300,000, plus federal income tax of \$70,000, book depreciation of \$10,000, and advance rent of \$5,000, minus municipal bond interest of \$8,000.

Start with net income per books and add federal income tax expense (\$70,000), the book depreciation that has no tax counterpart this year because bonus depreciation deducted the whole cost in 2026 (\$10,000), and the rent taxable when received but not yet in book income (\$5,000). Subtract the tax-exempt municipal bond interest (\$8,000): \$300,000 + \$85,000 - \$8,000 = \$377,000. State income tax needs no adjustment, because the books and the return both deduct it.

</MultipleChoice>

### Walkthrough Example {/* #walkthrough-example */}

> **Polar Co.** reports the following for 2026:
>
> | Item | Amount |
> |---|---:|
> | Net income per books (after tax) | \$400,000 |
> | Federal income tax expense | \$100,000 |
> | Tax-exempt interest income | \$15,000 |
> | Life insurance premiums (Polar Co. is the beneficiary) | \$8,000 |
> | Excess of tax depreciation over book depreciation | \$25,000 |
> | Fines and penalties | \$5,000 |
>
> **Schedule M-1 reconciliation:**
>
> | | Amount |
> |---|---:|
> | Net income per books | \$400,000 |
> | **Add:** Federal income tax expense | +\$100,000 |
> | **Add:** Life insurance premiums | +\$8,000 |
> | **Add:** Fines and penalties | +\$5,000 |
> | **Subtract:** Tax-exempt interest | -\$15,000 |
> | **Subtract:** Excess tax depreciation | -\$25,000 |
> | **Taxable income** | **\$473,000** |

:::caution

Schedule M-1 starts with net income per books **after** federal income tax, so federal income tax expense must be added back. Some exam questions give book income **before** tax instead; in that case, do not add it back. Always check the starting point.

:::

<MultipleChoice>

Kodiak Inc., a calendar-year C corporation, reports the following for 2026:

| Item | Amount |
|---|---:|
| Net income per books (after tax) | \$300,000 |
| Federal income tax expense | 90,000 |
| State income tax expense | 20,000 |
| Tax-exempt interest income | 12,000 |
| Business meals with customers | 16,000 |
| Net capital loss (Kodiak had no capital gains) | 10,000 |
| Excess of tax depreciation over book depreciation | 30,000 |

Kodiak has no NOL carryforward and received no dividends. What is Kodiak's 2026 taxable income?

- \$276,000
  > This leaves out the \$90,000 of federal income tax expense. Net income per books is after that expense, and federal income tax is never deductible, so it must be added back.
- \$358,000
  > This treats the customer meals as fully deductible. Only 50% of business meals is deductible, so the other \$8,000 is added back.
- \$363,000
  > This deducts \$3,000 of the capital loss, the allowance an individual gets. A corporation's net capital loss cannot offset ordinary income at all, so the full \$10,000 is added back.
- [o] \$366,000
  > Book income of \$300,000, plus federal income tax of \$90,000, the nondeductible half of meals of \$8,000, and the \$10,000 capital loss, minus tax-exempt interest of \$12,000 and excess tax depreciation of \$30,000.

Start with net income per books and add back what the books deducted but the return does not: federal income tax (\$90,000), half of the meals (\$8,000), and the net capital loss (\$10,000), which a corporation can use only against capital gains of other years. Then subtract what the books counted as income that is not taxable (the \$12,000 of tax-exempt interest) and the deduction the return takes beyond the books (the \$30,000 of extra tax depreciation): \$300,000 + \$108,000 - \$42,000 = \$366,000. State income tax needs no adjustment, because the books and the return both deduct it.

</MultipleChoice>

---

## Schedule M-3 Format {/* #schedule-m-3-format */}

Schedule M-3 reconciles each line item using four columns:

| Column | Description |
|---|---|
| **(a)** | Income (loss) per the income statement |
| **(b)** | Temporary difference |
| **(c)** | Permanent difference |
| **(d)** | Income (loss) per the tax return |

Column (a) + Column (b) + Column (c) = Column (d).

> **Example:** Kodiak Inc. records \$60,000 of depreciation expense on its income statement, and its tax depreciation is \$85,000. On the depreciation line of Schedule M-3, it reports \$60,000 in column (a), \$25,000 in column (b) as a temporary difference, \$0 in column (c), and \$85,000 in column (d).

Expenses are entered in Part III as positive amounts, so a difference that makes the tax deduction **smaller** than the book expense is a negative amount in column (b) or (c). A nondeductible fine, for example, appears in column (a) and again, as a negative amount, in column (c), leaving \$0 in column (d).

<MultipleChoice>

Polar Co. files Schedule M-3 with its 2026 Form 1120. Under the allowance method, its income statement reports \$90,000 of bad debt expense for 2026. During the year, Polar wrote off \$70,000 of specific customer accounts as worthless. On the bad debt expense line of Schedule M-3, Part III, what amounts should Polar report in column (b) and column (d), respectively?

- [o] (\$20,000); \$70,000
  > The tax deduction is limited to the \$70,000 written off, so column (d) is \$70,000, and the \$20,000 by which it falls short of book expense is a temporary difference, a negative amount in column (b).
- \$0; \$70,000
  > This puts the \$20,000 difference in column (c) as permanent. The excess allowance becomes deductible when the accounts are written off, so the difference reverses and belongs in column (b).
- \$0; \$90,000
  > This deducts the book expense. For tax, a bad debt is deductible only when a specific account is written off, so the allowance method's estimate is not deductible.
- \$20,000; \$110,000
  > This gets the direction backward. The tax deduction is smaller than the book expense, so the difference reduces the amount in column (d).

Column (a) holds the book expense of \$90,000, and column (d) the tax deduction, which under the direct write-off method is the \$70,000 written off. The \$20,000 difference is temporary, because the rest of the allowance becomes deductible when those accounts are written off, so it goes in column (b) as a negative amount: \$90,000 - \$20,000 + \$0 = \$70,000. A corporation filing Schedule M-1 would add the same \$20,000 back to book income.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. files Schedule M-3 with its 2026 Form 1120. Its income statement reports \$48,000 of expense for business meals with customers, all paid during the year. On the meals line of Schedule M-3, Part III, what amounts should Grizzly report in column (c) and column (d), respectively?

- (\$48,000); \$0
  > This treats the meals as entertainment, which is wholly nondeductible. Business meals with customers remain 50% deductible.
- [o] (\$24,000); \$24,000
  > Half of the meals is deductible, so column (d) is \$24,000, and the nondeductible half is a permanent difference, a negative amount in column (c).
- \$0; \$24,000
  > This puts the \$24,000 difference in column (b) as a temporary difference. The nondeductible half of meals never becomes deductible, so it is permanent and belongs in column (c).
- \$0; \$48,000
  > This deducts all of the meals. Only 50% of business meals is deductible.

Column (a) holds the \$48,000 of book expense. The tax deduction for business meals is limited to 50%, so column (d) is \$24,000. The \$24,000 that is never deductible is a permanent difference, entered in column (c) as a negative amount because it makes the tax deduction smaller than the book expense: \$48,000 + \$0 - \$24,000 = \$24,000. Column (b) is \$0, because nothing reverses.

</MultipleChoice>

---

## Reviewing a Trial Balance for Book-Tax Differences {/* #reviewing-a-trial-balance-for-book-tax-differences */}

When you review an adjusted trial balance, certain accounts should prompt you to look for a difference:

| Trial Balance Account | What to Check | Type |
|---|---|---|
| Depreciation expense and accumulated depreciation | Book depreciation versus MACRS, bonus, and Section 179 | Temporary |
| Bad debt expense and allowance for doubtful accounts | Book expense versus actual write-offs | Temporary |
| Warranty expense and warranty liability | Accruals versus payments | Temporary |
| Deferred revenue | Whether advance payments were taxable when received | Temporary |
| Interest expense | Whether the §163(j) limit applies (temporary) or the debt carries tax-exempt bonds (permanent) | Temporary or permanent |
| Research and development expense | Whether any costs are for foreign research, which is amortized over 15 years | Temporary |
| Charitable contributions | The 1% floor and 10% cap | Temporary or permanent |
| Capital gains and losses | Whether a net capital loss must be carried over | Temporary |
| Federal income tax expense | Not deductible | Permanent |
| Tax-exempt interest income | Not taxable | Permanent |
| Meals and entertainment | 50% or 0% deductible | Permanent |
| Officer life insurance | Premiums not deductible; proceeds not taxable | Permanent |
| Fines, penalties, political contributions, and lobbying | Not deductible | Permanent |

> **Example:** Salmon Entertainment's allowance for doubtful accounts was \$40,000 at the start of the year and \$50,000 at year end, and it wrote off \$12,000 of specific accounts during the year. Book bad debt expense is \$50,000 - \$40,000 + \$12,000 = \$22,000. The tax deduction is only the \$12,000 written off. Salmon adds back \$10,000 on Schedule M-1, a **temporary** difference that reverses when the remaining accounts are written off.

<MultipleChoice>

While reviewing Grizzly Inc.'s 2026 adjusted trial balance, a preparer finds that the warranty liability was \$30,000 on January 1 and \$45,000 on December 31, and that Grizzly paid \$25,000 of warranty claims during the year. Grizzly's Schedule M-1 starts with net income per books. What adjustment should the preparer make on Schedule M-1 for warranties, and what kind of book-tax difference is it, respectively?

- Add back \$15,000; permanent
  > The amount is right, but the difference is temporary. The accrued costs not yet paid become deductible when Grizzly pays the claims, so the difference reverses.
- [o] Add back \$15,000; temporary
  > Book warranty expense is \$45,000 - \$30,000 + \$25,000 = \$40,000, and the return deducts only the \$25,000 paid. The \$15,000 excess is added back and reverses as claims are paid.
- Add back \$40,000; temporary
  > This adds back the entire book expense. The \$25,000 of claims paid during the year is deductible for tax, so only the excess of the accrual over the payments is added back.
- Subtract \$15,000; temporary
  > This gets the direction backward. When accruals exceed payments, the books deduct more than the return, so taxable income is higher than book income.

Book warranty expense is the change in the liability plus the claims paid: \$45,000 - \$30,000 + \$25,000 = \$40,000. For tax, warranty costs are deductible only when paid, so Grizzly deducts \$25,000 and adds back the \$15,000 difference, which equals the growth in the liability. It is a temporary difference: it reverses when the remaining claims are paid, and it gives rise to a deferred tax asset on the books.

</MultipleChoice>

---

## Common Exam Traps {/* #common-exam-traps */}

1. **Federal income tax expense** is always a permanent difference. Add it back when the starting point is after-tax book income.
2. **State income tax** is deductible for federal purposes. It is not a book-tax difference (unlike federal income tax).
3. **Officer life insurance** creates two permanent differences: premiums are not deductible, and proceeds are not taxable.
4. **Depreciation** usually reduces taxable income below book income in early years, especially with 100% bonus depreciation, and the relationship reverses later.
5. **Installment sales** create a temporary difference: the books recognize the full gain at once, while the return recognizes it as cash is collected.

> **Example:** Honey Security's Schedule M-1 starts with after-tax book income of \$200,000. A preparer who forgets to add back the \$50,000 of federal income tax expense understates taxable income by \$50,000.

<MultipleChoice>

Grizzly Inc., a calendar-year C corporation, reports income before federal income tax of \$500,000 on its 2026 income statement. Its federal income tax expense is \$98,000, so net income is \$402,000. Its books also include the following:

| Item | Amount |
|---|---:|
| Interest on municipal bonds | \$20,000 |
| Premiums on life insurance on its officers, with Grizzly as beneficiary | 6,000 |
| Gain on an installment sale of land held as an investment (\$10,000 is reported for tax in 2026) | 50,000 |
| Fine paid to a government agency | 4,000 |
| State income tax expense | 30,000 |

What is Grizzly's 2026 taxable income?

- \$352,000
  > This starts from net income after the \$98,000 of federal income tax and does not add the tax back. Starting from after-tax income, the federal tax expense must be added back.
- [o] \$450,000
  > Starting from pretax income of \$500,000: subtract \$20,000 of tax-exempt interest and the \$40,000 of deferred installment gain, and add back the \$6,000 of premiums and the \$4,000 fine.
- \$490,000
  > This taxes the full \$50,000 gain in 2026. Under the installment method, only the \$10,000 attributable to payments received is taxed this year, so \$40,000 is subtracted.
- \$548,000
  > This adds federal income tax expense back to income that is already before tax. The starting point here is pretax income, so there is no tax expense to add back.

Check the starting point first. Grizzly's \$500,000 is before federal income tax, so no add-back is needed for the tax. Then adjust for the differences: \$500,000 - \$20,000 (tax-exempt interest) + \$6,000 (officer life insurance premiums) - \$40,000 (installment gain deferred) + \$4,000 (fine) = \$450,000. State income tax is deductible for both book and tax, so it needs no adjustment. The installment sale is a temporary difference that creates a deferred tax liability; the other three items are permanent.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Permanent difference** | Never reverses; affects the effective tax rate; no deferred tax |
| **Temporary difference** | Reverses over time; creates a deferred tax asset or liability |
| **Schedule M-1** | Corporations with total assets under \$10 million |
| **Schedule M-3** | Corporations with total assets of \$10 million or more; splits temporary and permanent |
| **M-1 formula** | Book income + additions - subtractions = taxable income |
| **Federal income tax** | Permanent; added back |
| **State income tax** | Deductible; not a difference |
| **Depreciation** | Temporary; bonus depreciation makes it large in year 1 |
| **Bad debts** | Temporary; allowance method versus write-offs |
| **Charitable contributions** | Excess over 10% is temporary; amounts below the 1% floor can be permanent |
| **Capital losses (corporations)** | Offset capital gains only; carried back 3 years and forward 5 |
