---
uid: reg-reviewing-forms-1120-s-and-1065
---

# Review Exercise: Forms 1120-S and 1065

The REG blueprint does not stop at computing ordinary business income. For both the S corporation and the partnership, it asks you to **review** a prepared return against its source data, decide whether each item is correctly classified as ordinary business income, separately stated, or nondeductible, and **resolve the discrepancies flagged by automated diagnostic and validation checks**. That is the work a reviewer does at a firm, and a task-based simulation can hand you a draft return, a trial balance, and a list of software messages and ask what is wrong.

This chapter starts with how to work a diagnostic message and a one-page classification reference. Then come two exercises: an S corporation on Form 1120-S and a partnership on Form 1065, each for tax year 2026, each with source data, a draft return, the messages the software raised, and a worked solution. A short checklist and exam tips close the chapter. The rules themselves are taught in [S Corporation](./s-corporation.md), [General Partnership](./general-partnership.md), [Book-Tax Differences](./book-tax-differences.md), and [Pass-Through Entity Reporting](../taxation-of-individuals/pass-through-entity-reporting.md); this chapter applies them.

## How to work a diagnostic message {/* #how-to-work-a-diagnostic-message */}

Tax software runs two kinds of checks after a return is prepared. **Validation checks** test whether the return agrees with itself: Schedule M-1 reconciles book income to the return's income total (Schedule K, line 18 on Form 1120-S, or the Analysis of Net Income (Loss) on Form 1065), the Schedule L balance sheet balances, the Schedules K-1 add up to Schedule K, and the owners' percentages total 100%. Software often treats a failed validation check as an error that must be cleared before the return can be filed electronically. **Diagnostics** are review notes that flag a likely misclassification, usually because an account description or input code looks out of place, such as a charitable contribution among other deductions. Both kinds of message tell you where to look. Neither tells you the answer.

Work every message the same way:

1. **Read the message and find the amount.** Note which line it names and, for a reconciliation message, the size of the difference.
2. **Trace the amount to the source data.** Find the account in the trial balance, the invoice, the Form 1099, or the partnership agreement that produced it.
3. **Classify the item.** Decide whether it belongs in ordinary business income, on Schedule K as a separately stated item, or in nondeductible expenses, or whether it is not an income item at all (a distribution).
4. **Correct the input and rerun.** Fix the entry or account mapping that caused the problem, recompute, and run the checks again. If the item was already right, leave it and write a short note explaining why.

The one thing a reviewer never does is make the message go away without fixing its cause: overriding a computed amount, plugging Schedule M-1 with an unexplained "other" item, or suppressing the message. A message that disappears because the return was forced to agree is still a wrong return.

<MultipleChoice>

A reviewer runs the checks on a draft 2026 Form 1120-S. One message reports that Schedule M-1, line 8, which the preparer built from the book-tax workpaper, is \$7,000 higher than Schedule K, line 18. Which response is most appropriate?

- Add a \$7,000 "other" reconciling item to Schedule M-1
  > A plug makes the schedules agree without explaining the difference, so whatever caused it stays in the return.
- Override Schedule K, line 18, so that it equals Schedule M-1
  > Overriding a computed amount hides the problem rather than fixing it. Line 18 is computed from the return's inputs, and one of those inputs is probably wrong.
- [o] Trace the \$7,000 to the source data and correct its cause
  > The size of the difference points to the error. Find the item that produced it, classify it correctly, fix the input, and rerun the checks.
- Suppress the message, since Schedule M-1 is only a reconciliation
  > The reconciliation is only a check, but the difference it found signals an error in the return itself, such as a nondeductible item deducted on page 1, which misstates what the shareholders report.

A reconciliation message tells the reviewer where to look, not what the answer is. The reviewer reads the message, traces the \$7,000 to the trial balance or source documents, classifies the item, corrects the input, and reruns the checks. A difference of this kind often means a nondeductible item, such as a penalty, was deducted on page 1. Plugging, overriding, or suppressing makes the message go away but leaves a wrong return.

</MultipleChoice>

## Classification reference {/* #classification-reference */}

Ordinary business income is the net of items that every owner treats the same way. Anything that can affect owners differently is separately stated on Schedule K, and nondeductible expenses are reported so the owners can reduce basis. The line numbers below follow the current forms; the IRS renumbers lines from time to time, so on the exam, use the form excerpt you are given.

| Item | Treatment | Form 1120-S | Form 1065 |
|---|---|---|---|
| Sales, cost of goods sold, wages, rent, taxes, repairs, regular and bonus depreciation, deductible half of business meals | Ordinary business income | Page 1; Schedule K, line 1 | Page 1; Schedule K, line 1 |
| Compensation of officers (shareholder wages) | Ordinary business income | Page 1, line 7 | Not applicable |
| Guaranteed payments to partners | Deducted on page 1 and reported to the partner | Not applicable | Page 1, line 10; Schedule K, line 4; part of line 14a |
| Interest, dividends, royalties | Separately stated | Schedule K, lines 4 to 6 | Schedule K, lines 5 to 7 |
| Capital gains and losses | Separately stated | Schedule K, lines 7 and 8a | Schedule K, lines 8 and 9a |
| Net §1231 gain or loss | Separately stated | Schedule K, line 9 | Schedule K, line 10 |
| §179 deduction | Separately stated | Schedule K, line 11 | Schedule K, line 12 |
| Charitable contributions | Separately stated | Schedule K, lines 12a and 12b | Schedule K, lines 13a and 13b |
| Tax-exempt interest | Separately stated; excluded from income | Schedule K, line 16a | Schedule K, line 18a |
| Penalties, disallowed meals, entertainment, political contributions | Nondeductible | Schedule K, line 16c | Schedule K, line 18c |
| Distributions to owners | Not deductible; reduce basis | Schedule K, line 16d | Schedule K, line 19a |

Three rules need particular care in 2026. Business meals with clients remain **50%** deductible, entertainment is not deductible, and meals an employer provides on its premises for its own convenience are **not deductible at all** starting in 2026 (§274(o)), even though employees still exclude them from income. An S corporation or partnership takes **no charitable deduction** of its own, so the 10% cap and the new 1% floor that limit a [C corporation's](./c-corporation.md#charitable-contributions) deduction do not apply to it; each owner applies his or her own individual limits, including the 0.5%-of-AGI floor for itemizers described in [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md). And **§179** expense is separately stated because its dollar limit (\$2,560,000 for 2026, phased out above \$4,090,000) and business income limit apply again at the owner level, while **bonus depreciation** has no owner-level limit and stays in ordinary business income. See [Cost Recovery, Depreciation, and Amortization](../property-transactions/cost-recovery-depreciation-and-amortization.md) for both.

<MultipleChoice>

Kodiak Partners, a general partnership, is preparing its 2026 Form 1065. Which of the following items belongs in ordinary business income on page 1 rather than being separately stated on Schedule K?

- Gain on sale of land used in the business for five years
  > Land used in a business and held more than one year is §1231 property. The gain goes on Form 4797 and Schedule K, where each partner nets it with his or her own §1231 items.
- Interest earned on the partnership's business savings account
  > Interest is portfolio income, separately stated on Schedule K, even when it is earned on the business's own cash.
- Section 179 expense on equipment placed in service this year
  > Section 179 expense is separately stated because its dollar limit and business income limit apply again at the partner level.
- [o] Bonus depreciation on equipment placed in service this year
  > Bonus depreciation is a depreciation method applied at the partnership level with no partner-level limit, so it is deducted on page 1 with regular depreciation.

An item is separately stated when it can affect partners differently: §1231 gains and losses, portfolio income such as interest, and §179 expense, which partners limit on their own returns. Bonus depreciation has no partner-level limit, so it stays in ordinary business income, which is why a diagnostic flagging it can be cleared with a note rather than a change.

</MultipleChoice>

---

## Exercise 1: Cub Supply Inc. (Form 1120-S) {/* #exercise-1-cub-supply-inc-form-1120-s */}

Cub Supply Inc. is a calendar-year wholesale distributor of camping gear. It has been an S corporation since it was formed, so it has no accumulated earnings and profits. It owns its warehouse. Dana owns 60% of the stock and serves as president; Taylor owns 40% and serves as vice president of sales. Both work in the business full time.

### Source data {/* #source-data */}

| Income statement for 2026 (books) | Amount |
|---|---:|
| Net sales | \$1,800,000 |
| Cost of goods sold | (\$1,050,000) |
| Interest income (bank deposits and corporate bonds) | \$4,000 |
| Gain on sale of stock investments | \$18,000 |
| Officer salaries | (\$200,000) |
| Other salaries and wages | (\$150,000) |
| Payroll taxes | (\$30,000) |
| Property taxes and licenses | (\$24,000) |
| Repairs and maintenance | (\$16,000) |
| Depreciation | (\$30,000) |
| Advertising | (\$20,000) |
| Insurance | (\$16,000) |
| Utilities and office expense | (\$24,000) |
| Meals | (\$14,000) |
| Charitable contributions | (\$12,000) |
| Penalties | (\$3,000) |
| **Net income per books** | **\$233,000** |

Notes from the client file:

1. The stock was publicly traded stock held for three years as an investment. It sold for \$48,000 and had a basis of \$30,000.
2. Officer salaries are W-2 wages: \$120,000 to Dana and \$80,000 to Taylor.
3. Tax depreciation on Form 4562 is \$85,000: a \$40,000 §179 election for a new roof on the warehouse, \$25,000 of 100% bonus depreciation on a forklift bought in March 2026, and \$20,000 of regular MACRS on the building and older equipment.
4. Meals are \$10,000 of meals with customers and \$4,000 of meals provided to warehouse staff on the premises during the year-end inventory count, for the corporation's convenience.
5. The charitable contribution was \$12,000 of cash to a local food bank, a public charity.
6. The penalty is an IRS failure-to-deposit penalty on payroll taxes.
7. Cash distributions were \$100,000: \$60,000 to Dana and \$40,000 to Taylor.
8. The postclosing balance sheet shows total assets of \$1,200,000, liabilities of \$300,000, capital stock of \$20,000, and retained earnings of \$880,000 (beginning retained earnings were \$747,000).

### Draft return {/* #draft-return */}

| Draft Form 1120-S, page 1 | Amount |
|---|---:|
| Line 1c, gross receipts | \$1,800,000 |
| Line 2, cost of goods sold | \$1,050,000 |
| Line 5, other income | \$18,000 |
| Line 6, total income | \$768,000 |
| Line 7, compensation of officers | \$0 |
| Line 8, salaries and wages | \$350,000 |
| Line 9, repairs and maintenance | \$16,000 |
| Line 12, taxes and licenses | \$57,000 |
| Line 14, depreciation | \$85,000 |
| Line 16, advertising | \$20,000 |
| Line 20, other deductions (insurance, utilities, meals, charitable contributions) | \$66,000 |
| Line 21, total deductions | \$594,000 |
| **Line 22, ordinary business income** | **\$174,000** |

| Draft Schedules K, M-1, and L | Amount |
|---|---:|
| Schedule K, line 1, ordinary business income | \$174,000 |
| Schedule K, line 4, interest income | \$4,000 |
| Schedule K, lines 8a, 11, 12a, and 16c | \$0 |
| Schedule K, line 16d, distributions | \$100,000 |
| Schedule K, line 18, income (loss) reconciliation | \$178,000 |
| Schedule M-1, line 8 (prepared from the book-tax workpaper) | \$190,000 |
| Schedule L, line 24, retained earnings at year end | \$747,000 |

### Messages raised by the software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Other income (line 5) includes "Gain on sale of stock investments" (\$18,000). Sales of capital assets are reported on Schedule D. |
| 2 | Other deductions (line 20) include an account coded as charitable contributions (\$12,000). |
| 3 | Section 179 expense from Form 4562 (\$40,000) is included in depreciation on line 14. |
| 4 | Bonus depreciation (\$25,000) is included in ordinary business income. Confirm treatment. |
| 5 | Schedule M-1, line 8 (\$190,000) does not equal Schedule K, line 18 (\$178,000). |
| 6 | Distributions are reported on Schedule K, line 16d, but compensation of officers (line 7) is zero. |
| 7 | Schedule L does not balance: total assets \$1,200,000; total liabilities and shareholders' equity \$1,067,000. |

Before reading the solution, work each message: find its cause in the source data, decide where the item belongs, and compute the corrected ordinary business income and Schedule K.

### Solution {/* #solution */}

**Message 1: capital gain in ordinary income.** Note 1 shows publicly traded stock held three years as an investment, a capital asset, so the \$18,000 is a long-term capital gain. It comes off line 5 and goes to Schedule D (Form 1120-S) and Schedule K, line 8a, where each shareholder nets it with his or her own capital gains and losses and taxes it at preferential rates. Ordinary business income **decreases \$18,000**.

**Message 2: charitable contributions on page 1.** An S corporation never deducts charitable contributions. The \$12,000 cash gift to the food bank comes out of line 20 and is reported on Schedule K, line 12a (cash contributions), and each shareholder deducts his or her share subject to the individual limits. Ordinary business income **increases \$12,000**.

**Message 3: §179 expense in page 1 depreciation.** Note 3 splits the \$85,000. The \$40,000 §179 deduction for the roof (an improvement to nonresidential real property that qualifies for §179 but not for bonus depreciation) moves to Schedule K, line 11, and line 14 falls to \$45,000. Ordinary business income **increases \$40,000**.

**Message 4: bonus depreciation.** No change. Bonus depreciation is a depreciation method applied at the entity level with no owner-level limit, so it belongs in line 14 and ordinary business income. The forklift was acquired in 2026, after January 19, 2025, so the 100% rate is right. Clear the message with a workpaper note citing the invoice and Form 4562.

**Message 5: Schedule M-1 does not reconcile.** The M-1 was prepared from the book-tax workpaper: \$233,000 of book income, plus \$9,000 of nondeductible meals (line 3b) and the \$3,000 penalty (line 3), less \$55,000 of excess tax depreciation (\$85,000 tax minus \$30,000 book, line 6a), for \$190,000. Line 18 is lower by **\$12,000**, which is exactly the nondeductible amount the workpaper added back but page 1 deducted:

- The **penalty** is a fine paid to a government, which is never deductible (§162(f)).
- Of the **meals**, the \$10,000 of customer meals is 50% deductible, so \$5,000 is deductible and \$5,000 is not. The \$4,000 of meals provided on the premises for the corporation's convenience is not deductible at all in 2026.

Line 12 falls to \$54,000, the meals on line 20 fall from \$14,000 to \$5,000, and \$12,000 goes to Schedule K, line 16c, where it reduces each shareholder's basis. Ordinary business income **increases \$12,000**. The size of the difference was the clue; plugging the M-1 with a \$12,000 "other" item would have hidden two errors.

**Message 6: no officer compensation.** Note 2 shows \$200,000 of W-2 wages to the two officer-shareholders, mapped to line 8 instead of line 7. Move the \$200,000 to line 7 and attach Form 1125-E, which is required when total receipts are \$500,000 or more. Ordinary business income does not change, but line 7 is where the IRS looks for reasonable compensation. Had the payroll records shown no wages at all to shareholders who work full time, the message would point to a real problem that no entry on line 7 can fix, because wages never paid through payroll cannot be invented on the return. The reviewer would raise it with the client, since the IRS can recharacterize distributions as wages (see [S Corporation](./s-corporation.md#compensation-issues)).

**Message 7: Schedule L does not balance.** The difference is \$133,000, which equals 2026 book income of \$233,000 less \$100,000 of distributions. The preparer took retained earnings from the preclosing trial balance, which still showed the beginning balance of \$747,000. Entering the postclosing balance of \$880,000 balances the schedule. Income is unaffected, but an imbalance equal to the year's income less distributions almost always means a closing-entry problem.

The page 1 corrections net to an increase of \$46,000 (\$12,000 + \$40,000 + \$12,000 - \$18,000):

| Form 1120-S, page 1 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 5, other income | \$18,000 | (\$18,000) | \$0 |
| Line 6, total income | \$768,000 | (\$18,000) | \$750,000 |
| Line 7, compensation of officers | \$0 | \$200,000 | \$200,000 |
| Line 8, salaries and wages | \$350,000 | (\$200,000) | \$150,000 |
| Line 12, taxes and licenses | \$57,000 | (\$3,000) | \$54,000 |
| Line 14, depreciation | \$85,000 | (\$40,000) | \$45,000 |
| Line 20, other deductions | \$66,000 | (\$21,000) | \$45,000 |
| Line 21, total deductions | \$594,000 | (\$64,000) | \$530,000 |
| **Line 22, ordinary business income** | **\$174,000** | **\$46,000** | **\$220,000** |

Each shareholder's K-1 shows a pro rata share of every Schedule K item, based on stock owned and days held:

| Corrected Schedule K | Total | Dana (60%) | Taylor (40%) |
|---|---:|---:|---:|
| Line 1, ordinary business income | \$220,000 | \$132,000 | \$88,000 |
| Line 4, interest income | \$4,000 | \$2,400 | \$1,600 |
| Line 8a, net long-term capital gain | \$18,000 | \$10,800 | \$7,200 |
| Line 11, §179 deduction | \$40,000 | \$24,000 | \$16,000 |
| Line 12a, cash charitable contributions | \$12,000 | \$7,200 | \$4,800 |
| Line 16c, nondeductible expenses | \$12,000 | \$7,200 | \$4,800 |
| Line 16d, distributions | \$100,000 | \$60,000 | \$40,000 |
| Line 18, income (loss) reconciliation | \$190,000 | | |

Line 18 is now \$220,000 + \$4,000 + \$18,000 - \$40,000 - \$12,000 = **\$190,000**, which agrees with Schedule M-1. Notice what the M-1 check could and could not catch. Moving the capital gain, the contributions, and the §179 deduction between page 1 and Schedule K changed ordinary business income by \$34,000 but left line 18 untouched, because line 18 includes both. Only turning a deduction into a nondeductible expense changed line 18. A clean reconciliation therefore does not prove the classification is right; the account-level diagnostics and your own reading of the source data do that.

The accumulated adjustments account rises by \$78,000 under both the draft and the corrected return (\$178,000 of income less deductions and nondeductible expenses, minus \$100,000 of distributions), because nondeductible expenses reduce AAA just as deductions do. The corrections change the character of what each shareholder reports, not the total.

<MultipleChoice>

A reviewer is checking the draft 2026 Form 1120-S of Honey Security, an S corporation that has always been an S corporation. The draft shows ordinary business income of \$300,000. The reviewer finds four errors:

| Item in the draft | Amount |
|---|---:|
| Cash charitable contributions deducted as other deductions | \$20,000 |
| Long-term capital gain on investment stock included in other income | 15,000 |
| Meals with customers deducted in full | 8,000 |
| Cash distributions to shareholders deducted as salaries and wages | 50,000 |

Every other item in the draft is correct. What is Honey Security's corrected ordinary business income?

- \$309,000
  > This leaves the \$50,000 of distributions deducted. A distribution is not compensation and is never deductible; it goes on Schedule K, line 16d.
- \$339,000
  > This leaves the \$20,000 of contributions on page 1. An S corporation takes no charitable deduction; contributions are separately stated so each shareholder applies his or her own limits.
- \$355,000
  > This leaves the customer meals deducted in full. Only half, \$4,000, is deductible; the other \$4,000 is a nondeductible expense on Schedule K, line 16c.
- [o] \$359,000
  > \$300,000 + \$20,000 contributions + \$4,000 nondeductible meals + \$50,000 distributions - \$15,000 capital gain.

Each correction moves an item off page 1: add back the \$20,000 of contributions (separately stated), the nondeductible half of the meals (\$4,000), and the \$50,000 of distributions (not deductible), and remove the \$15,000 capital gain (separately stated). Corrected ordinary business income is \$300,000 + \$20,000 + \$4,000 + \$50,000 - \$15,000 = \$359,000.

</MultipleChoice>

---

## Exercise 2: Grizzly Partners (Form 1065) {/* #exercise-2-grizzly-partners-form-1065 */}

Grizzly Partners is a calendar-year general partnership that designs and installs landscapes. Its three partners, Jamie, Sarah, and Jordan, are individuals who work in the business.

### Source data {/* #source-data-1 */}

| Income statement for 2026 (books) | Amount |
|---|---:|
| Fee revenue | \$900,000 |
| Interest income, bank account | \$2,000 |
| Interest income, municipal bonds | \$5,000 |
| Gain on sale of land | \$30,000 |
| Employee wages | (\$250,000) |
| Guaranteed payment to Jamie | (\$60,000) |
| Payroll taxes | (\$20,000) |
| Rent | (\$48,000) |
| Supplies and materials | (\$180,000) |
| Depreciation | (\$25,000) |
| Insurance | (\$12,000) |
| Meals with clients | (\$4,000) |
| Utilities and office expense | (\$21,000) |
| **Net income per books** | **\$317,000** |

Notes from the client file:

1. The partnership agreement pays Jamie a guaranteed payment of \$60,000 for managing the business, whatever the partnership earns. All other income, gain, loss, and deduction is shared 50% to Jamie, 30% to Sarah, and 20% to Jordan.
2. The land was a storage yard bought in 2019 for \$70,000 and used in the business. It was sold in 2026 for \$100,000.
3. Forms 1099-INT: the bank reports \$2,000 of interest in box 1; the brokerage reports \$5,000 of tax-exempt interest in box 8.
4. Tax depreciation is \$40,000. No §179 election was made.
5. The partners drew cash during the year, recorded in their drawing accounts: Jamie \$50,000, Sarah \$30,000, and Jordan \$20,000.

### Draft return {/* #draft-return-1 */}

| Draft Form 1065, page 1 | Amount |
|---|---:|
| Line 1c, gross receipts | \$900,000 |
| Line 7, other income | \$30,000 |
| Line 8, total income | \$930,000 |
| Line 9, salaries and wages | \$250,000 |
| Line 10, guaranteed payments to partners | \$60,000 |
| Line 13, rent | \$48,000 |
| Line 14, taxes and licenses | \$20,000 |
| Line 16c, depreciation | \$40,000 |
| Line 21, other deductions (supplies, insurance, meals at 50%, utilities, partner draws) | \$315,000 |
| Line 22, total deductions | \$733,000 |
| **Line 23, ordinary business income** | **\$197,000** |

| Draft Schedules K, M-1, and K-1 | Amount |
|---|---:|
| Schedule K, line 1, ordinary business income | \$197,000 |
| Schedule K, line 4c, guaranteed payments | \$0 |
| Schedule K, line 5, interest income | \$7,000 |
| Schedule K, line 10, net §1231 gain | \$0 |
| Schedule K, line 14a, net earnings from self-employment | \$197,000 |
| Schedule K, line 18a, tax-exempt interest | \$0 |
| Schedule K, line 18c, nondeductible expenses | \$2,000 |
| Schedule K, line 19a, distributions | \$0 |
| Analysis of Net Income (Loss), line 1 | \$204,000 |
| Schedule M-1, line 9 (prepared from the book-tax workpaper) | \$359,000 |
| Schedules K-1, item J, ending profit shares: Jamie, Sarah, Jordan | 50%, 30%, 30% |
| Schedules K-1, box 1: Jamie \$98,500; Sarah \$59,100; Jordan \$59,100 | \$216,700 |

### Messages raised by the software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---|---|
| 1 | Guaranteed payments to partners on page 1, line 10 (\$60,000) do not equal Schedule K, line 4c (\$0). |
| 2 | Form 1099-INT reports tax-exempt interest of \$5,000 in box 8, but Schedule K, line 18a is zero. |
| 3 | Other income (line 7) includes "Gain on sale of land" (\$30,000). Sales of business property are reported on Form 4797. |
| 4 | Other deductions (line 21) include accounts described as partner draws (\$100,000). |
| 5 | Schedule M-1, line 9 (\$359,000) does not equal Analysis of Net Income (Loss), line 1 (\$204,000). |
| 6 | Partners' ending profit percentages on Schedules K-1, item J, total 110%. |
| 7 | The total of Schedules K-1, box 1 (\$216,700) does not equal Schedule K, line 1 (\$197,000). |

As before, work each message yourself before reading on.

### Solution {/* #solution-1 */}

**Message 1: guaranteed payment missing from Schedule K.** A guaranteed payment appears in three places by design. It is **deducted on page 1**, line 10, in computing ordinary business income; it is **reported on Schedule K**, line 4a (services), and on Jamie's K-1 as ordinary income; and because it pays for services, it is part of Jamie's **self-employment earnings** on line 14a. That is not double counting: at the partnership level the deduction and the income offset, and what remains is Jamie's \$60,000 of income on top of her share of ordinary business income. The draft took the deduction but never reported the income, so \$60,000 of compensation would have disappeared from every return. Enter \$60,000 on Schedule K, lines 4a and 4c, and allocate it entirely to Jamie, not by profit shares. Ordinary business income does not change.

**Message 2: tax-exempt interest reported as taxable.** Note 3 shows that \$5,000 of the \$7,000 on line 5 is municipal bond interest, which is excluded from income (§103). Move it to Schedule K, line 18a, leaving \$2,000 on line 5. The partners still increase their basis by their shares, so the exclusion is permanent. Ordinary business income does not change.

**Message 3: land sale in ordinary income.** Note 2 shows land used in the business and held more than one year, which is §1231 property. Land is not depreciated, so there is no recapture, and the whole \$30,000 is §1231 gain. Report the sale on Form 4797, Part I, carry the net §1231 gain to Schedule K, line 10, and remove it from line 7. Each partner nets it with his or her own §1231 gains and losses, and it is not self-employment income. Ordinary business income **decreases \$30,000**.

**Message 4: partner draws deducted.** The draws in note 5 are distributions, withdrawals of the partners' shares of profit already taxed to them, and a distribution is never deductible. Remove the \$100,000 from line 21, which falls to \$215,000, and report it on Schedule K, line 19a, and on each K-1 at the amount actually drawn. Ordinary business income **increases \$100,000**. Compare message 1: the guaranteed payment is compensation and is deductible; the draws are not.

**Message 5: Schedule M-1 does not reconcile.** The workpaper reconciliation is \$317,000 of book income, plus the \$60,000 guaranteed payment (line 3) and \$2,000 of nondeductible meals (line 4b), less \$5,000 of tax-exempt interest (line 6a) and \$15,000 of excess tax depreciation (line 7a), for \$359,000. The \$155,000 gap breaks down into three errors already found: the \$60,000 guaranteed payment missing from Schedule K, plus the \$100,000 of draws deducted, less the \$5,000 of tax-exempt interest counted as taxable. The land gain is not part of the gap, because moving it from page 1 to line 10 keeps it within the lines the analysis adds up. Once messages 1, 2, and 4 are fixed, the M-1 reconciles with no adjustment of its own.

**Messages 6 and 7: allocations.** The agreement gives Jordan 20%, not 30%. Because the software allocates by the item J percentages, it allocated 110% of every item: \$197,000 × 110% = \$216,700. Correcting Jordan's share clears both messages. Now suppose the preparer had instead given each partner a one-third share. The percentages would total 100%, the K-1s would add to Schedule K, neither message would appear, and every K-1 would still be wrong. The validation checks prove the arithmetic; only the partnership agreement proves the allocation.

The page 1 corrections net to an increase of \$70,000 (\$100,000 - \$30,000):

| Form 1065, page 1 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 7, other income | \$30,000 | (\$30,000) | \$0 |
| Line 8, total income | \$930,000 | (\$30,000) | \$900,000 |
| Line 21, other deductions | \$315,000 | (\$100,000) | \$215,000 |
| Line 22, total deductions | \$733,000 | (\$100,000) | \$633,000 |
| **Line 23, ordinary business income** | **\$197,000** | **\$70,000** | **\$267,000** |

The K-1s now follow the agreement: the guaranteed payment to Jamie alone, everything else 50/30/20, and distributions as actually drawn.

| Corrected Schedule K | Total | Jamie | Sarah | Jordan |
|---|---:|---:|---:|---:|
| Line 1, ordinary business income | \$267,000 | \$133,500 | \$80,100 | \$53,400 |
| Line 4a, guaranteed payments for services | \$60,000 | \$60,000 | \$0 | \$0 |
| Line 5, interest income | \$2,000 | \$1,000 | \$600 | \$400 |
| Line 10, net §1231 gain | \$30,000 | \$15,000 | \$9,000 | \$6,000 |
| Line 14a, net earnings from self-employment | \$327,000 | \$193,500 | \$80,100 | \$53,400 |
| Line 18a, tax-exempt interest | \$5,000 | \$2,500 | \$1,500 | \$1,000 |
| Line 18c, nondeductible expenses | \$2,000 | \$1,000 | \$600 | \$400 |
| Line 19a, distributions | \$100,000 | \$50,000 | \$30,000 | \$20,000 |

Self-employment earnings for a general partner are his or her share of ordinary business income plus guaranteed payments for services, so Jamie's are \$133,500 + \$60,000 = **\$193,500**. The interest and the §1231 gain are left out. The Analysis of Net Income (Loss) is now \$267,000 + \$60,000 + \$2,000 + \$30,000 = **\$359,000**, which agrees with Schedule M-1. For the QBI deduction, remember that Jamie's guaranteed payment is not qualified business income.

<MultipleChoice>

After review, Kodiak Partners, a general partnership, reports 2026 ordinary business income of \$200,000, after deducting a \$40,000 guaranteed payment to Jordan for services. It also reports \$8,000 of interest income, a \$12,000 net §1231 gain, and \$10,000 of tax-exempt interest. Jordan, a general partner, has a 25% share of every item other than the guaranteed payment. What amount should Jordan's Schedule K-1 report as net earnings from self-employment?

- \$50,000
  > This is Jordan's 25% share of ordinary business income alone. A guaranteed payment for services is also self-employment income.
- \$60,000
  > This allocates the guaranteed payment by profit shares, 25% × (\$200,000 + \$40,000). The guaranteed payment belongs entirely to Jordan, the partner who earned it.
- [o] \$90,000
  > Jordan's 25% share of ordinary business income, \$50,000, plus his \$40,000 guaranteed payment for services.
- \$95,000
  > This adds Jordan's shares of the interest (\$2,000) and the §1231 gain (\$3,000). Interest and §1231 gains are not self-employment income.

A general partner's net earnings from self-employment are his share of ordinary business income plus guaranteed payments for services: 25% × \$200,000 + \$40,000 = \$90,000. The guaranteed payment is reported in full to Jordan, not split by profit shares. Interest, §1231 gains, and tax-exempt interest are left out.

</MultipleChoice>

---

## Review checklist {/* #review-checklist */}

- **Tie out the totals.** Book income on the trial balance should reach Schedule K, line 18 (Form 1120-S) or the Analysis of Net Income (Loss) (Form 1065) through Schedule M-1, and Schedule L should agree with the postclosing balance sheet.
- **Read the "other" statements.** Misclassified items hide in other income and other deductions. Read each account name against the source documents.
- **Pull out the separately stated items.** Capital gains and losses, §1231 gains and losses, interest and dividends, charitable contributions, and §179 expense belong on Schedule K, not page 1.
- **Find the nondeductible items.** Penalties, the disallowed half of client meals, entertainment, on-premises meals for the employer's convenience (from 2026), and political contributions go to Schedule K as nondeductible expenses.
- **Follow the money to the owners.** For an S corporation, shareholder wages go on line 7 and distributions on Schedule K, line 16d. For a partnership, guaranteed payments are deducted on line 10 and reported on Schedule K, lines 4 and 14a, and draws are distributions.
- **Check the allocations against the documents.** Item J percentages should match the partnership agreement; S corporation shares should match the stock ledger, by days held.
- **Rerun the checks and document.** After every correction, rerun the diagnostics, and write a note for each message cleared without a change.

:::tip[Exam tips]

For each flagged item, ask two questions: which line is it on, and which line should it be on? Then work out the effect. Moving an item between page 1 and Schedule K changes ordinary business income but not the total that Schedule M-1 reconciles to; turning a deduction into a nondeductible expense changes both. Use the size of any reconciliation difference as evidence, and break it into the errors that explain it. Finally, expect at least one message that is correct as reported, such as bonus depreciation in ordinary income or a guaranteed payment on both page 1 and Schedule K. The right response is an explanation, not a change.

:::

<MultipleChoice>

Bear Co. is an S corporation. Its Schedule M-1, prepared from a book-tax workpaper that the reviewer has verified, shows \$6,000 more than Schedule K, line 18, of the draft Form 1120-S. Which of the following errors in the draft return explains the difference?

- [o] A \$6,000 IRS penalty for late payroll deposits deducted on page 1
  > A deducted penalty lowers ordinary business income and line 18, while the workpaper adds it back as nondeductible. Moving it to Schedule K, line 16c, raises line 18 by \$6,000.
- A \$6,000 charitable contribution deducted on page 1
  > Line 18 subtracts charitable contributions whether they sit on page 1 or on Schedule K, so moving them changes ordinary business income but not line 18.
- A \$6,000 long-term capital gain reported as other income on page 1
  > Line 18 includes both ordinary business income and capital gains, so the misclassification leaves line 18 unchanged.
- \$6,000 of officer wages reported on line 8 instead of line 7
  > Both lines are deductions on page 1, so the mistake changes neither ordinary business income nor line 18.

Schedule K, line 18, adds up the income and deduction items on Schedule K, so moving an item between page 1 and Schedule K changes ordinary business income but not line 18. Only an error that turns a nondeductible expense into a deduction, or the reverse, changes line 18. A penalty is never deductible (§162(f)); deducting it lowers line 18 by \$6,000, while Schedule M-1 correctly adds it back.

</MultipleChoice>
