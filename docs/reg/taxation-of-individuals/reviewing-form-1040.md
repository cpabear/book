---
uid: reg-reviewing-form-1040
---

# Review Exercise: Form 1040

The individual chapters teach you to compute gross income, adjusted gross income (AGI), taxable income, and the losses an individual may deduct. The REG blueprint then asks you to check someone else's computation. Under Area IV, Federal Taxation of Individuals, three topics end with the same pair of tasks, all at the **Analysis** skill level. For gross income they read:

> "Review Form 1040 - U.S. Individual Income Tax Return and supporting documentation, including any source data used to create the return, to determine the completeness and accuracy of the gross income reported."
>
> "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the gross income reported on Form 1040 - U.S. Individual Income Tax Return based on the source data used to prepare the form."

The blueprint repeats the pair for "the accuracy of the adjusted gross income and taxable income reported" and for "the accuracy of the losses reported" and "the loss limitations reported." A task-based simulation can hand you a stack of Forms W-2, 1099, and K-1, a draft return, and a list of software messages, and ask what is wrong.

This chapter starts with how to work a diagnostic message, a one-page reference to where each common item goes on the 2026 return, and notes on the information returns behind the most common errors. Then come two exercises for tax year 2026, each with source data, a draft return, the software's messages, and a worked solution: a married couple whose return tests gross income, AGI, and taxable income, and a single taxpayer whose return tests losses. A checklist and exam tips close the chapter. The rules themselves are taught in [Gross Income](./gross-income.md), [Adjustments and Deductions](./adjustments-and-deductions.md), [Pass-Through Entity Reporting](./pass-through-entity-reporting.md), and [Loss Limitations](./loss-limitations.md); this chapter applies them. Its companion for entity returns is [Review Exercise: Forms 1120-S and 1065](../taxation-of-entities/reviewing-forms-1120-s-and-1065.md).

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

<MultipleChoice>

Ivan and Ella itemize deductions on their 2026 joint return, and their AGI is \$120,000. They paid \$6,000 of unreimbursed medical expenses during the year. The software displays a diagnostic: "Medical expenses were entered, but Schedule A, line 4 is zero." What should the reviewer do?

- Enter \$6,000 on Schedule A, line 4, over the computed amount
  > This overrides a computed line to clear the message. Medical expenses are deductible only above 7.5% of AGI, here \$9,000, so the override overstates deductions.
- [o] Leave the deduction at zero and note why it is correct
  > The \$6,000 is below the \$9,000 floor (7.5% of \$120,000), so zero is right. A message cleared without a change gets a short note explaining why.
- Suppress the message, since the computed deduction is correct
  > The deduction is right, but suppressing the message leaves no record of why. When an item is already correct, the reviewer leaves it and documents the reason.
- Move the \$6,000 to Schedule 1 as an adjustment to income
  > Medical expenses are an itemized deduction, not an adjustment to income. Moving them to Schedule 1 would understate AGI.

Working the message means tracing the amount to its source and classifying it. Medical expenses are an itemized deduction only to the extent they exceed 7.5% of AGI: 7.5% × \$120,000 = \$9,000, so the couple's \$6,000 produces no deduction, and line 4 is correctly zero. When the item is already right, the reviewer leaves it and writes a short note. Overriding a computed line, deleting an information return, or suppressing the message is never the way to clear one.

</MultipleChoice>

### Information Returns That Do Not Match {/* #information-returns-that-do-not-match */}

Many messages come from a mismatch between the return and an information return. Three situations come up again and again, and each has a set way to handle it.

- **The form is wrong.** The taxpayer asks the payer for a corrected form, marked "CORRECTED." If it does not arrive in time, report the correct amount and document the difference in the file. Leaving the form off the return guarantees a mismatch notice.
- **The income belongs to someone else.** A taxpayer who receives income as a **nominee**, such as interest on a joint account funded by a relative, reports the full amount from the form on Schedule B, subtracts the other person's share on a separate line labeled "Nominee Distribution," and gives the real owner a Form 1099 (unless the owner is the taxpayer's spouse). The return then agrees with the IRS's copy of the form and shows why only part of it is taxed.
- **There is no form.** Income is taxable whether or not anyone reports it: cash tips, payments below a reporting threshold, digital assets received for services or as staking rewards, and hobby sales. A missing Form 1099 is never a reason to leave income off.

<MultipleChoice>

Gus and his sister own a joint savings account at Kodiak Bank. Gus's 2026 Form 1099-INT, issued under his Social Security number, reports \$2,400 of interest on the account, but \$1,800 of it was earned on money his sister deposited. The draft return reports all \$2,400 as taxable interest. How should the reviewer have Gus report the interest?

- [o] Report \$2,400 on Schedule B and subtract \$1,800 as nominee interest
  > Gus lists the full \$2,400 shown on the form and then subtracts the \$1,800 that belongs to his sister, so Schedule B agrees with the form and he is taxed on \$600.
- Report \$600 on Schedule B and leave the Form 1099-INT off the return
  > The \$600 is the right taxable amount, but leaving the form off creates a mismatch with the IRS's copy. The nominee procedure reports the full amount and then subtracts the sister's share.
- Report \$2,400 on Schedule B with no adjustment for his sister's share
  > This taxes Gus on interest earned on his sister's money. Income from property is taxed to its owner, so the sister's \$1,800 comes off as nominee interest.
- Report \$2,400 on Schedule B and deduct \$1,800 as an adjustment to income
  > No adjustment to income exists for interest that belongs to someone else. The nominee amount is subtracted on Schedule B itself, before taxable interest reaches line 2b.

Income from property is taxed to the owner of the property, so Gus owes tax only on the \$600 earned on his own money. Because the bank reported all \$2,400 under his number, he lists the full amount on Schedule B, subtracts \$1,800 on a line labeled "Nominee Distribution," and carries \$600 to line 2b. He should also give his sister a Form 1099-INT for the \$1,800, so that she reports it on her own return.

</MultipleChoice>

<MultipleChoice>

Nico's draft 2026 return reports only the \$52,000 of wages on his Form W-2. His records show that he also received \$1,800 of cash tips that he did not report to his employer, \$250 of staking rewards on a digital asset, for which no information return was issued, and a \$3,000 birthday gift from his grandmother. What should Nico's gross income be?

- \$52,000
  > This is the draft's figure, which includes only income reported on an information return. Income is taxable whether or not anyone reports it.
- \$53,800
  > This leaves out the staking rewards, as if digital assets were taxed only when sold. Staking rewards are ordinary income at their fair market value when received.
- [o] \$54,050
  > Gross income includes the wages, the cash tips, and the staking rewards, none of which needs a form to be taxable. The gift is excluded.
- \$57,050
  > This includes the gift from his grandmother. Gifts are excluded from gross income under §102.

A missing Form 1099 is never a reason to leave income off the return. Cash tips are compensation whether or not they were reported to the employer, and staking rewards are ordinary income when received, even though no Form 1099-DA reports them. Gross income is \$52,000 + \$1,800 + \$250 = \$54,050. The gift is excluded, so it does not appear on the return at all.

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

<MultipleChoice>

Which of the following deductions reduces taxable income but not AGI on a 2026 Form 1040?

- The deduction for half of self-employment tax
  > Half of self-employment tax is an adjustment on Schedule 1, so it is subtracted in reaching AGI.
- [o] The deduction for qualified overtime compensation
  > The overtime deduction is claimed on Schedule 1-A and subtracted after AGI, on line 13a, so it lowers taxable income without changing AGI.
- The deduction for HSA contributions the taxpayer made
  > HSA contributions the taxpayer makes are an adjustment on Schedule 1, figured on Form 8889, so they reduce AGI.
- The deduction for self-employed health insurance
  > Self-employed health insurance is an adjustment on Schedule 1, so it reduces AGI.

Form 1040 subtracts the Schedule 1 adjustments to reach AGI, and then the deductions on lines 12e through 13b to reach taxable income. The four OBBBA deductions on Schedule 1-A (qualified tips, qualified overtime, car loan interest, and the senior deduction) are in the second group, like the QBI deduction. A reviewer who finds one of them entered as a Schedule 1 adjustment should move it, because otherwise AGI, which drives the medical floor, the SALT phase-down, and the other AGI-based limits, is understated.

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

<MultipleChoice>

Olga, who is 70 and files single, has \$20,000 of taxable pension income, \$2,000 of taxable interest, and \$16,000 of Social Security benefits for 2026, and no adjustments to income. A Form 1099-INT also reports \$5,000 of municipal bond interest in box 8, which the draft return left off line 2a. The draft reports \$2,500 of taxable Social Security benefits. After the reviewer enters the municipal bond interest, what is the taxable amount of Olga's Social Security benefits?

- \$2,500
  > This is the draft's figure, computed without the municipal bond interest. Tax-exempt interest is excluded from gross income but counts in provisional income.
- \$5,000
  > This applies the formula for provisional income between the base amounts (50% of the excess over \$25,000). Olga's provisional income is above \$34,000, so the 85% formula applies.
- [o] \$5,350
  > Provisional income is \$35,000, so the taxable amount is the lesser of 85% of the benefits (\$13,600) or 85% × \$1,000 plus \$4,500.
- \$13,600
  > This is 85% of the benefits, the most that can ever be taxable. The taxable amount is the lesser of that cap or the amount the formula gives.

Provisional income is AGI before the benefits (\$22,000), plus tax-exempt interest (\$5,000), plus half of the benefits (\$8,000), or \$35,000, above the \$34,000 second base amount for a single filer. The taxable amount is the lesser of 85% × \$16,000 = \$13,600 or 85% × (\$35,000 - \$34,000) plus the smaller of \$8,000 or \$4,500, which is \$850 + \$4,500 = \$5,350. Entering \$5,000 of interest that is itself tax-exempt raises gross income by \$2,850 through the benefits, which is why a reviewer checks line 2a even though it is outside total income.

</MultipleChoice>

### Nondeductible IRA Contributions and Form 8606 {/* #nondeductible-ira-contributions-and-form-8606 */}

A taxpayer who makes nondeductible contributions to a traditional IRA has **basis**, tracked from year to year on Form 8606. Basis does not come out first. Every distribution from a traditional IRA is partly a tax-free return of basis and partly taxable, in the ratio of total basis to the combined value of **all** of the taxpayer's traditional, SEP, and SIMPLE IRAs, wherever they are held:

$$
\text{Nontaxable part} = \text{Distribution} \times \frac{\text{Total basis}}{\text{Year-end value of all IRAs} + \text{Distributions during the year}}
$$

The year's distributions (and any conversions to a Roth IRA) are added back because they left the accounts before year-end. Two review errors are common: copying a box 2a amount that the payer left undetermined or showed as the whole distribution, and computing the ratio with only the account that paid the distribution. Roth IRAs follow a different rule: contributions come out first, tax free.

<MultipleChoice>

Tess, age 62, has \$15,000 of basis from nondeductible contributions to her traditional IRA at Kodiak Bank. In 2026 she withdraws \$20,000 from that IRA. At December 31, 2026, the Kodiak Bank IRA is worth \$30,000, and a rollover IRA she holds at Sun Bear Securities, funded entirely with pretax 401(k) money, is worth \$100,000. She made no other distributions or conversions. The draft return reports the full \$20,000 as taxable. What is the taxable amount of Tess's distribution?

- \$5,000
  > This recovers all of the basis first. That ordering applies to Roth IRAs; a traditional IRA distribution carries basis only in proportion to the value of all of the taxpayer's IRAs.
- \$14,000
  > This uses only the Kodiak Bank IRA in the ratio (\$15,000 ÷ \$50,000). All of Tess's traditional IRAs, including the rollover IRA, are treated as one account.
- \$17,692
  > This divides the basis by the year-end value alone (\$15,000 ÷ \$130,000). The \$20,000 distributed during the year is added back to the denominator.
- [o] \$18,000
  > The nontaxable part is \$20,000 × \$15,000 ÷ \$150,000 = \$2,000, so \$18,000 of the distribution is taxable.

All of Tess's traditional IRAs are combined: \$30,000 + \$100,000 at year-end, plus the \$20,000 distributed, is \$150,000. Her \$15,000 of basis is 10% of that, so 10% of the distribution, \$2,000, is a tax-free return of basis, and \$18,000 is taxable. She is over 59½, so no additional tax applies, and Form 8606 carries her remaining \$13,000 of basis to 2027.

</MultipleChoice>

<MultipleChoice>

Rae, age 45, opened a Roth IRA in 2015 and has made \$20,000 of regular contributions to it. She has made no conversions and taken no earlier distributions. In 2026, when the account is worth \$32,000, she withdraws \$26,000 to buy a boat. She is not disabled. The draft return reports the whole \$26,000 as taxable. What is the taxable amount of Rae's distribution?

- [o] \$6,000
  > Roth IRA contributions come out first, tax free. The first \$20,000 is a return of Rae's contributions, and only the other \$6,000, from earnings, is taxable.
- \$9,750
  > This applies the pro rata rule for traditional IRAs, taxing 37.5% of the withdrawal. A Roth IRA distribution recovers all contributions first.
- \$12,000
  > This takes all of the account's earnings out first. For a Roth IRA, contributions come out first, and earnings only after them.
- \$26,000
  > This is the draft's figure. A Roth IRA distribution that is not qualified is taxable only to the extent it exceeds the owner's contributions.

Rae is under 59½ and not disabled, so the distribution is not qualified, and the ordering rules matter. Unlike a traditional IRA, a Roth IRA returns contributions first: the first \$20,000 is tax free, and the remaining \$6,000 comes from earnings and is taxable. Because she is under 59½, the \$6,000 also bears the 10% additional tax of \$600. Form 8606 shows the computation.

</MultipleChoice>

### Wages on Form W-2 {/* #wages-on-form-w-2 */}

Line 1a takes box 1 of each Form W-2, and box 1 is already net of the pay that is excluded from income tax: elective deferrals to a 401(k) or 403(b) plan (box 12, code D or E), employer HSA contributions (code W), and pretax health premiums. Boxes 3 and 5, Social Security and Medicare wages, are often higher, because elective deferrals are still subject to payroll taxes. The other box 12 codes need the same care. Code C, the taxable cost of group-term life coverage over \$50,000, is already included in box 1. Code DD, the cost of employer-sponsored health coverage, is reported for information only and is never taxable. A draft that uses box 5, or adds box 12 amounts to box 1, overstates wages.

<MultipleChoice>

Quinn's 2026 Form W-2 from Bear Co. shows the following:

| Box | Amount |
|---|---:|
| Box 1, wages, tips, other compensation | \$84,000 |
| Box 3, Social Security wages | 100,000 |
| Box 5, Medicare wages and tips | 100,000 |
| Box 12, code C, cost of group-term life insurance over \$50,000 | 300 |
| Box 12, code D, elective deferrals to a 401(k) plan | 16,000 |
| Box 12, code DD, cost of employer-sponsored health coverage | 9,000 |

The draft return reports \$100,300 of wages on line 1a. What amount should Quinn report on line 1a?

- [o] \$84,000
  > Line 1a is box 1. The 401(k) deferrals are already excluded from it, and the group-term life insurance cost is already included.
- \$84,300
  > This adds the code C amount to box 1. The taxable cost of group-term life coverage over \$50,000 is already part of box 1.
- \$93,000
  > This adds the code DD amount. The cost of employer-sponsored health coverage is reported for information only and is not income.
- \$100,000
  > This uses Medicare wages from box 5, which include the \$16,000 of 401(k) deferrals. Elective deferrals are excluded from income tax wages but not from payroll taxes.

Box 1 shows the wages subject to income tax, and it already reflects the exclusions and inclusions the employer handles: the \$16,000 of 401(k) deferrals is out, and the \$300 of group-term life coverage is in. The draft's \$100,300 is box 5 plus code C, which taxes the deferrals and counts the life insurance twice. Line 1a should be \$84,000, a \$16,300 decrease.

</MultipleChoice>

### Dividends on Form 1099-DIV {/* #dividends-on-form-1099-div */}

Each box of Form 1099-DIV has its own place. Box 1a, total ordinary dividends, goes on line 3b, and box 1b, the qualified part of box 1a, on line 3a; box 1b is part of box 1a, never an addition to it. Box 2a, capital gain distributions from a mutual fund, is long-term capital gain. Box 3, nondividend distributions, is a return of capital: it is not income, but it reduces the basis of the shares, and any amount beyond basis is capital gain. Box 5, section 199A dividends from real estate investment trusts, is part of box 1a and qualifies for the QBI deduction. Box 12, exempt-interest dividends from a municipal bond fund, goes on line 2a with other tax-exempt interest.

<MultipleChoice>

Pia's 2026 Form 1099-DIV from Sun Bear Securities shows the following:

| Box | Amount |
|---|---:|
| 1a, total ordinary dividends | \$5,000 |
| 1b, qualified dividends | 3,500 |
| 2a, total capital gain distributions | 1,200 |
| 3, nondividend distributions | 800 |
| 12, exempt-interest dividends | 600 |

Pia's basis in the shares is more than \$10,000. The draft return reports \$8,500 of ordinary dividends on line 3b. What total amount from this form should be included in Pia's gross income?

- [o] \$6,200
  > Gross income includes the \$5,000 of ordinary dividends in box 1a, which already contains the \$3,500 of qualified dividends, and the \$1,200 of capital gain distributions.
- \$6,800
  > This adds the exempt-interest dividends. They are tax-exempt interest passed through by a municipal bond fund, reported on line 2a but excluded from gross income.
- \$7,000
  > This adds the nondividend distribution. It is a return of capital that reduces Pia's basis, and it is not income while her basis exceeds it.
- \$9,700
  > This adds box 1b to box 1a, as the draft did. Qualified dividends are part of total ordinary dividends, so adding them counts \$3,500 twice.

Box 1a, \$5,000, goes on line 3b, with the \$3,500 from box 1b on line 3a to show how much of it is taxed at capital gain rates. Box 2a adds \$1,200 of long-term capital gain. The \$800 in box 3 reduces Pia's basis instead of being taxed, and the \$600 in box 12 is reported on line 2a but excluded. Gross income from the form is \$5,000 + \$1,200 = \$6,200.

</MultipleChoice>

<MultipleChoice>

Ned's 2026 Form 1099-DIV from Sun Bear Securities reports \$2,000 of total ordinary dividends in box 1a, of which \$1,500 is qualified dividends in box 1b, and a \$3,000 nondividend distribution in box 3. Before the distribution, Ned's basis in the shares, which he has held for six years, was \$1,800. The draft return reports \$5,000 of ordinary dividends. What total amount from this form should be included in Ned's gross income?

- \$2,000
  > This treats the whole nondividend distribution as a return of capital. It reduces basis only to zero, and the \$1,200 beyond Ned's basis is capital gain.
- [o] \$3,200
  > Ned includes the \$2,000 of ordinary dividends and the \$1,200 of the nondividend distribution that exceeds his \$1,800 basis.
- \$4,700
  > This adds box 1b to box 1a. Qualified dividends are part of total ordinary dividends, so adding them counts \$1,500 twice.
- \$5,000
  > This is the draft's figure, which taxes the nondividend distribution as a dividend. It is a return of capital up to Ned's basis.

Box 1a, \$2,000, goes on line 3b, with the \$1,500 from box 1b on line 3a. The \$3,000 in box 3 is a return of capital: the first \$1,800 reduces Ned's basis to zero, and the other \$1,200 is long-term capital gain, because he has held the shares for more than a year. Gross income from the form is \$2,000 + \$1,200 = \$3,200, and Ned's basis in the shares is now zero.

</MultipleChoice>

### Sales Reported on Form 1099-B {/* #sales-reported-on-form-1099-b */}

Form 1099-B reports the proceeds of each sale and, for a covered security (generally stock acquired in 2011 or later), the basis as well. Basis is where reviews find errors. For a noncovered security the broker may leave the basis blank, and a draft that treats the blank as zero taxes the whole proceeds. A broker also may not know the basis rules that apply to the taxpayer: inherited shares take their fair market value at the date of death and are always long-term, and gifted shares generally take the donor's basis and holding period. The taxpayer reports each sale on Form 8949 with the correct basis and, when the broker reported a wrong basis to the IRS, an adjustment (code B) that explains the difference.

<MultipleChoice>

Lena inherited 500 shares of Polar Co. stock from her uncle, who died on March 3, 2026, when the shares were worth \$40,000. Her uncle had bought them in 2009 for \$12,000. Lena sold all of the shares on August 20, 2026, for \$43,000. The broker's Form 1099-B reports the \$43,000 of proceeds, marks the shares as a noncovered security, and leaves the basis blank. The draft return reports a \$43,000 short-term capital gain. What gain should Lena report, and what is its holding period, respectively?

- [o] \$3,000; long-term
  > Inherited shares take a basis equal to their \$40,000 value at death, and inherited property is long-term whatever the actual holding period.
- \$3,000; short-term
  > This uses the right basis but measures Lena's holding period from her uncle's death. Property acquired from a decedent is treated as held more than one year.
- \$31,000; long-term
  > This uses the uncle's \$12,000 cost. Inherited property takes a basis equal to its fair market value at the date of death, not the decedent's basis.
- \$43,000; short-term
  > This is the draft's figure, which treats the blank basis as zero. A noncovered security still has a basis, and the taxpayer must supply it.

Lena's basis is the \$40,000 fair market value at her uncle's death, so her gain is \$43,000 - \$40,000 = \$3,000. The gain is long-term automatically, even though she held the shares for less than six months. Because the broker did not report a basis, Lena reports the sale on Form 8949 as a long-term sale with basis not reported to the IRS (box E), entering the \$40,000 basis herself. The correction cuts the draft's gain by \$40,000 and changes its character.

</MultipleChoice>

<MultipleChoice>

In June 2026, Bea's mother gave her 400 shares of Grizzly Inc. stock that the mother had bought in 2009 for \$10,000. The shares were worth \$14,000 on the date of the gift, and no gift tax was paid. Bea sold them in August 2026 for \$16,000. The broker's Form 1099-B reports the \$16,000 of proceeds, marks the shares as a noncovered security, and leaves the basis blank, and the draft return reports a \$16,000 short-term gain. What gain should Bea report, and what is its holding period, respectively?

- \$2,000; long-term
  > This uses the \$14,000 value at the date of the gift as basis, which is the rule for inherited property. A gift recipient generally takes the donor's basis.
- \$6,000; short-term
  > This uses the right basis but measures the holding period from the gift. When Bea takes her mother's basis, her mother's holding period tacks on.
- [o] \$6,000; long-term
  > Bea takes her mother's \$10,000 basis and her mother's holding period, which began in 2009.
- \$16,000; short-term
  > This is the draft's figure, which treats the blank basis as zero. A noncovered security still has a basis, and the taxpayer must supply it.

Gifted shares generally take the donor's basis and holding period. The shares were worth more than the mother's basis at the date of the gift, so no special loss rule applies: Bea's basis is \$10,000, her gain is \$16,000 - \$10,000 = \$6,000, and it is long-term because the holding period runs from 2009. She reports the sale on Form 8949 as a long-term sale with basis not reported to the IRS, entering the \$10,000 basis herself. The correction cuts the draft's gain by \$10,000 and changes its character.

</MultipleChoice>

### Nonemployee Compensation on Form 1099-NEC {/* #nonemployee-compensation-on-form-1099-nec */}

Form 1099-NEC reports fees paid to someone who is not an employee. When the work is a trade or business, carried on regularly for profit, the fees belong on Schedule C with the expenses of earning them, and the net profit is subject to self-employment tax on Schedule SE, half of which is then an adjustment to income. Schedule 1, line 8z is for income that has no line of its own and does not come from a business. A draft that enters business fees there skips the expenses, the self-employment tax, and the deduction for half of it, so the correction usually lowers AGI while it raises the total tax.

<MultipleChoice>

Sky, who files single, earns \$50,000 of wages and receives a 2026 Form 1099-NEC reporting \$30,000 of fees for consulting work she does regularly as a side business. She has \$4,000 of ordinary and necessary expenses for the business. The draft return reports the \$30,000 on Schedule 1, line 8z, as other income, with no Schedule C or Schedule SE. By what amount does Sky's AGI decrease when the reviewer corrects the return?

- \$0
  > This assumes moving the fees to another line leaves AGI unchanged. On Schedule C, the expenses become deductible, and half of the new self-employment tax is an adjustment to income.
- \$1,837
  > This counts only the deduction for half of self-employment tax. The \$4,000 of business expenses also reduces AGI once the fees are reported on Schedule C.
- \$4,000
  > This deducts the business expenses but leaves out the adjustment for half of the \$3,674 of self-employment tax.
- [o] \$5,837
  > Net profit is \$26,000, \$4,000 less than the \$30,000 the draft reported, and half of the \$3,674 of self-employment tax adds a \$1,837 adjustment.

The fees are business income, so they move to Schedule C, where the \$4,000 of expenses reduces them to \$26,000 of net profit. Self-employment tax is \$26,000 × 92.35% × 15.3% = \$3,674 (her \$50,000 of wages leave plenty of the Social Security wage base), and half of it, \$1,837, is an adjustment on Schedule 1. AGI falls by \$4,000 + \$1,837 = \$5,837. The business may also bring a QBI deduction below AGI, but with \$3,674 of self-employment tax now due, Sky's total tax still rises.

</MultipleChoice>

<MultipleChoice>

Tia teaches high school full time. In 2026, a local business paid her \$1,500 to judge a single art contest and issued her a Form 1099-NEC. She has never done this kind of work before and does not plan to again. The draft return reports the \$1,500 on Schedule C, with self-employment tax on Schedule SE. Where should the fee be reported?

- On Schedule C, with self-employment tax
  > This is the draft's treatment. Schedule C is for a trade or business carried on regularly for profit, and a single paid task is not one.
- On Schedule 1, line 8j, as hobby income
  > Line 8j is for an activity not engaged in for profit. Tia judged the contest to be paid, so this is not a hobby.
- On Form 1040, line 1a, as wages
  > Tia is not the business's employee, and no Form W-2 was issued. Line 1a is for wages.
- [o] On Schedule 1, line 8z, as other income
  > The fee is taxable, but it does not come from a business and has no line of its own, so it belongs on line 8z, with no self-employment tax.

Form 1099-NEC tells the reviewer that the fee was paid to someone who is not an employee, not that it is business income. Fees belong on Schedule C only when the work is a trade or business, carried on regularly for profit. A one-time task is not, so the \$1,500 is other income on Schedule 1, line 8z. Removing Schedule C and Schedule SE also removes the self-employment tax and the adjustment for half of it.

</MultipleChoice>

### Unemployment and Tax Refunds on Form 1099-G {/* #unemployment-and-tax-refunds-on-form-1099-g */}

Form 1099-G reports payments from a government. Box 1, unemployment compensation, is fully taxable on Schedule 1. Box 2, a refund of state or local income tax, is taxable only under the tax benefit rule (see [Gross Income](./gross-income.md#the-tax-benefit-rule)): not at all if the taxpayer took the standard deduction in the year the tax was paid, and only to the extent the earlier deduction reduced tax if he or she itemized. Box 4, federal income tax withheld, is a payment credited against the tax; the amount in box 1 already includes it. So before entering box 2, the reviewer needs last year's return.

<MultipleChoice>

Hal's 2026 Form 1099-G reports \$6,000 of unemployment compensation in box 1, a \$900 refund of 2025 state income tax in box 2, and \$600 of federal income tax withheld in box 4. Hal took the standard deduction on his 2025 return. The draft return includes \$7,500 of income from this form. What amount from this form should be included in Hal's 2026 gross income?

- [o] \$6,000
  > Only the unemployment compensation is income. The refund is excluded under the tax benefit rule, and the tax withheld is part of the box 1 amount.
- \$6,600
  > This adds the tax withheld in box 4. It was withheld from the \$6,000 paid, so it is not extra income; Hal claims it as a payment against his tax.
- \$6,900
  > This includes the state tax refund. Hal took the standard deduction for 2025, so the state tax never reduced his federal tax, and its refund is not income.
- \$7,500
  > This is the draft's figure, which treats every amount on the form as income. Only box 1 is income here.

Unemployment compensation is fully taxable, so the \$6,000 in box 1 is income. A state income tax refund is income only to the extent the tax deducted in the earlier year reduced federal tax, and Hal took the standard deduction for 2025, so none of the \$900 is taxable. The \$600 in box 4 was withheld from the \$6,000 and goes on the return as a payment. Gross income from the form is \$6,000, and the draft overstates it by \$1,500.

</MultipleChoice>

<MultipleChoice>

Ivy's 2026 Form 1099-G reports \$4,000 of unemployment compensation in box 1 and a \$1,800 refund of 2025 state income tax in box 2. On her 2025 return, Ivy, who files single, itemized deductions of \$17,000, including \$9,000 of state and local taxes, when her standard deduction would have been \$15,750. The draft return includes \$5,800 from this form. What amount from this form should be included in Ivy's 2026 gross income?

- \$4,000
  > This excludes the whole refund, as if Ivy had taken the standard deduction. She itemized, and her deduction gave her a \$1,250 benefit over the standard deduction.
- \$4,550
  > This includes the \$550 of the refund that gave Ivy no tax benefit (\$1,800 - \$1,250). That is the excluded part; the \$1,250 that did reduce her tax is the included part.
- [o] \$5,250
  > Ivy includes the \$4,000 of unemployment compensation and \$1,250 of the refund, the lesser of the refund or the excess of her 2025 itemized deductions over her standard deduction.
- \$5,800
  > This is the draft's figure, which includes the whole refund. Only the part of the refund that reversed a deduction that reduced her tax is income.

Unemployment compensation is fully taxable, so the \$4,000 in box 1 is income. Under the tax benefit rule, the \$1,800 refund is income only to the extent the 2025 deduction reduced tax: the lesser of the refund or the \$17,000 - \$15,750 = \$1,250 by which her itemized deductions exceeded the standard deduction. Her \$9,000 of taxes was far below the SALT cap, so the cap does not matter. Gross income from the form is \$4,000 + \$1,250 = \$5,250.

</MultipleChoice>

### HSA Distributions on Form 1099-SA {/* #hsa-distributions-on-form-1099-sa */}

Form 1099-SA reports the total distributed from an HSA, without saying what it paid for. On Form 8889, the taxpayer excludes the part used for qualified medical expenses of the account holder, his or her spouse, or dependents. The rest is included in gross income on Schedule 1, and it also bears a **20% additional tax** unless the account holder is 65 or older, disabled, or has died. The reviewer's job is to match the receipts to the distribution.

<MultipleChoice>

Rosa, age 50, receives a 2026 Form 1099-SA reporting \$5,000 of distributions from her HSA. She used \$3,200 of it to pay medical bills for herself and her son, who is her dependent, and \$1,800 for a family vacation. She is not disabled. The draft return reports nothing from the form. What amount should Rosa include in gross income, and what is her additional tax on the distribution, respectively?

- \$0; \$0
  > This is the draft's treatment. HSA distributions are excluded only to the extent they pay qualified medical expenses, and the \$1,800 spent on the vacation did not.
- \$1,800; \$0
  > This includes the right amount but misses the additional tax. A nonmedical HSA distribution before age 65 bears a 20% additional tax unless the account holder is disabled or has died.
- \$1,800; \$180
  > This applies the 10% rate for early distributions from an IRA. The additional tax on a nonmedical HSA distribution is 20%.
- [o] \$1,800; \$360
  > The \$3,200 spent on medical care for Rosa and her dependent son is excluded. The \$1,800 is income and, because Rosa is under 65 and not disabled, bears a 20% additional tax.

Form 8889 sorts the \$5,000: \$3,200 paid qualified medical expenses of Rosa and her dependent and is excluded, and \$1,800 is included in gross income. Because Rosa is 50 and not disabled, the \$1,800 also bears the 20% additional tax, \$360, reported on Schedule 2. Once she turns 65, a nonmedical distribution is still taxed as income, but without the additional tax.

</MultipleChoice>

<MultipleChoice>

Ted, age 67, receives a 2026 Form 1099-SA reporting \$6,000 of distributions from his HSA. He used \$2,500 to pay his wife's dental bills and \$3,500 to replace the roof on their home. He is not disabled. The draft return reports nothing from the form. What amount should Ted include in gross income, and what is his additional tax on the distribution, respectively?

- \$0; \$0
  > This is the draft's treatment, as if every HSA distribution after 65 were tax free. At 65 the additional tax ends, but a nonmedical distribution is still income.
- [o] \$3,500; \$0
  > The \$2,500 for his wife's dental care is excluded. The \$3,500 spent on the roof is income, but Ted is over 65, so it bears no additional tax.
- \$3,500; \$700
  > This applies the 20% additional tax. It does not apply once the account holder is 65 or older.
- \$6,000; \$0
  > This treats the wife's dental bills as nonqualified. HSA distributions are excluded when they pay the medical expenses of the account holder's spouse.

Form 8889 sorts the \$6,000: the \$2,500 that paid qualified medical expenses of Ted's spouse is excluded, and the \$3,500 used for the roof is included in gross income on Schedule 1. Because Ted is 65 or older, the nonmedical part does not bear the 20% additional tax, so the correction adds \$3,500 of income and no additional tax.

</MultipleChoice>

### Gambling Winnings on Form W-2G {/* #gambling-winnings-on-form-w-2g */}

Form W-2G reports gambling winnings above set thresholds, but all gambling winnings are income whether or not a form was issued. Winnings go on Schedule 1 in full. Losses are never netted against them there: they are an itemized deduction on Schedule A, limited to the year's winnings, and starting in 2026 only 90% of losses count (see [Adjustments and Deductions](./adjustments-and-deductions.md#gambling-losses)). A taxpayer who takes the standard deduction gets no deduction for gambling losses at all. A draft that nets losses against winnings understates AGI and can give a taxpayer who does not itemize a deduction the law does not allow.

<MultipleChoice>

Abe and Lin file jointly for 2026. A Form W-2G reports \$12,000 of slot machine winnings, and their records show \$10,000 of gambling losses for the year. Their other itemized deductions total \$18,000, and the 2026 standard deduction for a joint return is \$32,200. The draft return reports \$2,000 of net gambling income on Schedule 1 and takes the standard deduction. What amount of gambling winnings should be included in gross income, and what deduction for gambling losses should the return claim, respectively?

- \$2,000; \$0
  > This is the draft's treatment, which nets the losses against the winnings. Winnings are included in full, and losses can be deducted only on Schedule A.
- [o] \$12,000; \$0
  > All \$12,000 of winnings is income. Itemizing would give only \$18,000 + \$9,000 = \$27,000, less than the \$32,200 standard deduction, so the losses produce no deduction.
- \$12,000; \$9,000
  > This allows 90% of the losses without comparing itemized deductions with the standard deduction. The couple is better off with the \$32,200 standard deduction, which leaves no deduction for the losses.
- \$12,000; \$10,000
  > This deducts all of the losses, the rule before 2026. Even then, itemized deductions of \$28,000 would fall short of the \$32,200 standard deduction.

Gambling winnings are gross income in full, so Schedule 1 should show \$12,000. Losses are deductible only as an itemized deduction, at 90% starting in 2026 and limited to winnings: 90% × \$10,000 = \$9,000. Even with them, itemized deductions would be \$27,000, below the \$32,200 standard deduction, so the couple takes the standard deduction and gets no benefit from the losses. Correcting the draft raises AGI and taxable income by \$10,000.

</MultipleChoice>

<MultipleChoice>

Cora, who files single, itemizes deductions for 2026. A Form W-2G reports \$8,000 of lottery winnings, and her records show \$12,000 of gambling losses for the year. Her other itemized deductions total \$30,000, and the 2026 standard deduction for a single filer is \$16,100. The draft return deducts \$12,000 of gambling losses on Schedule A. What deduction for gambling losses should the return claim?

- \$7,200
  > This applies the 90% to the winnings. The 90% applies to the losses, and the result is then limited to the winnings.
- [o] \$8,000
  > Ninety percent of the losses is \$10,800, but the deduction cannot exceed the \$8,000 of winnings.
- \$10,800
  > This takes 90% of the losses but skips the limit. Gambling losses are deductible only up to the year's winnings.
- \$12,000
  > This is the draft's figure, which deducts every dollar of losses. Starting in 2026 only 90% of losses count, and the deduction cannot exceed winnings.

Gambling losses are an itemized deduction, and starting in 2026 only 90% of them count: 90% × \$12,000 = \$10,800. The deduction is then limited to the year's winnings, \$8,000, and the excess cannot be carried to another year. With \$30,000 of other itemized deductions, Cora still itemizes, so the correction lowers her deduction by \$4,000 and raises taxable income by the same amount.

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

<MultipleChoice>

In 2026, Lia and Max file jointly. Max is an active participant in his employer's 401(k) plan, and Lia is not covered by any employer plan. Lia contributes \$7,500 to a traditional IRA, and the couple's modified AGI for the IRA deduction is \$245,000. For 2026, the deduction phases out between MAGI of \$242,000 and \$252,000 for a contributor who is not an active participant but whose spouse is, and between \$129,000 and \$149,000 for an active participant filing jointly. The draft return deducts nothing and reports the whole contribution as nondeductible on Form 8606. What is Lia's IRA deduction?

- \$0
  > This applies the active participant range, as the draft did. Lia is not an active participant herself, so her deduction phases out over the higher range for the spouse of an active participant.
- \$2,250
  > This is the amount of the reduction (\$7,500 × \$3,000 ÷ \$10,000), not the deduction that remains.
- [o] \$5,250
  > Lia's MAGI is \$3,000 into the \$10,000 phase-out range, so 30% of the \$7,500 deduction is lost and \$5,250 remains.
- \$7,500
  > This ignores Max's coverage. When one spouse is an active participant, the other spouse's deduction also phases out, though over a higher range.

Because Max is an active participant, Lia's deduction phases out between \$242,000 and \$252,000 of MAGI. At \$245,000 she is 30% of the way through the range, so her deduction is \$7,500 × (\$252,000 - \$245,000) ÷ \$10,000 = \$5,250, an adjustment on Schedule 1. The other \$2,250 stays a nondeductible contribution on Form 8606, which gives her basis. The correction lowers AGI by \$5,250, so the reviewer then rechecks every deduction that depends on AGI.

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

<MultipleChoice>

Mara owns 30% of Grizzly Inc., an S corporation, and works full time in its business. Her stock basis at January 1, 2026, is \$12,000. She has lent Grizzly \$8,000 under a written note, and she has personally guaranteed Grizzly's \$100,000 loan from Kodiak Bank. For 2026, her Schedule K-1 reports an ordinary business loss of \$60,000 and no other items. The draft return deducts the whole \$60,000 on Schedule E. What amount of the loss may Mara deduct for 2026?

- \$12,000
  > This counts only stock basis. A shareholder's own loan to the S corporation gives her debt basis, which absorbs losses once stock basis is used up.
- [o] \$20,000
  > Mara's basis is her \$12,000 of stock basis plus \$8,000 of debt basis from her own loan. Her guarantee of the bank loan adds nothing.
- \$50,000
  > This adds 30% of the bank loan, as a partner would add a share of partnership liabilities. An S corporation shareholder gets debt basis only from loans she makes directly, even if she guarantees others.
- \$60,000
  > This is the draft's figure. The loss is limited to Mara's stock and debt basis, and the excess is suspended.

The first hurdle is basis: \$12,000 of stock basis plus \$8,000 of debt basis from Mara's direct loan, or \$20,000. Guaranteeing the corporation's bank loan does not create basis, because Mara has made no economic outlay unless she actually pays on the guarantee. She deducts \$20,000, which reduces her stock basis and then her debt basis to zero, and the other \$40,000 is suspended until she has basis again. She materially participates, so the loss is nonpassive, and the \$20,000 she invested and lent is at risk. The reviewer attaches Form 7203 and reports \$20,000 on Schedule E.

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

<MultipleChoice>

Ray and Jun file a joint 2026 return with AGI of \$150,000. The draft Schedule A deducts \$39,000: \$14,000 of unreimbursed medical expenses, entered without the AGI floor, \$15,000 of state and local taxes, and \$10,000 of home mortgage interest. The 2026 standard deduction for a joint return is \$32,200. By what amount does the reviewer's correction increase the couple's taxable income?

- \$0
  > This leaves the draft as it is. Medical expenses are deductible only to the extent they exceed 7.5% of AGI, here \$11,250.
- \$4,450
  > This is the amount by which the standard deduction exceeds the corrected itemized deductions (\$32,200 - \$27,750). The increase is measured from the draft's \$39,000 deduction.
- [o] \$6,800
  > Corrected itemized deductions are \$27,750, less than the \$32,200 standard deduction, so the couple's deduction falls from \$39,000 to \$32,200.
- \$11,250
  > This applies the floor but keeps itemizing. Corrected itemized deductions of \$27,750 are below the standard deduction, so the couple takes the \$32,200 standard deduction instead.

The medical floor is 7.5% × \$150,000 = \$11,250, so only \$14,000 - \$11,250 = \$2,750 of medical expenses is deductible, and corrected itemized deductions are \$2,750 + \$15,000 + \$10,000 = \$27,750. That is less than the \$32,200 standard deduction, so the couple stops itemizing. Their deduction falls from \$39,000 to \$32,200, and taxable income rises by \$6,800. After any change to Schedule A, compare the new total with the standard deduction before computing the effect.

</MultipleChoice>

## Summary {/* #summary */}

Reviewing Form 1040 means tracing every line to its source: each information return to the line it feeds, each excluded item off the return, each adjustment counted once. AGI comes first, because the floors, caps, and phase-outs below it all depend on it. For losses, apply each limit in order and treat the carryforwards (capital losses by character, suspended pass-through losses, and replacement basis) as part of the answer.
