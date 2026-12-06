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

<MultipleChoice>

Polar Co., a calendar-year C corporation that is not a tax shelter, had gross receipts of \$22 million in 2023, \$30 million in 2024, and \$41 million in 2025. The gross receipts threshold for 2026 is \$32 million. Which overall method of accounting may Polar use for 2026?

- Only the accrual method, because its 2025 receipts exceed \$32 million
  > The test looks at average annual gross receipts for the three prior years, not at the latest year alone. One year above the threshold does not fail the test.
- Only the accrual method, because it is a C corporation
  > A C corporation must use the accrual method only if it fails the gross receipts test. A corporation at or below the threshold may use the cash method.
- Only the cash method, because its average receipts are \$32 million or less
  > Passing the gross receipts test permits the cash method but does not require it. Polar may also use the accrual method.
- [o] Either method, because its average receipts are \$32 million or less
  > Average annual gross receipts for 2023 through 2025 are (\$22 + \$30 + \$41) million ÷ 3 = \$31 million, at or below the \$32 million threshold, so Polar may use the cash method or the accrual method.

A C corporation must use the accrual method unless it meets the gross receipts test: average annual gross receipts for the three tax years before the current year at or below the indexed threshold. Polar's average is \$93 million ÷ 3 = \$31 million, under the \$32 million threshold for 2026, so it is free to use the cash method, although nothing stops it from using the accrual method. The \$41 million in 2025 alone does not decide the test.

</MultipleChoice>

### Compensation {/* #compensation */}

Compensation is deductible if it is **reasonable** in amount and paid for services actually performed. Three limits are commonly tested:

- **Public company pay over \$1 million.** A publicly held corporation cannot deduct more than \$1,000,000 a year of pay to a **covered employee**: the CEO, the CFO, the three other highest-paid officers, and anyone who was a covered employee in any year after 2016. Starting in 2026, pay from every member of the corporation's controlled group counts toward the limit. For tax years beginning after 2026, the next five highest-paid employees are added; that change is expected to be eligible for testing starting July 1, 2027.
- **Accrued bonuses.** An accrual-method corporation may deduct a bonus accrued at year end only if it is paid within **2½ months** after the year ends. If Bear Co. accrues a \$50,000 bonus for a vice president on December 31, 2026, it must pay the bonus by **March 15, 2027** to deduct it for 2026.
- **Related parties.** An accrual-method corporation cannot deduct an amount owed to a related cash-method person, such as a shareholder who owns more than 50% of the stock, until the year that person includes it in income.

Compensation that the IRS finds **unreasonably high** for a shareholder-employee is recharacterized as a nondeductible **dividend**.

<MultipleChoice>

Bear Co., an accrual-method, calendar-year C corporation that is not publicly held, accrues the following bonuses on December 31, 2026, for services performed during 2026:

| Employee | Bonus | Date paid |
|---|---:|---|
| Vice president of sales, who owns no Bear stock | \$60,000 | March 10, 2027 |
| President, a cash-method individual who owns 60% of Bear's stock | 40,000 | February 5, 2027 |
| Plant manager, who owns 2% of Bear's stock | 25,000 | April 20, 2027 |

What amount of these bonuses may Bear deduct for 2026?

- [o] \$60,000
  > Only the vice president's bonus is both paid within 2½ months after year end and owed to an unrelated person. The other two are deductible in 2027.
- \$85,000
  > This also deducts the plant manager's bonus, which was paid on April 20, after the March 15, 2027 deadline. A bonus paid later than 2½ months after year end is deductible when paid.
- \$100,000
  > This also deducts the president's bonus. The president owns more than 50% of the stock and uses the cash method, so Bear deducts it only in 2027, when the president includes it in income.
- \$125,000
  > This deducts every accrued bonus. An accrued bonus is deductible for 2026 only if it is paid by March 15, 2027, and is not owed to a related cash-method person.

An accrual-method corporation deducts a year-end bonus in the year accrued only if it pays the bonus within 2½ months after the year ends, here by March 15, 2027. The vice president's bonus passes, but the plant manager's, paid in April, is deductible in 2027. The president's bonus was paid in time, but the president owns more than 50% of the stock and uses the cash method, so the related-party rule defers Bear's deduction until 2027, when the president reports the income. Bear deducts \$60,000 for 2026.

</MultipleChoice>

### Bad debts {/* #bad-debts */}

For tax purposes, a corporation deducts a bad debt only when a specific receivable becomes **wholly or partially worthless** (the direct write-off method). The GAAP allowance method is not allowed for tax, which makes bad debts one of the most common book-tax differences.

> **Example:** Polar Co. has \$200,000 of accounts receivable at year end and records a \$12,000 allowance for doubtful accounts on its books. For tax, it may deduct only the \$3,500 receivable from Den Corp. that it determined was uncollectible during the year.

<MultipleChoice>

Polar Co., an accrual-method, calendar-year C corporation, uses the allowance method for its books and records \$19,000 of bad debt expense for 2026. During the year it wrote off the entire \$10,000 account of Honey Foods Inc., which went bankrupt. It also determined that \$3,000 of Cub Co.'s \$8,000 account was uncollectible and charged that part off, and it expects to collect the rest. What amount may Polar deduct as bad debts on its 2026 tax return?

- \$10,000
  > This deducts only the wholly worthless account. A business debt that is partially worthless is deductible to the extent it is charged off during the year.
- [o] \$13,000
  > Polar deducts the \$10,000 account it wrote off as wholly worthless and the \$3,000 it charged off as partially worthless.
- \$18,000
  > This deducts all of Cub's \$8,000 account. A partially worthless debt is deductible only to the extent it is charged off, and Polar expects to collect \$5,000.
- \$19,000
  > This deducts the book expense, which includes an estimate of future write-offs. The allowance method is not allowed for tax.

For tax, bad debts are deducted under the direct write-off method, when a specific receivable becomes wholly or partially worthless. The Honey Foods account is wholly worthless, so all \$10,000 is deductible, and the \$3,000 of Cub's account that Polar charged off is deductible as a partially worthless debt: \$10,000 + \$3,000 = \$13,000. The other \$6,000 of book expense is the increase in the allowance, an estimate that is not deductible. Polar adds it back on Schedule M-1, and the difference reverses when specific accounts are written off.

</MultipleChoice>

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

<MultipleChoice>

Polar Co., a calendar-year C corporation, has a \$45,000 net capital loss in 2026, all from selling stock it had held as an investment for three years. It had net capital gains of \$10,000 in 2023, \$5,000 in 2024, and \$20,000 in 2025, ordinary taxable income in each of those years, and no other capital loss carryovers. What amount of capital loss does Polar carry forward to 2027, and what is its character, respectively?

- \$10,000; long-term
  > The amount is right, but a corporation's capital loss carryover is always treated as short-term, whatever its original character.
- [o] \$10,000; short-term
  > The loss is carried back to 2023, 2024, and 2025, absorbing \$35,000 of capital gains. The remaining \$10,000 carries forward as a short-term capital loss.
- \$25,000; short-term
  > This carries the loss back only to 2025. A corporation's net capital loss is carried back to each of the 3 prior years, starting with the earliest.
- \$45,000; long-term
  > This treats Polar like an individual, who carries a net capital loss forward only. A corporation must carry it back 3 years first, and any carryover is short-term.

A corporation cannot deduct a net capital loss against ordinary income. It must carry the loss back 3 years, to the earliest year first, and then forward 5 years, and the carried loss is always short-term. Polar's \$45,000 loss offsets the \$10,000 of 2023 gains, the \$5,000 of 2024 gains, and the \$20,000 of 2025 gains, producing refunds for those years. The remaining \$10,000 carries forward as a short-term capital loss and is available against capital gains through 2031.

</MultipleChoice>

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

<MultipleChoice>

Kodiak Inc., a calendar-year corporation, was incorporated and began business on July 1, 2026. Before then it paid legal fees of \$30,000 for drafting its charter and bylaws, state incorporation fees of \$8,000, \$15,000 for its organizational meetings, and \$40,000 of underwriting commissions for selling its stock. What is Kodiak's 2026 deduction for organizational expenditures?

- \$2,000
  > This takes the reduced first-year deduction but no amortization. The rest of the organizational expenditures is amortized starting with July, when Kodiak began business.
- \$3,100
  > This includes the underwriting commissions as organizational expenditures, which wipes out the first-year deduction (\$93,000 ÷ 180 × 6). Costs of issuing stock reduce paid-in capital and are never deductible.
- [o] \$3,700
  > Organizational expenditures are \$53,000, so the \$5,000 deduction is reduced by \$3,000 to \$2,000. The remaining \$51,000 is amortized for 6 months: \$51,000 ÷ 180 × 6 = \$1,700.
- \$5,400
  > This amortizes the \$51,000 for a full year (\$3,400). Amortization begins in the month the business begins, so 2026 has only July through December.

Organizational expenditures are the legal, filing, and meeting costs of creating the corporation: \$30,000 + \$8,000 + \$15,000 = \$53,000. The underwriting commissions are a cost of issuing stock, which is neither deductible nor amortizable. Because the total exceeds \$50,000 by \$3,000, the first-year deduction is \$5,000 - \$3,000 = \$2,000, and the remaining \$51,000 is amortized over 180 months from July: \$51,000 ÷ 180 × 6 = \$1,700. The 2026 deduction is \$2,000 + \$1,700 = \$3,700.

</MultipleChoice>

### Business casualty losses {/* #business-casualty-losses */}

A corporation deducts casualty and theft losses on business property as ordinary losses, without the \$100 floor or the 10%-of-AGI limit that apply to an individual's personal losses. The loss is measured before insurance as the property's adjusted basis if business property is completely destroyed, or as the lesser of the decline in fair market value and the adjusted basis if it is only damaged; insurance or other reimbursement then reduces it. If insurance proceeds exceed the property's adjusted basis, the resulting gain may be deferred by buying replacement property under the involuntary conversion rules.

<MultipleChoice>

A flood damages a delivery truck that Panda Industries, a C corporation, uses only in its business. The truck's adjusted basis is \$50,000. Its fair market value was \$80,000 just before the flood and \$20,000 just after, and Panda's insurer pays \$30,000. The truck was repaired rather than replaced. What is Panda's deductible casualty loss?

- \$19,900
  > This subtracts the \$100 floor, which applies only to an individual's personal casualty losses. A corporation's business casualty losses have no floor.
- [o] \$20,000
  > The loss is the lesser of the \$60,000 decline in value and the \$50,000 adjusted basis, or \$50,000, less the \$30,000 of insurance.
- \$30,000
  > This starts from the \$60,000 decline in value. A casualty loss on property that is only damaged is limited to its adjusted basis when that is lower.
- \$50,000
  > This ignores the insurance. A casualty loss is deductible only to the extent it is not compensated by insurance or other reimbursement.

For business property that is damaged but not destroyed, the loss before reimbursement is the lesser of the decline in fair market value (\$80,000 - \$20,000 = \$60,000) and the adjusted basis (\$50,000). Subtracting the \$30,000 of insurance leaves a \$20,000 ordinary loss, with no \$100 floor or 10%-of-AGI limit. Panda's basis in the truck falls by the \$50,000 loss measured before insurance (the \$30,000 recovered plus the \$20,000 deducted) and rises by the cost of the repairs.

</MultipleChoice>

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

<MultipleChoice>

In 2026, Kodiak Inc., a calendar-year C corporation, has gross profit of \$400,000 and operating expenses of \$420,000. It receives \$200,000 of dividends from a domestic corporation in which it owns 10% of the stock, gives \$12,000 to public charities, and pays \$50,000 of dividends to its own shareholders. It has no NOL carryforward and no capital gains or losses. What is Kodiak's 2026 taxable income?

- \$69,800
  > This deducts the full 50% DRD of \$100,000. The DRD is limited to 50% of taxable income before the DRD, and a full DRD would not create an NOL, so the limit applies.
- \$79,800
  > This tests the DRD limit against taxable income before the charitable deduction (50% × \$180,000). The limit uses taxable income after the charitable deduction.
- \$84,000
  > This deducts all \$12,000 of contributions. Starting in 2026, a corporation deducts contributions only to the extent they exceed 1% of its taxable income before the charitable deduction and the DRD.
- [o] \$84,900
  > The charitable deduction is \$12,000 - \$1,800 = \$10,200, leaving \$169,800 before the DRD, and the DRD is limited to 50% of that, \$84,900.

The dividends Kodiak pays are not deductible. Taxable income before the charitable deduction and the DRD is \$400,000 - \$420,000 + \$200,000 = \$180,000. The charitable floor is 1% × \$180,000 = \$1,800 and the cap is 10% × \$180,000 = \$18,000, so Kodiak deducts \$12,000 - \$1,800 = \$10,200, leaving \$169,800. The tentative DRD is 50% × \$200,000 = \$100,000, but it is limited to 50% × \$169,800 = \$84,900, because a full DRD would leave positive taxable income rather than an NOL. Taxable income is \$169,800 - \$84,900 = \$84,900.

</MultipleChoice>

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

<MultipleChoice>

Polar Co., a calendar-year C corporation, has 2026 taxable income of \$500,000 and regular tax of \$105,000. It is not subject to the corporate alternative minimum tax, has no foreign tax credit, and has \$90,000 of general business credits available for 2026, mostly from the research credit. What amount of general business credit may Polar use in 2026?

- \$20,000
  > This is the reduction, 25% of the \$80,000 of tax above \$25,000, not the credit allowed. The credit is limited to the tax minus that reduction.
- \$78,750
  > This reduces the tax by 25% of the whole \$105,000. The 25% applies only to the tax above \$25,000.
- \$80,000
  > This lets the credit offset only the tax above \$25,000. The limit is the tax minus 25% of the excess over \$25,000, which leaves more room.
- [o] \$85,000
  > The limit is \$105,000 - 25% × (\$105,000 - \$25,000) = \$105,000 - \$20,000 = \$85,000, which is less than the \$90,000 available.

The general business credit cannot exceed net income tax minus 25% of the net regular tax liability above \$25,000: \$105,000 - 25% × \$80,000 = \$85,000. Polar uses \$85,000 of its \$90,000 of credits, leaving \$20,000 of tax due, and carries the other \$5,000 back 1 year and then forward up to 20 years.

</MultipleChoice>

### Estimated tax payments {/* #estimated-tax-payments */}

A corporation that expects to owe **\$500 or more** of tax must pay estimated tax in four installments, due on the 15th day of the **4th, 6th, 9th, and 12th months** of the tax year (April 15, June 15, September 15, and December 15 for a calendar-year corporation).

To avoid an underpayment penalty, each installment must be at least 25% of the **lesser** of:

- 100% of the **current year's** tax, or
- 100% of the **prior year's** tax, if the prior year was a full 12-month year with a positive tax liability

A **large corporation**, one with taxable income of \$1 million or more in any of the three preceding years, may use the prior-year amount only for its **first** installment. Its remaining installments must be based on the current year's tax, and any amount it saved on the first installment by using the prior-year tax is added to the second installment.

<MultipleChoice>

Kodiak Inc., a calendar-year C corporation, had taxable income of more than \$1 million in 2024, so it is a large corporation for 2026. Its 2025 tax, for a full 12-month year, was \$240,000, and its 2026 tax will be \$400,000. Kodiak pays the minimum required on each installment and uses neither the annualized income method nor the seasonal method. What is the minimum amount of Kodiak's second required installment, due June 15, 2026?

- \$60,000
  > This bases the second installment on the prior-year tax (25% × \$240,000). A large corporation may use the prior-year tax only for its first installment.
- \$100,000
  > This is 25% of the current-year tax, but it leaves out the \$40,000 that Kodiak saved on its first installment by using the prior-year tax, which must be made up in the second.
- [o] \$140,000
  > The first installment can be 25% × \$240,000 = \$60,000. The second is 25% × \$400,000 = \$100,000, plus the \$40,000 shortfall from the first.
- \$200,000
  > This is the total due by June 15, half of the current-year tax. Kodiak already paid \$60,000 with its first installment, so the second installment is \$140,000.

A large corporation may base its first installment on the prior year's tax, here \$60,000, but every later installment must be 25% of the current year's tax, and the amount saved on the first installment is recaptured in the second: \$100,000 + (\$100,000 - \$60,000) = \$140,000. By June 15, Kodiak will have paid \$200,000, half of its 2026 tax, exactly what it would have paid with two installments based on the current year.

</MultipleChoice>

<MultipleChoice>

Bear Co., a calendar-year C corporation, has never had taxable income of \$1 million or more. Its 2025 tax, for a full 12-month year, was \$60,000, and its 2026 tax will be \$100,000. Bear uses neither the annualized income method nor the seasonal method. What is the minimum amount of each 2026 required installment that avoids an underpayment penalty?

- [o] \$15,000
  > Bear is not a large corporation, so each installment may be 25% of the lesser of the current year's tax and the prior year's tax: 25% × \$60,000.
- \$16,500
  > This uses 110% of the prior year's tax, the safe harbor for individuals with higher incomes. A corporation uses 100% of the prior year's tax.
- \$22,500
  > This uses 90% of the current year's tax, the safe harbor for individuals. A corporation must pay 100% of the current year's tax, or of the prior year's if less.
- \$25,000
  > This bases each installment on the current year's tax. A corporation that is not a large corporation may use the prior year's tax when it is lower.

Each installment must be at least 25% of the lesser of 100% of the current year's tax (\$100,000) and 100% of the prior year's tax (\$60,000), because 2025 was a full 12-month year with a positive tax. Bear has never had taxable income of \$1 million or more, so it is not a large corporation and may use the prior-year amount for all four installments: 25% × \$60,000 = \$15,000. It pays the remaining \$40,000 of its 2026 tax by the return's due date, April 15, 2027, without penalty.

</MultipleChoice>

---

## Other corporate topics {/* #other-corporate-topics */}

### Distributions {/* #distributions */}

A nonliquidating distribution to shareholders is taxed in three tiers:

1. **Dividend** to the extent of the corporation's current and accumulated **earnings and profits (E&P)**
2. **Return of capital**, tax-free, to the extent of the shareholder's stock basis
3. **Capital gain** for any excess

Dividends are not deductible by the corporation, which is the source of double taxation. A corporation that distributes appreciated property also recognizes gain as if it had sold the property. Property distributions, E&P computations, liquidations, and reorganizations are tested in TCP: distributions and E&P in [C Corporations](../../tcp/entity-tax-compliance/c-corporations.md#nonliquidating-distributions), and liquidations and reorganizations in [Formation and Liquidation](../../tcp/entity-tax-planning/formation-and-liquidation.md).

<MultipleChoice>

On December 31, 2026, Grizzly Inc., a calendar-year C corporation, distributes \$90,000 of cash to Morgan, its sole shareholder, who has held the stock for six years. Grizzly's current earnings and profits for 2026 are \$25,000, and its accumulated earnings and profits at the beginning of 2026 were \$15,000. Morgan's basis in the stock is \$30,000. What amounts of the distribution are a dividend and a capital gain to Morgan, respectively?

- \$25,000; \$35,000
  > This treats only current E&P as a dividend. A distribution is a dividend to the extent of both current and accumulated E&P, here \$40,000.
- \$40,000; \$0
  > This treats all \$50,000 beyond E&P as a tax-free return of capital. A return of capital is tax-free only up to the shareholder's \$30,000 stock basis.
- [o] \$40,000; \$20,000
  > The distribution is a dividend to the extent of the \$40,000 of E&P, a return of capital up to the \$30,000 basis, and a capital gain for the last \$20,000.
- \$40,000; \$50,000
  > This skips the return of capital. The part of a distribution beyond E&P first reduces the shareholder's stock basis and is a gain only after basis reaches zero.

A nonliquidating distribution is taxed in three tiers. It is a dividend to the extent of current and accumulated E&P: \$25,000 + \$15,000 = \$40,000. The next \$30,000 is a tax-free return of capital that reduces Morgan's basis to zero. The last \$90,000 - \$40,000 - \$30,000 = \$20,000 is a long-term capital gain. Grizzly deducts none of the distribution.

</MultipleChoice>

### Formation {/* #formation */}

When one or more persons transfer property to a corporation for its stock and together **control** it (own at least 80%) immediately afterward, no gain or loss is generally recognized under **Section 351**. The shareholders take a basis in their stock equal to the basis of the property transferred, adjusted for any boot, and the corporation takes a carryover basis in the property.

<MultipleChoice>

Dana and Lee form Sun Bear Inc. Dana transfers land with a basis of \$40,000 and a fair market value of \$100,000 for 50 shares of stock, and Lee transfers equipment with a basis of \$90,000 and a fair market value of \$100,000 for the other 50 shares. Neither receives any other property, and Sun Bear assumes no liabilities. What are Dana's basis in her Sun Bear stock and Sun Bear's basis in the land, respectively?

- [o] \$40,000; \$40,000
  > Under Section 351, Dana takes a basis in her stock equal to her \$40,000 basis in the land, and Sun Bear takes a carryover basis of \$40,000 in the land.
- \$40,000; \$100,000
  > This gives the corporation a fair market value basis in the land. In a Section 351 exchange, the corporation takes the transferor's basis, so the deferred gain stays in the land.
- \$100,000; \$40,000
  > This gives Dana a fair market value basis in her stock. Because she recognizes no gain, her stock basis is the basis of the land she transferred.
- \$100,000; \$100,000
  > This treats the exchange as taxable, so that Dana recognizes \$60,000 of gain. Dana and Lee together own 100% of Sun Bear immediately afterward, so Section 351 defers the gain.

Dana and Lee transfer property for stock and together control Sun Bear (at least 80%) immediately afterward, so neither recognizes gain or loss under Section 351. With no boot, each shareholder's stock basis equals the basis of the property transferred: \$40,000 for Dana and \$90,000 for Lee. Sun Bear takes a carryover basis in each asset: \$40,000 in the land and \$90,000 in the equipment. Dana's \$60,000 of deferred gain is preserved twice, in her stock and in the corporation's land.

</MultipleChoice>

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
