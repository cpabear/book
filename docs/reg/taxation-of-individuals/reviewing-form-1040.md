---
uid: reg-reviewing-form-1040
---

# Review Exercise: Form 1040

The individual chapters teach you to compute gross income, adjusted gross income (AGI), taxable income, and the losses an individual may deduct. The REG blueprint then asks you to check someone else's computation. Under Area IV, Federal Taxation of Individuals, three topics end with the same pair of tasks, all at the **Analysis** skill level. For gross income they read:

> "Review Form 1040 - U.S. Individual Income Tax Return and supporting documentation, including any source data used to create the return, to determine the completeness and accuracy of the gross income reported."
>
> "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the gross income reported on Form 1040 - U.S. Individual Income Tax Return based on the source data used to prepare the form."

The blueprint repeats the pair for "the accuracy of the adjusted gross income and taxable income reported" and for "the accuracy of the losses reported" and "the loss limitations reported." A task-based simulation can hand you a stack of Forms W-2, 1099, and K-1, a draft return, and a list of software messages, and ask what is wrong.

This chapter starts with how to work a diagnostic message and a one-page reference to where each common item goes on the 2026 return. Then come two exercises for tax year 2026, each with source data, a draft return, the software's messages, and a worked solution: a married couple whose return tests gross income, AGI, and taxable income, and a single taxpayer whose return tests losses. A checklist and exam tips close the chapter. The rules themselves are taught in [Gross Income](./gross-income.md), [Adjustments and Deductions](./adjustments-and-deductions.md), [Pass-Through Entity Reporting](./pass-through-entity-reporting.md), and [Loss Limitations](./loss-limitations.md); this chapter applies them. Its companion for entity returns is [Review Exercise: Forms 1120-S and 1065](../taxation-of-entities/reviewing-forms-1120-s-and-1065.md).

## How to Work a Diagnostic Message {/* #how-to-work-a-diagnostic-message */}

A business return is built from a trial balance. Form 1040 is built mostly from **information returns** (Forms W-2, 1099, K-1, 1098, and 5498) plus a few client records, such as a settlement agreement or last year's return. Tax software checks that assembly in two ways.

**Validation checks** test whether the return agrees with itself and with the information returns entered: each schedule's total reaches its Form 1040 line, the Forms W-2, box 1 add up to line 1a, every Form 1099 appears where its boxes belong (box 8 of Form 1099-INT on line 2a, not on Schedule B), a partner's self-employment earnings from Schedule K-1, box 14 reach Schedule SE, and required forms such as Form 8889 (HSA) or Form 7203 (S corporation loss) are attached. The IRS runs the same match: its automated underreporter program compares information returns with the returns filed, and an unmatched Form 1099 produces a notice.

**Diagnostics** are review notes that flag a likely mistake in substance: tax-exempt interest entered as taxable, a K-1 loss without a basis computation, a capital loss beyond the annual limit, a broker-reported wash sale with no adjustment, or a Schedule C that loses money year after year. Both kinds of message tell you where to look. Neither tells you the answer.

Work every message the same way:

1. **Read the message and find the amount.** Note which line and which information return it names.
2. **Trace the amount to the source data.** Find the form and box, the settlement agreement, or the prior-year worksheet that produced it.
3. **Classify the item.** Decide whether it is included in gross income, excluded, an adjustment to income, a deduction from AGI, or a loss that is disallowed, limited, or suspended.
4. **Correct the input and rerun.** Fix the entry, recompute, and run the checks again. If the item was already right, leave it and write a short note explaining why.

On Form 1040, the order of the fixes matters. AGI drives the medical and charitable floors, the SALT cap phase-down, the IRA and Schedule 1-A phase-outs, and the overall limit for the 37% bracket, so fix gross income and the adjustments first and then review every deduction that depends on AGI. And never make a message go away without fixing its cause, by overriding a computed line, deleting an information return, or suppressing the message: an income item left off the return is still on the IRS's copy of the Form 1099.

<MultipleChoice>

While reviewing a 2026 joint return, a reviewer finds that a Form 1099-INT reporting \$12,000 of taxable bank interest was never entered. Before the correction, the couple's AGI is about \$150,000. Neither spouse has self-employment income. They itemize deductions, including medical expenses, real property taxes well below the SALT cap, and home mortgage interest. After entering the interest, which deduction should the reviewer recompute?

- Home mortgage interest
  > Qualified residence interest depends on the acquisition debt and the interest paid, not on AGI, so more interest income does not change it.
- Real property taxes
  > The SALT cap phases down only for MAGI above \$505,000, and these taxes are well below the cap, so the correction does not affect them.
- Half of self-employment tax
  > Neither spouse has self-employment income, and bank interest is not self-employment income, so there is no deduction for self-employment tax to change.
- [o] Medical expenses
  > Medical expenses are deductible only above 7.5% of AGI. Adding \$12,000 to AGI raises the floor by \$900 and lowers the deduction.

A change to gross income flows through AGI to every deduction that depends on it. The medical expense deduction is the amount above 7.5% of AGI, so \$12,000 more AGI raises the floor by \$900 and lowers the deduction by up to \$900. Mortgage interest does not depend on AGI, and neither do real property taxes below the SALT cap when MAGI is under \$505,000. That is why a reviewer finishes AGI first and then rechecks every AGI-based floor and phase-out.

</MultipleChoice>

## Where Items Go on the 2026 Form 1040 {/* #where-items-go-on-the-2026-form-1040 */}

The line numbers below follow the 2026 forms: the final Form 1040 and Schedules 1, 1-A, B, E, and SE, and the IRS's 2026 drafts of Schedules A and D and Form 8949. The IRS renumbers lines from time to time, so on the exam, use the form excerpt you are given.

| Item | Treatment | Where on the 2026 return |
|---|---|---|
| Wages (Form W-2, box 1) | Included | Line 1a |
| Taxable interest (Form 1099-INT, box 1) | Included | Schedule B; line 2b |
| Municipal bond interest (Form 1099-INT, box 8) | Excluded, but reported | Line 2a |
| Dividends (Form 1099-DIV, boxes 1a and 1b) | Included | Schedule B; lines 3b and 3a |
| Capital gain distributions (Form 1099-DIV, box 2a) | Included, long-term | Schedule D, line 13, or line 7a |
| Sales of stock and other capital assets | Included; net loss limited | Form 8949; Schedule D; line 7a |
| Sole proprietorship profit or loss | Included | Schedule C; Schedule 1, line 3 |
| Partnership and S corporation income or loss, guaranteed payments | Included; losses limited | Schedule E; Schedule 1, line 5 |
| Hobby income | Included; expenses not deductible | Schedule 1, line 8j |
| Punitive damages, other income with no line of its own | Included | Schedule 1, line 8z |
| Gifts, inheritances, life insurance paid at death, physical injury damages | Excluded | Not reported |
| HSA contributions the taxpayer made | Adjustment | Form 8889; Schedule 1, line 13 |
| Half of self-employment tax; self-employed health insurance | Adjustment | Schedule 1, lines 15 and 17 |
| Traditional IRA contributions | Adjustment, if deductible | Schedule 1, line 20; nondeductible part on Form 8606 |
| Medical, state and local taxes, home mortgage interest, charitable gifts | Itemized deductions | Schedule A; line 12e |
| Cash gifts to charity by a non-itemizer | Deduction from AGI | Line 12f |
| Tips, overtime, car loan interest, senior deduction | Deduction from AGI | Schedule 1-A; line 13a |
| QBI deduction | Deduction from AGI | Form 8995 or 8995-A; line 13b |

Form 1040 totals income on line 9, subtracts the adjustments from Schedule 1 (line 10) to reach **AGI** on line 11a, and subtracts the deductions on lines 12e through 13b (totaled on line 14) to reach **taxable income** on line 15.

The One Big Beautiful Bill Act (OBBBA) shows up on several forms. **Schedule 1-A, Additional Deductions**, has a part for each temporary deduction (qualified tips, qualified overtime, car loan interest, and the enhanced deduction for seniors), each with its own MAGI phase-out. On **Schedule A**, line 5e applies the 2026 SALT cap and its phase-down, line 13 takes charitable gifts after the 0.5%-of-AGI floor, and line 18 tests for the overall limit in the 37% bracket. And the 2026 Form 1040 adds line 12f for the non-itemizer charitable deduction and swaps the Schedule 1-A and QBI lines (13a and 13b) from their 2025 order, so read line descriptions rather than memorizing numbers.

<MultipleChoice>

A taxpayer received each of the following in 2026. Which of them is excluded from gross income but must still be reported on Form 1040?

- A cash gift from a parent
  > Gifts are excluded under §102 and are not reported on the recipient's Form 1040. A large gift may require the donor to file a gift tax return.
- Life insurance proceeds paid at death
  > Life insurance proceeds paid because of the insured's death are excluded under §101 and do not appear on Form 1040. Only a taxable part, such as interest on proceeds paid in installments, is reported.
- Damages received for a broken leg
  > Compensatory damages for a physical injury are excluded under §104(a)(2) and are not reported on Form 1040.
- [o] Interest on bonds issued by a city
  > Municipal bond interest is excluded under §103, but it is reported on its own line, outside total income, because it counts in provisional income for taxing Social Security benefits.

All four items are excluded from gross income. Only tax-exempt interest is still reported: the amount in box 8 of Form 1099-INT goes on line 2a, which is not part of total income. It is reported because it counts in provisional income when Social Security benefits are taxed. Gifts, life insurance paid at death, and physical injury damages are not reported at all, so a reviewer who finds one of them on Schedule 1 should take it off.

</MultipleChoice>

### Retirement Distributions and Social Security Benefits {/* #retirement-distributions-and-social-security-benefits */}

Two more information returns feed the income lines. **Form 1099-R** reports distributions from pensions, 401(k) plans, and IRAs: the gross distribution in box 1, the taxable amount in box 2a (which the payer may leave undetermined), federal tax withheld in box 4, and a distribution code in box 7. Form 1040 shows each gross distribution and its taxable part on separate lines, so the reviewer's job is to decide the taxable part from the facts, not to copy box 1. Three checks catch most errors:

- **Rollovers.** A direct rollover (code G) to a traditional IRA or another employer plan is not taxable. When an employer plan pays an eligible rollover distribution to the participant instead, it must withhold 20%, and only the amount the participant deposits in an IRA or another plan within 60 days escapes tax. To roll over the whole distribution, the participant must make up the withheld amount from other funds; any part not rolled over is taxable.
- **Early distributions.** Code 1 means the participant was under 59½ and the payer knows of no exception. The taxable amount not rolled over also bears the 10% additional tax unless an exception applies, such as separation from an employer's service in or after the year the employee turns 55 (for an employer plan, not an IRA), disability, or a series of substantially equal periodic payments.
- **Basis.** Nondeductible IRA contributions tracked on Form 8606 come out tax free in proportion to the value of all of the taxpayer's traditional, SEP, and SIMPLE IRAs, so a taxpayer with basis owes tax on less than the gross distribution.

**Form SSA-1099** reports Social Security benefits in box 5. The taxable part comes from the provisional income computation in [Gross Income](./gross-income.md#retirement-income-and-social-security), and because provisional income includes tax-exempt interest, an error on line 2a can change taxable benefits too.

<MultipleChoice>

In June 2026, Ana, age 52, leaves her job at Polar Inc. and takes a distribution of her \$50,000 balance in its 401(k) plan. The plan withholds 20% for federal income tax and pays her \$40,000, and her Form 1099-R shows code 1 in box 7. In July, she deposits the \$40,000 in a traditional IRA. She has no basis in the plan. What amount of the distribution must Ana include in gross income, and what is her 10% additional tax on early distributions, respectively?

- \$0; \$0
  > This treats the whole distribution as rolled over. Only the \$40,000 Ana deposited within 60 days escapes tax; the \$10,000 withheld was not rolled over.
- \$10,000; \$0
  > This includes the right amount but misses the additional tax. Ana is under 59½ and left her job before the year she turns 55, so no exception applies.
- [o] \$10,000; \$1,000
  > The \$10,000 withheld and not rolled over is taxable, and because Ana is 52 and no exception applies, it also bears a 10% additional tax of \$1,000.
- \$50,000; \$5,000
  > This ignores the rollover. The \$40,000 deposited in an IRA within 60 days is neither taxable nor subject to the additional tax.

A distribution paid to the participant rather than rolled over directly is subject to 20% withholding, and only the amount deposited in an IRA or another plan within 60 days is excluded. Ana rolled over \$40,000, so the \$10,000 withheld is taxable because she did not make it up from other funds. She is under 59½, and the exception for leaving an employer applies only to a separation in or after the year the employee turns 55, so the \$10,000 also bears the 10% additional tax of \$1,000. The \$10,000 withheld is credited against her 2026 tax as a payment.

</MultipleChoice>

---

## Exercise 1: Nina and Owen (Income and Deductions) {/* #exercise-1-nina-and-owen-income-and-deductions */}

Nina and Owen are married, file jointly, and are both 45, with no dependents. Owen is the marketing director of Polar Inc. Nina is a partner in Honeycomb & Hollow LLP, a CPA firm. The couple had family coverage under a high-deductible health plan through Polar Inc. all year. A staff accountant prepared their 2026 return from the documents below.

### Source Data {/* #source-data */}

| Information returns for 2026 | Amount |
|---|---:|
| Form W-2, Owen, Polar Inc.: box 1, wages | \$205,000 |
| Box 12, code D, 401(k) deferrals | \$24,500 |
| Box 12, code W, employer contributions to an HSA | \$4,000 |
| Box 17, state income tax withheld | \$11,000 |
| Form 1099-INT, Kodiak Bank: box 1, interest | \$2,000 |
| Form 1099-INT, Sun Bear Securities: box 1, interest | \$1,000 |
| Box 8, tax-exempt interest | \$6,000 |
| Form 1099-DIV, Sun Bear Securities: box 1a, ordinary dividends | \$8,000 |
| Box 1b, qualified dividends | \$6,000 |
| Box 2a, capital gain distributions | \$2,500 |
| Form 1099-MISC, Arctic Freight Co.: box 3, other income | \$20,000 |
| Schedule K-1 (Form 1065), Nina: box 1, ordinary business income | \$260,000 |
| Boxes 4a and 4c, guaranteed payments for services | \$160,000 |
| Box 14, code A, net earnings from self-employment | \$420,000 |
| Box 19, code A, cash distributions | \$200,000 |
| Box 20, code Z, qualified business income (marked as an SSTB) | \$260,000 |
| Form 5498-SA, Owen's HSA: 2026 contributions | \$7,000 |
| Form 5498, Nina's traditional IRA: 2026 contributions | \$7,500 |
| Form 1098: mortgage interest | \$24,000 |

Notes from the client file:

1. In 2025 an Arctic Freight Co. truck struck Owen's car and broke his leg. In 2026 he settled his claim for \$70,000: \$50,000 of compensatory damages for the injury and \$20,000 of punitive damages, the amount on the Form 1099-MISC.
2. Nina's father died in March 2026. As the beneficiary of his life insurance policy, she received a lump-sum death benefit of \$200,000.
3. Owen's mother gave the couple \$30,000 in cash toward a new roof.
4. The HSA contributions on Form 5498-SA are the \$4,000 Polar Inc. contributed through payroll and \$3,000 that Owen deposited from the couple's checking account.
5. Owen participates in Polar Inc.'s 401(k) plan. Nina is not covered by a retirement plan at her firm.
6. The mortgage, originally \$600,000, was used to buy the couple's home in 2021. They paid \$14,000 of real estate taxes in 2026, and Nina paid \$25,000 of 2026 state estimated income tax during 2026.
7. The couple gave \$15,000 of cash to public charities and has written acknowledgments. They paid \$8,000 of unreimbursed medical and dental expenses.

### Draft Return {/* #draft-return */}

| Draft Form 1040, income and AGI | Amount |
|---|---:|
| Line 1a, wages | \$205,000 |
| Line 2a, tax-exempt interest | \$0 |
| Line 2b, taxable interest | \$9,000 |
| Lines 3a and 3b, qualified and ordinary dividends | \$6,000 and \$8,000 |
| Line 7a, capital gain ("Schedule D not required" checked) | \$2,500 |
| Schedule 1, line 5, partnership income from Schedule E | \$260,000 |
| Schedule 1, line 8z, other income: life insurance proceeds | \$200,000 |
| Line 8, additional income from Schedule 1 | \$460,000 |
| **Line 9, total income** | **\$684,500** |
| Schedule 1, line 13, HSA deduction | \$7,000 |
| Schedule 1, line 15, deductible part of self-employment tax | \$14,921 |
| Schedule 1, line 20, IRA deduction | \$0 |
| Line 10, adjustments to income | \$21,921 |
| **Line 11a, adjusted gross income** | **\$662,579** |

| Draft deductions and taxable income | Amount |
|---|---:|
| Schedule A, line 4, medical and dental expenses | \$0 |
| Schedule A, line 5e, state and local taxes | \$40,400 |
| Schedule A, line 10, home mortgage interest | \$24,000 |
| Schedule A, line 13, gifts to charity after the 0.5% floor | \$11,687 |
| Line 12e, itemized deductions | \$76,087 |
| Lines 13a and 13b, Schedule 1-A and QBI deductions | \$0 |
| **Line 15, taxable income** | **\$586,492** |

The draft also includes Schedule SE for Nina (line 2, \$260,000; self-employment tax, \$29,841) and Form 8606 reporting a \$7,500 nondeductible IRA contribution.

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Form 1099-INT from Sun Bear Securities reports tax-exempt interest of \$6,000 in box 8, but Form 1040, line 2a is zero. |
| 2 | Schedule 1, line 8z (other income) includes "Life insurance proceeds" (\$200,000). No information return supports the amount. |
| 3 | Form 1099-MISC from Arctic Freight Co. (box 3, other income, \$20,000) has not been entered. |
| 4 | Schedule SE, line 2 (\$260,000) does not equal Schedule K-1 (Form 1065), box 14, code A (\$420,000). |
| 5 | Form 8889: contributions you made (line 2, \$7,000) include employer contributions reported on Form W-2, box 12, code W (\$4,000). |
| 6 | Schedule A, line 5e (\$40,400) was entered directly, and Form 1040, line 11b is more than \$505,000. Complete the SALT limitation worksheet. |
| 7 | Schedule K-1 reports qualified business income of \$260,000 (box 20, code Z), but Form 1040, line 13b is zero. |

Before reading the solution, work each message: find its cause in the source data, decide where the item belongs, and compute the corrected AGI and taxable income.

### Solution {/* #solution */}

**Message 1: municipal bond interest reported as taxable.** Box 8 of Form 1099-INT reports interest on state and local bonds, which §103 excludes. Move the \$6,000 from Schedule B to line 2a, leaving \$3,000 on line 2b. Line 2a is not part of total income, but it is still reported, because it counts in provisional income for taxing Social Security benefits. Gross income **decreases \$6,000**.

**Message 2: life insurance proceeds included.** Proceeds paid because of the insured's death are excluded under §101, and the Form 1040 instructions list them as nontaxable income that does not belong on line 8z. The missing information return is the clue: an insurer reports any taxable part, such as interest on proceeds paid in installments, on Form 1099-INT or 1099-R. Nina received a lump sum, so remove the \$200,000. Gross income **decreases \$200,000**. The \$30,000 gift from Owen's mother is excluded under §102, and the draft correctly leaves it off.

**Message 3: punitive damages omitted.** The preparer treated the whole \$70,000 settlement as damages for a physical injury. The \$50,000 of compensatory damages for Owen's broken leg is excluded under §104(a)(2), but the \$20,000 of **punitive damages is taxable** even in a physical injury case, which is why Arctic Freight Co. issued a Form 1099-MISC. Enter the form and report the \$20,000 on Schedule 1, line 8z. Gross income **increases \$20,000**.

**Message 4: guaranteed payments omitted.** Box 14, code A is box 1 plus the guaranteed payments: \$260,000 + \$160,000 = \$420,000. The preparer entered only box 1. A guaranteed payment is ordinary income to the partner, reported on Schedule E with the box 1 amount as nonpassive income, and a payment for services is also self-employment income (see [Pass-Through Entity Reporting](./pass-through-entity-reporting.md#guaranteed-payments)). Add \$160,000 to Schedule E, so Schedule 1, line 5 becomes \$420,000, and to Schedule SE. Gross income **increases \$160,000**. The \$200,000 of distributions in box 19 is a different thing: a withdrawal that reduces Nina's basis, not income.

The fix also raises the deduction for half of self-employment tax. Nina's net earnings become \$420,000 × 92.35% = \$387,870. The 12.4% Social Security portion was already capped at the \$184,500 wage base on the draft (\$22,878; Owen's wages do not count against Nina's base), so only the 2.9% Medicare portion grows, to \$11,248. Self-employment tax rises from \$29,841 to \$34,126, and the deduction on Schedule 1, line 15 from \$14,921 to \$17,063, so adjustments **increase \$2,142**. The extra self-employment tax, the additional Medicare tax, and the net investment income tax change the tax but not taxable income, so this exercise leaves them aside (see [Other Individual Taxes](./other-individual-taxes.md)).

**Message 5: HSA employer contributions deducted again.** Employer contributions, including any pretax contributions made through a cafeteria plan, are reported in box 12 with code W and are already excluded from box 1. Deducting them again counts the same \$4,000 twice. Only the \$3,000 Owen deposited himself is deductible, and total contributions of \$7,000 are within the 2026 family limit of \$8,750. Schedule 1, line 13 falls to \$3,000, so adjustments **decrease \$4,000**.

With messages 1 to 5 fixed, total income is \$658,500, adjustments are \$20,063, and **AGI is \$638,437**. Only now can the deductions that depend on AGI be checked.

**Message 6: SALT deduction not phased down.** The couple paid \$50,000 of state and local taxes (\$11,000 withheld, \$25,000 of estimated payments, and \$14,000 of real estate taxes). The \$40,400 cap for 2026 shrinks by 30% of MAGI (here, AGI) over \$505,000, but not below \$10,000. The reduction is 30% × (\$638,437 - \$505,000) = \$40,031, which would leave \$369, so the \$10,000 floor applies. Line 5e is **\$10,000**, and itemized deductions **decrease \$30,400**. The new AGI also moves the charitable floor: 0.5% of AGI is \$3,192 instead of \$3,313, so line 13 rises to \$11,808. Medical expenses stay at zero, correctly, because \$8,000 is far below the 7.5% floor of \$47,883. Itemized deductions of \$45,808 still beat the \$32,200 standard deduction, and the overall limit for the 37% bracket cannot apply with AGI below the \$768,700 start of the joint 37% bracket.

**Message 7: QBI deduction is zero.** No change. Honeycomb & Hollow LLP is an accounting practice, a specified service trade or business (SSTB), and taxable income before the QBI deduction (\$592,629, and \$586,492 on the draft) is above \$553,500, the top of the 2026 joint phase-in range. Above that point, SSTB income produces no deduction (see [Adjustments and Deductions](./adjustments-and-deductions.md#qualified-business-income-qbi-deduction)), and Nina's guaranteed payments would not be QBI in any case. Clear the message with a note.

The IRA contribution was right without any message. Owen is an active participant in a retirement plan (box 13 of his Form W-2 is checked), so Nina's deduction phases out between MAGI of \$242,000 and \$252,000 for 2026, and at \$638,437 none of her \$7,500 is deductible. The draft correctly reports it on Form 8606 as a nondeductible contribution, which gives her basis so it is not taxed again when withdrawn.

The corrections pull in opposite directions:

| Form 1040 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 2b, taxable interest | \$9,000 | (\$6,000) | \$3,000 |
| Schedule 1, line 5, Schedule E | \$260,000 | \$160,000 | \$420,000 |
| Schedule 1, line 8z, other income | \$200,000 | (\$180,000) | \$20,000 |
| **Line 9, total income** | **\$684,500** | **(\$26,000)** | **\$658,500** |
| Schedule 1, line 13, HSA deduction | \$7,000 | (\$4,000) | \$3,000 |
| Schedule 1, line 15, half of SE tax | \$14,921 | \$2,142 | \$17,063 |
| Line 10, adjustments to income | \$21,921 | (\$1,858) | \$20,063 |
| **Line 11a, adjusted gross income** | **\$662,579** | **(\$24,142)** | **\$638,437** |
| Schedule A, line 5e, state and local taxes | \$40,400 | (\$30,400) | \$10,000 |
| Schedule A, line 13, gifts to charity | \$11,687 | \$121 | \$11,808 |
| Line 12e, itemized deductions | \$76,087 | (\$30,279) | \$45,808 |
| **Line 15, taxable income** | **\$586,492** | **\$6,137** | **\$592,629** |

Look at how little the totals moved. The draft included \$206,000 of excluded items (the municipal interest and the life insurance) and left out \$180,000 of taxable items (the punitive damages and the guaranteed payments), so total income was off by only \$26,000. A reviewer who compared total income with last year's would have seen nothing wrong; only tracing each line to its source found the errors. And AGI fell by \$24,142 while taxable income rose by \$6,137, because the SALT phase-down took back more than the AGI corrections gave.

<MultipleChoice>

Hugo and Mei file a joint 2026 return and had family coverage under a high-deductible health plan all year. Hugo's Form W-2 shows \$3,000 in box 12 with code W, and the Form 5498-SA for his HSA shows 2026 contributions of \$8,000: the \$3,000 from his employer and \$5,000 that Hugo deposited from the couple's checking account. The 2026 HSA limit for family coverage is \$8,750. The draft return deducts \$8,000 on Form 8889 and Schedule 1. What is the correct HSA deduction?

- [o] \$5,000
  > Only Hugo's own \$5,000 deposit is deductible. The employer's \$3,000 was already excluded from his wages in box 1.
- \$5,750
  > This deducts the room left under the limit (\$8,750 - \$3,000). The deduction is limited to what the taxpayer actually contributed, \$5,000.
- \$8,000
  > This is the draft's figure. It deducts the employer's \$3,000 again, although that amount was already excluded from Hugo's wages.
- \$8,750
  > This deducts the annual limit. The limit caps total contributions; the deduction is the taxpayer's own contributions within it.

Employer contributions to an HSA, reported in Form W-2, box 12, with code W, are excluded from box 1 wages, so they are never deducted a second time. Only contributions the taxpayer makes personally are an adjustment to income. Total contributions of \$8,000 are within the \$8,750 family limit, so all \$5,000 that Hugo deposited is deductible, and Schedule 1 falls by \$3,000.

</MultipleChoice>

---

## Exercise 2: Avery (Losses) {/* #exercise-2-avery-losses */}

Avery is single and 40. She works full time as vice president of operations for Kodiak Outfitters Inc., an S corporation in which she owns 40% of the stock, and earned \$120,000 of W-2 wages in 2026. She takes the standard deduction.

### Source Data {/* #source-data-1 */}

Form 1099-B from Sun Bear Securities (all covered securities, with basis reported to the IRS):

| Shares sold | Acquired | Sold | Proceeds | Basis |
|---|---|---|---:|---:|
| 200 Polar Inc. | 2/10/2026 | 8/14/2026 | \$18,000 | \$12,000 |
| 100 Panda Industries | 3/2/2026 | 11/10/2026 | \$6,000 | \$10,000 |
| 300 Grizzly Inc. | 5/1/2019 | 9/15/2026 | \$15,000 | \$27,000 |

Notes from the client file:

1. For the Panda Industries sale, the Form 1099-B also reports \$4,000 in box 1g (wash sale loss disallowed). On November 24, 2026, Avery bought 100 shares of Panda Industries in the same account for \$6,500.
2. Avery's 2025 Capital Loss Carryover Worksheet shows a carryover to 2026 of \$20,000, all long-term (short-term carryover \$0).
3. In June 2026 Avery sold for \$9,000 the fishing boat she used for weekend recreation. She bought it in 2021 for \$20,000. No Form 1099 was issued.
4. Avery keeps bees and sells honey and beeswax candles at a weekend farmers' market: \$6,000 of sales and \$9,500 of expenses in 2026 for market booth fees, travel, and new hives. It has lost money every year since she started in 2022. She has no separate bank account or business plan, keeps receipts in a box, and does it because she enjoys it.
5. Avery's Schedule K-1 (Form 1120-S) from Kodiak Outfitters reports her 40% share of an ordinary business loss, \$50,000, in box 1, and no other items or distributions. She works about 2,000 hours a year in the business.
6. Avery's stock basis at January 1, 2026 was \$20,000. In 2024 she lent the corporation \$10,000 under a written note, still outstanding. She has also personally guaranteed the corporation's \$200,000 bank line of credit.

### Draft Return {/* #draft-return-1 */}

| Draft Schedule D | Amount |
|---|---:|
| Line 1a, short-term, Form 1099-B with no adjustments (Polar and Panda) | \$2,000 |
| Line 6, short-term capital loss carryover | (\$20,000) |
| Line 7, net short-term capital loss | (\$18,000) |
| Line 8a, long-term, Form 1099-B with no adjustments (Grizzly) | (\$12,000) |
| Line 10, long-term, Form 8949, box F (fishing boat) | (\$11,000) |
| Line 14, long-term capital loss carryover | \$0 |
| Line 15, net long-term capital loss | (\$23,000) |
| Line 16, net capital loss | (\$41,000) |
| Line 21, allowable loss | (\$3,000) |

| Draft Form 1040 | Amount |
|---|---:|
| Line 1a, wages | \$120,000 |
| Line 7a, capital gain or (loss) | (\$41,000) |
| Schedule 1, line 3, business loss (Schedule C, honey and candles) | (\$3,500) |
| Schedule 1, line 5, S corporation loss (Schedule E, nonpassive) | (\$50,000) |
| **Line 11a, adjusted gross income** | **\$25,500** |
| Line 12e, standard deduction | \$16,100 |
| **Line 15, taxable income** | **\$9,400** |

### Messages Raised by the Software {/* #messages-raised-by-the-software-1 */}

| No. | Message |
|---|---|
| 1 | Form 1099-B reports a wash sale loss disallowed (box 1g, \$4,000), but the sale is included on Schedule D, line 1a with no adjustment. |
| 2 | Form 8949, Part II, box F: "Fishing boat," loss of \$11,000. No Form 1099-B or 1099-K was received for this sale. |
| 3 | Schedule D, line 6, short-term carryover (\$20,000) does not agree with the 2025 Capital Loss Carryover Worksheet (short-term \$0, long-term \$20,000). |
| 4 | Form 1040, line 7a (\$41,000 loss) does not equal Schedule D, line 21 (\$3,000 loss). |
| 5 | Schedule C, "Honey and candles," reports a net loss for the fifth year in a row. Review whether the activity is engaged in for profit (§183). |
| 6 | Schedule E, line 28: a loss from an S corporation (\$50,000) is reported, but no basis computation (Form 7203) is attached and column (e) is not checked. |
| 7 | Schedule E, line 28: the S corporation loss is reported as nonpassive and Form 8582 was not completed. Confirm material participation. |

As before, work each message yourself before reading on.

### Solution {/* #solution-1 */}

Messages 1 to 4 all concern Schedule D, so fix them together and then look at the total.

**Message 1: wash sale loss deducted.** Avery sold Panda Industries at a \$4,000 loss on November 10 and bought the same stock on November 24, within 30 days, so the loss is **disallowed** (see [Loss Limitations](./loss-limitations.md#wash-sales-1091)). Report the sale on Form 8949, Part I, box A, with code W and a \$4,000 adjustment that brings the result to zero. Because Schedule D, line 1a is only for sales with no adjustments, the Polar and Panda sales both move to Form 8949 and line 1b, which shows a \$6,000 gain. The loss is deferred, not lost: Avery's basis in the replacement shares is \$6,500 + \$4,000 = **\$10,500**, and their holding period includes the time she held the shares she sold.

**Message 2: personal-use loss deducted.** A boat used for recreation is personal-use property, and a loss on its sale is **never deductible**. The Form 8949 instructions say such a loss generally should not be reported at all, so delete the entry. (A gain would have been a taxable capital gain, and a sale reported on Form 1099-K would be entered with code L and an adjustment that brings the loss to zero.)

**Message 3: carryover entered with the wrong character.** A capital loss carryover keeps its character. The 2025 worksheet shows a \$20,000 long-term carryover, so it belongs on line 14, not line 6.

**Message 4: net capital loss deducted beyond the limit.** The preparer typed the line 16 loss onto Form 1040, line 7a, bypassing the \$3,000 limit on line 21. With messages 1 to 3 fixed, Schedule D shows a net short-term gain of \$6,000 and a net long-term loss of \$12,000 + \$20,000 = \$32,000, a **net capital loss of \$26,000**. Avery deducts **\$3,000**, and the other \$23,000 carries to 2027, all long-term, because the short-term group ended with a gain. Line 7a goes from a \$41,000 loss to a \$3,000 loss, which **increases AGI by \$38,000**.

Now notice what messages 1 to 3 did to 2026 taxable income: nothing. Once the \$3,000 limit binds, the wash sale, the boat, and the carryover line change only what carries forward. Fixing line 7a alone would have left a 2027 carryover of \$38,000 (\$15,000 short-term and \$23,000 long-term) instead of \$23,000, all long-term. Fixing everything but the carryover line would have left the right total with \$11,000 of it labeled short-term, to be netted next year against short-term gains taxed at ordinary rates. A loss review is not finished at taxable income.

**Message 5: hobby expenses deducted.** The presumption of a profit motive needs a profit in 3 of the last 5 years, and Avery has had none. The other factors point the same way: no separate account or business plan, informal records, a salary to absorb the losses, and an activity she pursues for enjoyment (see [Loss Limitations](./loss-limitations.md#hobby-losses-183)). It is a hobby. Remove Schedule C and report the \$6,000 of sales on Schedule 1, line 8j, as income from an activity not engaged in for profit; the \$9,500 of expenses is **not deductible at all**. Removing the \$3,500 loss and adding \$6,000 of income **increases AGI by \$9,500**. Hobby income is not self-employment income, so no Schedule SE is needed. Facts showing a profit motive (a business plan, a separate account, a record of profits) would have made it a business; the message only tells you to look.

**Message 6: S corporation loss beyond basis.** Avery's basis is her **stock basis of \$20,000 plus debt basis of \$10,000** from the loan she made directly to the corporation. Her guarantee of the bank line adds nothing, because a shareholder gets debt basis only from his or her own loans to the corporation (see [S Corporation](../taxation-of-entities/s-corporation.md#losses-limited-to-stock-and-debt-basis)). She deducts **\$30,000**, which reduces her stock basis and then her debt basis to zero, and the other **\$20,000 is suspended** until she has basis again. Attach Form 7203, check column (e), and report \$30,000 in column (i) of Schedule E. AGI **increases \$20,000**. A note for next year: with debt basis at zero, a repayment of the loan before basis is restored would be taxable gain.

**Message 7: material participation.** No change. Avery works about 2,000 hours a year in the business, more than the 500 hours of the first material participation test, so the loss is nonpassive and Form 8582 is not needed. The cash she invested and the money she lent are both at risk, and \$30,000 is far below the 2026 excess business loss threshold of \$256,000 for a single filer, so the \$30,000 clears all four hurdles in [Loss Limitations](./loss-limitations.md#pass-through-losses-the-four-hurdles). TCP covers the at-risk and passive rules in more depth in [Passive Activity and At-Risk Loss Limitations](../../tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md). Clear the message with a note documenting her hours.

The corrections:

| Schedule D | Draft | Corrected |
|---|---:|---:|
| Line 1a, short-term with no adjustments | \$2,000 | \$0 |
| Line 1b, short-term from Form 8949, box A | \$0 | \$6,000 |
| Line 6, short-term carryover | (\$20,000) | \$0 |
| Line 7, net short-term | (\$18,000) | \$6,000 |
| Line 8a, long-term with no adjustments | (\$12,000) | (\$12,000) |
| Line 10, long-term from Form 8949, box F | (\$11,000) | \$0 |
| Line 14, long-term carryover | \$0 | (\$20,000) |
| Line 15, net long-term | (\$23,000) | (\$32,000) |
| Line 16, net capital loss | (\$41,000) | (\$26,000) |
| Line 21, allowable loss | (\$3,000) | (\$3,000) |

| Form 1040 | Draft | Change | Corrected |
|---|---:|---:|---:|
| Line 1a, wages | \$120,000 | \$0 | \$120,000 |
| Line 7a, capital gain or (loss) | (\$41,000) | \$38,000 | (\$3,000) |
| Schedule 1, line 3, business loss | (\$3,500) | \$3,500 | \$0 |
| Schedule 1, line 5, S corporation loss | (\$50,000) | \$20,000 | (\$30,000) |
| Schedule 1, line 8j, hobby income | \$0 | \$6,000 | \$6,000 |
| **Line 11a, adjusted gross income** | **\$25,500** | **\$67,500** | **\$93,000** |
| Line 12e, standard deduction | \$16,100 | \$0 | \$16,100 |
| **Line 15, taxable income** | **\$9,400** | **\$67,500** | **\$76,900** |

The corrected return also carries these amounts into 2027, and the reviewer should see that each is recorded:

| Carried to 2027 | Amount |
|---|---:|
| Capital loss carryover, all long-term | \$23,000 |
| Suspended S corporation loss (basis limit) | \$20,000 |
| Basis of the replacement Panda Industries shares | \$10,500 |
| Avery's stock and debt basis in Kodiak Outfitters | \$0 |

The \$30,000 allowed loss also gives Avery no QBI deduction for 2026 and carries forward to reduce her qualified business income in 2027.

<MultipleChoice>

Dale, who files single, has the following for 2026: a \$4,000 short-term gain from selling stock, a \$5,000 long-term loss from selling stock, and a \$9,000 long-term capital loss carryover from 2025. Dale also sold the car he drove to work and on vacations at a \$6,000 loss. What is Dale's capital loss carryover to 2027?

- [o] \$7,000, all long-term
  > The \$4,000 net short-term gain offsets part of the \$14,000 net long-term loss, leaving a \$10,000 net capital loss. Dale deducts \$3,000 and carries \$7,000 forward as long-term.
- \$7,000, of which \$2,000 is short-term
  > This treats the 2025 carryover as short-term. A carryover keeps its character, so the \$9,000 joins the long-term group, and the short-term group ends with a gain.
- \$10,000, all long-term
  > This carries forward the whole net capital loss. Dale first deducts \$3,000 of it against ordinary income in 2026.
- \$13,000, all long-term
  > This includes the \$6,000 loss on the car. A loss on personal-use property is never deductible.

Net each group first. Short-term: a \$4,000 gain. Long-term: the \$5,000 loss plus the \$9,000 long-term carryover, a \$14,000 loss. Offsetting them leaves a \$10,000 net capital loss, long-term in character because the short-term group had a gain. Dale deducts \$3,000 in 2026 and carries \$7,000 to 2027, all long-term. The car loss is a personal-use loss, which is not deductible and does not enter the netting at all.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Match every information return to its line.** Forms W-2 to line 1a; Form 1099-INT, box 1 to Schedule B and box 8 to line 2a; Forms 1099-DIV, 1099-MISC, and 1099-B (including box 1g); and every box of each Schedule K-1, especially guaranteed payments and self-employment earnings.
- **Read the "other" lines against the source documents.** Excluded items (life insurance, gifts, physical injury damages, distributions) do not belong on Schedule 1, line 8z; taxable items with no line of their own (punitive damages, hobby income) do.
- **Look for double counting in the adjustments.** Employer HSA contributions and 401(k) deferrals are already out of box 1, and the IRA deduction depends on active participant status and MAGI.
- **Finish AGI first.** Then recompute the medical and charitable floors, the SALT cap phase-down, the Schedule 1-A phase-outs, and the overall limit for the 37% bracket, and compare itemized deductions with the standard deduction.
- **Run every loss through its limits.** Capital losses: netting, carryover character, and the \$3,000 limit. Wash sales, personal-use property, and hobbies: disallowed. Pass-through losses: basis, at risk, passive activity, and excess business loss, with Forms 7203, 6198, and 8582 where required.
- **Carry the carryforwards.** Tie last year's carryovers and suspended losses to the prior-year return, and record this year's.
- **Rerun the checks and document.** After every correction, rerun the diagnostics, and write a note for each message cleared without a change.

:::tip[Exam tips]

For each flagged item, ask two questions: which line is it on, and which line should it be on? Then trace the effect through AGI to taxable income, fixing AGI before any deduction that depends on it. Expect errors that offset each other, so a total that looks reasonable proves nothing. Expect at least one message that is correct as reported, such as a zero QBI deduction for an SSTB above the phase-in range or a nonpassive loss for an owner who works full time; the right response is an explanation, not a change. And when a loss is limited, check what carries forward as carefully as what is deducted.

:::

<MultipleChoice>

A draft 2026 return for Kim reports the following items on Schedule 1 as other income:

| Item | Amount |
|---|---:|
| Inheritance from her aunt | \$25,000 |
| Compensatory damages for a back injury in a car accident | 40,000 |
| Punitive damages in the same case (Form 1099-MISC) | 8,000 |
| Fees for playing music at weddings, an activity not engaged in for profit (expenses of \$4,500) | 3,000 |

What total amount of these items should be included in gross income?

- \$3,000
  > This excludes the punitive damages along with the compensatory damages. Punitive damages are taxable even in a physical injury case.
- \$6,500
  > This nets the \$4,500 of hobby expenses against the income. Hobby income is taxable in full, and hobby expenses are not deductible at all.
- \$8,000
  > This leaves out the wedding fees because the activity lost money. Income from an activity not engaged in for profit is included in full, whatever its expenses.
- [o] \$11,000
  > The punitive damages (\$8,000) and the fees from the hobby (\$3,000) are taxable. The inheritance and the damages for the physical injury are excluded.

Reading the "other income" lines against the source documents sorts these items. The inheritance is excluded under §102 and the compensatory damages for a physical injury under §104(a)(2), so both come off the return. Punitive damages are taxable even when they arise from a physical injury, and income from an activity not engaged in for profit is taxable in full while its expenses are not deductible. Gross income from these items is \$8,000 + \$3,000 = \$11,000, with the hobby income moving to its own line (Schedule 1, line 8j).

</MultipleChoice>

## Summary {/* #summary */}

Reviewing Form 1040 means tracing every line to its source: each information return to the line it feeds, each excluded item off the return, each adjustment counted once. AGI comes first, because the floors, caps, and phase-outs below it all depend on it. For losses, apply each limit in order and treat the carryforwards (capital losses by character, suspended pass-through losses, and replacement basis) as part of the answer.
