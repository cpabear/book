---
uid: tcp-formation-and-liquidation
---

# Formation and Liquidation of Business Entities

Choosing a business entity is one of the most consequential decisions a CPA helps a client make, because the choice decides how income is taxed every year and what it costs to get out. REG teaches each entity on its own. TCP asks you to put them side by side: identify the entity a set of legal characteristics describes, compute the tax cost of forming each type with noncash property, and compare the tax cost of liquidating each type. This chapter starts with the comparison framework, then works through formation and liquidation for C corporations, S corporations, and partnerships, and ends with conversions between them.

Two results of the One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) shape the comparison. The 21% corporate rate is unchanged, and the 20% qualified business income (QBI) deduction for owners of pass-through businesses is now permanent for tax years beginning after December 31, 2025, a change eligible for TCP testing since July 1, 2026. OBBBA's changes to the SALT cap, Section 1202 stock, and bonus depreciation also move the comparison, as explained below.

---

## Choosing an Entity {/* #choosing-an-entity */}

### Legal Characteristics {/* #legal-characteristics */}

The exam may describe an entity and ask what it is, or describe a client and ask which entity fits. Start with these tax differences. For the state-law side (how each entity is formed, who manages it, and who is personally liable), including limited liability partnerships, see the comparison table in [Business Structures](../../reg/business-law/business-structures.md#comparison-of-business-structures).

| Characteristic | C corporation | S corporation | Partnership (general, limited, or LLC) |
|---|---|---|---|
| **Liability protection** | Shareholders protected | Shareholders protected | General partners exposed; limited partners and LLC members protected |
| **Number of owners** | Unlimited | No more than 100 | At least 2 (a single-member LLC is disregarded unless it elects to be taxed as a corporation) |
| **Eligible owners** | Anyone | Individuals who are U.S. citizens or residents, estates, certain trusts, and certain exempt organizations | Anyone |
| **Classes of ownership** | Multiple classes of stock | **One class of stock** (voting differences allowed) | Flexible; special allocations allowed |
| **Entity-level income tax** | Yes, at 21%; shareholders are taxed again on dividends | Generally no (exceptions: built-in gains tax and excess passive income tax) | No |
| **Losses** | Stay in the corporation | Pass through, limited by stock and debt basis, at-risk, and passive rules | Pass through, limited by outside basis, at-risk, and passive rules |
| **Basis from entity debt** | Not applicable | Only from **direct shareholder loans** | Yes, recourse and nonrecourse debt |
| **Payroll and self-employment tax** | Salary subject to FICA; dividends are not | Reasonable salary subject to FICA; distributions are not | General partners and active LLC members pay self-employment tax on their distributive share |

<MultipleChoice>

Grizzly Holdings has 40 owners, all individuals who are U.S. citizens, and none of them is personally liable for its debts. It has voting and nonvoting ownership interests with identical rights to distributions and liquidation proceeds. It generally pays no income tax itself, though it can owe tax on built-in gains, and its owners get no basis for the bank loans it takes out. Which kind of entity is Grizzly Holdings?

- [o] An S corporation
  > Only an S corporation combines limited liability, no more than 100 eligible owners, one class of stock with voting differences allowed, the built-in gains tax, and no basis from entity debt other than direct shareholder loans.
- A C corporation
  > A C corporation pays 21% tax on all of its income, not only on built-in gains, and its income does not pass through to its owners.
- A limited partnership
  > A limited partnership needs at least one general partner who is personally liable, and its partners include their shares of its debts in outside basis.
- An LLC taxed as a partnership
  > Members of an LLC taxed as a partnership include their shares of its debts, bank loans included, in outside basis, and a partnership never owes a built-in gains tax.

Every clue points to an S corporation. Its 40 owners are within the 100-shareholder limit and are eligible shareholders. Voting and nonvoting shares are allowed, because differences in voting rights alone do not create a second class of stock. The built-in gains tax is one of the few entity-level taxes an S corporation can owe. And S shareholders get basis only for loans they make to the corporation directly, not for its bank borrowing.

</MultipleChoice>

### The Annual Tax Comparison {/* #the-annual-tax-comparison */}

The heart of the decision is a schedule that compares the total tax on the same income under each structure. With a 21% corporate rate and a 23.8% maximum rate on dividends (20% plus the 3.8% net investment income tax), a C corporation that distributes everything costs more than a pass-through whose owner gets the full QBI deduction:

> **Example:** Jordan expects his new business to earn \$100,000 a year. He is in the 37% bracket, and the business would qualify for the full 20% QBI deduction as a pass-through. Ignoring payroll and self-employment taxes:
>
> | Structure | Entity tax | Owner's tax | Total |
> |---|---|---|---|
> | C corporation, all profits paid as dividends | \$21,000 | 23.8% × \$79,000 = \$18,802 | **\$39,802** |
> | C corporation, all profits retained | \$21,000 | None until distributed or the stock is sold | **\$21,000** for now |
> | S corporation or partnership | None | 37% × (\$100,000 - \$20,000 QBI deduction) = \$29,600 | **\$29,600** |
>
> The pass-through wins if profits come out each year. The C corporation can come out ahead only if the business reinvests its profits for a long time, deferring the second tax. (Earnings kept beyond the reasonable needs of the business can draw the 20% accumulated earnings tax, so the retained profits need a business purpose.)

Above an indexed income threshold, the QBI deduction can be limited by the business's W-2 wages and property and can disappear for a specified service business, so the comparison depends on the client's facts.

<MultipleChoice>

Pat expects her new business to earn \$300,000 a year before tax. She pays tax at 37% on ordinary income and 23.8% on qualified dividends (including the net investment income tax). As a pass-through, the business would qualify for the full 20% QBI deduction. Ignoring payroll and self-employment taxes, what is the total annual federal income tax on the business's profit if Pat operates it as a C corporation that pays out all of its after-tax profit as dividends?

- \$56,406
  > This is only Pat's tax on the \$237,000 of dividends. The corporation first pays 21% on the \$300,000, and that tax is part of the total.
- \$63,000
  > This is only the corporate tax, which would be the whole current cost if the corporation kept its profits. Paying them out as dividends adds a second level of tax.
- \$88,800
  > This is the tax if the business is a pass-through: 37% of \$240,000 after the QBI deduction. A C corporation gets no QBI deduction and is taxed twice.
- [o] \$119,406
  > The corporation pays \$63,000 (21% of \$300,000), and Pat pays 23.8% on the \$237,000 left, \$56,406, for a total of \$119,406.

A C corporation pays 21% on its \$300,000 of profit, or \$63,000, and can pay out the remaining \$237,000 as dividends, on which Pat pays 23.8%, or \$56,406. The total is \$119,406, about 39.8% of the profit. As an S corporation or partnership, the same profit would bear 37% × (\$300,000 - \$60,000 QBI deduction) = \$88,800, so the pass-through saves \$30,606 a year when profits are paid out.

</MultipleChoice>

<MultipleChoice>

Kim runs a consulting practice, a specified service trade or business, that earns \$500,000 a year before tax. Her taxable income is well above the range in which the QBI deduction phases out for a specified service business. She pays tax at 37% on ordinary income and 23.8% on qualified dividends (including the net investment income tax). Ignoring payroll and self-employment taxes, what is the total annual federal income tax on the practice's profit if Kim operates it as an S corporation?

- \$105,000
  > This is the 21% corporate tax, the current cost of a C corporation that keeps its profit. An S corporation pays no entity-level income tax; Kim is taxed on all of its income.
- \$148,000
  > This takes the 20% QBI deduction. Above the phase-out range, a specified service business gets no QBI deduction at all.
- [o] \$185,000
  > With no QBI deduction for a specified service business at Kim's income, all \$500,000 passes through and is taxed at 37%.
- \$199,010
  > This is the cost of a C corporation that pays out all of its profit: \$105,000 of corporate tax plus 23.8% of the \$395,000 paid as dividends.

An S corporation's income passes through to Kim and is taxed at her rates. The QBI deduction would normally cut the taxable amount by 20%, but a specified service business loses the deduction entirely once the owner's taxable income is above the phase-out range. Kim pays 37% × \$500,000 = \$185,000. That is less than the \$199,010 a C corporation would cost if it paid out its profit, but more than the \$105,000 it would cost for now if the corporation kept the profit, so for a service business the case for deferral inside a C corporation is stronger.

</MultipleChoice>

### How OBBBA Changed the Comparison {/* #how-obbba-changed-the-comparison */}

Beyond making the QBI deduction permanent, OBBBA changed three rules that favor one entity over another. Each has been eligible for TCP testing since July 1, 2026.

| Change | Effect on the choice of entity |
|---|---|
| **SALT cap raised, with a phase-down** | A C corporation deducts state income tax in full. An individual owner deducts the state tax on pass-through income only as an itemized deduction under the SALT cap, which OBBBA raised but phases back down to \$10,000 at high incomes. Most states let a partnership or S corporation elect a **pass-through entity tax (PTET)**, which the entity deducts, and OBBBA left those elections alone. With a PTET election, the cap largely drops out of the comparison (see [Tax Planning for C Corporations](./tax-planning-for-c-corporations.md#pass-through-entity-taxes)) |
| **Section 1202 expanded** | For qualified small business stock acquired after July 4, 2025, a noncorporate shareholder can exclude 50% of the gain after 3 years, 75% after 4, and 100% after 5, and the per-company gain cap and the gross assets limit are higher. Only stock issued by a C corporation qualifies, so founders who expect to sell for a large gain may accept the second tax on dividends to get the exclusion. Stock issued while a corporation is an S corporation never qualifies. An LLC that incorporates later can issue qualifying stock, but only gain that arises after the conversion can be excluded (see [Gains and Losses on Asset Disposition](../property-transactions/gains-and-losses-on-asset-disposition.md#section-1202-qualified-small-business-stock)) |
| **100% bonus depreciation made permanent** | For property acquired after January 19, 2025, a capital-intensive business can deduct the full cost of most equipment at once. In a partnership or S corporation, the deduction flows to the owners, subject to basis, at-risk, passive activity, and excess business loss limits. In a C corporation, a deduction larger than the year's income becomes an NOL that can offset only 80% of a later year's taxable income |

<MultipleChoice>

On September 1, 2025, Pat, an individual, bought newly issued stock of Panda Industries, a C corporation, for \$1,000,000. The stock is qualified small business stock. On March 1, 2030, Pat sells it for \$9,000,000, a gain well under the per-company limit on excludable gain. What amount of the gain can Pat exclude under §1202?

- \$0
  > This applies the rule for stock acquired on or before July 4, 2025, which allows an exclusion only after more than 5 years. Pat bought her stock after that date, so the new partial exclusions apply.
- \$4,000,000
  > This is the 50% exclusion for stock held at least 3 years. Pat held the stock for 4 and a half years, which qualifies for 75%.
- [o] \$6,000,000
  > Pat held the stock at least 4 years but less than 5, so she excludes 75% of her \$8,000,000 gain.
- \$8,000,000
  > This is the 100% exclusion, which requires holding the stock at least 5 years. Pat sold 6 months short of that.

For qualified small business stock acquired after July 4, 2025, OBBBA allows a partial exclusion before the five-year mark: 50% of the gain after 3 years, 75% after 4, and 100% after 5. Pat held the stock from September 1, 2025, to March 1, 2030, four and a half years, so she excludes 75% of her \$9,000,000 - \$1,000,000 = \$8,000,000 gain, or \$6,000,000, and the other \$2,000,000 is taxable. Had Panda Industries been an S corporation or a partnership, no part of the gain could be excluded.

</MultipleChoice>

### Decision Factors {/* #decision-factors */}

Work through these questions in order. The first one that clearly applies usually drives the answer.

| Question | If yes |
|---|---|
| Will any owner be a nonresident alien, a corporation, or a partnership? | An S corporation is not available; choose a C corporation or a partnership |
| Will the business have losses in its early years? | Choose a pass-through so owners can deduct them; prefer a partnership if the entity will borrow, because partners get basis from entity debt |
| Do the owners want to reduce self-employment tax on active income? | An S corporation lets owners pay payroll tax only on a reasonable salary |
| Will most profits be reinvested for years, or does the business plan to go public? | A C corporation's 21% rate and unlimited classes of stock fit best |
| Do the owners want flexible profit splits or to distribute appreciated property later? | A partnership allows special allocations and has no entity-level gain on distributions |

<MultipleChoice>

Four investors plan to form a business to buy and lease commercial buildings. One investor is a nonresident alien, and another is Kodiak Corp., a C corporation. The business expects tax losses in its first several years, financed largely with nonrecourse mortgage loans. The investors want the losses to pass through to them, want their shares of the mortgage debt to count in their basis, and want none of them to be personally liable for the business's debts. Which form of business best meets these goals?

- A C corporation
  > A C corporation can have any kind of owner and protects all of them, but its losses stay in the corporation; they do not pass through to the owners.
- A general partnership
  > Losses pass through and partners get basis for the debt, but every general partner is personally liable for the partnership's debts.
- An S corporation
  > A nonresident alien and a corporation cannot own S corporation stock, and S shareholders get no basis from the corporation's debts.
- [o] A multi-member LLC
  > An LLC with two or more members is taxed as a partnership by default, so losses pass through and entity debt adds to basis, and no member is personally liable.

Work through the decision factors in order. The nonresident alien and the corporate investor rule out an S corporation. Pass-through losses rule out a C corporation. Of the partnership forms, a general partnership exposes every partner to the business's debts, while an LLC protects all of its members and, with more than one member, is taxed as a partnership unless it elects otherwise. Each member's share of the nonrecourse mortgages adds to outside basis, generally by profit shares, which lets the members deduct the early losses (subject to the at-risk and passive activity limits).

</MultipleChoice>

---

## Formation {/* #formation */}

### C Corporation (§351) {/* #c-corporation-351 */}

A transfer of property for stock is tax-free under **§351** if the transferors are in **control** immediately afterward: at least 80% of the voting power and at least 80% of the shares of each other class of stock.

Exactly 80% is enough. Stock issued for services is not issued for property, so a person who receives stock only for services is not a transferor: those shares count in the total outstanding, but not toward the transferors' 80%.

| Item | Rule |
|---|---|
| **Gain** | Recognized only to the extent of boot (cash or other property) received, up to the realized gain, or to the extent liabilities assumed exceed basis (§357(c)) |
| **Loss** | Never recognized |
| **Shareholder's stock basis** | Basis of property transferred - boot received - liabilities assumed + gain recognized |
| **Corporation's basis in property** | Shareholder's basis + gain recognized (limited to FMV for net built-in loss property unless the shareholder elects to reduce stock basis) |
| **Liability assumed with no business purpose** | The entire liability is boot (§357(b)) |

> **Example:** Sam transfers land (FMV \$300,000, adjusted basis \$100,000, subject to a \$130,000 mortgage) to newly formed Bear Co., a C corporation, for all of its stock. The \$130,000 liability exceeds Sam's \$100,000 basis by \$30,000, so Sam recognizes **\$30,000** of gain under §357(c). His stock basis is \$100,000 - \$130,000 + \$30,000 = **\$0**, and Bear Co.'s basis in the land is \$100,000 + \$30,000 = **\$130,000**.
>
> Change one fact: the land is free of debt, and Bear Co. gives Sam stock worth \$260,000 plus \$40,000 cash. Sam's realized gain is \$200,000, but he recognizes only the **\$40,000** of boot. His stock basis is \$100,000 - \$40,000 + \$40,000 = **\$100,000**, and Bear Co.'s basis in the land is \$100,000 + \$40,000 = **\$140,000**.

<MultipleChoice>

Alex transfers equipment (FMV \$120,000, adjusted basis \$70,000) to newly formed Bear Co. in exchange for 80 of its 100 shares of common stock, worth \$100,000, and \$20,000 of cash. At the same time, Dana receives the other 20 shares, worth \$25,000, solely for services she will perform for Bear Co. What amount of gain does Alex recognize, and what is his basis in his Bear Co. stock, respectively?

- \$0; \$50,000
  > This treats the cash as tax-free and only subtracts it from basis. Boot is taxed to the extent of the realized gain, and the gain recognized is added back to basis.
- \$20,000; \$50,000
  > This recognizes the gain on the cash but leaves it out of basis. Stock basis is increased by the gain recognized, so the \$20,000 subtracted for the cash is added back.
- [o] \$20,000; \$70,000
  > Alex's 80% meets the control test, so he recognizes gain only to the extent of the \$20,000 of cash, and his basis is \$70,000 - \$20,000 + \$20,000 = \$70,000.
- \$50,000; \$100,000
  > This treats the exchange as fully taxable, as if Dana's shares defeated control. Alex alone owns 80% of the stock immediately afterward, which meets the test.

Dana receives her shares only for services, so she is not a transferor, but Alex alone owns exactly 80% of Bear Co.'s stock immediately after the exchange, and §351 applies. His realized gain is \$120,000 - \$70,000 = \$50,000, but he recognizes only the \$20,000 of cash boot. His stock basis is \$70,000 - \$20,000 of boot + \$20,000 of gain = \$70,000, and Bear Co.'s basis in the equipment is \$70,000 + \$20,000 = \$90,000. Dana has \$25,000 of ordinary income for her services.

</MultipleChoice>

<MultipleChoice>

Riley transfers land (FMV \$500,000, adjusted basis \$300,000) to newly formed Polar Inc. in exchange for all of its stock, and Polar assumes a \$100,000 mortgage on the land. Riley borrowed the \$100,000 against the land a week before the transfer and spent it on a family vacation; the loan had no business purpose. Riley has owned the land for 12 years. What amount of gain does Riley recognize, and what is his basis in his Polar stock, respectively?

- \$0; \$200,000
  > This applies the general rule that an assumed liability is not boot unless it exceeds basis. A liability assumed with no business purpose is treated as boot in full under §357(b).
- \$100,000; \$200,000
  > This recognizes the gain but leaves it out of basis. Stock basis is reduced by the \$100,000 liability and increased by the \$100,000 of gain recognized.
- [o] \$100,000; \$300,000
  > Under §357(b), the whole \$100,000 liability is boot, so Riley recognizes \$100,000 of his \$200,000 realized gain, and his stock basis is \$300,000 - \$100,000 + \$100,000.
- \$200,000; \$500,000
  > This treats the tainted liability as disqualifying the whole exchange. The liability becomes boot, but §351 still covers the rest of the exchange.

Riley owns all of Polar's stock after the transfer, so §351 applies. Normally a corporation's assumption of a liability is not boot, and gain arises only if liabilities exceed basis under §357(c), which they do not here. But Riley borrowed against the land just before the transfer for a personal purpose, so the assumption has no business purpose, and §357(b) treats the entire \$100,000 as boot. His realized gain is \$500,000 - \$300,000 = \$200,000, of which he recognizes the \$100,000 of boot. His stock basis is \$300,000 - \$100,000 liability + \$100,000 gain = \$300,000, and Polar's basis in the land is \$300,000 + \$100,000 = \$400,000.

</MultipleChoice>

### S Corporation {/* #s-corporation */}

Forming an S corporation is a §351 transaction exactly like forming a C corporation. The S election is a separate step, made on Form 2553 with the consent of every shareholder. To take effect for the current year, it must be filed no later than 2 months and 15 days after the start of that tax year (or at any time during the preceding year); a later election takes effect the following year. The two corporate forms differ only after formation, in how income, distributions, and liquidation are taxed.

<MultipleChoice>

Panda Industries, a calendar-year C corporation formed in 2019, wants to be taxed as an S corporation beginning January 1, 2027. All of its shareholders are U.S. citizens and will consent to the election. Panda's 2026 corporate return is due April 15, 2027, and it plans to extend that return. Without relief for a late election, what is the latest date Panda can file Form 2553 for the election to take effect for 2027?

- December 31, 2026
  > This assumes the election must be filed before the year it covers. Filing during the preceding year is allowed, but an election filed early in 2027 can still take effect for 2027.
- [o] March 15, 2027
  > An election takes effect for the current year if it is filed no later than 2 months and 15 days after the year begins, which for a calendar year is March 15.
- April 15, 2027
  > This ties the deadline to the due date of Panda's 2026 return. The election deadline runs from the start of the year the election is to cover, not from a return's due date.
- October 15, 2027
  > This uses the extended due date of Panda's 2026 return. Extending a return does not extend the time to make an S election.

Form 2553, signed with every shareholder's consent, takes effect for the current tax year if it is filed at any time during the preceding year or no later than 2 months and 15 days after the current year begins. For a calendar-year corporation, that is March 15, so Panda must file by March 15, 2027, for S status to begin January 1, 2027. Without relief, an election filed after that date takes effect January 1, 2028. The due dates of Panda's returns, extended or not, play no part in the deadline.

</MultipleChoice>

### Partnership (§721) {/* #partnership-721 */}

A contribution of property for a partnership interest is tax-free under **§721**, with **no control requirement**.

| Item | Rule |
|---|---|
| **Gain** | Only if the partner's net liability relief exceeds the basis of everything the partner contributed |
| **Loss** | Never recognized |
| **Partner's outside basis** | Basis of property and cash contributed - liabilities the partnership assumes + the partner's share of partnership liabilities |
| **Partnership's inside basis** | Carryover basis |

> **Example:** Alex and Dana form Kodiak Partners as equal partners. Alex contributes equipment (FMV \$150,000, adjusted basis \$90,000, subject to a \$60,000 liability that the partnership assumes). Dana contributes \$90,000 cash.
>
> | Outside basis | Alex | Dana |
> |---|---|---|
> | Basis of property or cash contributed | \$90,000 | \$90,000 |
> | Less: liability assumed by the partnership | (\$60,000) | \$0 |
> | Plus: 50% share of the partnership's \$60,000 liability | \$30,000 | \$30,000 |
> | **Outside basis** | **\$60,000** | **\$120,000** |
>
> Alex's net liability relief of \$30,000 is less than his \$90,000 basis, so neither partner recognizes gain. Kodiak's basis in the equipment is \$90,000.

<MultipleChoice>

Kim joins Bruin Partners, a general partnership, for a 25% interest. She contributes \$10,000 of cash and land (FMV \$200,000, adjusted basis \$40,000) subject to a \$120,000 recourse mortgage, which the partnership assumes. The mortgage was placed on the land five years ago to finance improvements. After the contribution, Kim's share of the mortgage is \$30,000, and Bruin has no other liabilities. What amount of gain does Kim recognize?

- \$0
  > This treats a §721 contribution as always tax-free. A partner recognizes gain when her net liability relief exceeds the basis of everything she contributed.
- [o] \$40,000
  > Kim's net relief is \$120,000 - \$30,000 = \$90,000, and the basis of what she contributed is \$40,000 + \$10,000 = \$50,000, so she recognizes \$40,000.
- \$50,000
  > This leaves the \$10,000 of cash out of the basis contributed. Net liability relief is compared with the basis of everything Kim contributed, cash included.
- \$70,000
  > This applies the corporate rule of §357(c), comparing the full \$120,000 mortgage with Kim's basis. A partner keeps her share of the debt, so only her net relief of \$90,000 counts.

The partnership's assumption of the mortgage is treated as a distribution of cash to Kim, and her 25% share of it as a contribution of cash by her, so her net relief is \$120,000 - \$30,000 = \$90,000. That exceeds the \$50,000 basis of the land and cash she contributed by \$40,000, so she recognizes \$40,000 of gain, and her outside basis is \$50,000 - \$90,000 + \$40,000 = \$0. Bruin takes a carryover \$40,000 basis in the land.

</MultipleChoice>

### Comparing Formations {/* #comparing-formations */}

| Factor | C corporation (§351) | S corporation (§351) | Partnership (§721) |
|---|---|---|---|
| **Control requirement** | 80% of vote and of each other class | 80% of vote and of each other class | **None** |
| **Boot** | Gain to the extent of boot | Gain to the extent of boot | Cash received soon after may be a disguised sale |
| **Liabilities** | Gain if liabilities exceed basis | Gain if liabilities exceed basis | Gain if net liability relief exceeds basis |
| **Owner's basis** | Substituted basis, reduced by boot and liabilities assumed, increased by gain recognized | Same as a C corporation; entity debt never adds to basis | Contributed basis, adjusted for liabilities, including a share of entity debt |
| **Entity's basis** | Carryover plus gain recognized | Carryover plus gain recognized | Carryover |
| **Equity for services** | Ordinary income to the service provider at FMV; stock received only for services does not count toward control; the corporation deducts or capitalizes the cost | Same as a C corporation | A capital interest is ordinary income at FMV; a profits interest generally is not taxed on receipt |

:::warning

The control requirement is the biggest formation difference. A §351 exchange fails if the transferors end up with less than 80%, which can happen when a new investor contributes only services or when transferors who contribute at different times are not part of one plan. A partnership formation has no ownership threshold at all.

:::

Liabilities are the second big difference, and a schedule that runs the same contribution through each entity shows why.

> **Example:** Return to Sam's land (FMV \$300,000, adjusted basis \$100,000, subject to a \$130,000 mortgage). This time Pat joins him, contributing \$170,000 cash for half of the business, which matches Sam's \$170,000 of equity in the land. The mortgage is recourse, and the owners share losses equally, so in a partnership each owner's share of it is \$65,000.
>
> | | Corporation (C or S) under §351 | Partnership under §721 |
> |---|---|---|
> | Liability relief that counts against Sam | \$130,000 (all of it) | \$65,000 (\$130,000 - his \$65,000 share) |
> | Gain Sam recognizes | **\$30,000** (\$130,000 - \$100,000 basis) | **None** (\$65,000 is less than his \$100,000 basis) |
> | Sam's basis in his stock or interest | \$100,000 - \$130,000 + \$30,000 = **\$0** | \$100,000 - \$130,000 + \$65,000 = **\$35,000** |
> | Entity's basis in the land | \$130,000 | \$100,000 |
> | Pat's basis | \$170,000 | \$170,000 + \$65,000 share of the mortgage = \$235,000 |
>
> Pat's cash makes the two of them a control group, so the §351 result for Sam is the same as when he formed Bear Co. alone. Only the partnership lets Sam keep part of the debt in his basis, which is why mortgaged property is usually easier to contribute to a partnership.

<MultipleChoice>

Jordan, Sam, and Pat form a business. Jordan contributes a building (FMV \$400,000, adjusted basis \$150,000) subject to a \$210,000 recourse mortgage, which the business assumes; Sam and Pat each contribute \$190,000 of cash; and each owner receives a one-third interest. The mortgage was placed on the building eight years ago to finance improvements. If the business is a partnership, the owners share losses, and the economic risk of loss on the mortgage, equally. What amount of gain does Jordan recognize if the business is formed as a partnership and if it is formed as a corporation, respectively?

- \$0; \$0
  > This overlooks §357(c). In a §351 exchange, the shareholder recognizes gain to the extent the liabilities the corporation assumes exceed the basis of the property transferred.
- [o] \$0; \$60,000
  > In the partnership, Jordan's net relief of \$140,000 is less than his \$150,000 basis; in the corporation, the full \$210,000 counts and exceeds his basis by \$60,000.
- \$0; \$210,000
  > This treats the whole mortgage as boot under §357(b). That rule applies only when the assumption has a tax-avoidance purpose or no business purpose, and this mortgage financed improvements years ago.
- \$60,000; \$60,000
  > This applies the corporate rule to the partnership too, ignoring Jordan's share of the debt. As a partner, he picks up one-third of the mortgage, so only \$140,000 of net relief counts against his basis.

Both formations are tax-free except for the mortgage. In the partnership, Jordan is relieved of \$210,000 but picks up a one-third share of it, \$70,000, so his net relief is \$140,000; that is less than his \$150,000 basis, so he recognizes no gain and his outside basis is \$10,000. In the corporation, the three owners have control under §351, but Jordan keeps no share of the debt, so the full \$210,000 is compared with his \$150,000 basis, and he recognizes \$60,000 of gain under §357(c), leaving his stock with a zero basis.

</MultipleChoice>

<MultipleChoice>

Alex and Dana form Grizzly Partners, each contributing \$120,000 of cash. At formation, Kim receives a 20% interest in capital and profits for services she will perform, and Riley receives a 10% interest in future profits only, appraised at \$15,000, for managing the business. Riley's interest meets the IRS safe harbor for profits interests. What amount of ordinary income do Kim and Riley recognize on receiving their interests, respectively?

- \$0; \$0
  > This treats both interests as tax-free. Only a profits interest escapes tax on receipt; a capital interest received for services is ordinary income at its FMV.
- \$0; \$15,000
  > This reverses the rules. Kim's capital interest is taxed at its value, and Riley's profits interest, which meets the safe harbor, is not taxed on receipt despite its appraised value.
- [o] \$48,000; \$0
  > Kim's 20% share of the \$240,000 of capital is \$48,000 of ordinary income, and Riley's safe harbor profits interest is not taxed when received.
- \$48,000; \$15,000
  > Kim's \$48,000 is right, but a profits interest that meets the safe harbor is not taxed on receipt, whatever an appraisal says it is worth.

A partnership interest received for services is not a §721 contribution of property. If it is a capital interest, the service partner has ordinary income equal to the FMV of the capital share: if Grizzly liquidated right after formation, Kim would receive 20% × \$240,000 = \$48,000. A profits interest, which would receive nothing in an immediate liquidation, generally is not taxed when received if it meets the safe harbor, so Riley reports nothing now and is taxed on his share of profits as they are earned.

</MultipleChoice>

---

## Liquidation {/* #liquidation */}

### C Corporation {/* #c-corporation */}

A C corporation's liquidation is usually the most expensive exit, because it triggers **two levels of tax**. The corporation recognizes gain and loss on its assets as if it sold them at FMV (§336), and each shareholder recognizes capital gain or loss equal to the FMV received minus stock basis (§331). The shareholder's basis in the property is FMV.

> **Example:** Panda Industries, a C corporation, owns land (FMV \$500,000, basis \$200,000) and \$63,000 of cash. It liquidates. Its \$300,000 gain on the land produces \$63,000 of corporate tax (21%), which the cash pays. It then distributes the land to its sole shareholder, Dana, whose stock basis is \$150,000. Dana recognizes a \$350,000 capital gain (\$500,000 - \$150,000), and at 23.8% she owes \$83,300. The total tax on the liquidation is **\$146,300**.

Loss recognition is limited. No loss is allowed on property distributed to a shareholder who owns more than 50% if the distribution is not pro rata or the property was acquired in a §351 transfer or capital contribution within the previous 5 years.

**Subsidiary liquidation (§332).** When a parent corporation owns at least 80% of a subsidiary's vote and value, neither recognizes gain or loss, and the parent takes a carryover basis in the assets and inherits the subsidiary's tax attributes. Only the parent gets this treatment. On property distributed to minority shareholders, the subsidiary recognizes gain (but not loss) as in any liquidation, and the minority shareholders recognize capital gain or loss under §331.

<MultipleChoice>

Grizzly Inc., a C corporation with no liabilities, adopts a plan of complete liquidation. Its assets are land (FMV \$600,000, adjusted basis \$200,000) and \$100,000 of cash. Grizzly pays the 21% corporate tax on its gain on the land out of the cash, then distributes the land and the remaining cash to its sole shareholder, Alex, whose stock basis is \$250,000. What amount of gain should Alex recognize on the liquidation?

- \$350,000
  > This counts only the land. Alex also receives the \$16,000 of cash left after Grizzly pays its tax, and that cash is part of his amount realized.
- [o] \$366,000
  > Grizzly's \$84,000 tax leaves \$16,000 of cash, so Alex receives \$616,000 of land and cash for stock with a \$250,000 basis.
- \$400,000
  > This is Grizzly's gain on the land, which Grizzly itself is taxed on. Alex's gain is a second level of tax, measured by what he receives less his stock basis.
- \$450,000
  > This ignores Grizzly's tax on the land, as if Alex received all \$100,000 of cash. The corporate tax is paid before the distribution, so it reduces what Alex receives.

Grizzly recognizes a \$400,000 gain on distributing the land, as if it sold it at FMV, and pays 21% × \$400,000 = \$84,000 of tax, leaving \$16,000 of cash. Alex receives land worth \$600,000 and \$16,000 of cash and recognizes a capital gain of \$616,000 - \$250,000 = \$366,000. His basis in the land is its \$600,000 FMV. The same appreciation is taxed twice, once to Grizzly and again to Alex.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. owns 85% of the vote and value of the only class of stock of Cub Inc.; unrelated individuals own the other 15%. Cub, which has no liabilities, adopts a plan of complete liquidation and distributes land A (FMV \$850,000, adjusted basis \$500,000) to Kodiak and land B (FMV \$150,000, adjusted basis \$60,000) to the minority shareholders, in proportion to their stock. What amount of gain does Cub recognize on the liquidation?

- \$0
  > This extends §332 nonrecognition to all of Cub's distributions. Only the distribution to the 80% parent is tax-free; Cub is taxed on property it distributes to minority shareholders as in any liquidation.
- [o] \$90,000
  > Cub recognizes no gain on land A, distributed to its 80% parent, but recognizes the \$90,000 of gain on land B, distributed to the minority shareholders.
- \$350,000
  > This reverses the rule, taxing the land distributed to Kodiak. The distribution to the 80% parent is the one that is tax-free.
- \$440,000
  > This taxes both distributions, as in an ordinary liquidation. Because Kodiak owns at least 80%, Cub recognizes no gain on the land it distributes to Kodiak.

Kodiak owns at least 80% of Cub's vote and value, so the liquidation is tax-free to Kodiak under §332, Cub recognizes no gain on land A, and Kodiak takes a \$500,000 carryover basis in it. The minority shareholders are outside §332. Cub recognizes the \$90,000 of gain on land B as if it had sold it (a loss would not have been allowed), and the minority shareholders recognize capital gain or loss under §331 and take a \$150,000 basis in land B.

</MultipleChoice>

### S Corporation {/* #s-corporation-1 */}

An S corporation also recognizes gain and loss on its assets as if it sold them, but the gain passes through to the shareholders and increases their stock basis before they compute their own gain or loss on the stock. The result is **one level of tax**. The character can still differ: the entity-level gain keeps its character (such as ordinary depreciation recapture), while the shareholder's gain or loss on the stock is capital. If the corporation converted from C status within the last 5 years, the built-in gains tax can also apply.

> **Example:** Polar Inc., an S corporation, is owned entirely by Jordan, whose stock basis is \$100,000. Its only asset is equipment (FMV \$180,000, adjusted basis \$100,000). In liquidation, Polar recognizes an \$80,000 gain, which passes through to Jordan and raises his stock basis to \$180,000. Jordan receives the \$180,000 of equipment and has **no further gain**. He is taxed once, on the \$80,000.

The split in character can work against the shareholder. When stock basis is higher than the corporation's basis in its assets, as it often is after the shareholder buys the stock from someone else, the pass-through can bring ordinary income, such as depreciation recapture, while the stock produces a capital loss, which offsets ordinary income only up to \$3,000 a year.

<MultipleChoice>

Jordan owns all of the stock of Bruin Inc., which has been an S corporation since its formation, and his stock basis is \$150,000. Bruin's only asset is equipment that cost \$260,000, has an adjusted basis of \$80,000, and is worth \$200,000; Bruin has no liabilities. Bruin liquidates and distributes the equipment to Jordan. Apart from the gain that passes through to him from Bruin, what gain or loss does Jordan recognize on his stock?

- No gain or loss
  > This would be the result if the pass-through gain raised Jordan's basis to exactly \$200,000. Here it raises his basis to \$270,000, more than the value he receives.
- \$50,000 capital gain
  > This compares the equipment's value with Jordan's basis before the pass-through. Bruin's \$120,000 gain raises his stock basis first, to \$270,000.
- \$70,000 ordinary loss
  > The amount is right, but a loss on stock in a liquidation is capital. Only the gain that passes through from Bruin keeps its ordinary character as depreciation recapture.
- [o] \$70,000 capital loss
  > Bruin's \$120,000 gain raises Jordan's basis to \$270,000, and receiving \$200,000 of equipment for that stock produces a \$70,000 capital loss.

Bruin recognizes \$200,000 - \$80,000 = \$120,000 of gain on distributing the equipment, all of it ordinary §1245 recapture because it is less than the \$180,000 of depreciation taken. The gain passes through to Jordan as ordinary income and raises his stock basis to \$270,000. He then receives \$200,000 of equipment for his stock and recognizes a \$70,000 capital loss. His net economic gain is \$50,000, but it comes as \$120,000 of ordinary income and a \$70,000 capital loss, which offsets ordinary income only up to \$3,000 a year if he has no capital gains. His basis in the equipment is \$200,000.

</MultipleChoice>

### Partnership {/* #partnership */}

A partnership recognizes **no gain or loss** when it distributes property in liquidation. The partner recognizes gain only if cash received exceeds outside basis, and loss only if the partner receives nothing but cash, unrealized receivables, and inventory with a total basis below outside basis. Otherwise, the partner's remaining outside basis becomes the basis of the property received, so any gain is deferred until the partner sells it.

> **Example:** Kodiak Partners, which by now has repaid its debt, distributes \$50,000 cash and land (inside basis \$80,000, FMV \$120,000) to Dana in liquidation of her interest. Dana's outside basis is \$140,000. The cash reduces it to \$90,000, and Dana takes a **\$90,000** basis in the land. No one recognizes gain or loss. (Because Dana contributed only cash, the 7-year rules that tax a contributing partner's precontribution gain, covered in [Tax Planning for Partnerships](./tax-planning-for-partnerships.md#nonliquidating-distributions), do not apply.)

Unrealized receivables and inventory never take a higher basis than the partnership had in them. That is why a partner who receives only cash and those assets can recognize a loss: whatever outside basis is left after the cash and the partnership's basis in the assets is a capital loss.

<MultipleChoice>

Cub Partners, which has no liabilities, holds only cash and inventory. In liquidation of Taylor's interest, it distributes to her \$20,000 of cash and inventory with an inside basis of \$15,000 and an FMV of \$25,000, her proportionate share of each. Taylor's outside basis is \$90,000. What amount of loss does Taylor recognize?

- \$0
  > This carries the leftover basis over to the inventory, as would happen with land or other property. Inventory takes no more than the partnership's \$15,000 basis, so the rest of Taylor's basis is a loss.
- \$45,000
  > This subtracts the inventory's \$25,000 value. A distributed asset is measured at its basis, not its value, and inventory takes the partnership's \$15,000 basis.
- [o] \$55,000
  > Taylor's \$90,000 basis, less \$20,000 of cash and the inventory's \$15,000 carryover basis, leaves \$55,000 that no asset can absorb, a capital loss.
- \$70,000
  > This ignores the inventory, as if only the cash were distributed. The inventory takes a \$15,000 basis, which reduces the loss.

Taylor receives only cash and inventory, so the loss rule applies. The cash reduces her \$90,000 outside basis to \$70,000, and the inventory takes the partnership's \$15,000 basis and no more, leaving \$55,000 of basis with nowhere to go. Taylor recognizes a \$55,000 capital loss. Her basis in the inventory is \$15,000, so she will have \$10,000 of ordinary income if she sells it for \$25,000 within 5 years. Had she received land instead of inventory, the land would have taken the remaining \$70,000 of basis, and she would have recognized no loss.

</MultipleChoice>

<MultipleChoice>

Riley joined Bruin Partners years ago by contributing only cash. Bruin, which has no liabilities, distributes \$70,000 of cash and land (inside basis \$45,000, FMV \$60,000) to Riley in complete liquidation of his interest. The land is not inventory, and the distribution is Riley's proportionate share of each of Bruin's assets. Riley's outside basis is \$100,000. What is Riley's basis in the land?

- [o] \$30,000
  > The \$70,000 of cash reduces Riley's \$100,000 outside basis to \$30,000, and in a liquidating distribution the land takes all of the basis that is left.
- \$45,000
  > This carries over Bruin's inside basis, the rule for a nonliquidating distribution when enough outside basis remains. In a liquidation, the land takes whatever outside basis is left after the cash.
- \$60,000
  > This gives the land an FMV basis, the rule for a corporate liquidation. A partnership liquidation gives the land the partner's remaining outside basis instead.
- \$100,000
  > This ignores the cash. Cash is applied against outside basis first, so only \$30,000 is left for the land.

Bruin recognizes no gain or loss on the distribution. Riley recognizes no gain, because the \$70,000 of cash does not exceed his \$100,000 outside basis, and no loss, because he received land, not only cash, receivables, and inventory. The cash reduces his outside basis to \$30,000, which becomes his basis in the land, \$15,000 less than Bruin's inside basis. The \$30,000 by which the land's value exceeds that basis is deferred until Riley sells the land.

</MultipleChoice>

### Comparing Liquidations {/* #comparing-liquidations */}

| Factor | C corporation | S corporation | Partnership |
|---|---|---|---|
| **Entity-level gain** | Yes, taxed at 21% | Yes, but passes through to shareholders | **No** |
| **Owner-level gain or loss** | Capital gain or loss: FMV - stock basis | Capital gain or loss: FMV - stock basis after the pass-through | Gain only if cash exceeds outside basis; loss only with cash, receivables, and inventory alone |
| **Levels of tax** | **Two** | **One** | **One**, often deferred |
| **Owner's basis in property received** | FMV | FMV | Remaining outside basis |
| **Special rule** | §332 for an 80% subsidiary | Built-in gains tax if within 5 years of conversion | A partner who contributed appreciated property within 7 years can be taxed on the precontribution gain (§704(c)(1)(B) and §737) |

> **Example:** Run Panda Industries' liquidation through all three entities. The entity holds land (FMV \$500,000, basis \$200,000) and \$63,000 of cash, the owner's basis in the stock or interest is \$150,000, and every gain the owner reports is taxed at 23.8%. As an S corporation, Panda has never been a C corporation; as a partnership, it has no liabilities.
>
> | | C corporation | S corporation | Partnership |
> |---|---|---|---|
> | Entity-level tax | \$63,000 (21% × \$300,000) | None; the \$300,000 gain passes through and raises stock basis to \$450,000 | None |
> | Owner receives | Land worth \$500,000 | Land worth \$500,000 and \$63,000 cash | Land and \$63,000 cash |
> | Owner's gain | \$500,000 - \$150,000 = \$350,000 | \$563,000 - \$450,000 = \$113,000 | None |
> | Tax now | \$63,000 + \$83,300 = **\$146,300** | 23.8% × (\$300,000 + \$113,000) = **\$98,294** | **\$0** |
> | Owner's basis in the land | \$500,000 | \$500,000 | \$150,000 - \$63,000 = **\$87,000** |
>
> The S corporation taxes the same \$413,000 of total appreciation once instead of twice. The partnership taxes none of it now; the \$413,000 is deferred in the land's \$87,000 basis until the owner sells it.

<MultipleChoice>

Kodiak Inc., an S corporation that has never been a C corporation, has no liabilities and holds land (FMV \$400,000, adjusted basis \$150,000) and \$60,000 of cash. Its sole shareholder, Sam, has a stock basis of \$120,000, and every gain Sam reports is taxed at 23.8%. Kodiak has owned the land for eight years. It liquidates and distributes the land and the cash to Sam. What is the total federal income tax on the liquidation?

- \$0
  > This applies the partnership rule, under which a partner who receives property and less cash than outside basis recognizes nothing. An S corporation recognizes gain on distributed property, and the gain passes through to Sam.
- \$21,420
  > This taxes only Sam's \$90,000 gain on his stock. The \$250,000 gain that passes through from Kodiak raises his basis, but Sam is also taxed on it.
- \$59,500
  > This taxes only the \$250,000 pass-through gain, as if the higher basis absorbed everything Sam receives. He receives \$460,000 for stock with a \$370,000 basis, so \$90,000 more is taxed.
- [o] \$80,920
  > Sam is taxed once on all \$340,000 of appreciation, the \$250,000 pass-through gain plus the \$90,000 gain on his stock, at 23.8%.

Kodiak recognizes a \$250,000 gain on distributing the land (\$400,000 - \$150,000), which passes through to Sam and raises his stock basis from \$120,000 to \$370,000. He receives \$460,000 of land and cash and recognizes a \$90,000 capital gain on his stock. His total gain is \$340,000, the same as the \$460,000 he receives less his original \$120,000 basis, and the tax is 23.8% × \$340,000 = \$80,920. Kodiak itself owes nothing, because it has never been a C corporation, so no built-in gains tax applies. Sam's basis in the land is its \$400,000 FMV.

</MultipleChoice>

---

## Planning Strategies {/* #planning-strategies */}

### When to Choose Each Entity {/* #when-to-choose-each-entity */}

| Situation | Usual choice | Reason |
|---|---|---|
| Startup expecting early losses and significant borrowing | Partnership or LLC | Losses pass through, and entity debt adds to partner basis |
| Profitable service business with active owners | S corporation | Payroll tax applies only to a reasonable salary |
| Business with foreign or corporate investors | C corporation or partnership | An S corporation is not available |
| Business reinvesting most profits for years | C corporation | The 21% rate applies while the second tax is deferred |
| Business that expects to distribute appreciated property | Partnership | No entity-level gain on distributions |
| Business needing more than one class of equity | Partnership or C corporation | An S corporation is limited to one class of stock |
| Business planning an initial public offering | C corporation | The standard structure for public companies |
| Founders expecting to sell their stock at a large gain after 3 to 5 years | C corporation | Only C corporation stock can qualify for the §1202 exclusion |

<MultipleChoice>

Alex and Dana, both U.S. citizens, plan to form a home renovation business that both of them will work in full time. They expect it to be profitable from its first year, to borrow little, and to pay out most of its profit to them each year. They want limited liability, and they want to keep payroll and self-employment taxes as low as the law allows. Which form of business best fits these facts?

- [o] An S corporation
  > Owners who work in an S corporation pay payroll tax only on a reasonable salary, the rest of the profit comes out as distributions free of payroll tax, and the profit is taxed only once.
- A C corporation
  > A C corporation also limits payroll tax to salaries, but profit paid out each year is taxed twice: at 21% in the corporation and again as dividends.
- A general partnership
  > General partners pay self-employment tax on their whole distributive share, and each is personally liable for the partnership's debts.
- An LLC taxed as a partnership
  > Members who work full time in the business pay self-employment tax on their whole distributive share. Limited liability does not change that.

The owners are active, the business is profitable, and the profit will be paid out, which is the table's case for an S corporation: Alex and Dana pay payroll tax only on reasonable salaries, and the rest of the profit passes through once, free of payroll tax. As U.S. citizens they are eligible shareholders, and the corporation gives them limited liability. A C corporation would tax the distributed profit twice. A partnership's chief advantage, basis from entity debt, matters little to a business that borrows little, and active partners and LLC members pay self-employment tax on their entire share of the profit.

</MultipleChoice>

### Converting Between Entities {/* #converting-between-entities */}

| Conversion | Tax result |
|---|---|
| **C corporation to S corporation** | No immediate tax (except that a corporation using LIFO must include its LIFO reserve in income for its last C year, §1363(d)), but the built-in gains tax applies to appreciation that existed at conversion and is recognized within 5 years |
| **S corporation to C corporation** | No immediate tax; shareholders can take cash distributions of remaining AAA tax-free during the post-termination transition period; the corporation generally cannot re-elect S status for 5 years |
| **Partnership to corporation** | Tax-free under §351 if the 80% control test is met; gain if liabilities exceed basis |
| **C corporation to partnership or LLC** | Treated as a **liquidation** of the corporation followed by a contribution to the partnership, so it triggers both corporate and shareholder tax on all appreciation |

Two of these rules have their own mechanics. The extra tax that LIFO recapture adds to a corporation's last C year is paid in four equal installments, without interest: the first by the original due date of the last C corporation return, and the other three by the due dates of the next three returns, filed as an S corporation (§1363(d)). And when an S election ends, the post-termination transition period generally runs until the later of one year after the last S day or the due date, with extensions, of the last S return. During that period, cash distributions come out of AAA first and are tax-free to the extent of stock basis (§1371(e)); any excess is a C corporation distribution, a dividend to the extent of E&P.

:::caution

Moving a C corporation's business into a partnership or LLC is the most expensive conversion, because it is taxed as a full liquidation. A client who wants pass-through treatment for an existing C corporation usually does better with an S election, which defers the corporate-level tax and eliminates it for gain recognized after the 5-year recognition period.

:::

<MultipleChoice>

Bear Co., a calendar-year C corporation that uses LIFO, elects S status effective January 1, 2027. At December 31, 2026, its inventory is \$800,000 under LIFO and would be \$1,100,000 under FIFO. Its taxable income for 2026 before any LIFO recapture is \$500,000, and its tax rate is 21%. What amount of the tax attributable to the LIFO recapture must Bear pay by the original due date of its 2026 return?

- \$0
  > This treats the conversion as free of immediate tax. The LIFO recapture amount is income for the last C year, and the first installment of the tax on it is due with that year's return.
- [o] \$15,750
  > The \$300,000 recapture amount adds \$63,000 of tax, which is paid in four equal installments of \$15,750, the first with the 2026 return.
- \$63,000
  > This pays all of the tax on the recapture at once. It is payable in four equal annual installments.
- \$75,000
  > This is a quarter of the \$300,000 recapture amount, not of the \$63,000 of tax on it.

Under §1363(d), a C corporation that uses LIFO and elects S status includes its LIFO recapture amount, the excess of the FIFO value of its inventory over the LIFO value at the end of its last C year, in income for that year: \$1,100,000 - \$800,000 = \$300,000. The added tax, 21% × \$300,000 = \$63,000, is payable in four equal installments of \$15,750: the first by the original due date of the 2026 return and the others with the returns for 2027, 2028, and 2029. The tax on Bear's other \$500,000 of income is due in full with the 2026 return as usual. Bear increases the basis of its inventory by the \$300,000 included in income.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. was an S corporation from its formation until its S election was revoked effective January 1, 2026. Its accumulated adjustments account at December 31, 2025, is \$80,000. On June 30, 2026, Grizzly distributes \$100,000 of cash to its sole shareholder, Sam, whose stock basis is \$120,000. Grizzly's current E&P for 2026 is \$50,000, and it has no other E&P. What amount of the distribution is a dividend?

- \$0
  > This treats the whole distribution as a tax-free return of basis. The post-termination rule covers cash only up to the \$80,000 of AAA; the other \$20,000 is a C corporation distribution.
- [o] \$20,000
  > The first \$80,000 comes out of AAA and reduces Sam's basis tax-free, and the remaining \$20,000 is a dividend because Grizzly has \$50,000 of E&P.
- \$50,000
  > This ignores the post-termination transition period and treats the distribution as a dividend up to E&P. Cash distributed in that period comes out of AAA first.
- \$100,000
  > This treats the whole distribution as a dividend. Cash distributed during the post-termination transition period comes out of AAA first, and a dividend cannot exceed E&P.

Grizzly's last day as an S corporation was December 31, 2025, so its post-termination transition period runs through December 31, 2026, one year later (the due date of its last S return, with extensions, is earlier). A cash distribution in that period is applied first against AAA and reduces Sam's stock basis, tax-free: \$80,000 here, which lowers his basis to \$40,000. The other \$20,000 is a distribution by a C corporation, a dividend to the extent of E&P, and Grizzly's \$50,000 of current E&P covers all of it.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Entity characteristics | C corporations: two levels of tax, unlimited owners and classes; S corporations: 100 eligible shareholders, one class of stock; partnerships: the most flexibility |
| Annual comparison | 21% corporate tax plus 23.8% on dividends (about 39.8% combined) versus 37% on 80% of income with the permanent QBI deduction (29.6%) |
| Other OBBBA effects | PTET elections keep the SALT cap from penalizing pass-throughs; the expanded §1202 exclusion favors a C corporation for founders planning a sale; permanent 100% bonus depreciation creates early deductions that pass through to owners or become NOLs in a C corporation |
| C or S formation (§351) | Tax-free with 80% control; gain to the extent of boot or liabilities over basis; no loss |
| Partnership formation (§721) | Tax-free with no control test; gain only if net liability relief exceeds basis |
| C liquidation | Corporate gain or loss plus shareholder capital gain or loss: two levels of tax; §332 for subsidiaries |
| S liquidation | Entity gain passes through and raises basis first: one level of tax |
| Partnership liquidation | No entity gain; partner gain only if cash exceeds outside basis; basis carries over to property |
| Conversions | C to partnership is taxed as a liquidation; C to S brings a 5-year built-in gains period; S to C bars re-election for 5 years |
