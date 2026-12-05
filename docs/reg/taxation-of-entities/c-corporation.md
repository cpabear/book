---
uid: reg-c-corporation
---

# C Corporation

A **C corporation** is a separate legal and taxable entity. It pays tax on its own income at a flat 21% rate, and its shareholders are taxed again when profits are distributed as dividends. For REG, the core skill is computing a C corporation's taxable income: the deductions with special limits, the treatment of capital losses and NOLs, the dividends-received deduction, and the credits that reduce the tax. This chapter covers those computations first, then the tax, credits, and estimated payments, and closes with a brief look at distributions and other corporate topics that are tested mainly in TCP.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Shareholders, with no limit on number or type.
- **Liability:** Shareholders generally have limited liability.
- **Federal return:** **Form 1120**, due the 15th day of the 4th month after year end (April 15 for a calendar-year corporation).
- **Tax character:** Entity-level tax, with a second level of tax when shareholders receive dividends.

---

## Computing taxable income {/* #computing-taxable-income */}

### The basic formula {/* #the-basic-formula */}

A corporation's taxable income follows the same broad pattern as an individual's, but with corporate rules for many items:

| Step | Description |
|------|-------------|
| Gross income | Sales, services, dividends, interest, rents, royalties, and gains |
| Less: Cost of goods sold | The cost of the goods sold during the year |
| **Gross profit** | |
| Less: Ordinary deductions | Compensation, rent, depreciation, repairs, bad debts, interest, taxes, charitable contributions, and so on |
| **Taxable income before special deductions** | |
| Less: Special deductions | The dividends-received deduction and the NOL deduction |
| **Taxable income** | Taxed at 21% |

A C corporation must use the **accrual method** unless it meets the small business **gross receipts test**: average annual gross receipts for the prior three years at or below a threshold that is indexed for inflation (\$32 million for 2026, \$33 million for 2027). Inventory may be valued using FIFO, LIFO, average cost, or specific identification. A corporation that uses LIFO for tax must also use it in its financial statements (the **LIFO conformity rule**).

### Compensation {/* #compensation */}

Compensation is deductible if it is **reasonable** in amount and paid for services actually performed. Three limits are commonly tested:

- **Public company pay over \$1 million.** A publicly held corporation cannot deduct more than \$1,000,000 a year of pay to a **covered employee**: the CEO, the CFO, the three other highest-paid officers, and anyone who was a covered employee in any year after 2016. Starting in 2026, pay from every member of the corporation's controlled group counts toward the limit. For tax years beginning after 2026, the next five highest-paid employees are added; that change is expected to be eligible for testing starting July 1, 2027.
- **Accrued bonuses.** An accrual-method corporation may deduct a bonus accrued at year end only if it is paid within **2½ months** after the year ends. If Bear Co. accrues a \$50,000 bonus for a vice president on December 31, 2026, it must pay the bonus by **March 15, 2027** to deduct it for 2026.
- **Related parties.** An accrual-method corporation cannot deduct an amount owed to a related cash-method person, such as a shareholder who owns more than 50% of the stock, until the year that person includes it in income.

Compensation that the IRS finds **unreasonably high** for a shareholder-employee is recharacterized as a nondeductible **dividend**.

### Bad debts {/* #bad-debts */}

For tax purposes, a corporation deducts a bad debt only when a specific receivable becomes **wholly or partially worthless** (the direct write-off method). The GAAP allowance method is not allowed for tax, which makes bad debts one of the most common book-tax differences.

> **Example:** Polar Co. has \$200,000 of accounts receivable at year end and records a \$12,000 allowance for doubtful accounts on its books. For tax, it may deduct only the \$3,500 receivable from Den Corp. that it determined was uncollectible during the year.

### Business interest expense limitation {/* #business-interest-expense-limitation */}

Under **Section 163(j)**, a corporation's deduction for business interest expense is limited to:

$$
\text{Deductible Business Interest} = \text{Business Interest Income} + 30\% \times \text{Adjusted Taxable Income (ATI)}
$$

**ATI** is taxable income computed **without** business interest expense and income, NOL deductions, and, for tax years beginning after 2024, **depreciation, amortization, and depletion**. In other words, ATI is roughly EBITDA. Interest disallowed in one year carries forward **indefinitely**. Corporations that meet the gross receipts test described above are exempt.

> **Example:** Panda Industries has \$500,000 of business interest expense, \$20,000 of business interest income, and ATI of \$1,200,000, computed before \$300,000 of depreciation. The limit is \$20,000 + (30% × \$1,200,000) = **\$380,000**, and the remaining \$120,000 carries forward. Because ATI is computed before depreciation, the \$300,000 of depreciation does not reduce the limit.

<MultipleChoice>

Grizzly Inc., a calendar-year C corporation, has average annual gross receipts of \$90 million for the prior three years; the small business threshold for 2026 is \$32 million. In 2026, Grizzly has \$400,000 of business interest expense. Before deducting any business interest expense, its taxable income is \$710,000, which includes \$10,000 of business interest income and is after \$300,000 of depreciation. Grizzly has no NOL or disallowed interest carryforward. What amount of business interest expense may Grizzly deduct for 2026?

- \$220,000
  > This computes ATI without adding back depreciation (30% × \$700,000), the rule for 2022 through 2024. For tax years beginning after 2024, ATI is again computed before depreciation, amortization, and depletion.
- [o] \$310,000
  > ATI is \$710,000 - \$10,000 + \$300,000 = \$1,000,000. The limit is the \$10,000 of business interest income plus 30% × \$1,000,000, or \$310,000.
- \$313,000
  > This leaves the \$10,000 of business interest income in ATI and then adds it again to the limit. ATI excludes business interest income, which enters the limit only once.
- \$400,000
  > This deducts all the interest. The small business exemption applies only when average gross receipts are at or below the threshold, and Grizzly's \$90 million is well above it.

Grizzly is not a small business, so §163(j) applies. ATI is taxable income computed without business interest expense or income and before depreciation: \$710,000 - \$10,000 + \$300,000 = \$1,000,000. The deduction is limited to business interest income plus 30% of ATI: \$10,000 + \$300,000 = \$310,000. The other \$90,000 carries forward indefinitely.

</MultipleChoice>

### Charitable contributions {/* #charitable-contributions */}

A corporation may deduct charitable contributions up to **10%** of its taxable income computed **before** the charitable deduction, the dividends-received deduction, and any NOL or capital loss carryback. Beginning in 2026, the One Big Beautiful Bill Act (OBBBA, P.L. 119-21) adds a **1% floor**: contributions are deductible only to the extent they exceed 1% of that same taxable income.

| Rule | Detail |
|------|--------|
| Floor | Contributions are deductible only above **1%** of modified taxable income (from 2026) |
| Cap | Total deductible contributions cannot exceed **10%** of modified taxable income |
| Carryforward | Contributions over the cap carry forward **5 years**. Amounts disallowed by the 1% floor carry forward only from a year in which the 10% cap was also exceeded |
| Carryback | Not allowed |
| Accrual-method timing | A contribution authorized by the board during the year may be deducted that year if it is paid by the **15th day of the 4th month** after year end |

> **Example:** In 2026, Kodiak Inc. has modified taxable income of \$800,000 and gives \$50,000 to charity. The floor is 1% × \$800,000 = \$8,000, and the cap is 10% × \$800,000 = \$80,000. Kodiak deducts \$50,000 - \$8,000 = **\$42,000**. Because its contributions did not exceed the cap, the \$8,000 below the floor does not carry forward; it is a permanent book-tax difference.

<MultipleChoice>

Polar Co., an accrual-method, calendar-year C corporation, has 2026 taxable income of \$600,000 before the charitable deduction. It received no dividends and has no NOL or capital loss carryback. During 2026 it paid \$35,000 of cash to public charities. On December 20, 2026, its board authorized a further \$10,000 gift to a university, which Polar paid on May 3, 2027. What amount may Polar deduct as charitable contributions for 2026?

- [o] \$29,000
  > Only the \$35,000 paid in 2026 counts, and it is deductible above the 1% floor: \$35,000 - (1% × \$600,000) = \$29,000, well under the \$60,000 cap.
- \$32,000
  > This subtracts a 0.5% floor (\$3,000), the floor for individuals who itemize. A corporation's floor is 1% of its modified taxable income.
- \$35,000
  > This ignores the 1% floor that applies to corporations starting in 2026. Contributions are deductible only to the extent they exceed 1% of modified taxable income.
- \$39,000
  > This includes the \$10,000 gift the board authorized in December. An accrual-method corporation may deduct it in 2026 only if it is paid by April 15, 2027, the 15th day of the 4th month after year end; Polar paid it in May.

Count only the contributions deductible in 2026: the \$35,000 paid during the year. The \$10,000 authorized in December was paid after April 15, 2027, so it is a 2027 contribution. The floor is 1% × \$600,000 = \$6,000 and the cap is 10% × \$600,000 = \$60,000, so Polar deducts \$35,000 - \$6,000 = \$29,000. Because its contributions did not exceed the cap, the \$6,000 below the floor does not carry forward.

</MultipleChoice>

### Capital gains and losses {/* #capital-gains-and-losses */}

| Rule | C Corporation Treatment |
|------|------------------------|
| Rate on capital gains | Taxed at the regular **21%** rate; no preferential rate |
| Net capital loss | **Cannot** offset ordinary income (no \$3,000 allowance) |
| Carryback | **3 years** |
| Carryforward | **5 years** |
| Character when carried | Always a **short-term** capital loss |

The carryback is mandatory: a corporation cannot elect to skip it, and the loss goes first to the earliest of the 3 prior years.

> **Example:** Bear Co. has \$600,000 of ordinary income and a \$45,000 net capital loss in 2026. It cannot deduct any of the capital loss this year. It carries the loss back to offset capital gains in 2023, 2024, and 2025, in that order, and carries any loss still unused forward to offset capital gains through 2031.

### Dividends-received deduction {/* #dividends-received-deduction */}

A corporation that receives dividends from a domestic corporation may deduct part of them, which keeps corporate profits from being taxed three or more times as they move between corporations. The percentage depends on the recipient's ownership:

| Ownership of the Paying Corporation | DRD |
|---------------------|---------------|
| Less than 20% | **50%** |
| 20% to less than 80% | **65%** |
| 80% or more (affiliated group) | **100%** |

**Taxable income limit.** The 50% and 65% deductions cannot exceed that same percentage of taxable income computed without the DRD, the NOL deduction, and any capital loss carryback. The limit does **not** apply if taking the full DRD creates or increases a net operating loss.

> **Example:** Polar Co. owns 25% of Kodiak Inc. and receives \$100,000 of dividends. Its taxable income before the DRD is \$140,000.
>
> | Step | Amount |
> |------|-------:|
> | Dividends received | \$100,000 |
> | DRD percentage (20% to 80% ownership) | 65% |
> | Tentative DRD | \$65,000 |
> | Taxable income limit: 65% × \$140,000 | \$91,000 |
> | DRD allowed (the lesser) | **\$65,000** |
>
> If Polar Co.'s taxable income before the DRD were only \$80,000, the limit would be 65% × \$80,000 = \$52,000. A full \$65,000 DRD would still leave \$15,000 of taxable income, so the limit applies and the DRD is **\$52,000**. If its taxable income before the DRD were \$60,000 instead, a full \$65,000 DRD would create a \$5,000 NOL. The limit then does not apply, and Polar Co. deducts the full **\$65,000**.

<MultipleChoice>

In 2026, Bear Co. has gross profit of \$500,000 and operating expenses of \$520,000. It also receives \$200,000 of dividends from Grizzly Inc., a domestic corporation in which Bear owns 40% of the stock, and it pays \$30,000 of dividends to its own shareholders. Bear has no charitable contributions and no NOL carryforward. What is Bear's dividends-received deduction for 2026?

- \$90,000
  > This uses the 50% rate. Bear owns 40% of Grizzly, which falls in the 20%-to-less-than-80% range, so the rate is 65%.
- \$97,500
  > This deducts the \$30,000 of dividends Bear paid, giving a \$150,000 base for the limit. Dividends paid are distributions of earnings, not deductions.
- [o] \$117,000
  > The tentative DRD is 65% × \$200,000 = \$130,000. Taxable income before the DRD is \$180,000, so the limit is 65% × \$180,000 = \$117,000, and a full DRD would not create an NOL.
- \$130,000
  > This ignores the taxable income limit. The full DRD would leave \$50,000 of taxable income rather than an NOL, so the limit applies even though Bear's operations lost money.

Taxable income before the DRD is \$500,000 - \$520,000 + \$200,000 = \$180,000. Because Bear owns 40% of Grizzly, the DRD is 65%: \$130,000 tentatively. The limit is 65% of taxable income before the DRD, \$117,000. Taking the full \$130,000 would still leave \$50,000 of taxable income, so the NOL exception does not apply, and the DRD is the lesser amount, \$117,000. Bear's taxable income is \$63,000.

</MultipleChoice>

### Organizational and start-up costs {/* #organizational-and-start-up-costs */}

A corporation may deduct up to **\$5,000** of organizational expenditures and, separately, up to **\$5,000** of start-up costs in the year it begins business. Each \$5,000 is reduced by the amount by which that category exceeds \$50,000, and the rest is amortized over **180 months**. The full rules are in [Determination of Basis](../property-transactions/determination-of-basis.md#organizational-and-start-up-costs). Costs of issuing stock, such as underwriting commissions, are neither: they reduce paid-in capital and are never deductible.

> **Example:** Salmon Entertainment Inc. incurs \$4,200 of organizational expenditures and \$48,000 of start-up costs before it opens. It deducts all \$4,200 of organizational expenditures in its first year. For start-up costs, it deducts \$5,000 and amortizes the remaining \$43,000 over 180 months.

### Business casualty losses {/* #business-casualty-losses */}

A corporation deducts casualty and theft losses on business property as ordinary losses, without the \$100 floor or the 10%-of-AGI limit that apply to an individual's personal losses. If insurance proceeds exceed the property's adjusted basis, the resulting gain may be deferred by buying replacement property under the involuntary conversion rules.

### Research and experimental expenditures {/* #research-and-experimental-expenditures */}

For tax years beginning after 2024, a corporation may again deduct **domestic** research and experimental expenditures in the year it pays or incurs them (§174A, added by OBBBA), or elect to amortize them over at least 60 months. **Foreign** research costs must still be amortized over 15 years. The details, including the transition rules for costs capitalized in 2022 through 2024, are in [Cost Recovery, Depreciation, and Amortization](../property-transactions/cost-recovery-depreciation-and-amortization.md#research-and-experimental-expenditures).

### Net operating losses {/* #net-operating-losses */}

| Feature | NOLs Arising Before 2018 | NOLs Arising After 2017 |
|---------|--------------|----------------|
| Carryback | 2 years | **None** (with narrow exceptions) |
| Carryforward | 20 years | **Indefinite** |
| Limit when used | 100% of taxable income | **80%** of taxable income (before the NOL deduction) |

> **Example:** Bear Co. has a \$500,000 NOL in 2025. In 2026, its taxable income before the NOL deduction is \$400,000. It may deduct 80% × \$400,000 = **\$320,000**, leaving taxable income of \$80,000, and carries the remaining \$180,000 forward indefinitely.

The 80% limit means a corporation using post-2017 NOLs still pays some tax in a profitable year. OBBBA did not change the NOL rules.

A corporation's current-year NOL is its negative taxable income, with three points to keep in mind. The DRD is allowed in full, because its taxable income limit does not apply when the DRD creates or increases an NOL. A net capital loss never offsets ordinary income, so it does not add to the NOL; it carries back and forward under the capital loss rules. Charitable contributions cannot create an NOL either: the cap is 10% of taxable income before the charitable deduction and the DRD, so if that amount is zero or negative, nothing is deductible and the contributions carry forward.

<MultipleChoice>

Kodiak Inc., a calendar-year C corporation, has a \$250,000 NOL carryforward from 2024. In 2026, its taxable income from operations, before any NOL deduction, is \$200,000. It also sells stock it held as an investment at a \$15,000 loss, its only capital transaction for the year. What is Kodiak's 2026 taxable income?

- \$0
  > This deducts the NOL without limit, the rule for NOLs that arose before 2018. An NOL from 2024 may offset only 80% of taxable income.
- \$37,000
  > This deducts the \$15,000 capital loss from ordinary income first. A corporation's capital losses offset only capital gains, so the loss carries back 3 years and forward 5 instead.
- \$39,400
  > This deducts \$3,000 of the capital loss, the allowance an individual gets. A corporation has no such allowance.
- [o] \$40,000
  > The capital loss is not deductible, so taxable income before the NOL deduction is \$200,000. The NOL deduction is 80% of that, \$160,000, leaving \$40,000.

A corporation's net capital loss cannot offset ordinary income, so taxable income before the NOL deduction stays at \$200,000, and the \$15,000 loss carries back 3 years (and then forward 5) against capital gains. An NOL that arose after 2017 may offset only 80% of taxable income: 80% × \$200,000 = \$160,000. Taxable income is \$40,000, and the remaining \$90,000 of the NOL carries forward indefinitely.

</MultipleChoice>

### Putting it together {/* #putting-it-together */}

The limits interact, so apply them in order: compute taxable income before the charitable deduction and the DRD, then apply the charitable floor and cap, then compute the DRD, testing its limit against taxable income **after** the charitable deduction. An NOL carryforward, if any, is deducted last.

> **Example:** In 2026, Bear Co. has \$600,000 of gross profit, \$250,000 of operating expenses, \$50,000 of dividends from a domestic corporation in which it owns 10%, and \$50,000 of charitable contributions.
>
> | Step | Amount |
> |------|-------:|
> | Gross profit | \$600,000 |
> | Operating expenses | (\$250,000) |
> | Dividends received | \$50,000 |
> | Taxable income before the charitable deduction and the DRD | \$400,000 |
> | Charitable deduction: \$40,000 cap (10%) minus \$4,000 floor (1%) | (\$36,000) |
> | Taxable income before the DRD | \$364,000 |
> | DRD: 50% × \$50,000 (the limit, 50% × \$364,000 = \$182,000, does not bind) | (\$25,000) |
> | **Taxable income** | **\$339,000** |
> | **Tax at 21%** | **\$71,190** |
>
> Bear Co. carries forward \$14,000 of contributions: the \$10,000 above the cap, plus the \$4,000 below the floor, which carries forward because the cap was exceeded this year.

### Book-to-tax differences {/* #book-to-tax-differences */}

Because GAAP and the tax law differ, a corporation reconciles book income to taxable income on Schedule M-1 or M-3. Permanent and temporary differences, the reconciliation formats, and trial balance review are covered in [Book-Tax Differences](./book-tax-differences.md).

---

## Tax computation {/* #tax-computation */}

### The 21% flat rate {/* #the-21-flat-rate */}

C corporations pay a **flat 21%** federal income tax on taxable income, with no graduated brackets. The rate was set by the Tax Cuts and Jobs Act and was not changed by OBBBA.

$$
\text{Federal Tax} = \text{Taxable Income} \times 21\%
$$

> **Example:** Panda Industries has taxable income of \$2,000,000. Its federal income tax is \$2,000,000 × 21% = **\$420,000**.

Only the largest corporations, those with average annual financial statement income above \$1 billion, also face the 15% **corporate alternative minimum tax** enacted in 2022. Questions about an ordinary corporation can ignore it.

### Tax credits {/* #tax-credits */}

Credits reduce the tax dollar for dollar:

| Credit | Description |
|--------|-------------|
| **General business credit** | An umbrella for many business credits, such as the research credit, the work opportunity credit, the low-income housing credit, and the employer credits for child care and paid family leave. Limited each year based on tax liability; unused credits carry back 1 year and forward 20 |
| **Research credit** | 20% of qualified research expenses above a base amount, or 14% under the alternative simplified method |
| **Foreign tax credit** | Credit for foreign income taxes, limited to the U.S. tax on foreign-source income; excess credits carry back 1 year and forward 10 |

The general business credit for a year cannot exceed the corporation's net income tax minus 25% of the part of its net regular tax liability above \$25,000 (or minus its tentative minimum tax, if that is larger, which is rare outside the largest corporations).

> **Example:** Panda Industries' \$420,000 tax allows up to \$420,000 - 25% × (\$420,000 - \$25,000) = \$420,000 - \$98,750 = **\$321,250** of general business credits this year. Any excess carries back 1 year and forward 20.

### Estimated tax payments {/* #estimated-tax-payments */}

A corporation that expects to owe **\$500 or more** of tax must pay estimated tax in four installments, due on the 15th day of the **4th, 6th, 9th, and 12th months** of the tax year (April 15, June 15, September 15, and December 15 for a calendar-year corporation).

To avoid an underpayment penalty, each installment must be at least 25% of the **lesser** of:

- 100% of the **current year's** tax, or
- 100% of the **prior year's** tax, if the prior year was a full 12-month year with a positive tax liability

A **large corporation**, one with taxable income of \$1 million or more in any of the three preceding years, may use the prior-year amount only for its **first** installment. Its remaining installments must be based on the current year's tax.

---

## Other corporate topics {/* #other-corporate-topics */}

### Distributions {/* #distributions */}

A nonliquidating distribution to shareholders is taxed in three tiers:

1. **Dividend** to the extent of the corporation's current and accumulated **earnings and profits (E&P)**
2. **Return of capital**, tax-free, to the extent of the shareholder's stock basis
3. **Capital gain** for any excess

Dividends are not deductible by the corporation, which is the source of double taxation. A corporation that distributes appreciated property also recognizes gain as if it had sold the property. Property distributions, E&P computations, liquidations, and reorganizations are tested in TCP: distributions and E&P in [C Corporations](../../tcp/entity-tax-compliance/c-corporations.md#nonliquidating-distributions), and liquidations and reorganizations in [Formation and Liquidation](../../tcp/entity-tax-planning/formation-and-liquidation.md).

### Formation {/* #formation */}

When one or more persons transfer property to a corporation for its stock and together **control** it (own at least 80%) immediately afterward, no gain or loss is generally recognized under **Section 351**. The shareholders take a basis in their stock equal to the basis of the property transferred, adjusted for any boot, and the corporation takes a carryover basis in the property.

### Penalty taxes {/* #penalty-taxes */}

Two corporate penalty taxes exist mainly to stop shareholders from using a corporation to avoid dividend tax: the **accumulated earnings tax**, a 20% tax on earnings kept beyond the reasonable needs of the business, and the **personal holding company tax**, a 20% tax on the undistributed passive income of a closely held corporation. Neither is named in the 2027 REG blueprint, so recognizing what each targets is enough.

### Choosing a C corporation {/* #choosing-a-c-corporation */}

Businesses often choose a C corporation when they need several classes of stock, plan to raise money from institutional or venture investors, want to reinvest earnings at the 21% rate, or want shareholders to qualify for the exclusion of gain on **qualified small business stock** (see [Gains and Losses](../property-transactions/gains-and-losses.md#rates)). The cost is the second layer of tax on distributed profits, and losses stay inside the corporation rather than passing through to the owners.

---

## REG quick hits {/* #reg-quick-hits */}

- C corporations file Form 1120 and pay a flat **21%** tax.
- The 163(j) limit is business interest income plus **30% of ATI**, and ATI is computed before depreciation, amortization, and depletion.
- Charitable contributions are deductible only above a **1% floor** (from 2026) and up to a **10% cap** of modified taxable income; excess over the cap carries forward 5 years.
- Capital losses offset only capital gains; they carry back 3 years and forward 5 years as short-term losses.
- The DRD is 50%, 65%, or 100%, subject to a taxable income limit that does not apply when the full DRD creates or increases an NOL.
- Compute the charitable deduction first; the DRD limit is tested against taxable income after the charitable deduction.
- Post-2017 NOLs carry forward indefinitely but are limited to **80%** of taxable income.
- Accrued bonuses must be paid within 2½ months of year end to be deducted.
- Large corporations may use the prior-year estimated tax safe harbor only for the first installment.
- Book-to-tax differences are reconciled on Schedule M-1 (smaller corporations) or M-3 (assets of \$10 million or more).

## Bottom line {/* #bottom-line */}

A C corporation offers strong liability protection and the most flexible way to raise capital, but its profits are taxed at the corporate level and again when distributed. On REG, expect to compute taxable income with its special limits (interest, charitable contributions, capital losses, NOLs, and the DRD), apply credits and the 21% rate, and reconcile book income to taxable income.
