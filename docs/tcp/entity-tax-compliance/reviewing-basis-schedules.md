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

<MultipleChoice id="q-dvkxes">

Kim owns all of the stock of Cub Inc., an S corporation. A reviewer is tying each line of Kim's draft 2026 Form 7203 to its source. Which line must be supported by a document other than Kim's Schedule K-1 from Cub?

- Tax-exempt interest that increases stock basis
  > Box 16, code A of the K-1 reports tax-exempt interest, so the K-1 itself supports this line.
- Nondeductible expenses that reduce stock basis
  > Box 16, code C of the K-1 reports nondeductible expenses, so the K-1 supports this line.
- Nondividend distributions that reduce stock basis
  > Box 16, code D of the K-1 reports distributions, with an attached statement for any property, so the K-1 supports this line.
- [o] Debt basis from the loan Kim made to Cub
  > The K-1 does not report loans from shareholders. Debt basis needs the note or loan agreement, evidence that Kim advanced her own money, and last year's Form 7203 for any reduction.

The K-1 supports the items Cub passes through: income, losses, deductions, tax-exempt income, nondeductible expenses, and distributions. A shareholder loan is a transaction between Kim and Cub, so the reviewer ties debt basis to the note, the bank record showing that Kim made the advance, and the prior-year Form 7203, which shows whether earlier losses reduced it. The K-1 reports repayments of shareholder loans (box 16, code E), but not the loans themselves.

</MultipleChoice>

<MultipleChoice id="q-4bcwze">

Sam owns all of the stock of Grizzly Inc., an S corporation with no accumulated E&P. At the start of 2026, his stock basis is \$5,000 and his debt basis is \$20,000, the full face amount of a note Grizzly owes him. For 2026, Grizzly reports \$3,000 of tax-exempt interest and a \$10,000 ordinary business loss, and it distributes \$12,000 of cash to Sam. The staff's draft applies the loss before the distribution and reports a \$12,000 capital gain. What amount of capital gain should Sam recognize on the distribution?

- \$0
  > This lets the distribution reduce debt basis once stock basis runs out. Distributions reduce only stock basis, and any excess over stock basis is capital gain, even when debt basis remains.
- [o] \$4,000
  > The tax-exempt interest raises stock basis to \$8,000 before the distribution, so \$4,000 of the \$12,000 exceeds it. The loss comes last and reduces debt basis.
- \$7,000
  > This leaves out the \$3,000 of tax-exempt interest. Tax-exempt income increases stock basis at step 1, before distributions.
- \$12,000
  > This is the draft's figure: it lets the loss use up stock basis first. Distributions reduce basis before losses do.

Rebuilt in the required order, Sam's stock basis is \$5,000 + \$3,000 = \$8,000 before the distribution. The \$12,000 distribution takes it to zero, and the \$4,000 excess is capital gain. The \$10,000 loss then meets zero stock basis and reduces debt basis from \$20,000 to \$10,000, so Sam deducts all of it. The draft overstated the gain by \$8,000 and left debt basis at \$18,000 instead of \$10,000, which would overstate the basis available for later losses and understate the gain if Grizzly repays the note.

</MultipleChoice>

### Cross-Checking a Partner's Basis With the K-1 {/* #cross-checking-a-partners-basis-with-the-k-1 */}

Item L cannot replace a partner's basis schedule, but it is the fastest test of one. A tax-basis capital account starts with the money and the adjusted basis of property the partner contributed, net of any liabilities the partnership assumed. It adds the partner's share of income and subtracts losses, deductions, and distributions (money at its amount, property at the partnership's basis). Outside basis moves with the same items and also includes the partner's share of liabilities. So, as a rule, a partner's outside basis equals the ending capital in item L plus the share of liabilities in item K1, and a schedule that misses that sum needs an explanation.

Three explanations are legitimate. First, a partner who bought or inherited the interest starts with a basis of cost or value plus the share of liabilities, while the capital account generally carries over from the former partner. Second, a loss suspended under §704(d) reduces capital in full, and capital can go below zero, while basis stops at zero. Third, a distribution of more money than the partner's basis, or of property whose basis to the partnership exceeds the basis the partner has left, reduces capital by the full amount while basis stops at zero. Any other difference usually points to an error on the schedule.

> **Example:** Kim's item L shows ending capital of \$12,000, and item K1 shows \$18,000 of liabilities, but her draft basis schedule ends at \$36,000. She has been a partner since the partnership was formed, and none of her losses or distributions has ever exceeded her basis. Her basis should be \$30,000, so the reviewer traces the \$6,000 difference to a line on the schedule.

<MultipleChoice id="q-amha3b">

On January 1, 2026, Kim buys Sam's entire interest in Kodiak Partners for \$70,000 of cash. On that date, Sam's tax-basis capital account is \$40,000 and his share of Kodiak's liabilities is \$20,000. Kodiak has no §754 election in effect. Kim's 2026 Schedule K-1 shows \$10,000 of ordinary business income, \$5,000 of cash distributions, ending capital in item L of \$45,000, and an ending share of liabilities in item K1 of \$20,000. What is Kim's outside basis at December 31, 2026?

- \$45,000
  > This takes the capital account in item L as basis. Tax capital leaves out the partner's share of liabilities, and for a purchased interest it carries over from the seller.
- \$65,000
  > This adds item K1 to item L, the cross-check that works for a partner who contributed for her interest. Kim's basis started at her cost, so it exceeds the sum by the \$30,000 she paid above Sam's capital account.
- \$75,000
  > This starts from Kim's \$70,000 cost but leaves out the \$20,000 share of Kodiak's liabilities she took over, which is part of the cost of a partnership interest.
- [o] \$95,000
  > Kim's basis starts at her \$70,000 cost plus her \$20,000 share of liabilities, rises by the \$10,000 of income, and falls by the \$5,000 distribution.

A buyer's outside basis starts at the cost of the interest, which includes the share of partnership liabilities the buyer takes on: \$70,000 + \$20,000 = \$90,000. The year's income raises it to \$100,000, and the distribution lowers it to \$95,000. Item L tells a different story because Kim's capital account carried over from Sam: \$40,000 + \$10,000 - \$5,000 = \$45,000. Item L plus item K1 is \$65,000, and the \$30,000 difference is exactly what Kim paid above Sam's capital account (\$70,000 - \$40,000), so the reviewer accepts it once the purchase agreement supports the price.

</MultipleChoice>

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

<MultipleChoice id="q-eeymnj">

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

<MultipleChoice id="q-wwddz3">

Dana owns all of the stock of Polar Inc., an S corporation with no accumulated E&P. Her stock basis at the start of 2026 is \$30,000, and she has no debt basis. For 2026, Polar reports \$10,000 of interest income, \$6,000 of nondeductible expenses, and a \$32,000 ordinary business loss, and it distributes \$15,000 of cash to Dana. Dana has a Reg. §1.1367-1(g) election in effect. What amount of the ordinary loss can Dana deduct for 2026, and what amount of nondeductible expenses carries over to 2027, respectively?

- \$15,000; \$6,000
  > This skips the \$10,000 of interest income. Income increases stock basis first, so \$25,000 is left after the distribution.
- \$19,000; \$0
  > This is the result without the election, when nondeductible expenses reduce basis before losses. The election reverses those two steps.
- \$25,000; \$0
  > This takes the loss first but lets the unabsorbed nondeductible expenses disappear. Under the election, the excess carries over to later years.
- [o] \$25,000; \$6,000
  > Basis is \$25,000 after the interest income and the distribution. Under the election the loss uses it all, and the \$6,000 of nondeductible expenses carries over.

Income comes first: \$30,000 + \$10,000 = \$40,000. The \$15,000 distribution reduces basis to \$25,000. The §1.1367-1(g) election puts losses before nondeductible expenses, so Dana deducts \$25,000 of the \$32,000 loss and carries \$7,000 forward. The nondeductible expenses find no basis left, and under the election they carry over and are treated as nondeductible expenses of 2027. The election helps when nondeductible expenses would otherwise use up basis that could support a deduction, and once made, it binds later years.

</MultipleChoice>

#### Basis by Share When Part of the Stock Is Sold {/* #basis-by-share-when-part-of-the-stock-is-sold */}

Form 7203 shows one stock basis, but the regulations keep basis share by share, and the difference shows up when a shareholder who bought shares at different times and prices sells some of them. Each item of income, loss, deduction, and distribution is spread over the shares equally, so every share gets the same adjustment. If a decrease is larger than a share's basis, the excess neither disappears nor waits: it reduces the basis of the shareholder's other shares, in proportion to their remaining basis (Reg. §1.1367-1(c)(3)). When a shareholder sells shares during the year, the year's adjustments for those shares take effect immediately before the sale (Reg. §1.1367-1(d)(1)), so the gain reflects the income and losses allocated to the shares sold. A reviewer who sees a partial sale therefore asks for the basis of each block, not just the total.

> **Example:** Sam owns 100 shares of Grizzly Inc. that he bought for \$2,000 and 100 shares he bought later for \$18,000. Grizzly allocates him a \$10,000 loss, \$5,000 to each block. The first block absorbs \$2,000, and its \$3,000 excess reduces the second block, which ends at \$18,000 - \$5,000 - \$3,000 = \$10,000. Sam deducts the whole loss, because his total basis was \$20,000. If he sells the second block for \$12,000 the next year, his gain is \$2,000, not the \$1,000 loss that a schedule leaving the second block at \$13,000 would show.

<MultipleChoice id="q-zxm3ss">

Kim owns 200 shares of Polar Inc., an S corporation: 100 shares she bought in 2019 for \$6,000 and 100 shares she bought in 2024 for \$44,000. She has no debt basis. For 2026, Polar allocates her a \$20,000 ordinary business loss and has no other items, and Kim materially participates in its business. On January 2, 2027, she sells the 100 shares bought in 2024 to an unrelated buyer for \$36,000, and Polar has no items of income or loss for 2027. What gain should Kim recognize on the sale?

- \$2,000
  > This charges each block its \$10,000 half of the loss but leaves the 2019 block's \$4,000 excess with that block. The excess reduces the basis of Kim's other shares.
- [o] \$6,000
  > The 2024 shares absorb their own \$10,000 of the loss and the \$4,000 the 2019 shares could not, so their basis is \$30,000.
- \$9,600
  > This spreads the loss over the blocks in proportion to their basis. Items are allocated equally per share; only the excess over a share's basis moves by relative basis.
- \$21,000
  > This uses an average basis for all 200 shares (\$30,000 / 200 × 100 = \$15,000). Each share keeps its own basis, so the shares sold carry their own cost.

Each block of 100 shares takes half of the \$20,000 loss, or \$10,000. The 2019 shares have only \$6,000 of basis, so they go to zero, and the \$4,000 excess reduces the basis of Kim's other shares under Reg. §1.1367-1(c)(3). The 2024 shares end 2026 at \$44,000 - \$10,000 - \$4,000 = \$30,000, and Kim deducts the whole loss, since her total basis of \$50,000 covers it. Selling those shares for \$36,000 produces a \$6,000 long-term capital gain, and the 2019 shares she keeps have a basis of zero.

</MultipleChoice>

### S Corporation Debt Basis {/* #s-corporation-debt-basis */}

Only a loan the shareholder makes directly to the corporation creates debt basis. Nondeductible expenses, losses, and deductions reduce it once stock basis is zero; distributions never do. The reduction is reversed only by a **net increase**: the amount by which the year's income items exceed all of the year's decreases, including distributions, nondeductible expenses, losses, and losses carried in from earlier years (Reg. §1.1367-2(c)). A net increase restores debt basis first, up to the loan's face amount, before it increases stock basis. If the corporation repays a loan whose basis is still reduced, part of each dollar repaid is gain, capital gain if the loan is evidenced by a written note and ordinary income if it is an open account advance (see [S Corporations](./s-corporations.md#restoring-debt-basis-and-repayments)).

> **Example:** Alex lent Polar Inc. \$40,000 on a written note. Losses in earlier years used up his stock basis and reduced his debt basis to \$10,000. In 2026 Polar earns \$50,000 of ordinary income and distributes \$20,000. The net increase is \$30,000 (\$50,000 - \$20,000), and it all goes to debt basis, restoring it to \$40,000; stock basis ends where it began, at zero (\$50,000 - \$20,000 - \$30,000). Now change the facts: Polar has no income in 2026 and repays \$20,000 of the note. Alex's \$10,000 of debt basis is one-quarter of the \$40,000 balance, so one-quarter of the repayment (\$5,000) is tax-free and **\$15,000 is capital gain**. His debt basis falls to \$5,000 on the remaining \$20,000 balance.

<MultipleChoice id="q-s7mkz4">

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

<MultipleChoice id="q-u2zgc7">

Pat owns all of the stock of Panda Industries, an S corporation, and lent it \$60,000 on a written note in 2023. Her 2025 Form 7203 ends with stock basis of \$0, debt basis of \$18,000, and a \$6,000 ordinary loss carried forward because her basis could not absorb it. For 2026, Panda reports \$30,000 of ordinary business income and no other items, distributes \$5,000 of cash to Pat, and repays none of the note. The staff's draft starts 2026 debt basis at \$60,000. What should Pat's debt basis be at December 31, 2026?

- [o] \$37,000
  > The net increase is \$19,000: \$30,000 of income less the \$5,000 distribution and the \$6,000 loss carried in. It restores debt basis from \$18,000.
- \$43,000
  > This leaves the \$6,000 carried-forward loss out of the net increase. A loss suspended last year is treated as a loss of 2026, so it is one of the year's decreases.
- \$48,000
  > This restores debt basis by all \$30,000 of income. Only the net increase, income less the year's distributions and losses, restores debt basis.
- \$60,000
  > This is the draft's beginning balance, the note's face. Debt basis carries over from last year's Form 7203 at \$18,000 and rises only by a net increase.

Debt basis starts where 2025 ended, at \$18,000. The 2026 net increase is \$30,000 - \$5,000 - \$6,000 = \$19,000, and it goes to debt basis first, restoring it to \$37,000. Stock basis gets the other \$11,000 of income; the distribution reduces it to \$6,000, and the carried-forward loss uses that \$6,000, so Pat deducts the whole loss in 2026 and her stock basis ends at zero. Starting at the note's \$60,000 face would let basis that earlier losses already used support new deductions.

</MultipleChoice>

#### The Lender on the Note {/* #the-lender-on-the-note */}

The first thing a reviewer reads on a loan document is the lender's name. Debt basis comes only from bona fide indebtedness of the S corporation that runs directly to the shareholder (Reg. §1.1366-2(a)(2)). Whether a debt is bona fide is decided under general tax principles, from the facts: a written note, stated interest, a repayment schedule, and actual payments all support it. Whether it runs directly to the shareholder is decided by the documents: the corporation must owe the money to the shareholder personally.

Because the rule looks at who is owed, two arrangements that put the same money in the same place can come out differently. When a related party, such as another company the shareholder owns or a family member, lends to the S corporation, the corporation owes the related party, and the shareholder gets no debt basis, even if he controls the lender. When the shareholder borrows the money from that same related party on his own note and then lends it to the S corporation, a back-to-back loan, the S corporation owes the shareholder, and he has debt basis. A guarantee, as the section above explains, gives none until the shareholder pays.

> **Example:** Sam owns all of the stock of Grizzly Inc., an S corporation, and of Kodiak Leasing Inc., a C corporation. If Kodiak Leasing lends Grizzly \$40,000, Sam's debt basis does not change. If Kodiak Leasing instead lends Sam \$40,000 on his own note and Sam lends it to Grizzly on Grizzly's note, Sam has \$40,000 of debt basis, and the reviewer ties it to both notes and to the bank records showing that the money passed through Sam.

<MultipleChoice id="q-r33d63">

Jordan owns all of the stock of Bear Co., an S corporation, and all of the stock of Polar Inc., a C corporation. Bear Co. needs \$50,000 for new equipment, and Jordan has no debt basis in Bear Co. Which of the following arrangements gives Jordan \$50,000 of debt basis in Bear Co.?

- A bank lends Bear Co. \$50,000, and Jordan guarantees the loan
  > A guarantee is not an economic outlay. Jordan has debt basis only when, and to the extent, he pays the bank on it.
- Polar lends Bear Co. \$50,000 on a note that Bear Co. signs
  > Bear Co. owes Polar, not Jordan. A loan from a related company gives no debt basis, even when the shareholder controls the lender.
- Jordan's brother lends Bear Co. \$50,000 on a written note
  > Bear Co. owes Jordan's brother. Debt basis comes only from debt the corporation owes the shareholder himself.
- [o] Jordan borrows \$50,000 from Polar and lends it to Bear Co.
  > Bear Co. now owes Jordan directly, so the loan gives him debt basis even though the money came from Polar.

Debt basis requires bona fide indebtedness that runs directly from the S corporation to the shareholder (Reg. §1.1366-2(a)(2)). In the back-to-back loan, Jordan is Polar's debtor and Bear Co.'s creditor, so Bear Co. owes him \$50,000 and he has \$50,000 of debt basis. The same money lent straight from Polar to Bear Co. creates a debt to Polar instead, and a loan from a family member creates a debt to that person. A guarantee gives nothing until Jordan pays the bank.

</MultipleChoice>

### Partner Outside Basis {/* #partner-outside-basis */}

A partner's [outside basis](./partnerships.md#what-changes-outside-basis) has the same structure, with one large addition: the partner's share of partnership liabilities, whose increases count as contributions of cash and whose decreases count as distributions of cash. Increases come first, then distributions, then nondeductible expenses and losses (Reg. §1.704-1(d)(2); Rev. Rul. 66-94). The basis worksheet in the Partner's Instructions for Schedule K-1 (Form 1065) uses this order and applies the year's adjustments at year-end, though its instructions warn that some transactions require basis to be figured on the date they occur.

Cash, including deemed cash, in excess of outside basis is gain (§731(a)). A distribution of other property never produces gain; the partner takes it at the partnership's basis or, if less, the outside basis left (§732). A **guaranteed payment** does not change basis: the partner reports it as income, the partnership deducts it in computing the income or loss the partners share, and the worksheet's list of increases leaves it out.

Beginning with 2025 returns, box 19 of the partner's K-1 codes distributions separately: code A for cash and marketable securities, code C for other property at the partnership's adjusted basis (with FMV in an attached statement), and code D for **deemed distributions of money** from a net decrease in the partner's share of liabilities, including the partner's own liabilities that the partnership assumed. Code D lets a reviewer tie the liability lines directly to the K-1.

Applying the adjustments at year-end matters for two kinds of cash. An advance or draw against a partner's share of the year's income is treated as a distribution on the last day of the partnership's year (Reg. §1.731-1(a)(1)(ii)), so it is tested against basis after the year's income, not on the day the cash went out. A contribution followed by a distribution needs a different look. When a partner contributes property and the partnership distributes money or other property to that partner within two years, the transfers are presumed to be a **disguised sale** of the property to the partnership unless the facts clearly show otherwise (§707(a)(2)(B); Reg. §1.707-3(c)). The partner is then treated as selling the fraction of the property that the cash bears to the property's FMV, recognizes gain on that part, and contributes only the rest.

<MultipleChoice id="q-fg9vwm">

Kim is a partner in Kodiak Partners, a calendar-year partnership. Her outside basis at January 1, 2026, is \$12,000. In June 2026 she withdraws \$30,000 of cash as an advance against her share of the year's income. Her 2026 Schedule K-1 shows \$15,000 of ordinary business income, \$1,000 of tax-exempt interest, and a \$6,000 short-term capital loss, and her share of Kodiak's liabilities does not change during the year. What amount of gain must Kim recognize under §731 for 2026?

- [o] \$2,000
  > The draw is tested at year-end, after the income items raise basis to \$28,000, so \$2,000 of the \$30,000 is gain.
- \$3,000
  > This leaves out the \$1,000 of tax-exempt interest, which increases outside basis just as taxable income does.
- \$8,000
  > This subtracts the capital loss before the distribution. Distributions reduce basis before losses, so the loss waits for whatever basis is left.
- \$18,000
  > This tests the draw against Kim's \$12,000 basis in June. An advance against a partner's share of income is treated as a distribution on the last day of the partnership's year.

A draw against the year's income is treated as a distribution made on December 31, so Kim's basis is first increased by the year's income: \$12,000 + \$15,000 + \$1,000 = \$28,000. The \$30,000 distribution exceeds it by \$2,000, which is gain under §731(a), generally capital. Her basis ends at zero, so the \$6,000 capital loss is suspended under §704(d) until she has basis again.

</MultipleChoice>

<MultipleChoice id="q-aygt6z">

In March 2026, Pat contributes land (FMV \$100,000, adjusted basis \$40,000) to Kodiak Partners for a 30% interest. In November 2026, Kodiak distributes \$60,000 of cash to Pat. Kodiak has no liabilities, and Pat's share of its 2026 ordinary income is \$30,000. Nothing in the facts rebuts the presumption that applies to transfers within two years. What amount of gain does Pat recognize because of these transfers?

- \$0
  > This treats the cash as a distribution tested against outside basis of \$70,000. Because the transfers are presumed to be a sale, the cash is the price for part of the land.
- \$20,000
  > This subtracts the land's whole \$40,000 basis from the \$60,000. Pat sold only 60% of the land, so only 60% of its basis is recovered.
- [o] \$36,000
  > Pat is treated as selling 60% of the land (\$60,000 of its \$100,000 value) for \$60,000, against \$24,000 of basis.
- \$60,000
  > This taxes all of the cash. Pat recovers the basis of the part of the land she is treated as selling.

Under §707(a)(2)(B), a contribution followed within two years by a distribution to the contributing partner is presumed to be a sale unless the facts clearly show otherwise. Pat sold \$60,000 / \$100,000 = 60% of the land to Kodiak: an amount realized of \$60,000, less 60% of the \$40,000 basis, or \$24,000, leaves a \$36,000 gain. She contributed the other 40% under §721, so her outside basis is \$16,000 plus her \$30,000 share of income, or \$46,000, and Kodiak's basis in the land is \$60,000 + \$16,000 = \$76,000.

</MultipleChoice>

#### Allocating Basis Among Distributed Properties {/* #allocating-basis-among-distributed-properties */}

When a partner receives several properties at once and her outside basis cannot cover all of them, §732(c) decides which property absorbs the shortfall. Money comes out first, as always. Then unrealized receivables and inventory take the partnership's basis in them, so the ordinary income built into them is preserved; they take less only if the basis left is too small even for them. Whatever basis remains goes to the other properties, each first up to the partnership's basis in it, with any shortfall spread over them under §732(c)(3). Problems with receivables or inventory usually state that §751(b), which governs distributions that shift the partners' shares of those assets, does not apply.

A liquidating distribution ends the interest, so it must use up the partner's basis exactly (§732(b)). After the money, including relief from the partner's share of liabilities, the remaining outside basis goes to the property received, even when that gives the property more basis than the partnership had. Receivables and inventory still take no more than the partnership's basis, so a partner who receives only money, receivables, and inventory recognizes a capital loss for any basis left over (§731(a)(2)).

> **Example:** Dana's outside basis is \$40,000 when Kodiak Partners liquidates her interest by distributing \$4,000 of cash, inventory with a basis to Kodiak of \$6,000, and land with a basis to Kodiak of \$15,000; §751(b) does not apply. The cash leaves \$36,000, the inventory takes \$6,000, and the land takes the remaining \$30,000, twice Kodiak's basis. Had the same property come out in a nonliquidating distribution, the land would have taken Kodiak's \$15,000, and Dana would have kept \$15,000 of outside basis for her continuing interest.

<MultipleChoice id="q-qqbckr">

Kim's outside basis in Kodiak Partners is \$25,000 immediately before a nonliquidating distribution of \$5,000 of cash, inventory (Kodiak's basis \$12,000, FMV \$15,000), and a parcel of land Kodiak holds as an investment (Kodiak's basis \$18,000, FMV \$20,000). Section 751(b) does not apply, and the distribution is not part of a disguised sale. What is Kim's basis in the land?

- [o] \$8,000
  > After the cash, \$20,000 of basis is left. The inventory takes Kodiak's \$12,000 basis first, and the land gets the remaining \$8,000.
- \$12,000
  > This splits the \$20,000 left after the cash between the two properties in proportion to Kodiak's bases. Inventory takes its full basis first, and only the remainder goes to the land.
- \$13,000
  > This allocates basis to the properties before the cash. Money always reduces outside basis first, so only \$20,000 is left for the properties.
- \$18,000
  > This gives the land Kodiak's basis first. Section 732(c) serves inventory and receivables first, and the land takes what is left, here less than Kodiak's basis.

Kim's \$25,000 of outside basis goes first to the \$5,000 of cash, leaving \$20,000. Under §732(c), inventory items and unrealized receivables take the partnership's basis in them first, so the inventory gets \$12,000, preserving the \$3,000 of ordinary income built into it. The remaining \$8,000 goes to the land, the only other property, and Kim's outside basis falls to zero. She recognizes no gain, because the cash did not exceed her basis.

</MultipleChoice>

<MultipleChoice id="q-s9g7ve">

Pat's outside basis in Kodiak Partners is \$60,000, which includes her \$20,000 share of Kodiak's liabilities. Kodiak liquidates her interest by distributing \$10,000 of cash and a parcel of land it has held for six years (Kodiak's basis \$15,000, FMV \$40,000), and Pat is relieved of her share of the liabilities. Kodiak holds no receivables or inventory. What is Pat's basis in the land?

- \$15,000
  > This gives the land Kodiak's basis, the rule for a nonliquidating distribution that does not use up outside basis. In a liquidation, the land takes whatever outside basis is left after the money.
- [o] \$30,000
  > The \$20,000 of liability relief and the \$10,000 of cash reduce Pat's basis to \$30,000, and in a liquidating distribution all of it goes to the land.
- \$40,000
  > This gives the land its FMV, the rule for property an S corporation distributes. A partner takes distributed property at a basis drawn from her outside basis.
- \$50,000
  > This leaves out the relief from Pat's \$20,000 share of Kodiak's liabilities, which is a deemed distribution of money and comes out of basis before the land.

When Pat's interest is liquidated, she is relieved of her \$20,000 share of Kodiak's liabilities, which is treated as a distribution of money (§752(b)). The \$30,000 of money in all is less than her \$60,000 basis, so she recognizes no gain, and the \$30,000 of basis left goes to the land under §732(b), twice Kodiak's \$15,000 basis. She would have recognized a loss only if she had received nothing but money, receivables, and inventory.

</MultipleChoice>

#### An Inherited Partnership Interest {/* #an-inherited-partnership-interest */}

A partnership interest acquired from a decedent gets a new basis, like other inherited property, but the starting figure needs two adjustments that a schedule built from the estate's valuation often misses. The value on the estate tax return is the value of the decedent's equity in the partnership, after its debts. Outside basis includes a share of those debts, so the successor adds the share of partnership liabilities that comes with the interest. And part of the value may be income in respect of a decedent, such as the decedent's share of a cash-method partnership's uncollected receivables. Income in respect of a decedent never gets a step-up, so that part of the value is subtracted (Reg. §1.742-1).

The basis of an inherited interest is therefore its FMV at death, plus the successor's share of partnership liabilities, minus the value attributable to income in respect of a decedent. The decedent's own basis drops out. The step-up stops at the interest: the partnership's basis in its own assets changes only through a §743(b) adjustment, which requires a §754 election.

> **Example:** Dana inherits her father's interest in Kodiak Partners, worth \$80,000 at his death. His share of Kodiak's liabilities, which passes to Dana, is \$30,000, and \$5,000 of the interest's value comes from Kodiak's uncollected fees. Dana's outside basis is \$80,000 + \$30,000 - \$5,000 = \$105,000, whatever her father's basis was.

<MultipleChoice id="q-jyxktt">

Alex's mother, a partner in Kodiak Partners, dies on June 30, 2026, and leaves her interest to Alex. The interest is worth \$100,000 at her death, and her outside basis was \$45,000. Her share of Kodiak's liabilities, which becomes Alex's, is \$20,000. Kodiak uses the cash method, and \$10,000 of the interest's value comes from its uncollected receivables, which are income in respect of a decedent. Kodiak has no §754 election in effect. What is Alex's outside basis in the interest immediately after he receives it?

- \$45,000
  > This carries over his mother's basis, the rule for a gift. An interest acquired from a decedent takes a basis drawn from its value at death.
- \$90,000
  > This subtracts the income in respect of a decedent but leaves out Alex's \$20,000 share of Kodiak's liabilities, which outside basis always includes.
- [o] \$110,000
  > The \$100,000 value plus Alex's \$20,000 share of liabilities, less the \$10,000 attributable to income in respect of a decedent, is \$110,000.
- \$120,000
  > This steps up the whole value. The part attributable to income in respect of a decedent gets no step-up, so it comes out of basis.

Alex's basis starts at the interest's \$100,000 value at his mother's death. That value is net of Kodiak's debts, so his \$20,000 share of its liabilities is added. The \$10,000 of value that comes from uncollected receivables is income in respect of a decedent, which Alex will report as Kodiak collects it, so it is subtracted (Reg. §1.742-1): \$100,000 + \$20,000 - \$10,000 = \$110,000. His mother's \$45,000 basis drops out. Because Kodiak has no §754 election, the step-up does not reach its own assets.

</MultipleChoice>

### Partnership Liabilities (§752) {/* #partnership-liabilities-752 */}

**Recourse** debt goes to the partner who bears the economic risk of loss, which in a limited partnership is usually the general partner. **Nonrecourse** debt is shared under a three-tier rule (Reg. §1.752-3) whose last tier is usually profit shares; exam problems give you the shares. A **loan from a partner** on which no other partner is personally liable is allocated entirely to the lender (Reg. §1.752-2(c)(1)). When a partner contributes mortgaged property, the partnership's assumption of the debt is a deemed cash distribution of the whole debt, and the partner's share of it as a partnership liability is a deemed contribution; only the net relief reduces basis (see [Partnerships](./partnerships.md#partnership-liabilities-and-partner-loans)). Shares also move when the kind of debt changes: refinancing recourse debt with nonrecourse debt shifts shares among partners even though the total debt stays the same. In an LLC, no member is personally liable for its debts under state law, so its debts are nonrecourse unless a member takes on the risk. A member who personally guarantees an LLC loan, with no right to be repaid by the other members, bears its economic risk of loss, and the loan is allocated to that member alone. That is the reverse of the S corporation rule, under which a guarantee adds nothing to basis until the shareholder pays.

<MultipleChoice id="q-4ftvv2">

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

<MultipleChoice id="q-82hye5">

Sam and Pat are equal members of Cub Ventures LLC, which is taxed as a partnership, and neither is liable for the LLC's debts under state law. At December 31, 2026, the LLC owes \$80,000 on a bank line of credit that Sam alone has personally guaranteed, with no right to reimbursement from Pat, and \$60,000 on a nonrecourse mortgage on its warehouse. The members share profits and excess nonrecourse liabilities equally. What is Sam's share of the LLC's liabilities at December 31, 2026?

- \$0
  > This applies the S corporation rule, under which a guarantee adds nothing until it is paid. A partner's basis includes a share of partnership debt, and a guarantee decides whose share it is.
- \$70,000
  > This shares the line of credit by profit ratio, as if it were nonrecourse. Sam's guarantee makes him bear its economic risk of loss, so it is allocated entirely to him.
- \$80,000
  > This leaves out Sam's half of the mortgage. Nonrecourse debt does not count as at risk, but it is shared by profit ratio and included in outside basis.
- [o] \$110,000
  > Sam bears the economic risk of loss on the guaranteed \$80,000, and he has half of the \$60,000 nonrecourse mortgage.

No member of an LLC is personally liable for its debts, so every LLC debt is nonrecourse unless a member takes on the risk. Sam's guarantee does that for the line of credit: if the LLC could not pay, Sam would have to, with no right to be repaid by Pat, so the \$80,000 is a recourse liability allocated to Sam. The mortgage is shared by profit ratio, \$30,000 each. Sam's share is \$110,000 and Pat's is \$30,000. The same guarantee would give an S corporation shareholder no basis until he paid on it.

</MultipleChoice>

#### Recourse Debt When Loss and Profit Shares Differ {/* #recourse-debt-when-loss-and-profit-shares-differ */}

When partners share profits and losses in the same ratio, it hardly matters which ratio a reviewer uses for debt. When the ratios differ, it does. A partner's share of a recourse liability is the part she would have to pay if the partnership could not, and the regulations find it with a **constructive liquidation** (Reg. §1.752-2(b)). Every partnership asset, cash included, is treated as worthless, except that property securing a nonrecourse loan goes to that lender in payment; every liability comes due; and the partnership is treated as selling its assets for nothing. The resulting loss is allocated under the agreement, and each partner bears the recourse debt to the extent she would have to contribute to make up a deficit in her capital account. When capital accounts are in proportion to loss shares, that is simply the loss ratio. Nonrecourse debt, which no partner has to pay, is still shared by profits.

> **Example:** Sam and Pat form a general partnership with \$7,000 and \$3,000 of cash. They share losses 70/30 and profits 50/50, and each must restore a deficit capital account. The partnership borrows \$50,000 on a recourse note and buys equipment for \$60,000. If the equipment became worthless, the \$60,000 loss would leave Sam with a \$35,000 deficit (\$7,000 - \$42,000) and Pat with a \$15,000 deficit (\$3,000 - \$18,000), which they would have to contribute to pay the lender. Sam's share of the note is \$35,000 and Pat's is \$15,000, the 70/30 loss ratio, not half each.

<MultipleChoice id="q-xxh68w">

Kim and Dana are the partners of Kodiak Partners, a general partnership. They share profits equally and losses 70% to Kim and 30% to Dana, their capital accounts are in the same 70:30 proportion, and each must restore any deficit in her capital account. At December 31, 2026, Kodiak owes \$100,000 on a recourse bank loan and \$60,000 on a nonrecourse mortgage on its building, which has a basis of \$90,000. Neither partner has guaranteed either loan. What is Kim's share of Kodiak's liabilities at December 31, 2026?

- \$70,000
  > This gives Kim her 70% of the recourse loan but leaves out her half of the nonrecourse mortgage, which also counts in her outside basis.
- \$80,000
  > This shares both loans by the profit ratio (\$50,000 + \$30,000). Recourse debt follows the economic risk of loss, which here tracks the 70% loss share.
- \$92,000
  > This reverses the two rules, sharing the recourse loan by profits (\$50,000) and the nonrecourse mortgage by losses (\$42,000).
- [o] \$100,000
  > Kim would have to cover 70% of the recourse loan in a constructive liquidation (\$70,000), and she shares the nonrecourse mortgage by profits (\$30,000).

In a constructive liquidation, every asset becomes worthless except the building, which goes to the mortgage lender in payment of the \$60,000 nonrecourse loan. The loss is allocated 70/30, and because the capital accounts are in the same proportion, Kim's deficit is \$70,000 and Dana's is \$30,000, exactly what they would have to contribute to pay the \$100,000 recourse loan. The nonrecourse mortgage, which neither partner has to pay, is shared by the profit ratio: \$30,000 each. Kim's share of Kodiak's liabilities is \$70,000 + \$30,000 = \$100,000, and Dana's is \$30,000 + \$30,000 = \$60,000.

</MultipleChoice>

#### Repaying a Partner's Loan {/* #repaying-a-partners-loan */}

A partner who lends money to her partnership wears two hats. As a lender, she gets her money back tax-free when the partnership repays the loan, and the interest is ordinary income to her (§707(a)). As a partner, she carried the whole loan in her outside basis, because it was allocated entirely to her. Repayment changes the second hat: the loan stops being a partnership liability, her share of liabilities falls by the amount repaid, and that decrease is a deemed distribution of money under §752(b). It reduces her outside basis, and any excess over basis is gain under §731(a). The repayment cash itself is not a distribution, so it is not counted a second time.

A reviewer who sees a partner's loan disappear from item K1 should therefore look for a matching reduction on the basis schedule. A partner with little basis apart from the loan can have a gain, even though she was simply repaid her own money: earlier losses used the basis the loan provided.

> **Example:** Kim lent Kodiak Partners \$20,000, and her outside basis is \$25,000, including the loan. When Kodiak repays the loan, the \$20,000 decrease in her share of liabilities reduces her basis to \$5,000. If her basis had been \$12,000, she would have recognized an \$8,000 gain.

<MultipleChoice id="q-h267ju">

Sarah is a limited partner in Grizzly Partners LP. At the start of 2027, her outside basis is \$10,000, which includes the \$30,000 she lent Grizzly on a note on which no other partner is liable. On December 31, 2027, Grizzly repays the loan in full, along with \$2,400 of interest for the year. Sarah's share of Grizzly's 2027 ordinary business income is \$6,000, she receives no distributions, and her share of Grizzly's other liabilities does not change. What amount of gain must Sarah recognize under §731 for 2027?

- \$0
  > This treats the repayment only as the return of a loan. Sarah does get her \$30,000 back tax-free as a lender, but the loan also leaves her share of liabilities, and that decrease is a deemed distribution of money.
- [o] \$14,000
  > The \$30,000 decrease in her share of liabilities is a deemed distribution of money, and it exceeds her \$16,000 of basis after the year's income by \$14,000.
- \$20,000
  > This tests the deemed distribution against Sarah's \$10,000 basis at the start of the year. Her \$6,000 share of the year's income increases basis first.
- \$44,000
  > This counts the cash Grizzly repaid as a distribution on top of the deemed distribution. The cash is the repayment of a debt, so only the \$30,000 decrease in liabilities reduces basis.

Sarah's basis of \$10,000 rises by her \$6,000 share of income to \$16,000. When Grizzly repays her loan, it is no longer a partnership liability, so her share of liabilities falls by \$30,000, a deemed distribution of money under §752(b). That exceeds her basis by \$14,000, which is gain under §731(a), and her basis ends at zero. The \$30,000 of cash is a tax-free repayment of the loan, and the \$2,400 of interest is ordinary income to her as a lender; neither changes her outside basis.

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

<MultipleChoice id="q-cyj5jj">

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

<MultipleChoice id="q-zkd4xc">

In January 2026, Taylor buys 30% of the stock of Cub Entertainment, an S corporation, from another shareholder for \$40,000: \$10,000 of cash and a \$30,000 note on which Taylor is not personally liable, secured only by the shares. Taylor does no work for Cub. Cub allocates a \$25,000 ordinary business loss to Taylor for 2026, and his only other passive activity produces \$4,000 of net income. What amounts of Cub's loss are suspended under the at-risk rules and under the passive activity rules, respectively?

- \$0; \$21,000
  > This counts the note as at risk. Taylor is not personally liable on it, and it is secured only by the stock, so only his \$10,000 of cash is at risk.
- \$15,000; \$0
  > This treats the loss as nonpassive. Taylor does not participate in Cub's business, so the loss that clears the at-risk limit is passive.
- [o] \$15,000; \$6,000
  > Only \$10,000 is at risk, so \$15,000 stops there. The \$10,000 left offsets \$4,000 of passive income, and \$6,000 is suspended.
- \$15,000; \$10,000
  > This suspends all of the passive loss. Passive losses are allowed to the extent of passive income, here the \$4,000 from Taylor's other activity.

Taylor's stock basis is his \$40,000 cost, which includes the note, so the whole \$25,000 clears the basis limit. His amount at risk is only the \$10,000 of cash, because nonrecourse borrowing secured by the interest itself is not at risk, so \$15,000 is suspended under §465. The \$10,000 that clears the at-risk limit is passive, because Taylor does not materially participate: \$4,000 offsets his passive income, and \$6,000 is suspended under §469. He deducts \$4,000, his stock basis falls to \$15,000, and his amount at risk falls to zero.

</MultipleChoice>

#### When the Amount at Risk Goes Negative {/* #when-the-amount-at-risk-goes-negative */}

Basis can never go below zero, but the amount at risk can. The two part ways when cash comes out of an activity financed with debt that counts for basis but not at risk, such as a seller's nonrecourse note. A distribution of that cash reduces both, and while basis may still cover it, the amount at risk can fall below zero. The owner has then deducted losses with money that is no longer at risk, and §465(e) takes the deductions back.

If the amount at risk is less than zero at the end of a year, the owner includes the deficit in gross income. The inclusion is limited to the losses from the activity deducted in earlier years, less any amounts recaptured before. The amount included restores the amount at risk to zero and is treated as a deduction from the same activity in the next year, where it must clear the at-risk limit again. Recapture is a matter of timing: the owner gives the deduction back now and can take it again when more is at risk.

> **Example:** Taylor's amount at risk in an equipment-leasing partnership is \$5,000, and his outside basis is \$40,000, including his share of nonrecourse seller financing. He deducted \$25,000 of losses from the partnership in earlier years. This year the partnership has no income or loss and distributes \$12,000 to him. His basis falls to \$28,000, so the distribution is tax-free under §731, but his amount at risk falls \$7,000 below zero. Taylor includes \$7,000 in income, his amount at risk returns to zero, and he carries a \$7,000 deduction to next year.

<MultipleChoice id="q-pnhb6c">

Pat is a limited partner in Panda Warehouses LP. At the start of 2026, his amount at risk is \$6,000 and his outside basis is \$46,000, which includes a \$40,000 share of a nonrecourse note Panda gave the seller of one warehouse. Losses from Panda that Pat deducted in earlier years total \$30,000, and none has been recaptured. For 2026, Pat's share of Panda's net rental income is \$4,000, and Panda distributes \$25,000 of cash to him. What amount must Pat include in gross income under the at-risk recapture rule for 2026?

- \$0
  > This tests the distribution only against outside basis, which it does not exceed. The amount at risk, which leaves out the seller note, is tested separately and falls below zero.
- [o] \$15,000
  > The amount at risk falls \$15,000 below zero (\$6,000 + \$4,000 - \$25,000), and the \$30,000 of earlier losses is more than enough to cover the recapture.
- \$19,000
  > This leaves out the \$4,000 of rental income, which increases the amount at risk before the year-end test.
- \$30,000
  > This recaptures all of the losses deducted in earlier years. The \$30,000 is only the ceiling; the amount included is the deficit in the amount at risk.

Pat's outside basis is \$46,000 + \$4,000 - \$25,000 = \$25,000, so the distribution is tax-free under §731. His amount at risk, which does not include the seller note, is \$6,000 + \$4,000 - \$25,000, or \$15,000 below zero. Under §465(e), the \$15,000 deficit is included in gross income, because it does not exceed the \$30,000 of losses he deducted in earlier years. His amount at risk returns to zero, and the \$15,000 becomes a deduction from Panda in 2027, subject to the at-risk limit again.

</MultipleChoice>

<MultipleChoice id="q-z4haze">

At the end of 2026, Pat's amount at risk in Panda Warehouses LP fell \$15,000 below zero, and he included \$15,000 in gross income under the at-risk recapture rule. In 2027, Pat contributes \$10,000 of cash to Panda, and his share of Panda's net rental loss is \$8,000. His outside basis at the start of 2027 is \$25,000, and his share of Panda's liabilities does not change during the year. What amount of Pat's 2027 losses and deductions from Panda clears the at-risk limit?

- \$0
  > This leaves the amount at risk \$15,000 below zero, so the \$10,000 contribution does not lift it above zero. The recapture restored it to zero at the end of 2026.
- \$8,000
  > This treats the recaptured \$15,000 as gone for good. It becomes a deduction from Panda in 2027, alongside the \$8,000 loss.
- [o] \$10,000
  > The recapture restored the amount at risk to zero, and the \$10,000 contribution brings it to \$10,000, against \$23,000 of losses and deductions.
- \$23,000
  > This lets the recaptured \$15,000 skip the at-risk limit. The deduction carried to 2027 is allowed only to the extent Pat is at risk that year.

Pat starts 2027 with nothing at risk, because the 2026 recapture brought his amount at risk back to zero. The \$10,000 contribution raises it to \$10,000. Against it come the \$8,000 loss for 2027 and the \$15,000 deduction carried from the recapture, \$23,000 in all, so \$10,000 clears the at-risk limit and \$13,000 is suspended under §465. Basis is not a problem: Pat's \$35,000 of outside basis covers the \$8,000 loss, and the recaptured amount already reduced basis when it was first deducted. Whatever clears the at-risk limit still faces the passive activity rules, because Pat is a limited partner in a rental activity.

</MultipleChoice>

### Suspended Losses in Later Years {/* #suspended-losses-in-later-years */}

A suspended loss does not expire, but it comes back only under the rule that stopped it, which is why a reviewer checks that each carryforward sits under the right limit. A loss suspended under the basis limit is treated as a loss of the next year (§1366(d)(2); for partners, Reg. §1.704-1(d)(1)), so it goes through that year's schedule in the usual order, after the year's income and distributions; for an S corporation shareholder, it also counts among the decreases when the net increase that restores debt basis is figured. A loss suspended under the at-risk rules comes back when the amount at risk rises. A passive loss comes back against passive income in a later year, or in full when the owner disposes of the entire interest to an unrelated party in a fully taxable transaction (§469(g)).

A sale treats these carryforwards very differently. A loss suspended under §1366(d) is personal to the shareholder and can be used only while the shareholder holds stock in that corporation whose basis can be restored. It does not pass to a buyer, so it is lost when the shareholder sells all of the stock; the only exception is a transfer to a spouse, or to a former spouse incident to a divorce, who inherits it. Losses that cleared basis and stopped at the passive limit are freed by the same sale.

<MultipleChoice id="q-s3akkv">

Sam owns 40% of the stock of Grizzly Inc., an S corporation in which he does not materially participate. He enters 2027 with a stock basis of zero, \$8,000 of Grizzly losses suspended under the basis limit (§1366(d)), and \$12,000 of Grizzly losses that cleared the basis and at-risk limits but are suspended under the passive activity rules. On January 2, 2027, he sells all of his Grizzly stock to an unrelated buyer for \$5,000, and Grizzly has no items of income or loss for 2027. What amount of the carried-forward losses does Sam lose permanently?

- \$0
  > This assumes the sale frees both carryforwards. It frees the passive losses, but losses suspended for lack of basis can be used only while Sam holds stock whose basis can be restored.
- [o] \$8,000
  > The \$12,000 of passive losses is deductible in full on the sale, but the \$8,000 suspended under the basis limit can never be used once Sam owns no Grizzly stock.
- \$12,000
  > This reverses the two rules. A fully taxable sale to an unrelated party releases passive losses; basis-limited S corporation losses are what the sale cuts off.
- \$20,000
  > This treats both carryforwards as lost. A complete, fully taxable disposition to an unrelated buyer releases the suspended passive losses from that activity.

Each carryforward follows its own limit. Losses suspended under §469 are released in full when Sam sells his entire interest in a fully taxable transaction to an unrelated party, so he deducts the \$12,000 in 2027. Losses suspended under §1366(d) carry forward only while Sam owns Grizzly stock and can be used only if his basis is restored. They do not pass to the buyer, so the \$8,000 is lost. Sam also reports a \$5,000 capital gain on the sale, because his stock basis is zero.

</MultipleChoice>

<MultipleChoice id="q-k86h66">

At the start of 2027, Pat's outside basis in Kodiak Partners is zero, and she carries forward a \$24,000 ordinary loss suspended under §704(d). Her 2027 Schedule K-1 shows \$10,000 of ordinary business income, \$1,000 of tax-exempt interest, and \$4,000 of cash distributions, and item K1 shows her share of Kodiak's liabilities rising from \$30,000 to \$38,000. Kodiak allocates her no loss for 2027. What amount of the suspended loss can Pat deduct in 2027?

- \$7,000
  > This leaves out the \$8,000 increase in Pat's share of liabilities, which is treated as a contribution of money and increases her basis.
- [o] \$15,000
  > Basis rises to \$19,000 from the income, the tax-exempt interest, and the new debt; the distribution takes it to \$15,000, and the carried loss uses that.
- \$19,000
  > This applies the carried loss before the distribution. A suspended loss is treated as a loss of 2027, so it comes after that year's distributions.
- \$24,000
  > This releases the whole carryforward. A suspended loss is deductible only to the extent Pat has basis at the end of the year.

A loss suspended under §704(d) is treated as a loss of the next year, so it goes through the 2027 schedule in the usual order. Increases come first: \$10,000 of income, \$1,000 of tax-exempt interest, and the \$8,000 increase in her share of liabilities, for \$19,000. The \$4,000 distribution reduces basis to \$15,000, and the carried loss uses that, so Pat deducts \$15,000 (subject to the at-risk and passive limits) and carries \$9,000 to 2028. She also reports the \$10,000 of ordinary income.

</MultipleChoice>

#### Gifts and Deaths {/* #gifts-and-deaths */}

A gift or a death also ends an owner's interest, and each carryforward again follows its own limit. A loss suspended under §1366(d) is personal to the shareholder (Reg. §1.1366-2(a)(5)). It cannot follow the stock to a donee or an heir, so it is lost when the shareholder gives the stock away or dies holding it; only a spouse, or a former spouse who receives the stock incident to a divorce, takes it over.

Passive losses that cleared the basis and at-risk limits are not simply lost, but neither a gift nor a death releases them the way a fully taxable sale to an unrelated party does. On a gift, the suspended passive losses are added to the basis of the interest immediately before the transfer, the donee takes that basis, and nobody ever deducts them (§469(j)(6)). At death, the losses are deductible on the decedent's final return only to the extent they exceed the step-up in basis the heir receives under §1014; the rest are never deductible (§469(g)(2)).

> **Example:** Kim dies holding Cub Inc. stock with a basis of \$2,000 and an FMV of \$10,000, and \$20,000 of passive losses from Cub are suspended. The step-up is \$8,000, so \$12,000 of the losses is deductible on her final return. Had she given the stock to her son instead, his basis would have been \$22,000 (\$2,000 + \$20,000), though for figuring a loss it could not exceed the stock's \$10,000 FMV at the time of the gift.

<MultipleChoice id="q-wzvgg8">

Jordan owns 30% of the stock of Bear Co., an S corporation in which he does not materially participate. At the start of 2027, his stock basis is zero, and he carries forward \$5,000 of Bear Co. losses suspended under the basis limit (§1366(d)) and \$18,000 of Bear Co. losses that cleared the basis and at-risk limits but are suspended under the passive activity rules. On January 2, 2027, when the stock is worth \$40,000, Jordan gives all of it to his daughter. Bear Co. has no items of income or loss for 2027. What is the daughter's basis in the stock?

- \$0
  > This carries over Jordan's zero basis without adjustment. On a gift, the suspended passive losses are added to the basis of the interest just before the transfer.
- \$5,000
  > This adds the losses suspended under the basis limit, which are personal to Jordan and lost on the gift. The passive losses are the ones added to basis.
- [o] \$18,000
  > The \$18,000 of suspended passive losses is added to Jordan's zero basis immediately before the gift, and the daughter takes that basis.
- \$40,000
  > This steps the basis up to FMV, the rule for property acquired from a decedent. A donee takes the donor's basis, adjusted for the passive losses.

On a gift of an interest in a passive activity, the suspended passive losses are not deductible by anyone; instead, they increase the basis of the interest immediately before the transfer (§469(j)(6)). Jordan's basis becomes \$18,000, and his daughter takes it under §1015; because the stock's \$40,000 FMV exceeds that basis, the same \$18,000 applies for figuring a gain or a loss. The \$5,000 suspended under §1366(d) is personal to Jordan and is lost, because a gift to a child is not a transfer to a spouse or former spouse.

</MultipleChoice>

<MultipleChoice id="q-muns4e">

Alex owns 25% of the stock of Polar Inc., an S corporation in which he does not materially participate. At his death on March 1, 2027, his stock basis is zero, and he carries forward \$9,000 of Polar losses suspended under the basis limit (§1366(d)) and \$14,000 of Polar losses that cleared the basis and at-risk limits but are suspended under the passive activity rules. The stock is worth \$11,000 at his death and passes to his son. Polar has no items of income or loss for 2027 before his death. What amount of the carried-forward losses is deductible on Alex's final return?

- [o] \$3,000
  > The passive losses are deductible only to the extent they exceed the \$11,000 step-up his son receives, and the basis-limited losses are lost.
- \$12,000
  > This reduces both carryforwards by the step-up. The \$9,000 suspended under §1366(d) is personal to Alex and is lost at his death; only the passive losses survive, reduced by the step-up.
- \$14,000
  > This releases all of the passive losses, as on a fully taxable sale to an unrelated buyer. At death, they are deductible only to the extent they exceed the step-up in basis.
- \$23,000
  > This deducts both carryforwards in full. Losses suspended for lack of basis end with the shareholder, and passive losses are reduced by the step-up.

At death, suspended passive losses are deductible on the final return only to the extent they exceed the increase in basis under §1014 (§469(g)(2)). The son's basis is the stock's \$11,000 FMV, against Alex's zero basis, so the step-up is \$11,000, and \$14,000 - \$11,000 = \$3,000 is deductible; the other \$11,000 is never deductible. The \$9,000 suspended under §1366(d) is personal to Alex, does not pass to his son, and is lost.

</MultipleChoice>

---

## Exercise 1: Sun Bear Outfitters Inc. (Stock and Debt Basis) {/* #exercise-1-sun-bear-outfitters-inc-stock-and-debt-basis */}

{/* #q-t7f52e */}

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

<MultipleChoice id="q-c59m4z">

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

<MultipleChoice id="q-sxxaeh">

Jordan owns all of the stock of Bear Co., an S corporation. After the year's income items, distributions, and nondeductible expenses, his stock basis is \$12,000, and his debt basis is \$8,000, the reduced basis of a \$20,000 note Bear Co. owes him. His Schedule K-1 also shows the following loss and deduction items:

| Item | Amount |
|---|---:|
| Ordinary business loss | \$24,000 |
| Net §1231 loss | 6,000 |
| Cash charitable contributions | 10,000 |

What amount of the ordinary business loss is allowed under the basis limitation?

- \$7,200
  > This uses stock basis alone. Once stock basis is gone, losses and deductions reduce debt basis, so \$20,000 of basis is available.
- [o] \$12,000
  > The \$20,000 of stock and debt basis covers half of the \$40,000 of losses and deductions, so half of each item, including \$12,000 of the ordinary loss, is allowed.
- \$16,000
  > This leaves the charitable contributions out of the allocation. They are separately stated deductions that share the basis limit pro rata with the losses.
- \$20,000
  > This applies all of the basis to the ordinary loss first. When basis is short, the allowed amount is spread pro rata over every loss and deduction item.

Jordan's \$20,000 of basis (\$12,000 of stock and \$8,000 of debt) must absorb \$40,000 of losses and deductions, so 50% of each item is allowed: \$12,000 of the ordinary loss, \$3,000 of the §1231 loss, and \$5,000 of the charitable contributions. The other \$20,000 carries forward item by item, keeping its character, as Form 7203, Part III shows. Both stock basis and debt basis end at zero.

</MultipleChoice>

#### Dana's Basis and Holding Period in the Distributed Stock {/* #danas-basis-and-holding-period-in-the-distributed-stock */}

The corrected schedule settles one more figure that Dana's file needs: her basis in what she received. A shareholder who receives property from a corporation, S or C, takes it at its FMV (§301(d)), so Dana's basis in the publicly traded stock is \$30,000, the same amount that reduced her stock basis in Sun Bear. Her holding period starts the day after the distribution. Sun Bear's holding period since 2021 does not carry over, because her basis is not determined by reference to Sun Bear's, so if she sells the stock within a year of receiving it, her gain or loss is short-term.

A partner who receives the same property gets the opposite treatment on both counts. Jamie, in Exercise 2, takes the stock at Grizzly's basis, limited to his remaining outside basis (here zero), and his holding period includes Grizzly's (§735(b)). The difference follows from how each entity is taxed on the distribution. An S corporation recognizes its built-in gain under §311(b), and the shareholder is taxed on it through the K-1, so the property comes out with a fresh FMV basis and a fresh holding period. A partnership recognizes nothing, so the built-in gain stays in the property, and the partner takes over the partnership's basis and holding period along with it.

<MultipleChoice id="q-zdb7mx">

On November 1, 2026, Polar Inc., an S corporation, distributes publicly traded stock to Alex, its only shareholder. Polar bought the stock in 2020 for \$15,000, and it is worth \$40,000 on the date of the distribution. Alex's stock basis in Polar is large enough that the distribution is tax-free. On April 1, 2027, Alex sells the stock for \$43,000. What gain does Alex recognize on the sale?

- [o] \$3,000 short-term capital gain
  > Alex took the stock at its \$40,000 FMV, and his holding period began on November 2, 2026, so he held it for less than a year.
- \$3,000 long-term capital gain
  > This adds Polar's holding period to Alex's, the rule for property a partnership distributes. A shareholder's FMV basis comes with a new holding period.
- \$28,000 long-term capital gain
  > This applies the partnership rules: Polar's \$15,000 basis and its holding period. A shareholder takes distributed property at FMV, and Polar's \$25,000 gain already passed through to Alex.
- \$28,000 short-term capital gain
  > This starts a new holding period but carries over Polar's \$15,000 basis. A shareholder takes property distributed by a corporation at its FMV.

Polar recognizes a \$25,000 gain under §311(b) when it distributes the stock, and the gain passes through to Alex on his K-1, increasing his stock basis before the distribution reduces it by the \$40,000 FMV. Alex's basis in the stock he receives is its \$40,000 FMV (§301(d)), and because that basis is not determined by reference to Polar's, his holding period begins the day after the distribution. Selling for \$43,000 on April 1, 2027, he has a \$3,000 short-term capital gain. A partner who received the same stock would take the partnership's basis and add its holding period to his own.

</MultipleChoice>

---

## Exercise 2: Grizzly Partners LP (Partner Basis) {/* #exercise-2-grizzly-partners-lp-partner-basis */}

{/* #q-c7w5eg */}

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

<MultipleChoice id="q-hcb2wt">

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

<MultipleChoice id="q-zdfa4b">

Kim is a partner in Kodiak Partners. Her outside basis is \$20,000 immediately before a nonliquidating distribution of \$14,000 of cash and stock in a privately held company that is not a marketable security (Kodiak's basis \$9,000, FMV \$15,000). Kodiak bought the stock several years ago, and the distribution is not part of a disguised sale. Two years later, Kim sells the stock for \$16,000. What gain does Kim recognize on the sale?

- \$1,000
  > This gives Kim a basis equal to the stock's \$15,000 FMV, the rule for property an S corporation distributes. A partner takes distributed property at the partnership's basis, limited to her remaining outside basis.
- \$7,000
  > This gives Kim Kodiak's \$9,000 basis. After the \$14,000 of cash, she has only \$6,000 of outside basis left, and the stock's basis cannot exceed it.
- [o] \$10,000
  > The cash reduces Kim's outside basis to \$6,000, which caps her basis in the stock, so the sale for \$16,000 produces a \$10,000 gain.
- \$16,000
  > This gives the stock no basis. Cash comes out first, but the \$6,000 of basis left after it goes to the stock.

Cash comes out of outside basis first: \$20,000 - \$14,000 = \$6,000. The stock then takes the lesser of Kodiak's \$9,000 basis and Kim's \$6,000 of remaining basis, so its basis is \$6,000, her outside basis falls to zero (§732(a)(2)), and neither Kim nor Kodiak recognizes gain on the distribution. The \$3,000 of basis the stock lost in the distribution shows up later as extra gain: \$16,000 - \$6,000 = \$10,000 when Kim sells.

</MultipleChoice>

#### The §734(b) Adjustment {/* #the-734b-adjustment */}

Exercise 2 leaves one loose end: the \$12,000 of basis the distributed stock lost. Without an election, it simply drops out, and Grizzly's remaining assets carry more built-in gain than the partners' outside bases reflect. With a §754 election in effect, the partnership repairs the mismatch under §734(b). After a distribution, it increases the basis of its remaining property by the gain the distributee recognized under §731(a)(1), plus any excess of the partnership's basis in the distributed property over the distributee's basis in it. A liquidating distribution can call for a decrease instead, by any loss the distributee recognizes and any excess of the distributee's basis in the property over the partnership's. Without the election, no adjustment is made, except that a decrease of more than \$250,000 is required anyway. Under §755, an increase from the distributee's gain, or from basis lost on a capital asset, goes to the partnership's remaining capital assets and §1231 property.

In Exercise 2, if Grizzly has a §754 election, its adjustment is Jamie's \$10,000 of §731 gain plus the \$12,000 by which Grizzly's basis in the stock exceeds Jamie's zero basis, or \$22,000, added to the basis of the gym building and Grizzly's other capital gain property. The adjustment belongs to the partnership as a whole, so it benefits Sarah as well as Jamie, unlike a §743(b) adjustment, which belongs only to the partner who bought or inherited an interest.

<MultipleChoice id="q-kq3tjj">

Kim's outside basis in Kodiak Partners is \$24,000 immediately before a nonliquidating distribution of \$30,000 of cash and a parcel of land Kodiak holds as an investment (Kodiak's basis \$15,000, FMV \$25,000). Kodiak has a §754 election in effect, and the distribution is not part of a disguised sale. By what amount does Kodiak increase the basis of its remaining property under §734(b)?

- \$0
  > This assumes an adjustment needs a gain or loss to Kodiak. With a §754 election, Kodiak adjusts for Kim's gain and for the basis the land lost, even though Kodiak itself recognizes nothing.
- \$6,000
  > This counts Kim's §731 gain but leaves out the \$15,000 of Kodiak's basis in the land that Kim could not take.
- \$15,000
  > This counts the basis the land lost but leaves out Kim's \$6,000 of §731 gain, which also increases the basis of Kodiak's remaining property.
- [o] \$21,000
  > Kodiak adds Kim's \$6,000 of §731 gain and the \$15,000 by which its basis in the land exceeds Kim's zero basis.

The \$30,000 of cash exceeds Kim's \$24,000 outside basis by \$6,000, which is gain under §731(a)(1), and no basis is left for the land, so Kim takes it at zero. With a §754 election in effect, Kodiak increases the basis of its remaining property by both amounts: \$6,000 + (\$15,000 - \$0) = \$21,000. The land's \$25,000 FMV does not enter the calculation. Under §755, the increase goes to Kodiak's remaining capital assets and §1231 property.

</MultipleChoice>

---

## Exercise 3: Riley's Loss Limitations {/* #exercise-3-rileys-loss-limitations */}

{/* #q-y7cjrb */}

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

<MultipleChoice id="q-ruvbxx">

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

<MultipleChoice id="q-hqxudd">

Riley, who is single, had an excess business loss of \$44,000 for 2026 under §461(l), and he has no other net operating loss. For 2027, his taxable income computed without any net operating loss deduction and without the QBI deduction is \$50,000. What amount of net operating loss can Riley deduct in 2027?

- \$0
  > This treats the excess business loss as permanently disallowed. Section 461(l) only defers it: the excess becomes part of the net operating loss carried to the next year.
- \$35,200
  > This applies the 80% limit to the loss instead of to taxable income. The limit is 80% of taxable income computed without the NOL deduction.
- [o] \$40,000
  > The NOL deduction is limited to 80% of the \$50,000 of taxable income, and the other \$4,000 of the NOL carries to 2028.
- \$44,000
  > This deducts the whole carryforward. A net operating loss arising after 2017 can offset no more than 80% of taxable income in the year it is used.

An excess business loss is added back on Form 461 and becomes a net operating loss carryforward to the next year, where it follows the ordinary NOL rules rather than §461(l) again. For an NOL arising after 2017, the deduction is limited to 80% of taxable income computed without the NOL and QBI deductions: 80% × \$50,000 = \$40,000. Riley deducts \$40,000 in 2027 and carries the other \$4,000 forward with no time limit.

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

<MultipleChoice id="q-ys2b3t">

Alex owns all of the stock of Polar Inc., an S corporation. A reviewer is checking that Alex's 2026 return picks up every gain from his investment in Polar. Which of the following gains must Alex report even though it does not appear on his Schedule K-1 from Polar?

- Polar's gain on distributing appreciated land to him
  > Polar recognizes this gain under §311(b), and it passes through on the K-1 like any other corporate gain.
- Polar's gain on selling equipment used in its business
  > This is Polar's §1231 gain (and any depreciation recapture), which Polar reports on the K-1.
- Polar's gain on selling stock it held as an investment
  > This is Polar's capital gain, which passes through on the K-1 as a separately stated item.
- [o] Gain on Polar's repayment of his reduced-basis loan
  > A loan repayment is a transaction between Polar and Alex, not a corporate item, so Alex computes the gain himself from his debt basis.

Gains that Polar realizes on its own property pass through on the K-1, whatever their character. Gains that arise from Alex's own dealings with Polar do not: a §357(c) gain when he contributes property subject to liabilities in excess of its basis, capital gain on a distribution in excess of his stock basis, and gain when Polar repays a loan whose debt basis earlier losses have reduced. The K-1 reports the repayment itself (box 16, code E), but the gain comes from Alex's Form 7203.

</MultipleChoice>

<MultipleChoice id="q-t5ecge">

Jordan is a limited partner in Panda Warehouses LP, which owns and leases warehouses, and he does no work for it. At the start of 2026, his amount at risk is \$50,000 and his outside basis is \$65,000, which includes a \$15,000 share of a nonrecourse note Panda gave the seller of one warehouse. His 2026 Schedule K-1 shows a \$30,000 net rental real estate loss and no other items, and his share of Panda's liabilities does not change. His only other passive activity produces \$12,000 of net income. What amount at risk should Jordan's Form 6198 carry forward to 2027?

- [o] \$20,000
  > The whole \$30,000 loss clears the at-risk limit, so it reduces the amount at risk even though the passive rules suspend \$18,000 of it.
- \$35,000
  > This is Jordan's ending outside basis, which includes the seller note. The amount at risk leaves out nonrecourse debt that is not qualified nonrecourse financing.
- \$38,000
  > This reduces the amount at risk only by the \$12,000 Jordan deducts. It falls by every dollar that clears the at-risk limit, including the part the passive rules then suspend.
- \$50,000
  > This leaves the amount at risk unchanged, as if only contributions, distributions, and debt moved it. Losses that clear the at-risk limit reduce it, just as they reduce basis.

The loss clears basis (\$65,000) and the amount at risk (\$50,000) in full, then meets the passive limit: \$12,000 offsets Jordan's passive income, and \$18,000 is suspended under §469. Both running balances fall by the whole \$30,000 that cleared them, so his outside basis ends at \$35,000 and his amount at risk at \$20,000. Carrying \$38,000 forward would let \$18,000 of at-risk amount that this loss already used support a second loss.

</MultipleChoice>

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

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-srugaf">

Kim owns all of the stock of Cub Inc., an S corporation with no accumulated E&P. At the start of 2026, her stock basis is \$20,000 and her debt basis is \$10,000, the full face amount of a note Cub owes her. During 2026, Cub distributes land to Kim that has an FMV of \$40,000 and a basis to Cub of \$25,000, and it recognizes the gain on the distribution. Cub's only other items for 2026 are \$2,000 of nondeductible expenses and a \$30,000 ordinary business loss, and Kim has not made the Reg. §1.1367-1(g) election. What amount of the ordinary loss can Kim deduct under the basis limitation, and what gain does she recognize because the distribution exceeds her stock basis, respectively?

- [o] \$8,000; \$5,000
  > Cub's \$15,000 gain raises stock basis to \$35,000, the land comes out at its \$40,000 FMV with a \$5,000 excess, and the nondeductible expenses leave \$8,000 of debt basis for the loss.
- \$8,000; \$20,000
  > This leaves out Cub's \$15,000 gain on the land, which passes through and increases stock basis before the distribution reduces it.
- \$10,000; \$5,000
  > This lets the nondeductible expenses stop at zero stock basis. Once stock basis is gone, they reduce debt basis, just as losses do.
- \$18,000; \$0
  > This reduces stock basis by Cub's \$25,000 basis in the land. A distribution of property reduces stock basis by its FMV.

Cub recognizes a \$15,000 gain under §311(b) (\$40,000 - \$25,000), which passes through and raises Kim's stock basis to \$35,000. The distribution reduces stock basis by the land's \$40,000 FMV, so the \$5,000 excess is capital gain and stock basis is zero; distributions never reduce debt basis. The nondeductible expenses come next and, with no stock basis left, reduce debt basis from \$10,000 to \$8,000. The \$30,000 loss then uses the \$8,000 of debt basis, and \$22,000 is suspended. Kim's basis in the land is its \$40,000 FMV.

</MultipleChoice>

<MultipleChoice id="q-w2zbpb">

Sam owns all of the stock of Grizzly Inc., an S corporation with no accumulated E&P, and lent it \$25,000 on a written note in 2023. Losses in earlier years reduced his stock basis to zero and his debt basis to \$10,000, and he has no losses carried forward. For 2026, Grizzly reports \$12,000 of ordinary business income and no other items, distributes \$15,000 of cash to Sam, and repays none of the note. What gain does Sam recognize on the distribution, and what is his debt basis at December 31, 2026, respectively?

- \$0; \$7,000
  > This lets the part of the distribution that exceeds stock basis reduce debt basis. Distributions reduce only stock basis, and any excess is gain.
- [o] \$3,000; \$10,000
  > The distribution exceeds the year's income, so there is no net increase to restore debt basis; the income goes to stock basis, and the \$3,000 excess distribution is capital gain.
- \$15,000; \$10,000
  > This tests the distribution against the zero stock basis at the start of the year. The year's income increases stock basis before distributions reduce it.
- \$15,000; \$22,000
  > This restores debt basis with all \$12,000 of income. Only a net increase, income in excess of the year's distributions and other decreases, restores debt basis.

A reduction in debt basis is restored only by a net increase: the amount by which the year's income items exceed its decreases, distributions included. Grizzly's \$12,000 of income is less than the \$15,000 distribution, so there is no net increase, and debt basis stays at \$10,000. The income increases stock basis to \$12,000, the distribution reduces it to zero, and the \$3,000 excess is capital gain. Until a later net increase restores debt basis, 60% of every dollar Grizzly repays on the note will be gain.

</MultipleChoice>

<MultipleChoice id="q-v3butn">

Kim's outside basis in Kodiak Partners is \$5,000 when she contributes land with an adjusted basis of \$12,000 and an FMV of \$60,000, subject to a \$40,000 recourse mortgage that Kodiak assumes. After the contribution, Kim's share of the mortgage as a partnership liability is \$20,000, and her share of Kodiak's other liabilities does not change. The mortgage was placed on the land several years ago, and the contribution is not part of a disguised sale. What gain does Kim recognize on the contribution?

- [o] \$3,000
  > The net relief of \$20,000 (\$40,000 assumed less her \$20,000 share) exceeds her \$17,000 of basis (\$5,000 + \$12,000) by \$3,000.
- \$8,000
  > This tests the net relief against the land's \$12,000 basis alone. The deemed distribution reduces Kim's whole outside basis, including the \$5,000 she had before.
- \$20,000
  > This taxes the whole net relief from the mortgage. A deemed distribution of money is gain only to the extent it exceeds outside basis.
- \$28,000
  > This applies the S corporation rule of §357(c), comparing the whole mortgage with the land's basis. A partner nets her share of the assumed debt against the relief and tests the result against her whole outside basis.

When Kodiak assumes the mortgage, Kim is relieved of \$40,000 of debt, a deemed distribution of money, and she takes on a \$20,000 share of it as a partnership liability, a deemed contribution. Only the net \$20,000 decrease reduces her basis. Her basis before it is \$5,000 + \$12,000 = \$17,000, so \$3,000 is gain under §731(a), and her outside basis ends at zero. Had she contributed the same land to an S corporation she controlled, §357(c) would have made the whole \$28,000 excess of the mortgage over the land's basis gain.

</MultipleChoice>

<MultipleChoice id="q-jkjcj7">

Kodiak Partners LP has two partners: Sam, the general partner, and Pat, a limited partner with a 40% share of profits and losses. Excess nonrecourse liabilities are shared by profit shares. At December 31, 2026, Kodiak owes \$100,000 on a recourse bank loan, on which Sam alone bears the economic risk of loss, and \$50,000 on a nonrecourse mortgage on its office building. Not counting her share of liabilities, Pat's outside basis before the year's loss is \$10,000. Kodiak's 2026 ordinary business loss is \$200,000, and Pat's 40% share is \$80,000. What amount of Pat's share of the loss is allowed under the basis limitation?

- \$10,000
  > This leaves Pat's share of Kodiak's liabilities out of her basis. A limited partner's outside basis includes her share of the nonrecourse debt.
- [o] \$30,000
  > Pat's basis is her \$10,000 plus 40% of the \$50,000 nonrecourse mortgage; the recourse loan belongs to Sam, who bears its risk of loss.
- \$50,000
  > This reverses the two sharing rules, giving Pat 40% of the recourse loan and none of the mortgage. Recourse debt goes to the partner who bears the risk of loss, and nonrecourse debt is shared by profits.
- \$70,000
  > This shares the recourse loan by profit shares too. Sam, the general partner, bears its economic risk of loss, so none of it is Pat's.

Pat's outside basis includes her share of Kodiak's liabilities. The recourse loan is allocated entirely to Sam, the general partner who bears its economic risk of loss. The nonrecourse mortgage is shared by profits, so Pat's share is 40% × \$50,000 = \$20,000, and her basis is \$10,000 + \$20,000 = \$30,000. She can deduct \$30,000 under §704(d), subject to the at-risk and passive activity limits that come next, and carries the other \$50,000 forward.

</MultipleChoice>

<MultipleChoice id="q-mzfjwj">

Kim and Alex are married and file a joint return for 2026. Kim owns all of the stock of Cub Inc., an S corporation in which she materially participates, and her Schedule K-1 shows a \$700,000 ordinary business loss. Her stock and debt basis before the loss total \$600,000, all of it at risk. Alex has \$200,000 of wages and \$50,000 of net income from a consulting business he runs as a sole proprietor. The excess business loss threshold for 2026 is \$256,000 (\$512,000 on a joint return). What is the couple's excess business loss for 2026?

- [o] \$38,000
  > Only the \$600,000 that clears the basis limit reaches §461(l); net of Alex's \$50,000 of business income, it exceeds the \$512,000 joint threshold by \$38,000.
- \$88,000
  > This leaves out Alex's consulting income. On a joint return, the limit compares the spouses' combined business deductions with their combined business income.
- \$138,000
  > This applies §461(l) to the whole \$700,000 loss. The excess business loss limit applies last, to the \$600,000 that cleared the basis limit; the other \$100,000 waits under §1366(d).
- \$294,000
  > This uses the threshold for a single taxpayer. A joint return uses \$512,000 for 2026.

The loss passes the basis limit first: \$600,000 is allowed and \$100,000 is suspended under §1366(d). The \$600,000 is at risk and nonpassive, so all of it reaches §461(l). On a joint return the spouses' business items are combined: \$600,000 of business deductions less Alex's \$50,000 of business income is a \$550,000 net business loss, \$38,000 more than the \$512,000 threshold. Alex's wages are not business income. The couple deducts \$562,000 in 2026, and the \$38,000 becomes part of their net operating loss carryforward to 2027.

</MultipleChoice>

<MultipleChoice id="q-wsywcd">

Taylor owns 30% of the stock of Cub Entertainment, an S corporation with no accumulated E&P in which he does not materially participate, and he has no other passive activities. His stock basis was \$18,000 at the start of 2026, and Cub allocated him an \$18,000 ordinary loss for 2026, all of which cleared the basis and at-risk limits and was suspended under the passive activity rules. For 2027, Cub allocates him \$4,000 of ordinary business income and \$1,000 of tax-exempt interest, and it distributes \$3,000 of cash to him. What amount of the suspended passive loss can Taylor deduct in 2027, and what is his stock basis at December 31, 2027, respectively?

- \$0; \$2,000
  > This holds the passive loss until Taylor disposes of his stock. Suspended passive losses are also allowed against passive income in a later year, and Cub's \$4,000 of income is passive.
- \$4,000; \$0
  > This reduces stock basis a second time when the passive loss is deducted. The loss already reduced basis in 2026, when it cleared the basis limit.
- [o] \$4,000; \$2,000
  > Cub's \$4,000 of passive income frees \$4,000 of the suspended loss, and stock basis is \$5,000 of increases less the \$3,000 distribution.
- \$4,000; \$20,000
  > This treats the suspended passive loss as never having reduced basis. Basis falls by every loss that clears the basis limit, even when a later limit suspends it.

Taylor's 2026 loss cleared the basis limit, so his stock basis fell to zero at the end of 2026 even though the passive rules suspended the deduction. In 2027, the \$4,000 of ordinary income and \$1,000 of tax-exempt interest raise basis to \$5,000, and the \$3,000 distribution, which is tax-free, reduces it to \$2,000. The \$4,000 of income from Cub is passive income, so Taylor deducts \$4,000 of the suspended loss and carries \$14,000 to 2028. The tax-exempt interest is not passive income.

</MultipleChoice>

<MultipleChoice id="q-egk58h">

Kim owns all of the stock of Cub Inc., an S corporation, and has no debt basis. Her 2025 Form 7203 ends with stock basis of zero and carries forward \$12,000 of losses suspended under the basis limit: a \$9,000 ordinary business loss and a \$3,000 net capital loss. For 2026, Cub reports \$6,000 of ordinary business income and no other items, and it makes no distributions. What amounts of the carried-forward ordinary loss and capital loss clear the basis limit in 2026, respectively?

- \$3,000; \$3,000
  > This applies basis to the capital loss first. When basis cannot absorb every loss item, it is spread over the items in proportion to their amounts.
- [o] \$4,500; \$1,500
  > The \$6,000 of basis covers half of the \$12,000 of carried losses, so half of each item, \$4,500 and \$1,500, clears the limit.
- \$6,000; \$0
  > This applies basis to the ordinary loss first. The allowed amount is spread pro rata over all the loss items, keeping each one's character.
- \$9,000; \$3,000
  > This releases both carryforwards in full. A suspended loss is allowed only to the extent of basis in the year it is carried to, here \$6,000.

Losses suspended under §1366(d) are treated as incurred in 2026, so they go through the 2026 schedule after the year's income: Cub's \$6,000 of income gives Kim \$6,000 of stock basis to absorb \$12,000 of carried losses. When basis falls short, the allowed amount is spread over the loss items in proportion to their size: \$6,000 × 9/12 = \$4,500 of the ordinary loss and \$6,000 × 3/12 = \$1,500 of the capital loss. The other \$4,500 of ordinary loss and \$1,500 of capital loss carry to 2027 with their character, and stock basis ends at zero.

</MultipleChoice>

<MultipleChoice id="q-x54z8b">

Jordan owns all 100 shares of Bear Co., an S corporation. At the end of 2026, his stock basis is zero, he has no debt basis, and he carries forward \$12,000 of ordinary losses suspended under the basis limit. On December 31, 2026, incident to their divorce, Jordan transfers all of his shares to his former wife, Sarah, who materially participates in Bear Co.'s business. For 2027, Bear Co. allocates \$10,000 of ordinary business income to Sarah and makes no distributions. What amount of the suspended loss can Sarah deduct in 2027?

- \$0
  > This treats the suspended loss as lost when Jordan transferred the stock, the result on a sale or a gift. A transfer to a former spouse incident to divorce carries the loss to her.
- \$6,000
  > This splits the suspended loss between Jordan and Sarah. Jordan transferred all of his shares, so all of the loss goes with them.
- [o] \$10,000
  > The \$12,000 loss is treated as Sarah's for 2027, and the \$10,000 of basis she gets from the year's income lets her deduct \$10,000 of it.
- \$12,000
  > This deducts the whole carried loss. Sarah takes Jordan's zero basis under §1041, so she can deduct the loss only to the extent of her own basis.

A loss suspended under §1366(d) is personal to the shareholder, with one exception: when stock is transferred to a spouse, or to a former spouse incident to divorce, the loss is treated as incurred by the corporation in the next year with respect to the transferee (§1366(d)(2)(B)). Sarah takes the stock at Jordan's zero basis under §1041, so the \$12,000 loss is hers for 2027. Bear Co.'s \$10,000 of income raises her basis to \$10,000, and she deducts \$10,000 of the loss, carrying \$2,000 to 2028. Jordan has nothing left to deduct.

</MultipleChoice>

<MultipleChoice id="q-4fqcwk">

Marcus owns 20% of the stock of Cub Entertainment, an S corporation in which he does not materially participate, and Cub is his only passive activity. He carries forward \$30,000 of Cub losses that cleared the basis and at-risk limits but are suspended under the passive activity rules. He is considering four transactions; in each, any price would equal his basis in the shares transferred, so the transaction itself would produce no gain. Which transaction would allow Marcus to deduct all of the suspended passive losses in the year it occurs?

- A gift of all of his shares to his daughter
  > A gift does not release suspended passive losses. They are added to the basis of the shares, and the daughter takes that basis.
- A sale of all of his shares to his brother for cash
  > A sale to a related party, such as a brother, does not release the losses. They stay suspended until the brother disposes of the shares to an unrelated party.
- A sale of half of his shares to an unrelated buyer for cash
  > Selling half of the shares does not dispose of Marcus's entire interest in Cub's activity, so the losses stay suspended.
- [o] A sale of all of his shares to an unrelated buyer for cash
  > A fully taxable sale of his entire interest to an unrelated party releases all of the suspended losses from Cub's activity, even with no gain on the sale.

Suspended passive losses are released in full only by a disposition of the taxpayer's entire interest in the activity, in a fully taxable transaction, to a party that is not related (§469(g)(1)). A sale of all of Marcus's shares to an unrelated buyer qualifies even though it produces no gain. A brother is related under §267(b), so after that sale the losses stay suspended until the brother sells to someone unrelated to Marcus; a gift adds the losses to the basis of the shares (§469(j)(6)); and a partial sale leaves Marcus with part of his interest.

</MultipleChoice>

<MultipleChoice id="q-j734st">

Dana owns all of the stock of Sun Bear Outfitters Inc., an S corporation, and has a Reg. §1.1367-1(g) election in effect. For 2026, her stock basis before distributions is \$63,000, after all of the year's income items. Sun Bear distributes \$55,000 to her and reports \$3,000 of nondeductible expenses, a \$72,000 ordinary business loss, and \$8,000 of cash charitable contributions. Dana's debt basis is \$30,000, and no net increase restores it. What amount of the ordinary business loss is allowed under the basis limitation for 2026?

- \$7,200
  > This stops at stock basis. Losses and deductions in excess of stock basis reduce debt basis, so \$38,000 of basis is available.
- \$31,500
  > This is the result without the election, with the nondeductible expenses using \$3,000 of basis before the losses. The election lets the losses come first.
- [o] \$34,200
  > With the election, the losses meet \$38,000 of basis (\$8,000 of stock and \$30,000 of debt), which covers 47.5% of each loss item: 47.5% × \$72,000.
- \$38,000
  > This applies all of the basis to the ordinary loss. When basis falls short, it is spread pro rata over the loss and deduction items, including the charitable contributions.

Distributions still come before losses: \$63,000 - \$55,000 leaves \$8,000 of stock basis. The election puts losses and deductions ahead of nondeductible expenses, so the \$80,000 of losses and deductions meets the \$8,000 of stock basis and the full \$30,000 of debt basis, \$38,000 in all, and \$38,000 / \$80,000 = 47.5% of each item is allowed: \$34,200 of the ordinary loss and \$3,800 of the charitable contributions. The \$3,000 of nondeductible expenses finds no basis left and carries over to 2027. Compared with Exercise 1's result, the election moves \$3,000 of basis from the nondeductible expenses to the loss items.

</MultipleChoice>

<MultipleChoice id="q-b2ds6k">

Dana owns all of the stock of Sun Bear Outfitters Inc., an S corporation with no accumulated E&P. She enters 2027 with stock basis of zero, debt basis of zero on a \$50,000 written note Sun Bear owes her, and \$45,000 of losses suspended under the basis limit. For 2027, Sun Bear reports \$60,000 of ordinary business income and no other items, distributes \$10,000 of cash to Dana, and on December 31, 2027, repays \$25,000 of the note's principal. What gain does Dana recognize on the repayment?

- \$0
  > This leaves the \$45,000 of carried-in losses out of the net increase, so it restores debt basis in full. Losses carried from 2026 are decreases of 2027 and shrink the net increase to \$5,000.
- \$17,500
  > This leaves the \$10,000 distribution out of the net increase. Distributions are among the year's decreases, so the net increase is \$5,000, not \$15,000.
- [o] \$22,500
  > The \$5,000 net increase restores debt basis to 10% of the note's face, so 90% of the \$25,000 repayment is gain.
- \$25,000
  > This treats every dollar repaid as gain, as it would be with no net increase. The year's \$5,000 net increase restores debt basis immediately before the repayment.

The net increase is the year's income less all of its decreases, including the distribution and the losses carried in: \$60,000 - \$10,000 - \$45,000 = \$5,000. It restores debt basis first, to \$5,000, immediately before the repayment. With \$5,000 of basis in a \$50,000 note, each dollar repaid carries 10 cents of basis, so \$2,500 of the \$25,000 is a tax-free recovery and \$22,500 is capital gain, because the loan is evidenced by a written note. Stock basis gets the other \$55,000 of income, the distribution reduces it to \$45,000, and the carried losses use all of it, so Dana deducts them in full.

</MultipleChoice>

<MultipleChoice id="q-pt75q2">

Grizzly Partners LP has two partners who share profits, losses, and excess nonrecourse liabilities 50/50: Jamie, the general partner, and Sarah, a limited partner. At the start of 2026, Grizzly owes \$80,000 on a recourse line of credit, on which Jamie alone bears the economic risk of loss, and \$100,000 on a nonrecourse mortgage. During 2026, Grizzly pays off the line of credit with a new \$80,000 nonrecourse loan; Jamie contributes a lot subject to a \$20,000 nonrecourse mortgage, which is then shared 50/50 like Grizzly's other nonrecourse debt; and Sarah lends Grizzly \$30,000 on a note on which no other partner is liable. By what amount does Sarah's share of Grizzly's liabilities increase during 2026?

- \$40,000
  > This makes no entry for the refinancing, as Grizzly's preparer did, because total debt did not change. Sarah's share rose by half of the new \$80,000 nonrecourse loan.
- \$65,000
  > This shares Sarah's loan 50/50. A loan from a partner on which no other partner is liable is allocated entirely to the lender.
- \$70,000
  > This leaves out Sarah's half of the \$20,000 mortgage on the lot Jamie contributed. Once Grizzly holds the lot, the mortgage is a partnership nonrecourse liability shared 50/50.
- [o] \$80,000
  > Sarah gains half of the refinanced loan (\$40,000), half of the lot mortgage (\$10,000), and all of her own loan (\$30,000).

Sarah's share starts at \$50,000, half of the building mortgage; the recourse line was all Jamie's. Refinancing it with nonrecourse debt moves half of it to Sarah (\$40,000), the lot mortgage adds \$10,000, and her own loan is allocated entirely to her (\$30,000), so her share rises by \$80,000 to \$130,000. The increase is treated as a contribution of money that raises her outside basis. Jamie's share, by contrast, falls from \$130,000 to \$100,000.

</MultipleChoice>

<MultipleChoice id="q-fs239n">

Riley, who is single, is a limited partner in Panda Warehouses LP, which owns and leases warehouses, and he does no work for it. He enters 2027 with an outside basis of zero and three carryforwards from Panda: \$10,000 suspended under §704(d), \$20,000 suspended under the at-risk rules, and \$35,000 suspended under the passive activity rules. Early in 2027, Panda replaces a nonrecourse note it gave the seller of one warehouse with a bank mortgage that is qualified nonrecourse financing; Riley's \$20,000 share of the debt does not change. Panda has no income or loss for 2027. Riley's rental house produces \$25,000 of net rental income, and he also has \$180,000 of wages and \$15,000 of interest and dividends. What amount of Panda's losses remains suspended under the passive activity rules at the end of 2027?

- \$5,000
  > This applies the \$25,000 allowance for active participation on top of the house income. A limited partner cannot use the allowance, and Riley's income would phase it out anyway.
- \$10,000
  > This leaves the \$20,000 under the at-risk limit. The refinancing puts \$20,000 more at risk, so that loss moves on to the passive limit.
- \$15,000
  > This counts Riley's \$15,000 of interest and dividends as passive income. Portfolio income never absorbs passive losses.
- [o] \$30,000
  > The \$20,000 released from the at-risk limit joins the \$35,000 of passive losses, and the house's \$25,000 of passive income absorbs \$25,000 of the \$55,000.

Replacing the seller note with qualified nonrecourse financing leaves Riley's basis unchanged, so the \$10,000 suspended under §704(d) stays suspended, but it increases his amount at risk by \$20,000. That releases the \$20,000 suspended under §465, which then meets the passive limit along with the \$35,000 already carried there: \$55,000 of passive losses against \$25,000 of passive income from the rental house. Riley deducts \$25,000, and \$30,000 remains suspended under §469. His wages and portfolio income cannot absorb passive losses, and as a limited partner he cannot use the \$25,000 allowance.

</MultipleChoice>

<MultipleChoice id="q-tmxeub">

A reviewer is checking how four draft basis schedules value land that moved between owners and their pass-through entities during 2026. None of the land is subject to a liability, and none of the transfers is part of a disguised sale or a liquidation. Which entry is correct?

- [o] Stock basis reduced by the FMV of land the S corporation distributed
  > A distribution of property by an S corporation reduces stock basis by the property's FMV, after the corporation's §311(b) gain on any appreciation has passed through.
- Outside basis reduced by the FMV of land the partnership distributed
  > A partnership distribution of property reduces outside basis by the partnership's basis in the property, limited to the partner's remaining outside basis, not by its FMV.
- Stock basis increased by the FMV of land contributed to the S corporation
  > A contribution to an S corporation adds the property's adjusted basis to stock basis, not its FMV, so the built-in gain stays in the property.
- Outside basis increased by the FMV of land contributed to the partnership
  > A contribution to a partnership adds the property's adjusted basis to outside basis under §722, not its FMV.

Contributions to either kind of entity come in at the property's adjusted basis, less any liabilities assumed, so the built-in gain stays with both the owner's basis and the entity's basis in the property. Distributions differ. An S corporation recognizes gain on distributing appreciated property, which passes through and raises stock basis, and the distribution then reduces stock basis by the property's FMV, which becomes the shareholder's basis in it. A partnership recognizes no gain, and the partner takes the property at the partnership's basis, limited to outside basis; that same amount comes off outside basis.

</MultipleChoice>
