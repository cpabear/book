---
uid: tcp-reviewing-basis-schedules
---

# Review Exercise: Basis Schedules

A basis schedule is the running record that decides how much of an owner's share of a pass-through loss is deductible, whether a distribution is taxable, and what a loan repayment produces. Software builds most of it from the Schedule K-1, but a contribution of mortgaged property, a loan, a guarantee, and last year's carryforwards come from other documents, and staff often key them by hand. That is where the errors are. The TCP blueprint asks you to find them in three representative tasks, all at the Analysis skill level:

- "Review a shareholder's stock and debt basis schedules in an S corporation for tax purposes and supporting documentation, including any source data used to create the schedule, to determine the accuracy of transactions reflected."
- "Review a partner's basis schedule in a partnership for tax purposes and supporting documentation, including any source data used to create the schedule, to determine the accuracy of transactions reflected."
- "Review an individual's basis schedules and supporting documentation for a pass-through entity, including any source data used to create the schedules, to confirm the correct allocation of a loss between the amounts suspended for at-risk limitations, suspended for passive activity rules, and allowed for tax purposes."

This chapter starts with how to work a review and a short reference of the rules a reviewer checks. Then come three exercises for tax year 2026: an S corporation shareholder's stock and debt basis, a general partner's outside basis, and an individual's losses run through all four loss limits. Each gives the source data, a staff member's draft, the exceptions the software raised, and a worked solution. A checklist, exam tips, and a summary close the chapter. The rules are taught in [S Corporations](./s-corporations.md), [Partnerships](./partnerships.md), and [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md); this chapter applies them. For the entity-level review of Forms 1120-S and 1065, see REG's [Review Exercise: Forms 1120-S and 1065](../../reg/taxation-of-entities/reviewing-forms-1120-s-and-1065.md).

---

## How to Review a Basis Schedule {/* #how-to-review-a-basis-schedule */}

A basis schedule is a roll-forward: a beginning balance, increases, decreases, and an ending balance. Errors come from three places: a line that does not match its source document, lines applied in the wrong order, and beginning balances or carryforwards that do not match last year's schedule. Work every schedule the same way:

1. **Tie every line to a source document.** The K-1 supports income, loss, deductions, tax-exempt income, nondeductible expenses, and distributions. Everything else needs its own document: the deed and assumption agreement for contributed property, the note or loan agreement for a loan, the guarantee, the partnership agreement for profit shares and debt sharing, and the statement attached to the K-1 for property distributed.
2. **Rebuild the order.** Basis never goes below zero, so the order of the adjustments decides what is taxable and what is deductible. Recompute the schedule in the order the regulations require and compare.
3. **Check the carryforwards.** Beginning stock basis, debt basis, outside basis, and the amount at risk should equal last year's ending balances, and each suspended loss should be carried under the limit that suspended it.
4. **Trace each correction to the return.** A basis error almost always changes something reported: a gain on Form 8949, a loss on Schedule E, a carryforward. Note the form and the amount.

Two shortcuts never substitute for this work. Item L of a partner's K-1 is a tax-basis capital account, which leaves out the partner's share of liabilities, so it is a cross-check, not a basis figure. And a schedule forced to agree with something by plugging a line is still wrong.

---

## Reference: The Rules a Reviewer Checks {/* #reference-the-rules-a-reviewer-checks */}

### S Corporation Stock Basis {/* #s-corporation-stock-basis */}

A shareholder's stock basis rises with everything the corporation earns and falls with everything it pays out or loses. The regulations fix the order (Reg. §1.1367-1(f)), and Form 7203 follows it line by line:

| Step | Adjustment | Form 7203 |
|---|---|---|
| 1 | Increases: contributions, all income items, tax-exempt income | Lines 2 and 3 |
| 2 | Distributions that are not dividends | Line 6 |
| 3 | Nondeductible expenses that are not capital expenditures | Line 8a |
| 4 | Losses and deductions | Line 11 |

A nondividend distribution in excess of stock basis is capital gain. Losses and deductions in excess of stock basis go to debt basis, and when the two together cannot absorb them all, the allowed amount is spread pro rata over the loss and deduction items and the rest carries forward with its character (Form 7203, Part III). A shareholder can elect to take losses before nondeductible expenses (Reg. §1.1367-1(g)); nondeductible expenses that then exceed stock and debt basis carry over, the election binds later years, and Form 7203 has a checkbox for it (item E).

Two property rules come up in almost every review. Property [contributed](./s-corporations.md#contributions-of-noncash-property) under §351 adds its adjusted basis minus any liabilities the corporation assumes; if the liabilities exceed the basis, the excess is §357(c) gain to the shareholder, and the new stock takes a zero basis rather than a negative one. A [distribution](./s-corporations.md#distributions-of-noncash-property) of appreciated property produces corporate gain under §311(b) that passes through first, and then the distribution reduces basis at the property's **FMV**.

<MultipleChoice>

Alex owns all of the stock of Polar Inc., an S corporation with no accumulated E&P. His stock basis at the start of 2026 is \$10,000. He has made no loans to Polar, but he has personally guaranteed a \$10,000 bank loan to it, on which he has paid nothing. Alex's 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Ordinary business loss | (\$20,000) |
| Interest income | 5,000 |
| Tax-exempt interest | 1,000 |
| Nondeductible expenses (a penalty) | 2,000 |
| Cash distributions | 8,000 |

Alex has not elected to deduct losses before nondeductible expenses. What amount of the ordinary business loss can Alex deduct for 2026 under the basis limitation?

- [o] \$6,000
  > The income items raise basis to \$16,000, the distribution reduces it to \$8,000, and the nondeductible expenses to \$6,000, which is all the loss can use.
- \$8,000
  > This leaves out the \$2,000 of nondeductible expenses. Without the election, they reduce basis after distributions and before losses.
- \$14,000
  > This takes the loss before the distribution, the order that applied before 1997. Distributions now reduce basis before losses do.
- \$16,000
  > This counts the \$10,000 guarantee as debt basis. A guarantee creates debt basis only when, and to the extent, Alex pays the bank.

Alex's stock basis is \$10,000 + \$5,000 of interest + \$1,000 of tax-exempt interest = \$16,000 before distributions. The \$8,000 distribution is tax-free and reduces basis to \$8,000, and the \$2,000 penalty reduces it to \$6,000. Only \$6,000 of the \$20,000 loss is deductible; the other \$14,000 is suspended and carried forward. Alex has no debt basis to absorb it, because guaranteeing Polar's bank loan is not an economic outlay.

</MultipleChoice>

### S Corporation Debt Basis {/* #s-corporation-debt-basis */}

Only a loan the shareholder makes directly to the corporation creates debt basis. Nondeductible expenses, losses, and deductions reduce it once stock basis is zero; distributions never do. The reduction is reversed only by a **net increase**: the amount by which the year's income items exceed all of the year's decreases, including distributions, nondeductible expenses, losses, and losses carried in from earlier years (Reg. §1.1367-2(c)). A net increase restores debt basis first, up to the loan's face amount, before it increases stock basis. If the corporation repays a loan whose basis is still reduced, part of each dollar repaid is gain, capital gain if the loan is evidenced by a written note and ordinary income if it is an open account advance (see [S Corporations](./s-corporations.md#restoring-debt-basis-and-repayments)).

> **Example:** Alex lent Polar Inc. \$40,000 on a written note. Losses in earlier years used up his stock basis and reduced his debt basis to \$10,000. In 2026 Polar earns \$50,000 of ordinary income and distributes \$20,000. The net increase is \$30,000 (\$50,000 - \$20,000), and it all goes to debt basis, restoring it to \$40,000; stock basis ends where it began, at zero (\$50,000 - \$20,000 - \$30,000). Now change the facts: Polar has no income in 2026 and repays \$20,000 of the note. Alex's \$10,000 of debt basis is one-quarter of the \$40,000 balance, so one-quarter of the repayment (\$5,000) is tax-free and **\$15,000 is capital gain**. His debt basis falls to \$5,000 on the remaining \$20,000 balance.

<MultipleChoice>

In 2024, Jordan lent Bear Co., his wholly owned S corporation, \$50,000 on a written note. Losses in earlier years reduced his stock basis to zero and his debt basis to \$20,000 at the start of 2026. For 2026, Bear Co. has \$24,000 of ordinary business income and no other items, and it distributes \$9,000 of cash to Jordan. On December 31, 2026, Bear Co. repays \$30,000 of the note's principal. What amount of gain should Jordan recognize on the repayment?

- \$0
  > This treats the repayment as tax-free because it is less than the restored debt basis of \$35,000. While debt basis is below the note's face, each dollar repaid carries a proportionate share of gain.
- \$3,600
  > This restores debt basis by the full \$24,000 of income. Only the net increase, the income less the \$9,000 distribution, restores debt basis.
- [o] \$9,000
  > The \$15,000 net increase restores debt basis to \$35,000, which is 70% of the \$50,000 face, so 30% of the \$30,000 repayment is gain.
- \$18,000
  > This uses the \$20,000 debt basis from the start of the year. A net increase in the year of a repayment restores debt basis immediately before the repayment.

The net increase for 2026 is the \$24,000 of income less the \$9,000 distribution, or \$15,000, and it restores debt basis first, from \$20,000 to \$35,000. Stock basis gets the rest of the income (\$24,000 - \$15,000 = \$9,000), so the distribution is tax-free and stock basis ends at zero. On the repayment, \$30,000 × \$35,000 / \$50,000 = \$21,000 is a tax-free recovery of basis and \$9,000 is gain, capital gain because the loan is evidenced by a written note. Jordan's debt basis in the \$20,000 still owed is \$14,000.

</MultipleChoice>

### Partner Outside Basis {/* #partner-outside-basis */}

A partner's [outside basis](./partnerships.md#what-changes-outside-basis) has the same structure, with one large addition: the partner's share of partnership liabilities, whose increases count as contributions of cash and whose decreases count as distributions of cash. Increases come first, then distributions, then nondeductible expenses and losses (Reg. §1.704-1(d)(2); Rev. Rul. 66-94). The basis worksheet in the Partner's Instructions for Schedule K-1 (Form 1065) uses this order and applies the year's adjustments at year-end, though its instructions warn that some transactions require basis to be figured on the date they occur.

Cash, including deemed cash, in excess of outside basis is gain (§731(a)). A distribution of other property never produces gain; the partner takes it at the partnership's basis or, if less, the outside basis left (§732). A **guaranteed payment** does not change basis: the partner reports it as income, the partnership deducts it in computing the income or loss the partners share, and the worksheet's list of increases leaves it out.

Beginning with 2025 returns, box 19 of the partner's K-1 codes distributions separately: code A for cash and marketable securities, code C for other property at the partnership's adjusted basis (with FMV in an attached statement), and code D for **deemed distributions of money** from a net decrease in the partner's share of liabilities, including the partner's own liabilities that the partnership assumed. Code D lets a reviewer tie the liability lines directly to the K-1.

### Partnership Liabilities (§752) {/* #partnership-liabilities-752 */}

**Recourse** debt goes to the partner who bears the economic risk of loss, which in a limited partnership is usually the general partner. **Nonrecourse** debt is shared under a three-tier rule (Reg. §1.752-3) whose last tier is usually profit shares; exam problems give you the shares. A **loan from a partner** on which no other partner is personally liable is allocated entirely to the lender (Reg. §1.752-2(c)(1)). When a partner contributes mortgaged property, the partnership's assumption of the debt is a deemed cash distribution of the whole debt, and the partner's share of it as a partnership liability is a deemed contribution; only the net relief reduces basis (see [Partnerships](./partnerships.md#partnership-liabilities-and-partner-loans)). Shares also move when the kind of debt changes: refinancing recourse debt with nonrecourse debt shifts shares among partners even though the total debt stays the same.

<MultipleChoice>

Kodiak Partners LP has two partners who share profits and losses equally: Sam, the general partner, and Pat, a limited partner. The partnership agreement shares excess nonrecourse liabilities the same way. At the start of 2026, Kodiak's only debt is a \$60,000 recourse bank loan, and Sam alone bears the economic risk of loss on it. During 2026, Kodiak refinances that loan with a \$60,000 nonrecourse loan secured by its building, borrows \$20,000 from Pat on a note on which no other partner is liable, and takes out a new \$40,000 nonrecourse mortgage. What is Sam's share of Kodiak's liabilities at December 31, 2026?

- [o] \$50,000
  > Sam has half of each nonrecourse loan (\$30,000 + \$20,000) and none of Pat's loan.
- \$60,000
  > This shares Pat's loan by the profit ratio. A loan from a partner on which no other partner is liable is allocated entirely to the lending partner.
- \$80,000
  > This leaves the refinanced \$60,000 with Sam, as if it were still recourse debt. Once it is nonrecourse, no partner bears its risk of loss, and it is shared by the profit ratio.
- \$100,000
  > This gives Sam all of the bank debt because he is the general partner. A general partner bears the risk of loss only on recourse debt; nonrecourse debt is shared by the profit ratio.

At year-end, Kodiak owes \$120,000, but only the two nonrecourse loans are shared by the profit ratio: Sam's half is \$30,000 of the refinanced loan and \$20,000 of the new mortgage, or \$50,000. Pat's loan belongs entirely to Pat, whose share is \$30,000 + \$20,000 + \$20,000 = \$70,000. Sam's share fell from \$60,000 to \$50,000 even though Kodiak's total debt doubled, so he has a \$10,000 deemed distribution of money (box 19, code D) that reduces his outside basis.

</MultipleChoice>

### The Four Loss Limits {/* #the-four-loss-limits */}

A loss passes through the limits in order, and each limit sees only what cleared the one before (see [The Order of the Limits](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md#the-order-of-the-limits)):

| Order | Limit | What counts | Form |
|---|---|---|---|
| 1 | Basis (§1366(d), §704(d)) | Stock and debt basis, or outside basis | 7203 or partner worksheet |
| 2 | At-risk (§465) | Cash, property basis, recourse debt, qualified nonrecourse financing; not other nonrecourse debt or a guarantee of an S corporation's debt | 6198 |
| 3 | Passive activity (§469) | Passive losses offset only passive income, never wages or portfolio income | 8582 |
| 4 | Excess business loss (§461(l)) | Net business loss above \$256,000 (\$512,000 joint) for 2026 | 461 |

Basis and the amount at risk fall by the loss that cleared them, even when a later limit suspends it. For §461(l), wages are not business income, the limit applies after §469, and the excess joins the next year's net operating loss carryforward. OBBBA made the limit permanent and reset the base year for its indexing; the 2027 threshold is \$264,000 (\$528,000 joint).

<MultipleChoice>

Marcus is single and owns all of the stock of Cub Entertainment, an S corporation in which he materially participates. For 2027, his Schedule K-1 shows a \$400,000 ordinary business loss, all of which clears the basis, at-risk, and passive activity limits. He also has \$100,000 of wages from Cub Entertainment and \$30,000 of net income from a consulting business he runs as a sole proprietor. The excess business loss threshold for a single taxpayer is \$256,000 for 2026 and \$264,000 for 2027. What is Marcus's excess business loss for 2027?

- \$6,000
  > This counts the wages as business income. Section 461(l) leaves out the trade or business of being an employee, so wages cannot absorb business losses.
- [o] \$106,000
  > The net business loss of \$370,000 (\$400,000 - \$30,000) exceeds the 2027 threshold of \$264,000 by \$106,000.
- \$114,000
  > This uses the 2026 threshold. The loss arises in 2027, so the 2027 threshold of \$264,000 applies.
- \$136,000
  > This ignores the consulting income. The limit applies to business deductions in excess of all business income, including income from other businesses.

The excess business loss limit applies after the basis, at-risk, and passive limits, to the loss that cleared them. Marcus's business deductions of \$400,000 exceed his business income of \$30,000 by \$370,000, and the excess over the \$264,000 threshold, \$106,000, is disallowed. He deducts the other \$294,000 in 2027, and the \$106,000 becomes part of his net operating loss carryforward to 2028. His wages are not business income for this purpose, even though they come from the same corporation.

</MultipleChoice>

---

## Exercise 1: Sun Bear Outfitters Inc. (Stock and Debt Basis) {/* #exercise-1-sun-bear-outfitters-inc-stock-and-debt-basis */}

Sun Bear Outfitters Inc. is a calendar-year S corporation that sells and rents camping gear. It has been an S corporation since it was formed, so it has no accumulated E&P. Dana owns all of its stock and works in the business full time.

### Source Data {/* #source-data */}

| Dana's 2026 Schedule K-1 (Form 1120-S) | Amount |
|---|---:|
| Box 1, ordinary business loss | (\$72,000) |
| Box 4, interest income | \$2,000 |
| Box 8a, net long-term capital gain | \$18,000 |
| Box 12, code A, cash charitable contributions | \$8,000 |
| Box 16, code A, tax-exempt interest | \$3,000 |
| Box 16, code C, nondeductible expenses | \$3,000 |
| Box 16, code D, distributions | \$55,000 |

Notes from the file:

1. Dana's 2025 Form 7203 shows ending stock basis of \$0 and ending debt basis of \$30,000. The debt is a \$50,000 loan Dana made to Sun Bear from her savings in 2024, on a written note; 2025 losses reduced its basis by \$20,000. Sun Bear repaid no principal in 2026.
2. In February 2026 Dana contributed \$40,000 of cash.
3. In April 2026 Dana contributed land she had held as an investment since 2018 (adjusted basis \$30,000, FMV \$120,000) for additional shares. Sun Bear assumed the land's \$45,000 mortgage, which dates from 2019.
4. The statement attached to the K-1 shows that the distributions were \$25,000 of cash and publicly traded stock Sun Bear had held since 2021, with an FMV of \$30,000 and a basis to Sun Bear of \$12,000. Sun Bear's \$18,000 gain on distributing the stock is the gain in box 8a.
5. The nondeductible expenses are a \$1,000 IRS penalty and the \$2,000 disallowed half of business meals.

### Draft Schedule {/* #draft-schedule */}

| Draft stock basis | Amount |
|---|---:|
| Beginning stock basis | \$0 |
| Contributions (cash \$40,000; land \$30,000) | \$70,000 |
| Income items (boxes 4, 8a, and 16A) | \$23,000 |
| Ordinary loss and charitable contributions | (\$80,000) |
| Basis before distributions | \$13,000 |
| Distributions (cash \$25,000; stock \$12,000) | (\$37,000) |
| Capital gain, distributions in excess of basis | \$24,000 |
| **Ending stock basis** | **\$0** |

| Draft debt basis | Amount |
|---|---:|
| Beginning debt basis (loan balance) | \$50,000 |
| Losses in excess of stock basis | \$0 |
| **Ending debt basis** | **\$50,000** |

On this draft, Dana deducts the whole \$72,000 ordinary loss and \$8,000 of charitable contributions, and reports a \$24,000 capital gain on the distributions plus the K-1's \$18,000 gain.

### Exceptions Raised {/* #exceptions-raised */}

| No. | Message |
|---|---|
| 1 | Form 7203, line 6 (\$37,000) does not equal Schedule K-1, box 16, code D (\$55,000). |
| 2 | Schedule K-1, box 16, code C reports nondeductible expenses (\$3,000); Form 7203, line 8a is blank. |
| 3 | Beginning debt basis (\$50,000) does not equal the prior-year Form 7203, line 31 (\$30,000). |
| 4 | Gain on distributions in excess of stock basis (\$24,000). Confirm stock basis. |

Message 4 points to an error without naming it, and one error raised no message at all. Work the four messages, then read the draft line by line against the notes.

### Solution {/* #solution */}

**Message 1: the property distribution at Sun Bear's basis.** A distribution of appreciated property reduces stock basis by its **FMV**. Sun Bear's \$18,000 gain under §311(b) is already in box 8a and has already increased Dana's basis; reducing basis by only \$12,000 would leave her \$18,000 of basis for value she has already taken out. The draft took the corporation's basis from the attached statement instead of the K-1 amount. Distributions are **\$55,000**, and Dana's basis in the stock she received is \$30,000.

**Message 2: nondeductible expenses omitted.** The penalty and the disallowed meals cannot be deducted, but they still reduce stock basis, at step 3, after distributions and before losses. Enter **\$3,000** on line 8a.

**Message 3: debt basis at face.** Last year's Form 7203 ended with \$30,000 of debt basis, because \$20,000 of 2025 losses were deducted against it, and 2026 has no net increase to restore it (income items of \$23,000 against \$138,000 of decreases). Starting at the \$50,000 balance would let \$20,000 of debt basis support a second deduction: once the other errors are fixed, the draft would allow \$50,000 against debt basis instead of \$30,000. Beginning debt basis is **\$30,000**.

**Message 4: the order.** The draft took losses before distributions, the order that applied to S corporations before 1997. In the right order, the \$55,000 of distributions is tested against \$63,000 of basis and is entirely tax-free, so the \$24,000 gain disappears; the losses come last and are limited to what is left.

**Not flagged: the land contribution.** The contribution qualifies under §351 (Dana owns 100% of the stock), but Sun Bear assumed a \$45,000 mortgage on land with a \$30,000 basis. The \$15,000 excess is **long-term capital gain to Dana under §357(c)**, reported on her own return, not on the K-1. Her stock basis rises by \$30,000 - \$45,000 + \$15,000 = **\$0**, not \$30,000, and Sun Bear's basis in the land is \$45,000 (\$30,000 + \$15,000). Because the mortgage dates from 2019 and was not put on the land in anticipation of the transfer, §357(b), which would treat the whole liability as boot, does not apply.

| Corrected Form 7203, Part I (stock basis) | Amount |
|---|---:|
| Line 1, beginning stock basis | \$0 |
| Line 2, contributions (cash \$40,000; land \$0) | \$40,000 |
| Line 4, income items (boxes 4, 8a, and 16A) | \$23,000 |
| Line 5, basis before distributions | \$63,000 |
| Line 6, distributions (cash \$25,000; stock at FMV \$30,000) | (\$55,000) |
| Line 8a, nondeductible expenses | (\$3,000) |
| Line 10, basis before losses and deductions | \$5,000 |
| Line 11, allowable losses and deductions | (\$5,000) |
| **Line 15, ending stock basis** | **\$0** |

In Part II, debt basis starts at \$30,000 (line 21), no net increase restores it (line 23), and the losses left after stock basis take it to zero (lines 30 and 31). The \$80,000 of losses and deductions therefore meets \$35,000 of basis, so 43.75% of each item is allowed and the rest is suspended with its character:

| Part III | K-1 | From stock basis | From debt basis | Carried forward |
|---|---:|---:|---:|---:|
| Ordinary business loss | \$72,000 | \$4,500 | \$27,000 | \$40,500 |
| Charitable contributions | \$8,000 | \$500 | \$3,000 | \$4,500 |
| **Total** | **\$80,000** | **\$5,000** | **\$30,000** | **\$45,000** |

| Dana's 2026 return | Draft | Corrected |
|---|---:|---:|
| Ordinary loss (before the at-risk and passive limits) | (\$72,000) | (\$31,500) |
| Charitable contributions | \$8,000 | \$3,500 |
| Gain on distributions in excess of basis | \$24,000 | \$0 |
| §357(c) gain on the land | \$0 | \$15,000 |
| K-1 long-term capital gain | \$18,000 | \$18,000 |
| Losses suspended at year-end | \$0 | \$45,000 |
| Ending debt basis on the \$50,000 note | \$50,000 | \$0 |

The draft overstated Dana's deductions by \$45,000 and her capital gains by \$9,000 (\$42,000 against \$33,000). The \$31,500 ordinary loss still has to clear the at-risk and passive limits; Dana's stock and loan were funded with her own money and she works in the business full time, so it does. Two carryforwards go to 2027: \$45,000 of suspended losses and a note with zero basis. Until a net increase restores that basis, **every dollar Sun Bear repays on the note is capital gain**, which is worth a note in the file.

<MultipleChoice>

Sarah owns all of the stock of Grizzly Inc., an S corporation, and her stock basis is \$10,000. During the year she contributes land she has held as an investment (adjusted basis \$20,000, FMV \$90,000) for additional shares, and Grizzly assumes the land's \$35,000 mortgage. The mortgage was placed on the land five years ago, not in anticipation of the transfer. What amount of gain does Sarah recognize on the contribution, and what is her stock basis immediately afterward, respectively?

- \$0; \$0
  > This nets the mortgage against her total basis and stops at zero without recognizing gain. Under §357(c), liabilities in excess of the property's basis are gain, which keeps the new shares' basis from going below zero.
- \$0; \$30,000
  > This ignores the mortgage. A liability the corporation assumes is treated as money received: it reduces stock basis, and any excess over the property's basis is gain.
- \$5,000; \$0
  > This compares the mortgage with the land's basis plus Sarah's existing stock basis. Section 357(c) compares liabilities only with the adjusted basis of the property transferred.
- [o] \$15,000; \$10,000
  > The \$35,000 mortgage exceeds the land's \$20,000 basis by \$15,000 of gain, and the new shares take a basis of \$20,000 - \$35,000 + \$15,000 = \$0.

Sarah controls Grizzly, so the contribution falls under §351, but the \$35,000 mortgage Grizzly assumes exceeds the land's \$20,000 basis. The \$15,000 excess is gain under §357(c), long-term capital gain because the land is an investment she has held for years, and it appears on her own return, not on the K-1. Her new shares take a basis of \$20,000 - \$35,000 + \$15,000 = \$0, so her total stock basis stays at \$10,000, and Grizzly's basis in the land is \$20,000 + \$15,000 = \$35,000. The land's \$90,000 FMV does not enter the calculation. Because the mortgage was not placed on the land in anticipation of the transfer, §357(b) does not treat the whole liability as boot.

</MultipleChoice>

---

## Exercise 2: Grizzly Partners LP (Partner Basis) {/* #exercise-2-grizzly-partners-lp-partner-basis */}

Grizzly Partners LP is a calendar-year limited partnership that owns and runs an indoor climbing gym. Jamie, the only general partner, manages it; Sarah is the limited partner. They share profits and losses 50/50, and the agreement shares excess nonrecourse liabilities the same way.

### Source Data {/* #source-data-1 */}

| Jamie's 2026 Schedule K-1 (Form 1065) | Amount |
|---|---:|
| Box 1, ordinary business loss | (\$24,000) |
| Box 4a, guaranteed payments for services | \$36,000 |
| Box 18, code A, tax-exempt interest | \$1,000 |
| Box 18, code C, nondeductible expenses | \$2,000 |
| Box 19, code A, cash distributions | \$35,000 |
| Box 19, code C, other property (Grizzly's basis) | \$12,000 |
| Box 19, code D, deemed distributions of money | \$50,000 |
| Item K1, share of liabilities, beginning: nonrecourse \$50,000; recourse \$80,000 | \$130,000 |
| Item K1, share of liabilities, ending: nonrecourse \$100,000; recourse \$0 | \$100,000 |

Notes from the file:

1. Jamie's 2025 basis worksheet ends at \$44,000. That includes his \$130,000 share of Grizzly's debt: all of an \$80,000 recourse bank line of credit (as the only general partner he bears its risk of loss) and half of a \$100,000 nonrecourse mortgage on the gym building.
2. In March 2026 Grizzly paid off the line of credit with a new \$80,000 nonrecourse loan from the same bank, secured by the building. No partner is personally liable on it.
3. In July 2026 Jamie contributed a lot next to the gym for parking. He had bought it in 2025 for \$30,000, and its FMV is still \$30,000. Grizzly took it subject to a \$20,000 nonrecourse mortgage.
4. In September 2026 Sarah lent Grizzly \$30,000 on a note secured only by gym equipment; no partner is personally liable on it.
5. The partnership agreement pays Jamie \$3,000 a month for managing the gym, regardless of income.
6. The property distributed in December was stock in a privately held climbing-equipment maker (not a marketable security), with a basis to Grizzly of \$12,000 and an FMV of \$18,000.
7. The file includes the adviser's memo concluding that the contribution and the 2026 distributions are not a disguised sale.

### Draft Schedule {/* #draft-schedule-1 */}

| Draft basis schedule | Amount |
|---|---:|
| Beginning basis | \$44,000 |
| Land contributed (adjusted basis) | \$30,000 |
| Guaranteed payments | \$36,000 |
| Tax-exempt interest | \$1,000 |
| Share of new debt (50% of Sarah's \$30,000 loan) | \$15,000 |
| Mortgage on the contributed land, assumed by Grizzly | (\$20,000) |
| Cash distributions | (\$35,000) |
| Stock distributed (Grizzly's basis) | (\$12,000) |
| Nondeductible expenses | (\$2,000) |
| Ordinary loss | (\$24,000) |
| **Ending basis** | **\$33,000** |

The preparer made no entry for the refinancing because Grizzly's total debt did not change. On this draft, Jamie deducts the \$24,000 loss on Schedule E, reports no gain, and takes a \$12,000 basis in the stock.

### Exceptions Raised {/* #exceptions-raised-1 */}

| No. | Message |
|---|---|
| 1 | Guaranteed payments (box 4a, \$36,000) are entered as an increase to basis. |
| 2 | Schedule K-1, box 19, code D reports deemed distributions of \$50,000; none are entered. |
| 3 | The change in share of liabilities (\$15,000 increase) does not agree with Schedule K-1, item K1 (\$130,000 to \$100,000). |

### Solution {/* #solution-1 */}

**Message 1: guaranteed payments.** The \$36,000 is ordinary income and self-employment income to Jamie, but it is not a basis item. Grizzly deducted it in computing the \$48,000 loss the partners share, and the cash Jamie received is the payment itself, not a distribution. Remove the \$36,000.

**Messages 2 and 3: liabilities.** Code D is the net decrease in Jamie's share of liabilities from item K1 (\$130,000 to \$100,000, or \$30,000) plus the \$20,000 of his own debt that Grizzly assumed. The draft's liability lines net to a \$5,000 decrease, and three errors explain the \$45,000 difference:

| Change in Jamie's liabilities | Draft | Corrected |
|---|---:|---:|
| Line of credit refinanced (recourse \$80,000 to 50% of \$80,000 nonrecourse) | \$0 | (\$40,000) |
| Loan from Sarah | \$15,000 | \$0 |
| Land mortgage: relief of Jamie's debt | (\$20,000) | (\$20,000) |
| Land mortgage: Jamie's 50% share as partnership debt | \$0 | \$10,000 |
| **Net (box 19, code D)** | **(\$5,000)** | **(\$50,000)** |

- **The refinancing.** Total debt did not change, but Jamie's share did. He bore all of the recourse line; he bears half of the nonrecourse loan that replaced it. The \$40,000 decrease is a deemed cash distribution.
- **Sarah's loan.** A loan from a partner on which no other partner is liable belongs entirely to the lender. None of it is Jamie's.
- **The land mortgage.** The draft subtracted the whole \$20,000 of relief but never added back Jamie's \$10,000 share of the same debt as a partnership liability. The mortgage is less than the land's basis and the land has no built-in gain, so the regulations' special tiers for contributed property give him nothing extra, and the 50% profit share applies. Net relief is **\$10,000**.

**Not flagged: gain on distributions in excess of basis.** With the liabilities right, Jamie's basis before distributions is \$75,000 (\$44,000 + \$30,000 + \$1,000), and he received \$85,000 of money: \$35,000 of cash and \$50,000 of deemed cash. The \$10,000 excess is **gain under §731(a)**, treated as gain from the sale of his partnership interest and generally capital, on Form 8949.

**Not flagged: the stock's basis and the loss.** Cash comes out before other property, so no outside basis is left for the stock. Jamie's basis in it is **zero** (the lesser of Grizzly's \$12,000 basis and his \$0 remaining basis), and he files Form 7217 for the property distribution. With no basis left, neither the nondeductible expenses nor the \$24,000 loss can reduce it. The loss is **suspended under §704(d)**, and the IRS worksheet carries the nondeductible expenses forward with it.

| Corrected basis schedule | Amount |
|---|---:|
| Beginning basis | \$44,000 |
| Land contributed (adjusted basis) | \$30,000 |
| Tax-exempt interest | \$1,000 |
| Basis before distributions | \$75,000 |
| Cash distributions (box 19, code A) | (\$35,000) |
| Deemed distributions (box 19, code D) | (\$50,000) |
| Excess recognized as §731 gain | \$10,000 |
| Stock distributed (\$12,000, limited to remaining basis) | \$0 |
| Nondeductible expenses (\$2,000 carried forward) | \$0 |
| Ordinary loss allowed (\$24,000 suspended) | \$0 |
| **Ending basis** | **\$0** |

| Jamie's 2026 return | Draft | Corrected |
|---|---:|---:|
| Guaranteed payment (ordinary and self-employment income) | \$36,000 | \$36,000 |
| Ordinary loss on Schedule E | (\$24,000) | \$0 |
| §731 gain | \$0 | \$10,000 |
| Basis in the distributed stock | \$12,000 | \$0 |
| Loss suspended under §704(d) | \$0 | \$24,000 |
| Ending outside basis | \$33,000 | \$0 |

Jamie reports a \$10,000 gain in the same year that he cannot deduct a \$24,000 loss. That is the order working as designed: distributions claim basis before losses do, so when basis runs short, the excess distribution is taxed and the loss waits. The \$12,000 of basis the stock did not take is not necessarily lost; if Grizzly has a §754 election in effect, it increases the basis of its remaining property under §734(b).

<MultipleChoice>

Dana is a general partner in Kodiak Partners. Her outside basis at the start of 2026 is \$30,000, which includes her \$20,000 share of Kodiak's liabilities. Her 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$10,000 |
| Guaranteed payments for services | 24,000 |
| Tax-exempt interest | 2,000 |
| Cash distributions | 50,000 |
| Share of liabilities at year-end (item K1) | 12,000 |

What amount of gain must Dana recognize under §731 for 2026?

- \$0
  > This adds the guaranteed payments to basis. A guaranteed payment is income to Dana, but Kodiak deducts it in computing the income the partners share, so it is not a basis item.
- \$8,000
  > This leaves out the \$8,000 decrease in Dana's share of liabilities, which is a deemed distribution of money.
- [o] \$16,000
  > Basis before distributions is \$42,000, and Dana receives \$58,000 of money (\$50,000 of cash and an \$8,000 deemed distribution), so \$16,000 is gain.
- \$18,000
  > This omits the \$2,000 of tax-exempt interest. Tax-exempt income increases outside basis just as taxable income does.

Dana's basis before distributions is \$30,000 + \$10,000 of ordinary income + \$2,000 of tax-exempt interest = \$42,000. Her share of liabilities fell from \$20,000 to \$12,000, and that \$8,000 decrease is treated as a distribution of money, so she received \$58,000 of money in all. The \$16,000 excess over basis is gain under §731(a), generally capital gain, and her outside basis ends at zero. The \$24,000 guaranteed payment is ordinary and self-employment income, but it does not change her basis.

</MultipleChoice>

---

## Exercise 3: Riley's Loss Limitations {/* #exercise-3-rileys-loss-limitations */}

Riley is single. For 2026 he received W-2 wages of \$180,000, \$15,000 of interest and dividends, and a \$120,000 long-term capital gain on a stock sale. He has two pass-through losses and no suspended losses from earlier years.

### Source Data {/* #source-data-2 */}

1. **Black Bear Builders Inc.** is an S corporation Riley owns entirely and runs full time; his wages come from it. His K-1 shows a \$340,000 ordinary business loss. His Form 7203 shows \$180,000 of stock basis before the loss and \$120,000 of debt basis from a loan he made to the corporation on a written note. He paid for the stock and made the loan with his own savings. Black Bear also owes a bank \$100,000 on a line of credit that Riley personally guaranteed; he has made no payment on the guarantee.
2. **Panda Warehouses LP** owns and leases warehouses. Riley is a limited partner and does no work for it. His K-1 shows a \$90,000 net rental real estate loss. His basis before the loss is \$80,000, which includes his \$45,000 share of Panda's debt from item K1: \$25,000 of qualified nonrecourse financing (a bank mortgage on the warehouses) and \$20,000 of other nonrecourse debt (a note to the seller of one warehouse).
3. **A rental house** Riley owns and manages produced \$25,000 of net rental income.
4. Treat both rental activities as trades or businesses for §461(l).

### Draft Loss Allocation {/* #draft-loss-allocation */}

| Draft | Black Bear | Panda | Total |
|---|---:|---:|---:|
| K-1 loss | \$340,000 | \$90,000 | \$430,000 |
| Suspended, basis | \$0 | \$10,000 | \$10,000 |
| Suspended, at-risk | \$0 | \$0 | \$0 |
| Suspended, passive | \$0 | \$40,000 | \$40,000 |
| Suspended, excess business loss | | | \$0 |
| **Allowed** | **\$340,000** | **\$40,000** | **\$380,000** |

The preparer's notes: Black Bear basis of \$400,000 (stock \$180,000, Riley's loan \$120,000, guaranteed line \$100,000); Panda at risk \$80,000; passive income \$40,000 (rental house \$25,000, interest and dividends \$15,000); §461(l) business deductions \$380,000 less business income \$205,000 (rental house and wages) leaves \$175,000, under the \$256,000 threshold. The carryforward schedule shows "suspended losses, \$50,000" and Panda's ending amount at risk as \$40,000 (\$80,000 less the \$40,000 deducted).

### Exceptions Raised {/* #exceptions-raised-2 */}

| No. | Message |
|---|---|
| 1 | Form 6198 (Panda) includes nonrecourse liabilities from Schedule K-1, item K1 (\$20,000). |
| 2 | Form 8582 passive income includes interest and dividends (\$15,000). |
| 3 | Form 461 business income includes Form W-2 wages (\$180,000). |

### Solution {/* #solution-2 */}

**Basis.** Riley's guarantee is not an economic outlay, so it adds nothing to his debt basis until he pays the bank. Black Bear's loss meets \$300,000 of basis (\$180,000 of stock and \$120,000 of debt), and **\$40,000 is suspended under §1366(d)**. Panda's \$80,000 of basis, which properly includes all of Riley's share of its debt, lets \$80,000 through and suspends **\$10,000 under §704(d)**. The draft had this one right.

**At-risk (message 1).** Black Bear's \$300,000 is all at risk, because Riley paid for the stock and made the loan with his own money. At Panda, the seller's note is nonrecourse debt that is not qualified nonrecourse financing, because financing from the seller of the property never is. Riley is at risk for \$60,000 (\$80,000 of basis less the \$20,000 seller note), so **\$20,000 is suspended under §465**. This correction does not change the 2026 deduction, because the passive rules would have stopped the \$20,000 anyway, but it changes which carryforward holds it and when it can come back.

**Passive (message 2).** Panda's loss is passive because it comes from a rental activity, and as a limited partner Riley cannot use the \$25,000 allowance for active participation. Interest and dividends are portfolio income, which is never passive. Only the rental house's \$25,000 is passive income, so \$25,000 of Panda's \$60,000 is allowed and **\$35,000 is suspended under §469**. Black Bear's loss is nonpassive, because Riley materially participates.

**Excess business loss (message 3).** Wages are income from the trade or business of being an employee, which §461(l) leaves out.

| §461(l) computation | Amount |
|---|---:|
| Business deductions after §469 (\$300,000 + \$25,000) | \$325,000 |
| Business income (rental house) | (\$25,000) |
| Net business loss | \$300,000 |
| Threshold, single, 2026 | (\$256,000) |
| **Excess business loss** | **\$44,000** |

The \$44,000 is added back on Riley's return through Form 461 and becomes part of his net operating loss carryforward to 2027. The rental house income and Panda's allowed passive loss cancel here, so the result would be the same if neither rental counted as a trade or business. At the 2027 threshold of \$264,000, the same facts would produce an excess business loss of \$36,000.

| Corrected | Black Bear | Panda | Total |
|---|---:|---:|---:|
| K-1 loss | \$340,000 | \$90,000 | \$430,000 |
| Suspended, basis | \$40,000 | \$10,000 | \$50,000 |
| Suspended, at-risk | \$0 | \$20,000 | \$20,000 |
| Suspended, passive | \$0 | \$35,000 | \$35,000 |
| Reaching §461(l) | \$300,000 | \$25,000 | \$325,000 |
| Excess business loss (NOL) | | | \$44,000 |
| **Allowed** | | | **\$281,000** |

The five amounts add back to the \$430,000 of K-1 losses. The draft overstated Riley's deductions by \$99,000: \$40,000 from the guarantee, \$15,000 from netting against portfolio income, and the \$44,000 excess business loss. Its adjusted gross income was a loss of \$40,000; the corrected figure is \$59,000 (\$180,000 + \$15,000 + \$120,000 + \$25,000 - \$281,000).

**Carryforwards (not flagged).** Each suspended amount comes back under its own rule, so it must be carried under its own limit:

| Carryforward to 2027 | Amount | Released when |
|---|---:|---|
| Black Bear, basis (§1366(d)) | \$40,000 | Riley has stock or debt basis again |
| Panda, basis (§704(d)) | \$10,000 | His outside basis increases |
| Panda, at-risk (§465) | \$20,000 | His amount at risk increases |
| Panda, passive (§469) | \$35,000 | He has passive income or sells the interest |
| Net operating loss (§461(l)) | \$44,000 | Deducted in 2027, up to 80% of taxable income |

Panda's ending amount at risk is **zero**, not \$40,000. The amount at risk falls by the whole \$60,000 that cleared the at-risk limit, even though the passive rules suspended \$35,000 of it; otherwise the same dollars could clear the at-risk limit again next year. Riley's basis in Panda and in Black Bear's stock and debt also ends at zero.

<MultipleChoice>

Pat is a limited partner in Panda Warehouses LP, which owns and leases warehouses, and he does no work for it. His 2026 Schedule K-1 shows a \$50,000 net rental real estate loss. His outside basis before the loss is \$45,000, which includes a \$10,000 share of a bank mortgage on the warehouses (qualified nonrecourse financing) and a \$15,000 share of a nonrecourse note Panda gave the seller of one warehouse. Pat's only other passive activity is a rental house that produced \$12,000 of net income, and he also has \$20,000 of dividends. What amount of Panda's loss is suspended under the passive activity rules for 2026?

- \$0
  > This counts the dividends as passive income. Dividends are portfolio income, which passive losses cannot offset.
- \$8,000
  > This leaves the bank mortgage out of the amount at risk. Qualified nonrecourse financing on real estate counts as at risk; only the seller note does not.
- [o] \$18,000
  > Of the \$30,000 that clears the basis and at-risk limits, \$12,000 offsets the rental house's passive income and the other \$18,000 is suspended.
- \$33,000
  > This counts the seller note as at risk, so \$45,000 reaches the passive limit. Seller financing is never qualified nonrecourse financing, so \$15,000 stops at the at-risk limit first.

The loss passes through the limits in order. Basis lets \$45,000 through and suspends \$5,000 under §704(d). The amount at risk is \$45,000 less the \$15,000 seller note, or \$30,000, so \$15,000 is suspended under §465. The \$30,000 left is passive, and as a limited partner Pat cannot use the \$25,000 allowance for active participation, so it offsets only the \$12,000 of passive income from the rental house; \$18,000 is suspended under §469. His amount at risk ends at zero, because it falls by the whole \$30,000 that cleared the at-risk limit.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Start from last year.** Beginning balances agree with the prior-year Form 7203, basis worksheet, and Form 6198, including any unrestored reduction in debt basis.
- **Tie the K-1.** Every box is on the schedule, including tax-exempt income and nondeductible expenses, and distributions agree with box 16, code D (Form 1120-S) or box 19 (Form 1065).
- **Value property correctly.** Contributions come in at adjusted basis less liabilities assumed. S corporation property distributions go out at FMV; partnership property distributions at the partnership's basis, limited to outside basis.
- **Test the debt.** S corporation debt basis comes only from direct loans. A partner's share follows item K1 and code D: recourse to the partner at risk, nonrecourse by profit shares, a partner's loan to the lender. Guaranteed payments are not basis.
- **Apply the order and the floor.** Increases, distributions, nondeductible expenses, losses; never below zero.
- **Look for gains off the K-1.** §357(c) gain, gain on repaying a reduced-basis loan, §731 gain on excess cash, and the disguised-sale analysis when a contribution and a distribution fall within two years.
- **Carry each suspended amount under its own limit.**

:::tip[Exam Tips]

Simulations hand you a completed schedule with planted errors. The usual ones are losses taken before distributions, nondeductible expenses left out, a guaranteed loan counted as basis, a partner's loan shared by profit ratios, guaranteed payments added to basis, nonrecourse debt counted as at risk, passive losses netted against portfolio income, and wages counted as business income for §461(l). Expect at least one error that no message flags, and expect corrections to cascade: fixing a liability line can turn a deducted loss into a suspended one and a tax-free distribution into gain.

:::

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| S corporation stock basis | Increases, distributions, nondeductible expenses, losses (Reg. §1.1367-1(f)); a §1.1367-1(g) election reverses the last two |
| S corporation debt basis | Direct loans only; a net increase restores it first; repaying a reduced-basis loan is gain |
| S corporation property | Contributions at basis less liabilities, with §357(c) gain on any excess; distributions at FMV |
| Partner outside basis | Same order; guaranteed payments have no effect; excess cash is §731 gain; property takes the lesser of inside or remaining outside basis |
| Partnership liabilities | Recourse to the partner at risk, nonrecourse by profit shares, a partner's loan to the lender; box 19, code D reports deemed distributions |
| Loss limits | Basis, at-risk, passive, then excess business loss (\$256,000, or \$512,000 joint, for 2026); each carryforward stays with its limit |
