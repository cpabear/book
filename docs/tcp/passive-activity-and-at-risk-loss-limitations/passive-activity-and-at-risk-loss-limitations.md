---
uid: tcp-passive-activity-and-at-risk-loss-limitations
---

# Passive Activity and At-Risk Loss Limitations

## Introduction {/* #introduction */}

A loss on a tax return is not always a deduction. When an individual is allocated a loss from a partnership, an S corporation, or a rental property, the loss must clear a series of hurdles before it can offset wages or investment income. Each hurdle asks a different question: does the owner have enough basis, is the owner's money truly at risk, did the owner participate in the activity, and is the year's total business loss too large? This chapter takes the hurdles in the order the Code applies them, then covers the release of suspended losses when an activity is sold. [Review Exercise: Basis Schedules](../entity-tax-compliance/reviewing-basis-schedules.md) shows how to review a client's schedules to confirm that each dollar of loss landed in the right place.

TCP tests these rules more deeply than REG, mostly through calculations and schedule reviews; REG's [Loss Limitations](../../reg/taxation-of-individuals/loss-limitations.md) chapter covers the basics. The blueprint excludes tax credit implications from this topic, so the chapter covers losses only.

---

## The Order of the Limits {/* #the-order-of-the-limits */}

A loss that fails a hurdle stops there and is tracked separately. Only the amount that clears one hurdle moves on to the next.

| Order | Limit | Question It Asks | What Happens to the Disallowed Loss |
|---|---|---|---|
| 1 | **Basis** (§704(d) for partners, §1366(d) for S corporation shareholders) | Does the owner have enough basis in the entity? | Carried forward until basis is restored |
| 2 | **At-risk** (§465) | Could the owner actually lose this much? | Carried forward until the amount at risk increases |
| 3 | **Passive activity** (§469) | Did the owner materially participate? | Suspended until there is passive income or a disposition |
| 4 | **Excess business loss** (§461(l)) | Do total business losses exceed the annual threshold? | Carried forward as a net operating loss |

The basis rules for each entity type are covered in the [S Corporations](/tcp/entity-tax-compliance/s-corporations) and [Partnerships](/tcp/entity-tax-compliance/partnerships) chapters. This chapter starts with the second hurdle.

---

## At-Risk Rules (IRC §465) {/* #at-risk-rules-irc-465 */}

The at-risk rules limit a deductible loss to the amount the taxpayer could actually lose in the activity: the cash and property the taxpayer has put in, plus debt the taxpayer is personally responsible for repaying. The rules apply activity by activity to individuals (and to closely held C corporations), and the amount at risk is measured at the end of the tax year.

| Increases the Amount at Risk | Decreases the Amount at Risk |
|---|---|
| Cash contributed to the activity | Cash and property distributed or withdrawn |
| Adjusted basis of property contributed | Losses that cleared the at-risk limit in earlier years |
| Debt for which the taxpayer is personally liable (recourse debt) | Repayment of recourse debt |
| Debt secured by the taxpayer's property not used in the activity (up to the property's FMV) | Amounts protected against loss by guarantees, stop-loss agreements, or similar arrangements |
| Qualified nonrecourse financing for real estate | |
| Income allocated from the activity | |

**Nonrecourse debt**, debt for which no one is personally liable, is generally **not** at risk. This is the key difference between basis and the amount at risk for a partner: basis includes the partner's share of all partnership liabilities, but the amount at risk includes only recourse debt and qualified nonrecourse financing.

**Qualified nonrecourse financing** is the major exception. It is nonrecourse debt secured by real property used in the activity and borrowed from an unrelated commercial lender (or a government, or guaranteed by one). Without this exception, most real estate investors would have little at risk, because real estate mortgages are often nonrecourse.

The loss allowed is the lesser of the loss that cleared the basis limit or the amount at risk at year end. Any excess is suspended and carried forward in the same activity until the amount at risk increases.

> **Example:** Jordan, a limited partner in Kodiak Partners, contributed \$40,000 of cash and was allocated a \$55,000 loss for the year. Jordan's share of the partnership's liabilities is \$20,000 of nonrecourse debt that is not qualified nonrecourse financing.
>
> - **Basis:** \$40,000 + \$20,000 = \$60,000, so the entire \$55,000 clears the basis limit.
> - **At risk:** only the \$40,000 of cash, so \$40,000 clears the at-risk limit.
>
> The remaining \$15,000 is suspended until Jordan's amount at risk increases, for example through more contributions or future income allocations. The \$40,000 that cleared moves on to the passive activity rules, and because Jordan is a limited partner, it is almost certainly passive.

For rental real estate, the source of the mortgage decides the amount at risk.

> **Example:** Morgan buys a rental duplex for \$400,000, paying \$40,000 in cash and borrowing \$360,000 from a bank on a nonrecourse mortgage secured by the duplex. Morgan actively participates in managing it. The bank loan is qualified nonrecourse financing, so Morgan's amount at risk is the full \$400,000, and a \$20,000 rental loss easily clears the at-risk limit. The loss then moves to the passive activity rules, where the \$25,000 allowance for active participation (explained below) may let Morgan deduct it. Had the seller financed the \$360,000 with a nonrecourse note instead, the loan would not be qualified nonrecourse financing, because a loan from the person who sold the property never is. Morgan would have only \$40,000 at risk, and losses beyond that amount would be suspended under §465.

<MultipleChoice>

At the start of the year, Casey becomes a limited partner in Kodiak Partners by contributing \$30,000 of cash and equipment with an adjusted basis of \$10,000 and a fair market value of \$15,000. At year end, Casey's share of the partnership's liabilities is \$25,000 of nonrecourse debt that is not qualified nonrecourse financing. Kodiak Partners allocates Casey a \$60,000 ordinary loss for the year. What amount of the loss is suspended under the at-risk rules?

- \$0
  > This tests the loss against Casey's \$65,000 basis, which includes the \$25,000 share of nonrecourse debt. The loss clears the basis limit, but nonrecourse debt that is not qualified nonrecourse financing is not at risk.
- \$15,000
  > This counts the equipment at its \$15,000 fair market value, for \$45,000 at risk. Contributed property adds its adjusted basis, \$10,000.
- [o] \$20,000
  > Casey has \$40,000 at risk: \$30,000 of cash plus the equipment's \$10,000 basis. Of the \$60,000 loss, \$40,000 is allowed under §465 and \$20,000 is suspended.
- \$30,000
  > This counts only the cash. The adjusted basis of property contributed to the activity is also at risk.

Casey's basis is \$30,000 + \$10,000 + \$25,000 = \$65,000, so the whole \$60,000 loss clears the basis limit. The amount at risk leaves out the nonrecourse debt: \$30,000 + \$10,000 = \$40,000. The \$20,000 excess is suspended under §465 until Casey's amount at risk increases. The \$40,000 that clears moves on to the passive activity rules, where a limited partner's loss is almost always passive.

</MultipleChoice>

<MultipleChoice>

In 2026, Riley became a limited partner in Kodiak Partners by contributing \$40,000 of cash. Kodiak allocated Riley a \$55,000 ordinary loss for 2026, and Riley's share of Kodiak's liabilities was \$20,000 of nonrecourse debt that is not qualified nonrecourse financing. Of the loss, \$40,000 cleared the at-risk limit and \$15,000 was suspended under §465. For 2027, Kodiak allocates Riley \$10,000 of ordinary income and distributes \$4,000 of cash to Riley, and Riley's share of the nonrecourse debt does not change. What amount of the suspended loss clears the at-risk limit in 2027?

- [o] \$6,000
  > Riley's amount at risk was zero at the end of 2026. The \$10,000 of income raises it and the \$4,000 distribution lowers it, leaving \$6,000 at the end of 2027.
- \$10,000
  > This counts the income allocation but not the \$4,000 cash distribution, which reduces the amount at risk.
- \$11,000
  > This is Riley's basis at the end of 2027 (\$5,000 + \$10,000 - \$4,000), which includes the \$20,000 share of nonrecourse debt. That debt is not at risk.
- \$15,000
  > This releases the whole carryforward. A loss suspended under §465 is allowed only as the amount at risk increases.

Riley's amount at risk was \$40,000 of cash less the \$40,000 of loss that cleared it, or \$0 at the end of 2026. In 2027 it rises by the \$10,000 of income and falls by the \$4,000 distribution, to \$6,000 at year end, so \$6,000 of the \$15,000 carryforward clears the at-risk limit and \$9,000 stays suspended. Basis does not bind: it was \$60,000 - \$55,000 = \$5,000 at the end of 2026 and is \$11,000 at the end of 2027. The \$6,000 then moves to the passive activity rules, where the \$10,000 of passive income from the same partnership absorbs it.

</MultipleChoice>

---

## Passive Activity Loss Rules (IRC §469) {/* #passive-activity-loss-rules-irc-469 */}

Money truly at risk may still not be deductible if the taxpayer is only an investor. The passive activity rules divide income into three baskets and let passive losses offset only passive income.

| Basket | What It Includes |
|---|---|
| **Active (nonpassive) income** | Wages, and income from a trade or business in which the taxpayer materially participates |
| **Portfolio income** | Interest, dividends, annuities, royalties, and gains on investment property |
| **Passive income** | Income from a trade or business in which the taxpayer does **not** materially participate, and from rental activities (with the exceptions below) |

A **passive activity** is a trade or business in which the taxpayer does not materially participate, or a rental activity regardless of participation. **Portfolio income is never passive.** A passive loss cannot offset dividends or interest, even though the taxpayer does nothing to earn them.

A few arrangements that look like rentals are not "rental activities" under the regulations, most often property whose average customer use is 7 days or less, such as a vacation home rented by the night. For those, the ordinary material participation tests decide whether the activity is passive.

<MultipleChoice>

In 2026, Avery is a limited partner in Kodiak Partners and in Panda Industries LP and does not materially participate in either. Kodiak allocates Avery a \$30,000 ordinary loss, which clears the basis and at-risk limits, and Panda allocates Avery \$6,000 of ordinary income. Avery also has \$10,000 of dividends, \$12,000 of interest on a savings account, and \$95,000 of wages, and no other passive activities. What amount of the Kodiak loss can Avery deduct for 2026?

- \$0
  > This suspends the whole loss. A passive loss can offset passive income, and the Panda income is passive because Avery does not materially participate in that business.
- [o] \$6,000
  > The loss can offset only passive income, and the \$6,000 from Panda is Avery's only passive income. Dividends, interest, and wages are not passive.
- \$28,000
  > This lets the loss offset the dividends and interest as well. Portfolio income is never passive, even though Avery does nothing to earn it.
- \$30,000
  > This deducts the whole loss against wages and portfolio income. A loss from a business in which Avery does not materially participate is passive, and it offsets only passive income.

Both partnership interests are passive activities, because Avery does not materially participate in either business. Netting them leaves a \$24,000 net passive loss (\$30,000 - \$6,000), which is suspended, assigned to Kodiak, and carried forward. Avery deducts \$6,000 of the Kodiak loss, against the Panda income. The \$22,000 of dividends and interest is portfolio income and the \$95,000 of wages is active income, so neither can absorb a passive loss.

</MultipleChoice>

<MultipleChoice>

Robin owns two properties and uses neither personally. She rents a house to a tenant under a one-year lease; she approves tenants, sets the rent, and approves repairs, and a property manager handles daily operations. She also rents a beach cottage to vacationers by the night, with an average guest stay of four days. A management company runs the cottage, and its staff spend far more hours on it than Robin, who spends 80 hours. For 2026, the house produces a \$10,000 loss and the cottage a \$30,000 loss. Robin's MAGI is \$95,000, and she has no passive income. What amount of the two losses can Robin deduct against nonpassive income for 2026?

- \$0
  > This denies the allowance on the house as well. Approving tenants, setting the rent, and approving repairs are active participation, even when a property manager runs the property day to day.
- [o] \$10,000
  > The house loss is covered by the \$25,000 allowance for active participation. The cottage is not a rental activity, so the allowance does not reach it, and Robin does not materially participate in it.
- \$25,000
  > This treats the cottage as rental real estate, so the allowance covers \$25,000 of the two losses. A property whose average customer use is 7 days or less is not a rental activity, and the allowance applies only to rental real estate activities.
- \$40,000
  > This treats the cottage loss as nonpassive because the cottage is not a rental activity. That only sends it to the material participation tests, and Robin meets none of them.

The house is a rental real estate activity in which Robin actively participates, so its \$10,000 loss is deductible under the \$25,000 allowance, which her \$95,000 of MAGI does not reduce. The cottage's average guest stay is 7 days or less, so it is not a rental activity at all. That takes it outside the allowance and sends it to the material participation tests, and Robin meets none: her 80 hours are not more than 100, and the management company's staff participate more than she does. The cottage loss is passive, and with no passive income, all \$30,000 is suspended.

</MultipleChoice>

### Material Participation Tests {/* #material-participation-tests */}

**Material participation** means involvement in the operations on a regular, continuous, and substantial basis. A taxpayer materially participates if they meet **any one** of seven tests:

| Test | Description |
|---|---|
| 1 | Participated more than **500 hours** during the year |
| 2 | Participation was **substantially all** of the participation by all individuals |
| 3 | Participated more than **100 hours**, and no other individual participated more |
| 4 | Participated more than 100 hours in each of several **significant participation activities**, and total participation in all of them exceeds **500 hours** |
| 5 | Materially participated in the activity in any **5 of the prior 10 years** |
| 6 | The activity is a **personal service activity**, and the taxpayer materially participated in any **3 prior years** |
| 7 | Based on all facts and circumstances, participated on a regular, continuous, and substantial basis (and more than 100 hours) |

A limited partner can generally qualify only under tests 1, 5, or 6.

<MultipleChoice>

Each of the following individuals owns an interest in a trade or business that is neither a rental activity nor a personal service activity. Except as stated, none of them worked in the business before 2026. Which of them materially participates in the business for 2026?

- A limited partner who works 400 hours in his first year in the partnership
  > A limited partner can qualify only under tests 1, 5, and 6. He has no prior years of participation, and 400 hours is not more than 500.
- An investor who spends 90 hours reviewing reports while employees run the business
  > Reviewing financial reports as an investor does not count as participation unless the owner is involved in day-to-day management, and 90 hours is too few for any of the hours tests.
- An owner who works exactly 100 hours, as does the business's only employee
  > The 100-hour tests require more than 100 hours, and half of all the work is not substantially all of it.
- [o] A retired owner who worked there full time from 2018 until retiring in 2024
  > Test 5 looks back 10 years. The owner materially participated in seven of the years 2016 through 2025, more than the five the test requires, even with no hours in 2026.

A taxpayer materially participates by meeting any one of the seven tests. The retired owner meets test 5, material participation in any 5 of the 10 preceding years, so the business stays nonpassive for several years after retirement. The limited partner is held to tests 1, 5, and 6 and meets none. The investor's 90 hours fall short of the 100-hour tests, and investor-type work does not count anyway. The owner with exactly 100 hours fails test 3, which requires more than 100 hours, and test 2, because the employee did as much work. For the other three, income or loss from the business is passive.

</MultipleChoice>

<MultipleChoice>

Lane is a general partner in Honeycomb & Hollow, a partnership that provides accounting services. Lane worked in the firm full time in 2018, 2019, and 2020, the only years Lane worked there, and retired at the end of 2020. Lane has done no work for the firm since but remains a partner and shares in its profits. Which of the following describes Lane's share of the firm's income for 2026?

- Passive, because Lane worked no hours in the firm in 2026
  > Two of the tests look back to earlier years. A taxpayer can materially participate in a year without working in it.
- Passive, because Lane participated in fewer than 5 of the past 10 years
  > This applies only test 5, which Lane fails with 3 years. Because the firm performs personal services, test 6 also applies, and it needs only 3 prior years.
- Nonpassive, because Lane is a general partner, not a limited partner
  > Being a general partner does not establish material participation by itself. It only frees Lane from the rule that holds a limited partner to tests 1, 5, and 6.
- [o] Nonpassive, because Lane materially participated in 3 prior years
  > Accounting is a personal service activity, and under test 6 a taxpayer who materially participated in any 3 prior years materially participates in every later year.

A taxpayer materially participates by meeting any one of the seven tests, and two of them look back. Test 5 requires material participation in any 5 of the 10 preceding years, and Lane has only 3. Test 6 applies to a personal service activity, such as an accounting practice, and requires material participation in any 3 prior years, whether or not consecutive. Lane meets it, so Lane's share of the firm's 2026 income is nonpassive even though Lane did no work that year, and passive losses from Lane's other activities cannot offset it.

</MultipleChoice>

### Netting Passive Gains and Losses {/* #netting-passive-gains-and-losses */}

Passive income and losses from all of a taxpayer's passive activities are netted each year. A net passive gain is taxed normally. A net passive loss is **suspended** and carried forward indefinitely. The suspended loss is allocated among the activities that produced losses, so it can be released later when a specific activity is sold.

> **Example:** Pat has three passive activities: Activity A produced a \$25,000 gain, Activity B a \$40,000 loss, and Activity C a \$10,000 gain. Net passive result: \$25,000 + \$10,000 - \$40,000 = (\$5,000). The \$5,000 net passive loss is suspended and assigned to Activity B, the only loss activity. Pat cannot deduct it against wages or portfolio income.

When more than one activity has a loss, the suspended loss is split among the loss activities in proportion to their losses for the year (Reg. §1.469-1T(f)(2)). Activities with net income get none of it, even though their income absorbed part of the losses. If Activity B had lost \$60,000 and Activity C \$20,000, B would carry three-quarters of the suspended loss and C one-quarter, and each share would be released when that activity is sold.

<MultipleChoice>

In 2026, Kerry has three passive activities and no other passive income or loss. Activity A produces \$20,000 of net income, Activity B a \$45,000 net loss, and Activity C a \$15,000 net loss. What amount of Kerry's suspended passive loss for 2026 is allocated to Activity B?

- \$25,000
  > This nets all of Activity A's income against Activity B's loss. The suspended loss is shared by both loss activities in proportion to their losses.
- [o] \$30,000
  > The \$40,000 net passive loss is allocated by each activity's share of the \$60,000 of losses: \$40,000 × \$45,000 / \$60,000.
- \$40,000
  > This assigns the whole net loss to the activity with the larger loss. Activity C's loss carries its proportionate share.
- \$45,000
  > This is Activity B's entire loss. Activity A's income absorbed part of the losses, so only the \$40,000 net loss is suspended.

The net passive loss is \$20,000 - \$45,000 - \$15,000 = (\$40,000), and Kerry cannot deduct it against nonpassive income. It is allocated among the loss activities in proportion to their losses: \$30,000 to Activity B (45/60) and \$10,000 to Activity C (15/60). If Kerry later sells her entire interest in Activity B to an unrelated buyer in a fully taxable sale, B's \$30,000 is released, while C's \$10,000 stays suspended until Kerry has passive income or disposes of C.

</MultipleChoice>

### Rental Real Estate: Two Exceptions {/* #rental-real-estate-two-exceptions */}

Rental activities are passive by definition, but two exceptions let owners of rental real estate use losses against other income.

#### Exception 1: The \$25,000 Allowance for Active Participation {/* #exception-1-the-25000-allowance-for-active-participation */}

An individual who **actively participates** in a rental real estate activity may deduct up to **\$25,000** a year of rental losses against nonpassive income. Active participation is a much lower standard than material participation. It requires bona fide involvement in management decisions, such as approving tenants, setting rents, and approving repairs, and it can be met even when a property manager handles daily operations.

| Requirement | Detail |
|---|---|
| **Ownership** | At least a 10% interest (by value) in the property |
| **Active participation** | Bona fide involvement in management decisions |
| **MAGI phase-out** | The allowance is reduced by 50% of MAGI (AGI before passive losses) above \$100,000 and is gone at \$150,000 |

These amounts are fixed in the statute and not indexed. A married taxpayer filing separately who lived apart from the spouse all year gets half the allowance and half the thresholds; one who lived with the spouse at any time during the year gets none.

> **Example:** Alex owns a rental house and actively participates in its management. Alex's rental loss for the year is \$30,000, and MAGI is \$120,000. The \$25,000 allowance is reduced by 50% × (\$120,000 - \$100,000) = \$10,000, leaving \$15,000. Alex deducts \$15,000 of the rental loss against nonpassive income, and the remaining \$15,000 is suspended.

<MultipleChoice>

Sam, who is single, owns a rental house. Sam approves tenants, sets the rent, and approves repairs, and a property manager handles daily operations. Sam's rental loss for 2026 is \$28,000, Sam's MAGI before the loss is \$110,000, and Sam has no passive income. What amount of the rental loss can Sam deduct against nonpassive income in 2026?

- \$0
  > This treats the rental as passive with no exception. Sam actively participates, a lower standard than material participation, so the \$25,000 allowance is available.
- \$15,000
  > This reduces the \$25,000 allowance by the full \$10,000 of MAGI above \$100,000. The reduction is only 50% of the excess.
- [o] \$20,000
  > The allowance is \$25,000 - 50% × (\$110,000 - \$100,000) = \$20,000, and the \$28,000 loss is larger, so Sam deducts \$20,000.
- \$25,000
  > This ignores the phase-out. The allowance shrinks once MAGI exceeds \$100,000.

Sam actively participates, so up to \$25,000 of rental loss can offset nonpassive income, reduced by 50% of MAGI above \$100,000: \$25,000 - \$5,000 = \$20,000. Sam deducts \$20,000, and the other \$8,000 is suspended until Sam has passive income or sells the house. Using a property manager does not prevent active participation, because Sam still makes the management decisions.

</MultipleChoice>

<MultipleChoice>

Dana is married, files a separate return for 2026, and lived apart from her spouse for all of 2026. Dana owns a rental house and actively participates in managing it. Her rental loss for 2026 is \$16,000, her MAGI is \$60,000, and she has no passive income. What amount of the rental loss can Dana deduct against nonpassive income in 2026?

- \$0
  > A married taxpayer filing separately gets no allowance only if she lived with her spouse at some time during the year. Dana lived apart all year.
- \$2,500
  > This reduces the \$12,500 allowance by the full \$10,000 of MAGI above \$50,000. The reduction is 50% of the excess.
- [o] \$7,500
  > A separate filer who lived apart all year gets half the allowance and half the thresholds: \$12,500 - 50% × (\$60,000 - \$50,000).
- \$12,500
  > This halves the allowance but not the threshold. For a separate filer who lived apart, the phase-out starts at \$50,000 of MAGI, so Dana's allowance is already reduced.

A married taxpayer filing separately who lived apart from the spouse for the whole year gets a \$12,500 allowance, reduced by 50% of MAGI above \$50,000 and gone at \$75,000. Dana's allowance is \$12,500 - \$5,000 = \$7,500, so she deducts \$7,500 of the \$16,000 loss and \$8,500 is suspended. Had Dana lived with her spouse at any time in 2026, the allowance would have been zero.

</MultipleChoice>

#### Exception 2: Real Estate Professionals {/* #exception-2-real-estate-professionals */}

A taxpayer who qualifies as a **real estate professional** under §469(c)(7) is not automatically passive in rental real estate. To qualify for the year, the taxpayer must:

1. Spend more than **750 hours** in real property trades or businesses in which the taxpayer materially participates, **and**
2. Spend **more than half** of all personal services performed during the year in those real property trades or businesses.

On a joint return, one spouse must meet both tests alone. Hours worked as an employee count as real property hours only if the taxpayer owns more than 5% of the employer.

Qualifying is only the first step: each rental is nonpassive only if the taxpayer also materially participates in it. Because meeting a material participation test for each property separately is hard, most real estate professionals elect to treat all of their rental real estate as a single activity and test material participation for the combined activity. A spouse's hours count toward material participation, even though they do not count toward the two qualifying tests.

> **Example:** Kai owns a real estate brokerage and works in it 1,600 hours a year. Kai also spends 550 hours managing three rental buildings and has elected to treat them as one activity. Kai qualifies as a real estate professional (more than 750 hours, and all of Kai's personal services are in real property businesses, which include brokerage) and materially participates in the combined rental activity (more than 500 hours). A \$60,000 rental loss is therefore nonpassive and can offset Kai's brokerage income, subject to the excess business loss limit. Kai's spouse, a full-time teacher who also works on the rentals, cannot qualify, because most of the spouse's working hours are spent teaching.

<MultipleChoice>

Which of the following taxpayers qualifies as a real estate professional for the year?

- [o] A retiree who spends 800 hours a year managing his own apartment buildings
  > He spends more than 750 hours in a real property business in which he materially participates, and that work is all of his personal services, so he meets both tests.
- A full-time accountant who spends 900 hours a year managing her rentals
  > She has more than 750 hours in real property, but her accounting practice takes most of her working time. More than half of all her personal services must be in real property businesses.
- A leasing agent who owns no stock in her employer and works 2,000 hours a year
  > Hours worked as an employee count as real property hours only if the employee owns more than 5% of the employer. She has no qualifying hours.
- A spouse who spends 400 hours on rentals while the other spouse spends 500 hours
  > On a joint return, one spouse must meet both tests alone. Neither spouse has more than 750 hours, and their hours cannot be combined to qualify.

A real estate professional must spend more than 750 hours during the year in real property trades or businesses in which the taxpayer materially participates, and those hours must be more than half of all the personal services the taxpayer performs. Only the retiree meets both: 800 hours, and no other work. Employee hours count only for a more-than-5% owner, and spouses cannot combine hours to qualify, although a spouse's hours do count toward material participation once one spouse qualifies.

</MultipleChoice>

---

## Excess Business Loss Limitation (IRC §461(l)) {/* #excess-business-loss-limitation-irc-461l */}

The last hurdle applies to noncorporate taxpayers with large business losses. After the other limits, the taxpayer's total deductions from all trades or businesses may exceed total business income and gains by no more than an annual threshold, which is indexed: \$256,000 (\$512,000 for joint filers) for 2026, and \$264,000 (\$528,000 for joint filers) for 2027. The **excess business loss** is not lost. It is carried forward as part of the taxpayer's net operating loss (NOL) in the next year. Wages are not business income for this purpose, so a large business loss cannot offset a spouse's salary without limit.

OBBBA made this limit permanent (it had been scheduled to end after 2028) and reset the threshold's base, which is why the 2026 threshold is lower than the 2025 threshold of \$313,000 (\$626,000 joint).

> **Example:** Sam and Robin file jointly for 2026. Sam's sole proprietorship, in which Sam materially participates, has a \$700,000 loss that clears the at-risk and passive hurdles. They have no other business income, and Robin earns \$900,000 of wages. Only \$512,000 of the loss offsets the wages. The \$188,000 excess business loss becomes an NOL carryforward to 2027.

Because the limit comes last, it sees only losses that the earlier hurdles allowed: a passive loss suspended under §469 stays out of the computation until a later year in which it is allowed. On a joint return, both spouses' business income and losses are combined. Interest, dividends, and other portfolio income are not business income, any more than wages are.

<MultipleChoice>

Kai and Lee file jointly for 2026. Kai's sole proprietorship, in which Kai materially participates, has a \$750,000 loss that clears the basis and at-risk limits. Lee is a limited partner in Kodiak Partners, which allocates Lee a \$60,000 loss, and because the couple has no passive income, that loss is suspended under the passive activity rules. Lee earns \$600,000 of wages, and the couple has \$50,000 of interest income. The excess business loss threshold for joint filers is \$512,000 for 2026. What is the couple's excess business loss for 2026?

- \$0
  > This lets the wages absorb the loss. Wages are not business income for §461(l), so they cannot reduce the excess business loss.
- \$188,000
  > This treats the \$50,000 of interest as business income. Interest is portfolio income, not income from a trade or business.
- [o] \$238,000
  > Kai's \$750,000 loss exceeds the \$512,000 threshold by \$238,000. Lee's passive loss is suspended under §469 before the limit applies.
- \$298,000
  > This adds Lee's \$60,000 passive loss. The excess business loss limit applies after the passive activity rules, and that loss is still suspended.

The excess business loss limit is the last hurdle, so it counts only business losses that cleared the basis, at-risk, and passive activity limits. Kai's \$750,000 loss qualifies, Lee's suspended \$60,000 does not, and the couple has no business income: wages and interest do not count. The excess over the \$512,000 threshold, \$238,000, becomes part of their NOL carryforward to 2027, and \$512,000 of the loss offsets their wages and interest in 2026.

</MultipleChoice>

<MultipleChoice>

Drew and Jesse file jointly for 2026. Drew's sole proprietorship, in which Drew materially participates, has an \$800,000 loss that clears the basis, at-risk, and passive activity limits. Jesse materially participates in Polar Inc., an S corporation, which allocates Jesse \$120,000 of ordinary business income. Jesse also earns \$600,000 of wages from an unrelated employer, and the couple has \$40,000 of qualified dividends. The excess business loss threshold for 2026 is \$512,000 for joint filers and \$256,000 for other filers. What is the couple's excess business loss for 2026?

- \$128,000
  > This treats the \$40,000 of dividends as business income. Dividends are portfolio income, not income from a trade or business.
- [o] \$168,000
  > Drew's \$800,000 loss exceeds Jesse's \$120,000 of S corporation income plus the \$512,000 joint threshold by \$168,000.
- \$288,000
  > This leaves out Jesse's S corporation income. On a joint return, both spouses' business income and losses are combined.
- \$424,000
  > This uses the \$256,000 threshold for other filers. A married couple filing jointly uses the \$512,000 threshold.

The limit compares the couple's combined business deductions with their combined business income plus the threshold. Drew's \$800,000 loss exceeds Jesse's \$120,000 of S corporation income by \$680,000, and \$680,000 - \$512,000 = \$168,000 is the excess business loss, carried to 2027 as part of the couple's NOL. The other \$632,000 of the loss is allowed in 2026: \$120,000 offsets the S corporation income and \$512,000 offsets the wages and dividends, which are not business income and so do not reduce the excess.

</MultipleChoice>

---

## Disposition of a Passive Activity {/* #disposition-of-a-passive-activity */}

Suspended passive losses are not lost. When a taxpayer makes a **fully taxable disposition** of the **entire interest** in a passive activity to an **unrelated** party, all suspended losses from that activity are released. They first offset any gain on the sale and other passive income; the rest is treated as a nonpassive loss, deductible against any type of income.

| Type of Disposition | Treatment of Suspended Losses |
|---|---|
| **Fully taxable sale** to an unrelated party | All released and deductible against any type of income |
| **Sale to a related party** | Stay suspended until the related buyer disposes of the interest to an unrelated party |
| **Gift** | Not deductible by anyone; added to the basis of the interest the donee receives |
| **Death** | Deductible on the decedent's final return only to the extent they exceed the step-up in basis |
| **Installment sale** | Released each year in proportion to the gain recognized that year |

> **Example:** Casey has \$80,000 of suspended passive losses from a limited partnership interest in Panda Industries LP. Casey sells the entire interest to an unrelated buyer at a \$30,000 gain. The \$80,000 of losses is released: \$30,000 offsets the gain, and the remaining \$50,000 is a nonpassive loss Casey can deduct against wages, interest, or any other income.

<MultipleChoice>

Taylor has \$70,000 of suspended passive losses from a limited partnership interest in Kodiak Partners. In 2026, Taylor sells the entire interest to an unrelated buyer at a \$25,000 gain. For 2026, Taylor also has \$15,000 of net income from another passive activity, along with wages and interest. What amount of the released losses is treated as a nonpassive loss that offsets Taylor's wages and interest?

- [o] \$30,000
  > The \$70,000 of losses first offsets the \$25,000 gain on the sale and then the \$15,000 of income from the other passive activity. The \$30,000 left is nonpassive.
- \$45,000
  > This offsets the gain on the sale but skips the \$15,000 of income from Taylor's other passive activity, which the released losses offset before any nonpassive income.
- \$55,000
  > This offsets the other passive income but skips the \$25,000 gain on the sale, which the activity's own losses offset first.
- \$70,000
  > This treats all of the suspended losses as nonpassive. They first offset the gain on the sale and the other passive income.

A fully taxable sale of the entire interest to an unrelated party releases all \$70,000 of suspended losses. The activity's losses net with the \$25,000 gain on the sale, leaving a \$45,000 loss, which then offsets the \$15,000 of net income from Taylor's other passive activity. The remaining \$30,000 is a nonpassive loss, deductible against wages, interest, or any other income. All \$70,000 is used in 2026; the order decides only which income it offsets.

</MultipleChoice>

<MultipleChoice>

Morgan dies in 2026 owning a limited partnership interest in Panda Industries LP, with \$50,000 of suspended passive losses from the partnership. Morgan's adjusted basis in the interest is \$150,000, and its fair market value at Morgan's death is \$180,000. Morgan had no passive income in 2026. What amount of the suspended losses is deductible on Morgan's final income tax return?

- \$0
  > This treats death like a gift, where the suspended losses are added to basis and never deducted. At death, losses in excess of the basis step-up are deductible.
- [o] \$20,000
  > The suspended losses are deductible to the extent they exceed the \$30,000 step-up in basis (\$180,000 - \$150,000): \$50,000 - \$30,000.
- \$30,000
  > This is the step-up in basis, the part of the losses that is lost. The deductible part is the excess of the losses over the step-up.
- \$50,000
  > This treats death as a fully taxable sale that releases every suspended loss. The heir's stepped-up basis replaces part of them.

When a passive activity passes at death, the heir's basis steps up to the \$180,000 fair market value, \$30,000 more than Morgan's basis. That \$30,000 of suspended losses is never deducted, because the step-up already gives its benefit to the heir. The other \$20,000 is deductible on Morgan's final return against any type of income.

</MultipleChoice>

---

## Reviewing Basis Schedules and Supporting Documentation {/* #reviewing-basis-schedules-and-supporting-documentation */}

The blueprint asks you to review an owner's basis schedules and the source documents behind them, and to confirm how a loss was split among the amounts suspended under the at-risk rules, the amounts suspended under the passive rules, and the amount allowed. Work the hurdles in the order above, carry each suspended amount under the limit that suspended it, and remember that basis and the amount at risk fall by the loss that cleared them even when a later limit suspends it. [Review Exercise: Basis Schedules](../entity-tax-compliance/reviewing-basis-schedules.md) works through a full allocation for an S corporation owner who is also a limited partner, with errors planted in the draft.

<MultipleChoice>

Harper is a limited partner in Kodiak Partners and does not materially participate. At the end of 2026, before the year's loss, Harper's outside basis is \$50,000: \$20,000 of cash contributed and a \$30,000 share of nonrecourse debt that is not qualified nonrecourse financing. Harper's amount at risk is \$20,000. Kodiak allocates Harper a \$65,000 ordinary loss for 2026, and Harper has \$8,000 of net income from another passive activity. What amounts of the loss are suspended under the at-risk rules and under the passive activity rules, respectively?

- \$0; \$42,000
  > This counts the nonrecourse debt as at risk, so all \$50,000 that cleared basis would clear the at-risk limit. Nonrecourse debt that is not qualified nonrecourse financing is not at risk.
- \$15,000; \$12,000
  > This reports the \$15,000 suspended under the basis limit as the at-risk suspension. Of the \$50,000 that cleared basis, \$30,000 is suspended under §465.
- \$30,000; \$20,000
  > This ignores Harper's \$8,000 of income from another passive activity, which the passive loss offsets.
- [o] \$30,000; \$12,000
  > Basis allows \$50,000, the amount at risk allows \$20,000, and the passive rules allow \$8,000 against passive income, so \$30,000 and \$12,000 are suspended.

Work the hurdles in order. The basis limit allows \$50,000 of the \$65,000 loss and suspends \$15,000 under §704(d). The at-risk limit allows \$20,000 of that \$50,000 and suspends \$30,000 under §465. The passive activity rules let the \$20,000 offset the \$8,000 of passive income and suspend \$12,000 under §469. Harper deducts \$8,000. Basis and the amount at risk both end the year at zero, because each falls by the loss that cleared it, even though the passive rules suspended part of that loss.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| Order of limits | Basis, then at-risk, then passive activity, then excess business loss |
| Amount at risk | Cash, basis of property contributed, recourse debt, and qualified nonrecourse financing for real estate, adjusted for income, losses, and distributions |
| At-risk limitation | Loss limited to the amount at risk at year end; excess carried forward in the same activity |
| Passive activity | A business without material participation, or a rental activity (with exceptions) |
| Material participation | Any one of seven tests; the 500-hour test is the most common |
| Passive netting | Passive losses offset only passive income; a net loss is suspended and assigned to the loss activities |
| \$25,000 rental allowance | Active participation and 10% ownership; phased out between \$100,000 and \$150,000 of MAGI |
| Real estate professional | More than 750 hours and more than half of personal services in real property businesses, plus material participation in the rental |
| Excess business loss | Business losses above an indexed threshold become an NOL carryforward; permanent after OBBBA |
| Disposition | A fully taxable sale of the entire interest to an unrelated party releases all suspended losses |
