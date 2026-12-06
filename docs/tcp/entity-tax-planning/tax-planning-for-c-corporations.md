---
uid: tcp-tax-planning-for-c-corporations
---

# Tax Planning for C Corporations

Planning for a C corporation means thinking about two taxpayers at once: the corporation, which pays 21% on its income, and its shareholders, who pay again when earnings come out. Good planning lowers the combined bill and gets the timing right. The TCP blueprint asks you to put dollar amounts on that planning: the tax saved by using loss carryovers, the state tax effect of where a business locates, the effect of rate and law changes on when to report income and expenses, the estimated payments needed to avoid a penalty, and the tax result of contributions and distributions after formation. This chapter builds on the compliance rules in [C Corporations](../entity-tax-compliance/c-corporations.md) and takes those topics in that order.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) left the 21% rate and the NOL rules alone, but it changed several of the timing tools below: it made 100% bonus depreciation permanent, restored immediate expensing of domestic research costs, and added a 1% floor on corporate charitable deductions. Those provisions have been eligible for TCP testing since July 1, 2026.

---

## Getting the Most From Loss Carryovers {/* #getting-the-most-from-loss-carryovers */}

### Net Operating Losses {/* #net-operating-losses */}

An NOL is worth the tax it saves: the NOL deduction times the 21% rate. Because post-2017 NOLs can offset only 80% of taxable income, at least 20% of each year's pre-NOL income stays taxable, so a large NOL takes several years to use.

> **Example:** Bear Co. has a \$1,000,000 NOL carryforward from 2025 and expects \$600,000 of taxable income before the NOL deduction in 2026. The deduction is limited to 80% × \$600,000 = **\$480,000**, which saves 21% × \$480,000 = **\$100,800** of tax. Bear Co. still pays tax on \$120,000 and carries \$520,000 forward.

Planning ideas include accelerating income into years when NOLs are available and slowing down discretionary deductions in those years, for example by electing out of bonus depreciation, so that more income is available for the NOL to absorb.

<MultipleChoice>

Kodiak Corp., a calendar-year C corporation, has a \$900,000 NOL carryforward from 2023. In 2026 it places in service \$500,000 of 5-year equipment that qualifies for 100% bonus depreciation. If Kodiak elects out of bonus depreciation for that class of property, its 2026 MACRS deduction on the equipment is \$100,000. Kodiak's 2026 taxable income before any depreciation on the new equipment and before the NOL deduction is \$700,000. If Kodiak elects out of bonus depreciation, what is its 2026 NOL deduction?

- \$160,000
  > This is the NOL deduction if Kodiak takes bonus depreciation: 80% × (\$700,000 - \$500,000). Electing out leaves more income for the NOL to absorb.
- [o] \$480,000
  > Electing out leaves \$600,000 of taxable income before the NOL (\$700,000 - \$100,000 of MACRS depreciation), and the NOL can offset 80% of it.
- \$560,000
  > This takes 80% of income before any depreciation on the equipment. Electing out of bonus depreciation still leaves the \$100,000 of regular MACRS depreciation for 2026.
- \$600,000
  > This lets the NOL offset all of the income. An NOL that arose after 2017 can offset at most 80% of taxable income.

With bonus depreciation, taxable income before the NOL is \$200,000, the NOL deduction is \$160,000, and \$740,000 of NOL carries forward. Electing out raises taxable income before the NOL to \$700,000 - \$100,000 = \$600,000, so the NOL deduction is 80% × \$600,000 = \$480,000, and only \$420,000 carries forward. Kodiak pays tax on \$120,000 instead of \$40,000 this year, but it uses \$320,000 more of the NOL now and keeps \$400,000 of depreciation on the equipment for later years, when it can offset income the NOL no longer shelters.

</MultipleChoice>

### Section 382 Planning {/* #section-382-planning */}

After an ownership change, §382 limits the annual use of pre-change NOLs to the value of the loss corporation's stock times the long-term tax-exempt rate. A buyer should value a target's NOLs at the present value of the deductions it can actually take, not at face value. The 80% limit still applies, so in a year after the change the NOL deduction is the smaller of the §382 limitation and 80% of taxable income.

| Planning approach | Detail |
|---|---|
| **Avoid an ownership change** | Keep the increase in 5% shareholders' ownership at 50 percentage points or less over the 3-year testing period |
| **Value the NOLs realistically** | The annual limitation, times 21%, is the most tax the NOLs can save each year |
| **Use built-in gains** | If the loss corporation has a net unrealized built-in gain, gains it recognizes within 5 years after the change increase the limitation |
| **Watch built-in losses** | If it has a net unrealized built-in loss, losses it recognizes within 5 years (including depreciation on those assets) are limited like NOLs |

> **Example:** Polar Inc. has \$2,000,000 of NOLs and is about to be acquired in a transaction that will be an ownership change. Its stock is worth \$5,000,000, and the long-term tax-exempt rate is 4%. The annual §382 limitation is \$5,000,000 × 4% = **\$200,000**, which saves at most 21% × \$200,000 = **\$42,000** a year. The NOLs will take at least 10 years to use, so the buyer should value them at the present value of \$42,000 a year, far less than 21% of \$2,000,000.

<MultipleChoice>

On December 31, 2025, Kodiak Corp. had an ownership change under §382. At that time its stock was worth \$4,000,000, the long-term tax-exempt rate was 3.5%, and it had \$900,000 of NOL carryforwards from 2021 through 2024. Kodiak has no net unrealized built-in gain or loss. Its 2026 taxable income before any NOL deduction is \$300,000. How much federal income tax does Kodiak's NOL deduction save for 2026?

- [o] \$29,400
  > The §382 limitation of \$140,000 (\$4,000,000 × 3.5%) is less than 80% of taxable income, so it caps the deduction, which saves 21% × \$140,000.
- \$50,400
  > This applies only the 80% limit (80% × \$300,000 = \$240,000). After an ownership change, §382 also caps the pre-change NOLs Kodiak can use each year.
- \$63,000
  > This lets the NOLs offset all of the income. NOLs that arose after 2017 offset at most 80% of taxable income, and §382 limits them further.
- \$140,000
  > This is the NOL deduction itself, not the tax it saves. The saving is the deduction times the 21% rate.

Two limits apply, and the smaller one controls. The §382 limitation is \$4,000,000 × 3.5% = \$140,000 a year, and the 80% limit is 80% × \$300,000 = \$240,000. Kodiak deducts \$140,000, saving 21% × \$140,000 = \$29,400, pays tax on the other \$160,000, and carries \$760,000 forward. At this pace the NOLs take years to use, which is why a buyer values them well below 21% of their face amount.

</MultipleChoice>

### Capital Loss Carryovers {/* #capital-loss-carryovers */}

A C corporation's capital losses offset only capital gains and expire after a 3-year carryback and a 5-year carryforward. Planning is about making sure gains arrive before the losses expire.

| Strategy | Description |
|---|---|
| **Harvest gains before expiration** | Sell appreciated capital assets in a year when an expiring carryforward can absorb the gain |
| **Carry back first** | A new capital loss goes back 3 years first and produces a refund of tax paid on earlier capital gains |
| **Use §1231 gains** | A net §1231 gain is treated as long-term capital gain, so selling business property at a gain can also absorb a capital loss (subject to the 5-year lookback for prior §1231 losses) |

> **Example:** Bear Co. has a \$150,000 capital loss from 2022 that can be carried forward through 2027. In 2026 it holds stock with \$200,000 of unrealized gain. If it sells enough stock in 2026 or 2027 to recognize \$150,000 of gain, the carryforward offsets the whole gain and saves **\$31,500** (21% × \$150,000). If it waits until 2028, the carryforward expires unused.

:::tip[Exam Tip]

Check the expiration year of every capital loss carryforward (5 years after the loss year) and remember that it is used as a short-term capital loss, whatever its original character.

:::

<MultipleChoice>

Bear Co., a calendar-year C corporation, has a \$60,000 net capital loss for 2026. Its net capital gains in earlier years were \$30,000 in 2022, \$20,000 in 2023, \$10,000 in 2024, and \$15,000 in 2025. Bear had ample ordinary taxable income in every year and has no other capital loss carryovers. What amount of capital loss carryforward does Bear have to 2027?

- [o] \$15,000
  > The loss is carried back to 2023, 2024, and 2025 and absorbs \$45,000 of capital gain there; the other \$15,000 carries forward.
- \$35,000
  > This carries the loss back only 2 years (2024 and 2025), the carryback period for NOLs under the old law. A corporation's capital loss goes back 3 years.
- \$57,000
  > This applies the individual rules: no carryback and a \$3,000 deduction against ordinary income. A corporation carries a capital loss back 3 years and cannot deduct any of it against ordinary income.
- \$60,000
  > This carries the whole loss forward, as for an NOL that arose after 2017. A corporate capital loss is carried back 3 years first.

A corporation's net capital loss is carried back to the third preceding year first, then forward year by year, and offsets only capital gains. The 2026 loss goes to 2023 (\$20,000), 2024 (\$10,000), and 2025 (\$15,000), producing a refund of 21% × \$45,000 = \$9,450. The 2022 gain is outside the 3-year window. The remaining \$15,000 carries forward as a short-term capital loss through 2031, so Bear should plan to realize capital or §1231 gains before then.

</MultipleChoice>

<MultipleChoice>

Panda Industries, a calendar-year C corporation, has a \$100,000 capital loss carryforward from 2021, which it can use through 2026. It had no capital gains from 2018 through 2025. In 2026, its only property transaction is the sale of land it has used in its business for 10 years, at a \$60,000 gain. In 2023, Panda had a \$25,000 net §1231 loss, its only §1231 loss in the last 5 years, which it deducted against ordinary income. Panda has ample ordinary taxable income every year. What amount of the capital loss carryforward can Panda use in 2026?

- \$25,000
  > This reverses the lookback. The first \$25,000 of the net §1231 gain is recaptured as ordinary income, so it is the other \$35,000 that is capital gain.
- [o] \$35,000
  > The 5-year lookback recaptures \$25,000 of the \$60,000 net §1231 gain as ordinary income, and the remaining \$35,000 is long-term capital gain that the carryforward can offset.
- \$60,000
  > This treats the whole net §1231 gain as long-term capital gain, ignoring the 5-year lookback for the 2023 net §1231 loss.
- \$100,000
  > This lets the carryforward offset ordinary income. A corporation's capital losses offset only capital gains, however much ordinary income it has.

The \$60,000 gain on the land is Panda's net §1231 gain for 2026. It is recaptured as ordinary income to the extent of the \$25,000 of net §1231 losses deducted in the previous 5 years, so \$25,000 is ordinary income and \$35,000 is long-term capital gain. The carryforward offsets the \$35,000, saving 21% × \$35,000 = \$7,350. The other \$65,000 of the carryforward expires unused after 2026, unless Panda also sells appreciated capital assets before the year ends.

</MultipleChoice>

---

## State and Local Tax Planning {/* #state-and-local-tax-planning */}

### Apportionment {/* #apportionment */}

A corporation that does business in several states divides its income among them by an **apportionment formula**. The traditional formula weights sales, payroll, and property equally. Most states now use a **single sales factor**, which apportions income only by where customers are. REG covers nexus and the apportionment computation in [State and Local Taxation](../../reg/taxation-of-entities/state-and-local-taxation.md); this section is about using those rules in planning.

| Factor | Traditional weight | Common today |
|---|---|---|
| **Sales** | 1/3 | 100% (single sales factor) |
| **Payroll** | 1/3 | Often 0% |
| **Property** | 1/3 | Often 0% |

| Strategy | Description |
|---|---|
| **Locate people and property with the formula in mind** | Under a single sales factor, moving payroll or property out of a state does not lower that state's share; under a three-factor formula, it does |
| **Manage nexus** | Avoid creating physical or economic nexus in a high-tax state unless the business needs it |
| **Watch throwback and throwout rules** | Some states treat sales shipped into a state that cannot tax the seller as sales in the state of origin ("throwback") or drop them from the formula ("throwout") |
| **Price intercompany transactions at arm's length** | Transfer prices between affiliates shift income among states, but combined-reporting states and auditors look closely |

> **Example:** Cub Entertainment does business in State A (10% income tax) and State B (no income tax) and has \$2,000,000 of apportionable business income. State A has 30% of Cub's sales, 60% of its property, and \$600,000 of its \$1,000,000 payroll. Cub is considering moving \$300,000 of that payroll to State B.
>
> | State A's formula | State A share before the move | State A share after the move | State A tax saved |
> |---|---|---|---|
> | Single sales factor | 30% | 30% | None |
> | Equally weighted three factors | (30% + 60% + 60%) ÷ 3 = 50% | (30% + 30% + 60%) ÷ 3 = 40% | 10% × \$2,000,000 × 10% = **\$20,000** |
>
> Under a single sales factor, where Cub's employees work does not matter, only where its customers are. Under a three-factor formula, moving payroll or property out of State A lowers its share.

<MultipleChoice>

Bear Co. has \$3,000,000 of apportionable business income. It does business in State X, which taxes corporate income at 8% and apportions income with an equally weighted three-factor formula, and in State Y, which has no corporate income tax. State X has 40% of Bear's sales, 70% of its property, and 50% of its payroll. Bear is considering moving a warehouse to State Y, which would reduce State X's property factor to 40% without changing the sales or payroll factors. How much State X income tax would the move save each year?

- \$0
  > This applies a single sales factor, under which moving property does not change State X's share. State X uses three equally weighted factors, so property counts for one-third of the formula.
- [o] \$24,000
  > State X's share falls from 53.33% to 43.33%, so \$300,000 less income is taxed there, which saves 8% × \$300,000.
- \$72,000
  > This uses the full 30-point drop in the property factor. Property is one of three equally weighted factors, so State X's share falls by only 10 points.
- \$300,000
  > This is the income that moves out of State X's tax base, not the tax on it. The saving is State X's 8% rate times that income.

Under the three-factor formula, State X's share is (40% + 70% + 50%) ÷ 3 = 53.33% before the move and (40% + 40% + 50%) ÷ 3 = 43.33% after it. The 10-point drop moves 10% × \$3,000,000 = \$300,000 of income out of State X, and State Y does not tax it, so Bear saves 8% × \$300,000 = \$24,000 of State X tax a year. In a single sales factor state, the same move would save nothing.

</MultipleChoice>

### Pass-Through Entity Taxes {/* #pass-through-entity-taxes */}

A C corporation deducts its state income taxes in full. Individual owners of pass-through entities are limited by the **SALT cap** on itemized deductions for state and local taxes. Under OBBBA, the cap is \$40,400 for 2026 and rises 1% a year through 2029, but it is reduced by 30% of modified AGI above \$505,000 for 2026 (a threshold that also rises 1% a year), to no less than \$10,000, and it returns to \$10,000 in 2030. Many states let partnerships and S corporations elect a **pass-through entity tax (PTET)**: the entity pays the state tax and deducts it federally, so the owners' share of the tax never runs into the cap. OBBBA did not restrict these elections, so they remain valuable, especially for owners whose income phases them down to the \$10,000 floor.

<MultipleChoice>

Kim, who files as single, owns all of the stock of Polar Inc., an S corporation. Polar's state allows a PTET election, but Polar has not made one. Kim's 2026 modified AGI is \$605,000. During 2026 she paid \$45,000 of state income tax, all of it on her share of Polar's income, and \$5,000 of real property tax on her home, and she itemizes her deductions. What amount of state and local taxes can Kim deduct for 2026?

- [o] \$10,400
  > Kim's modified AGI is \$100,000 over the \$505,000 threshold, so the \$40,400 cap falls by \$30,000, to \$10,400, which is above the \$10,000 floor.
- \$20,000
  > This subtracts the \$30,000 reduction from the \$50,000 of taxes Kim paid. The phase-down reduces the cap, not the taxes paid.
- \$40,400
  > This applies the full 2026 cap and ignores the phase-down, which reduces the cap by 30% of modified AGI above \$505,000.
- \$50,000
  > This deducts every dollar, as a C corporation could. Without a PTET election, the state tax on Kim's share of S corporation income is her own itemized deduction, subject to the SALT cap.

Kim's state income tax on her pass-through income and her property tax are both itemized deductions under the SALT cap. For 2026 the cap is \$40,400, reduced by 30% × (\$605,000 - \$505,000) = \$30,000, to \$10,400, which is not below the \$10,000 floor. Kim paid \$50,000, so she deducts \$10,400. Had Polar made a PTET election, it would have paid the state tax on its income and deducted it in full, outside the cap.

</MultipleChoice>

---

## Timing Income and Deductions Around Rate and Law Changes {/* #timing-income-and-deductions-around-rate-and-law-changes */}

### The Basic Rule {/* #the-basic-rule */}

When rates are expected to change, shift income into the lower-rate year and deductions into the higher-rate year.

| Expected change | Income | Deductions |
|---|---|---|
| **Rates going up** | Accelerate into the current year | Defer to the later year |
| **Rates going down** | Defer to the later year | Accelerate into the current year |

> **Example:** Suppose Congress enacts an increase in the corporate rate from 21% to 28%, effective next year. Bear Co. has \$400,000 of discretionary expenses it can pay this year or next. Deferring them to next year makes them worth 7 points more, saving \$400,000 × 7% = **\$28,000**. Accelerating \$500,000 of income into this year saves \$500,000 × 7% = **\$35,000**.

Timing must stay within the corporation's accounting method. An accrual-method corporation includes income when all events have occurred that fix the right to it and the amount can be determined with reasonable accuracy, whether or not it has been collected.

<MultipleChoice>

Assume that in November 2026 Congress enacts an increase in the corporate income tax rate from 21% to 28%, effective January 1, 2027. Bear Co., a calendar-year, accrual-method corporation, currently plans to do \$200,000 of discretionary repairs in December 2026 and to ship a \$150,000 customer order in January 2027. It could instead do the repairs in January and ship the order in December, and it recognizes revenue when it ships. Bear also accrues \$100,000 of interest income on a note in each year. Compared with its current plan, how much federal income tax can Bear save over 2026 and 2027 by changing the timing of the repairs and the shipment?

- \$0
  > The current plan defers income and accelerates deductions, which is right when rates are falling. With rates rising, Bear should do the opposite.
- \$10,500
  > This moves only the shipment. Doing the repairs in January also saves tax, because the deduction is then worth 28% instead of 21%.
- \$14,000
  > This moves only the repairs. Shipping in December also saves tax, because the \$150,000 of revenue is then taxed at 21% instead of 28%.
- [o] \$24,500
  > Shipping in December saves 7% × \$150,000 = \$10,500, and doing the repairs in January saves 7% × \$200,000 = \$14,000.

When rates are rising, income belongs in the low-rate year and deductions in the high-rate year. Bear should ship the order in December, so its revenue is taxed at 21%, and do the repairs in January, so they are deducted at 28%. Each move is worth the 7-point rate difference: \$10,500 + \$14,000 = \$24,500. The interest on the note does not change the answer: an accrual-method corporation accrues it as it is earned, so Bear cannot move it between years.

</MultipleChoice>

### Timing Tools {/* #timing-tools */}

| Tool | How it shifts income or deductions |
|---|---|
| **Bonus depreciation** | OBBBA made 100% bonus depreciation permanent for property acquired after January 19, 2025. A corporation can elect out, class by class, to spread the deductions over later years |
| **§179 expensing** | Expenses qualifying property up to an annual limit (\$2,560,000 for 2026; \$2,640,000 for 2027), reduced once purchases exceed a threshold, and limited to business taxable income |
| **Domestic research costs (§174A)** | Domestic research and experimental costs paid in tax years beginning after 2024 are deductible right away, or the corporation can elect to capitalize them and amortize them over at least 60 months; foreign research is still amortized over 15 years |
| **Business interest (§163(j))** | For tax years beginning after 2024, adjusted taxable income is again computed before depreciation and amortization, so accelerating depreciation no longer shrinks the 30% interest limit; disallowed interest carries forward indefinitely |
| **Year-end bonuses** | An accrual-method corporation can deduct bonuses to unrelated employees in the year accrued if they are paid within two and a half months after year-end; a bonus owed to a more-than-50% shareholder-employee is deductible only when paid (§267) |
| **Charitable contributions** | Deductible only above a 1% floor and up to a 10% cap of taxable income (below), so bunching gifts into one year can increase the total deduction |

<MultipleChoice>

Bear Co., a calendar-year, accrual-method corporation, accrues the following year-end bonuses on December 31, 2026. Each is fixed in amount by that date, and each employee uses the cash method.

| Bonus | Amount | Paid |
|---|---:|---|
| Unrelated employees | \$80,000 | March 10, 2027 |
| Sales manager who owns 30% of Bear's stock | 50,000 | March 1, 2027 |
| President who owns 60% of Bear's stock | 40,000 | February 1, 2027 |
| Unrelated employees | 30,000 | April 1, 2027 |

The two shareholders are not related to each other. What amount of these bonuses must Bear wait to deduct until 2027?

- \$0
  > This deducts every accrued bonus in 2026. A bonus is deductible in the year accrued only if it is paid within two and a half months after year-end and the employee is not a related person.
- \$30,000
  > This catches the bonus paid April 1 but deducts the president's bonus in 2026. Because she owns more than 50% of the stock, §267 defers Bear's deduction until she includes the bonus in income, in 2027.
- \$40,000
  > This defers the president's bonus but misses that the \$30,000 paid April 1 is paid more than two and a half months after year-end, which falls on March 15, 2027.
- [o] \$70,000
  > The president's \$40,000 waits because she owns more than 50% of Bear, and the \$30,000 waits because it is paid after March 15, 2027.

Bear deducts \$130,000 for 2026: the \$80,000 to unrelated employees and the sales manager's \$50,000, both paid by March 15, 2027. A 30% owner is not a related person under §267, which requires more than 50% ownership, so her bonus follows the two-and-a-half-month rule like anyone else's. The president's \$40,000 is deductible only when she includes it in income, and the \$30,000 paid April 1 is deferred compensation deductible when paid. Both are deducted in 2027, for a total of \$70,000.

</MultipleChoice>

### The Corporate Charitable Floor {/* #the-corporate-charitable-floor */}

For tax years beginning after December 31, 2025, OBBBA allows a corporation to deduct charitable contributions only to the extent they exceed **1%** of taxable income, and still not above **10%**. Contributions above the 10% cap carry forward 5 years. Contributions lost to the 1% floor carry forward only from a year in which the 10% cap was also exceeded; otherwise they are lost for good. The floor also creates a new book-tax difference.

> **Example:** Bear Co. has \$2,000,000 of taxable income (as computed for the charitable limit) every year, so its floor is \$20,000 and its cap is \$200,000. If it gives \$40,000 in each of two years, it deducts \$20,000 each year, a total of \$40,000, and the other \$40,000 is lost because the cap was never exceeded. If it gives the full \$80,000 in one year, it deducts \$60,000. Bunching adds \$20,000 of deductions and saves **\$4,200** (21% × \$20,000).

<MultipleChoice>

Kodiak Corp. expects taxable income, as computed for the charitable contribution limits, of \$1,500,000 in both 2026 and 2027. It plans to give \$60,000 to charity, either \$30,000 in each year or all \$60,000 in 2026. It has no other contributions and no carryovers. How much less federal income tax will Kodiak pay for the two years combined if it gives all \$60,000 in 2026 rather than \$30,000 in each year?

- \$0
  > This assumes contributions lost to the 1% floor carry forward, so both plans deduct the same total. They carry forward only from a year in which contributions also exceed the 10% cap.
- [o] \$3,150
  > Giving \$30,000 a year deducts \$15,000 a year, or \$30,000 in all; giving \$60,000 at once deducts \$45,000. The extra \$15,000 of deductions saves 21% × \$15,000.
- \$6,300
  > This assumes that bunching escapes the floor, so the full \$60,000 is deducted. The floor applies in every year; bunching only means Kodiak pays it once instead of twice.
- \$9,450
  > This is the tax value of the whole \$45,000 deducted under the bunched plan. The question asks how much more the bunched plan saves than giving \$30,000 a year.

The floor is 1% × \$1,500,000 = \$15,000 a year, and the cap is 10% × \$1,500,000 = \$150,000. Giving \$30,000 a year deducts \$15,000 in each year, and the other \$15,000 a year is lost, because the cap is never exceeded. Giving \$60,000 in 2026 deducts \$60,000 - \$15,000 = \$45,000 that year. Bunching adds \$15,000 of deductions and saves 21% × \$15,000 = \$3,150.

</MultipleChoice>

---

## Estimated Tax Payments {/* #estimated-tax-payments */}

### Required Installments {/* #required-installments */}

A corporation that expects to owe \$500 or more must pay estimated tax in four installments. For a calendar-year corporation, they are due April 15, June 15, September 15, and December 15. Each installment is 25% of the **required annual payment**, which is the lesser of:

- 100% of the **current year's** tax, or
- 100% of the **prior year's** tax, if the prior year was a full 12-month year with a positive tax.

A **large corporation** (taxable income of \$1 million or more in any of the 3 preceding years) can use the prior-year amount for its **first installment only**. Any shortfall from that choice must be made up with the second installment, and the remaining installments must be based on the current year.

> **Example:** Bear Co. owed \$80,000 last year and expects to owe \$120,000 this year. It is not a large corporation, so it can pay 25% of \$80,000, or **\$20,000**, each quarter and owe no penalty, then pay the remaining \$40,000 with its return.
>
> Grizzly Inc. is a large corporation. It owed \$300,000 last year and expects \$480,000 this year. Its installments are:
>
> | Installment | Amount | Basis |
> |---|---|---|
> | 1st | \$75,000 | 25% of last year's \$300,000 |
> | 2nd | \$165,000 | 25% of \$480,000 (\$120,000) plus the \$45,000 the first installment fell short |
> | 3rd | \$120,000 | 25% of \$480,000 |
> | 4th | \$120,000 | 25% of \$480,000 |
> | **Total** | **\$480,000** | |

<MultipleChoice>

Panda Industries, a calendar-year corporation, has had taxable income of more than \$1,000,000 in each of the last 3 years. Its tax for 2025 was \$400,000, and it expects its 2026 tax to be \$560,000. It pays the smallest first installment of 2026 estimated tax that the rules allow. What is the smallest second installment, due June 15, 2026, that avoids an underpayment penalty?

- \$100,000
  > This bases every installment on last year's tax, which only a corporation that is not large may do. A large corporation can use the prior-year amount for its first installment only.
- \$140,000
  > This is 25% of the current year's tax but does not make up the \$40,000 by which the first installment fell short of that amount.
- [o] \$180,000
  > The second installment is 25% of \$560,000 (\$140,000) plus the \$40,000 by which the first installment, based on last year's tax, fell short.
- \$280,000
  > This is the cumulative amount due by June 15 (50% of \$560,000). The \$100,000 paid with the first installment counts toward it.

Panda is a large corporation, because its taxable income was \$1,000,000 or more in at least one of the 3 preceding years. It may base its first installment on last year's tax, 25% × \$400,000 = \$100,000, but every later installment must be based on the current year. The second installment is 25% × \$560,000 = \$140,000 plus the \$40,000 shortfall from the first, or \$180,000. The third and fourth installments are \$140,000 each, for \$560,000 in all.

</MultipleChoice>

<MultipleChoice>

Cub Inc., a calendar-year C corporation, has never had taxable income of \$1 million or more. Its tax was \$100,000 for 2024. For 2025, a full 12-month year, it had a net operating loss and owed no tax. Cub expects its 2026 tax to be \$120,000 and plans to pay equal quarterly installments. What is the smallest quarterly installment of 2026 estimated tax that avoids an underpayment penalty?

- \$0
  > This uses the prior year's zero tax as the required annual payment. The prior-year option is available only if the prior year's tax was positive.
- \$25,000
  > This bases the installments on 2024, two years back. The prior-year option looks only at the immediately preceding year.
- \$27,000
  > This uses the individual safe harbor of 90% of the current year's tax. A corporation's current-year option is 100% of the current year's tax.
- [o] \$30,000
  > Cub owed no tax for 2025, so it cannot use the prior-year option and must pay 25% of its expected 2026 tax of \$120,000 each quarter.

The required annual payment is the lesser of 100% of the current year's tax or 100% of the prior year's tax, but the prior-year option applies only if the prior year was a full 12-month year with a positive tax. Cub's 2025 tax was zero, so the only option is 100% of the 2026 tax, \$120,000, paid in four installments of \$30,000. Cub's 2024 tax plays no part, and whether Cub is a large corporation does not matter here.

</MultipleChoice>

### Annualized Income Installment Method {/* #annualized-income-installment-method */}

A corporation whose income comes late in the year can base each installment on the income actually earned so far, annualized. Under the standard periods, income is annualized and a cumulative percentage of the resulting tax is due by each installment:

| Installment | Income period | Annualize by | Cumulative share of annualized tax |
|---|---|---|---|
| 1st | First 3 months | × 12/3 | 25% |
| 2nd | First 3 months | × 12/3 | 50% |
| 3rd | First 6 months | × 12/6 | 75% |
| 4th | First 9 months | × 12/9 | 100% |

A corporation may elect other periods instead (2, 4, 7, and 10 months, or 3, 5, 8, and 11 months). Each installment is the lesser of the annualized amount or the regular 25% installment.

> **Example:** Panda Industries earns most of its income in the second half of the year. Its taxable income is \$100,000 for the first 3 months, \$300,000 for the first 6 months, and \$600,000 for the first 9 months.
>
> | Installment | Annualized income | Annualized tax (21%) | Cumulative due | Installment |
> |---|---|---|---|---|
> | 1st | \$400,000 | \$84,000 | \$21,000 | \$21,000 |
> | 2nd | \$400,000 | \$84,000 | \$42,000 | \$21,000 |
> | 3rd | \$600,000 | \$126,000 | \$94,500 | \$52,500 |
> | 4th | \$800,000 | \$168,000 | \$168,000 | \$73,500 |
>
> The method keeps cash in the business early in the year, when the income has not yet been earned.

<MultipleChoice>

Panda Industries, a calendar-year corporation that is not a large corporation, uses the annualized income installment method with the standard periods for 2026. Its taxable income was \$100,000 for the first 3 months of 2026 and \$250,000 for the first 6 months, and it paid \$21,000 with each of its first two installments. Its 2025 tax was \$240,000. What is the smallest third installment, due September 15, 2026, that avoids an underpayment penalty?

- \$10,500
  > This pays the tax on the income actually earned so far (21% × \$250,000 = \$52,500) less the \$42,000 already paid. The method annualizes that income and requires 75% of the tax on it by the third installment.
- \$21,000
  > This annualizes the first 3 months' income again, which applies only to the first two installments. The third installment annualizes the first 6 months.
- \$26,250
  > This is 25% of the annualized tax of \$105,000. The shares in the method are cumulative: 75% of the annualized tax is due by the third installment, less what has already been paid.
- [o] \$36,750
  > Six months' income annualized is \$500,000, and the tax on it is \$105,000. By the third installment, 75% of that (\$78,750) must be paid, and \$42,000 already has been.

For the third installment, the first 6 months' income is annualized: \$250,000 × 12/6 = \$500,000, with a tax of 21% × \$500,000 = \$105,000. The cumulative amount due is 75% × \$105,000 = \$78,750, and the first two installments paid \$42,000, so the third is \$36,750. That is less than the regular installment based on last year's tax (25% × \$240,000 = \$60,000), so Panda may pay the smaller amount. If its income keeps rising, the fourth installment will be larger.

</MultipleChoice>

### The Underpayment Penalty {/* #the-underpayment-penalty */}

The penalty works like interest. It is computed on the amount by which each installment fell short, at the federal short-term rate plus 3 percentage points, from the installment's due date until the earlier of the date paid or the return's original due date.

<MultipleChoice>

Bear Co., a calendar-year corporation, paid its September 15, 2026, installment of estimated tax \$50,000 short. It paid the \$50,000 on November 27, 2026, 73 days later, and it paid every other installment in full and on time. The federal short-term rate was 5% for the entire period. Using a 365-day year, what is Bear's underpayment penalty for 2026?

- \$500
  > This uses the 5% federal short-term rate alone. The penalty rate is the short-term rate plus 3 percentage points.
- [o] \$800
  > The penalty is 8% (5% + 3%) a year on the \$50,000 shortfall for the 73 days it was unpaid: \$50,000 × 8% × 73/365.
- \$2,323
  > This runs the penalty to April 15, 2027, the return's original due date. The penalty stops on the earlier of that date or the date the shortfall is paid.
- \$4,000
  > This charges a full year at 8%. The penalty runs only for the 73 days the shortfall was outstanding.

The penalty is figured on each installment's shortfall, at the underpayment rate (the federal short-term rate plus 3 points, here 8%), from the installment's due date until the shortfall is paid, but not past the return's original due date. Bear's \$50,000 was outstanding for 73 days: \$50,000 × 8% × 73/365 = \$800. Catching up a short installment quickly stops the penalty from growing; a later installment's payment is applied first to the earliest shortfall.

</MultipleChoice>

---

## Transactions After Formation {/* #transactions-after-formation */}

### Contributing Property {/* #contributing-property */}

A later contribution of property is tax-free under §351 only if the contributing shareholders have 80% control immediately afterward. A shareholder who already owns 80% or more meets the test alone.

| Property | Planning point |
|---|---|
| **Appreciated property** | The shareholder defers the gain, but the corporation takes a carryover basis, so the gain will be taxed to the corporation on a sale, and again when the proceeds are distributed |
| **Property worth less than its basis** | The loss is not recognized. It stays in the shareholder's stock basis, and the corporation's basis in net built-in loss property is generally limited to FMV (§362(e)(2)), so the loss is not duplicated |
| **Selling instead of contributing** | A sale lets the shareholder recognize a loss, but not if the shareholder owns more than 50% of the corporation (§267) |

:::warning

A shareholder who wants a current deduction for a loss should sell the property to an unrelated party, recognize the loss, and contribute the cash. Contributing the property defers the loss, and selling it to a more-than-50%-owned corporation disallows it.

:::

Section 362(e)(2) applies when the property a shareholder contributes has a total basis above its total FMV. The corporation's basis in the loss property is reduced by that net built-in loss, while the shareholder's new stock still takes the property's full basis, so the loss survives once, in the stock. The shareholder and the corporation can instead elect under §362(e)(2)(C) to reduce the shareholder's stock basis to the property's FMV, which leaves the corporation the full carryover basis. The election suits a shareholder who expects to keep the stock and a corporation that expects to sell or depreciate the property.

<MultipleChoice>

Dana owns all 100 shares of Polar Inc. In 2026, she contributes equipment with an adjusted basis of \$90,000 and an FMV of \$60,000 to Polar for 20 more shares. It is the only property she contributes, and she and Polar make no election under §362(e)(2)(C). Later in 2026, before claiming any depreciation, Polar sells the equipment to an unrelated buyer for \$55,000. What are Dana's basis in her 20 new shares and Polar's loss on the sale, respectively?

- \$60,000; \$5,000
  > This limits both bases to FMV. Without the election, only the corporation's basis in the property is reduced; Dana's stock takes her \$90,000 basis in the equipment.
- \$60,000; \$35,000
  > This is the result of the §362(e)(2)(C) election, which reduces Dana's stock basis instead of Polar's basis in the equipment. Dana and Polar did not make it.
- [o] \$90,000; \$5,000
  > Dana's new shares take her \$90,000 basis in the equipment, and Polar's basis in it is reduced to its \$60,000 FMV, so the sale for \$55,000 produces a \$5,000 loss.
- \$90,000; \$35,000
  > This gives both Dana and Polar the \$90,000 carryover basis. That would let the same \$30,000 loss be deducted twice, which §362(e)(2) prevents.

Dana owns 100% after the transfer, so §351 applies, and she recognizes no loss. Her stock takes a substituted basis of \$90,000. Because the equipment's \$90,000 basis exceeds its \$60,000 FMV, §362(e)(2) reduces Polar's basis by the \$30,000 net built-in loss, to \$60,000, and Polar's loss on the sale is \$60,000 - \$55,000 = \$5,000. The \$30,000 built-in loss is preserved only in Dana's stock. Had Dana sold the equipment to an unrelated buyer and contributed the cash, she could have deducted the \$30,000 loss herself in 2026.

</MultipleChoice>

### Distributing Property {/* #distributing-property */}

A distribution of appreciated property is taxed twice: the corporation recognizes gain as if it sold the property, and the shareholder has a dividend equal to its FMV (to the extent of E&P).

> **Example:** Polar Inc. distributes land (FMV \$300,000, basis \$180,000) to its sole shareholder, Dana, and has ample E&P. Polar recognizes a \$120,000 gain and pays \$25,200 of tax (21%). Dana has a \$300,000 dividend; at a 23.8% rate (20% plus the net investment income tax) she owes \$71,400. The distribution costs **\$96,600** in total.

A corporation recognizes **no loss** when it distributes property worth less than its basis, and the shareholder takes an FMV basis, so the loss disappears. The better plan is to sell the property to an unrelated buyer, deduct the loss, and distribute the cash.

<MultipleChoice>

Polar Inc., a C corporation with ample E&P, plans to distribute equipment it has used for 4 years (adjusted basis \$100,000, FMV \$40,000) to its sole shareholder, Dana. Instead, it could sell the equipment to an unrelated buyer for \$40,000 and distribute the cash. Polar pays tax at 21% and has enough other income to use any loss. Dana pays 23.8% on dividends. How much federal income tax would selling the equipment and distributing the cash save, compared with distributing the equipment?

- \$0
  > This assumes Polar can deduct the loss when it distributes the equipment. A corporation recognizes no loss on a distribution of property (§311(a)), so the loss is available only through a sale.
- \$8,400
  > This applies 21% to the equipment's \$40,000 value. The sale's deduction is the \$60,000 loss, not the value of the equipment.
- [o] \$12,600
  > A sale lets Polar deduct the \$60,000 loss (\$100,000 - \$40,000), which saves 21% × \$60,000. Dana's \$40,000 dividend is the same either way.
- \$14,280
  > This applies Dana's 23.8% dividend rate to the loss. The loss is Polar's deduction, so it saves tax at Polar's 21% rate; Dana's dividend does not change.

If Polar distributes the equipment, it recognizes no loss, Dana has a \$40,000 dividend and takes a \$40,000 basis, and the \$60,000 decline in value is never deducted by anyone. If Polar sells the equipment first, it deducts a \$60,000 loss, saving 21% × \$60,000 = \$12,600, and Dana still receives \$40,000, now in cash, as a dividend. The planning rule is the mirror image of the one for appreciated property: distribute loss property only after selling it.

</MultipleChoice>

### Stock Redemptions {/* #stock-redemptions */}

When a corporation buys back its own stock, the shareholder gets **exchange** treatment (capital gain or loss) only if the redemption meets one of the §302(b) tests. Otherwise the whole amount is a §301 distribution: a **dividend** to the extent of E&P, then a tax-free return of basis, then capital gain. The basis of the redeemed shares is not lost; whatever the distribution does not use generally moves to the shares the shareholder still owns.

| Test | Requirement |
|---|---|
| **Substantially disproportionate (§302(b)(2))** | After the redemption, the shareholder owns less than 50% of the voting power and less than 80% of the percentage owned before |
| **Complete termination (§302(b)(3))** | The shareholder's entire interest is redeemed; family attribution can be waived if the shareholder keeps no interest in the corporation, not even as an officer, director, or employee, acquires none for 10 years, and files an agreement with the IRS |
| **Not essentially equivalent to a dividend (§302(b)(1))** | A meaningful reduction in the shareholder's interest, based on the facts |

Ownership is measured after the **constructive ownership** rules of §318, which attribute stock owned by a spouse, children, grandchildren, and parents (but not siblings or grandparents), and by related entities, to the shareholder.

> **Example:** Alex owns 60 of Bear Co.'s 100 shares, and an unrelated investor owns the other 40. Bear Co. redeems 30 of Alex's shares. Afterward Alex owns 30 of 70 shares, or 42.9%. That is less than 50%, and less than 80% of his former 60% (48%), so the redemption is substantially disproportionate and Alex has a capital gain or loss. If the other 40 shares belonged to Alex's daughter, Alex would be treated as owning all 70 remaining shares, and the redemption would be a dividend to the extent of Bear Co.'s E&P.

Two more points matter for planning. A publicly traded corporation pays a **1% excise tax** on the value of stock it repurchases (§4501). And in a closely held corporation, a **buy-sell agreement** funded with corporate-owned life insurance has an estate tax cost: in *Connelly v. United States* (2024), the Supreme Court held that the insurance proceeds increase the value of the corporation's stock and are not offset by the corporation's obligation to redeem the deceased owner's shares. A cross-purchase agreement, in which the owners insure each other, avoids that result.

<MultipleChoice>

Grizzly Inc. has 100 shares of common stock outstanding, its only class. Sam owns 50 shares, his daughter Pat owns 20, and an unrelated investor owns 30. Grizzly redeems 30 of Sam's shares for \$150,000. Sam's basis in the redeemed shares is \$45,000, and Grizzly's current and accumulated E&P total \$120,000. What amount of dividend income should Sam report?

- \$0
  > This counts only the shares Sam owns directly, 20 of 70 (28.6%), which would pass the substantially disproportionate test. Under §318 he also owns his daughter's 20 shares, so he owns 40 of 70 (57.1%).
- \$105,000
  > This subtracts Sam's \$45,000 basis, as if the redemption were a sale. When a redemption is treated as a distribution, the dividend is not reduced by the basis of the shares.
- [o] \$120,000
  > The redemption fails the §302(b) tests, so the \$150,000 is a distribution, and it is a dividend up to Grizzly's \$120,000 of E&P.
- \$150,000
  > This treats the whole payment as a dividend. A distribution is a dividend only to the extent of E&P; the other \$30,000 is a tax-free return of basis.

With attribution, Sam owns 70 of 100 shares (70%) before the redemption and 40 of 70 (57.1%) after it. That is not less than 50%, nor less than 80% of 70% (56%), so the redemption is not substantially disproportionate; it is not a complete termination; and because he still owns a majority, Sam has no meaningful reduction. The \$150,000 is therefore a §301 distribution: a \$120,000 dividend to the extent of E&P, then a \$30,000 tax-free return of basis. The basis of the redeemed shares that the return of capital does not use moves to Sam's remaining shares.

</MultipleChoice>

<MultipleChoice>

Alex owns 60 of the 100 outstanding shares of Polar Inc.'s only class of stock, and his brother, Jordan, owns the other 40. Alex's basis in his 60 shares is \$120,000. Polar redeems 30 of Alex's shares for \$180,000, and Alex remains a director of Polar. Polar's current and accumulated E&P total \$500,000. What amount of capital gain does Alex recognize on the redemption?

- \$0
  > This attributes Jordan's shares to Alex, which would make the redemption a dividend. Section 318 does not attribute stock between siblings.
- \$60,000
  > This subtracts Alex's basis in all 60 of his shares. Only the \$60,000 basis of the 30 shares redeemed is recovered; the rest stays with the shares he keeps.
- [o] \$120,000
  > Alex owns 42.9% afterward, less than 50% and less than 48%, so the redemption is substantially disproportionate, and his gain is \$180,000 - \$60,000.
- \$180,000
  > This treats the whole payment as gain. In an exchange, Alex recovers the basis of the shares redeemed before he has any gain.

Siblings are not related under §318, so Alex owns only his own shares: 60 of 100 (60%) before the redemption and 30 of 70 (42.9%) after it. That is less than 50% of the vote and less than 80% of his former 60% (48%), so the redemption is substantially disproportionate under §302(b)(2), and Alex gets exchange treatment despite Polar's large E&P. His basis in the 30 shares redeemed is \$120,000 × 30/60 = \$60,000, so his capital gain is \$180,000 - \$60,000 = \$120,000. Staying on as a director matters only for waiving family attribution in a complete termination.

</MultipleChoice>

### Compensation Planning {/* #compensation-planning */}

| Item | Rule |
|---|---|
| **Reasonable compensation** | Deductible by the corporation and taxed once to the employee-shareholder |
| **Unreasonable compensation** | The excess is not deductible and is treated as a dividend |
| **§162(m)** | A public corporation cannot deduct more than \$1,000,000 a year of pay to a covered employee; for tax years beginning after 2025, pay from every member of the controlled group counts toward the limit |
| **Nonqualified deferred compensation** | §409A governs when the employee is taxed; the corporation deducts the pay when the employee includes it |

<MultipleChoice>

Grizzly Inc., a closely held C corporation, pays its sole shareholder and chief executive, Morgan, a \$900,000 salary for 2026. On audit, the IRS determines, and Grizzly agrees, that reasonable compensation for Morgan's services is \$600,000. Grizzly has ample E&P. Morgan's marginal rate on wages is 37%, and Morgan pays 23.8% on qualified dividends. How much additional federal income tax does Grizzly owe for 2026 as a result of the determination?

- [o] \$63,000
  > The \$300,000 paid above reasonable compensation is not deductible, and losing that deduction costs Grizzly 21% × \$300,000.
- \$71,400
  > This applies Morgan's 23.8% dividend rate. The question asks about Grizzly's tax, which rises at the 21% corporate rate.
- \$111,000
  > This applies Morgan's 37% rate on wages. That rate measures Morgan's tax, not Grizzly's.
- \$189,000
  > This disallows the whole \$900,000 salary. Only the \$300,000 above reasonable compensation is recharacterized as a dividend; the rest is deductible.

The \$300,000 excess is treated as a dividend, so Grizzly loses the deduction for it and owes 21% × \$300,000 = \$63,000 more. Morgan now reports \$300,000 of dividends taxed at 23.8% instead of wages taxed at 37%, but, ignoring payroll taxes, the combined tax on that \$300,000 rises from \$111,000 (taxed once, as wages) to \$63,000 + \$71,400 = \$134,400 (taxed twice). That is why owner-employees document the reasonableness of their pay before the IRS asks.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| NOL savings | Deduction (limited to 80% of taxable income) × 21%; accelerate income or slow deductions to use NOLs sooner |
| §382 planning | Annual limit = stock value × long-term tax-exempt rate; value NOLs at the present value of the limited deductions |
| Capital loss carryovers | 3 years back, 5 forward; harvest capital or §1231 gains before the carryforward expires |
| SALT | Single sales factor states tax by customer location; PTET elections let owners avoid the individual SALT cap |
| Rate changes | Accelerate income and defer deductions when rates are rising; reverse when falling |
| Timing tools | 100% bonus depreciation (elect out to defer), §179, §174A domestic research expensing, the two-and-a-half-month bonus rule; §163(j) again uses an EBITDA-based limit |
| Charitable floor | Deductible only between 1% and 10% of taxable income (2026 and later); bunching gifts reduces the floor's cost |
| Estimated taxes | Lesser of 100% of current or prior-year tax; large corporations use prior year only for the first installment; annualization helps seasonal businesses |
| Contributions | §351 defers gain and loss; sell loss property to an unrelated party to deduct the loss |
| Property distributions | Corporate gain on appreciated property plus a dividend of FMV; no corporate loss |
| Redemptions | Exchange if substantially disproportionate, a complete termination, or a meaningful reduction (after §318 attribution); otherwise a dividend |
| Compensation | Reasonable pay is deductible; §162(m) caps public-company pay at \$1,000,000 per covered employee, now counting the whole controlled group |
