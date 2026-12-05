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

### How OBBBA Changed the Comparison {/* #how-obbba-changed-the-comparison */}

Beyond making the QBI deduction permanent, OBBBA changed three rules that favor one entity over another. Each has been eligible for TCP testing since July 1, 2026.

| Change | Effect on the choice of entity |
|---|---|
| **SALT cap raised, with a phase-down** | A C corporation deducts state income tax in full. An individual owner deducts the state tax on pass-through income only as an itemized deduction under the SALT cap, which OBBBA raised but phases back down to \$10,000 at high incomes. Most states let a partnership or S corporation elect a **pass-through entity tax (PTET)**, which the entity deducts, and OBBBA left those elections alone. With a PTET election, the cap largely drops out of the comparison (see [Tax Planning for C Corporations](./tax-planning-for-c-corporations.md#pass-through-entity-taxes)) |
| **Section 1202 expanded** | For qualified small business stock acquired after July 4, 2025, a noncorporate shareholder can exclude 50% of the gain after 3 years, 75% after 4, and 100% after 5, and the per-company gain cap and the gross assets limit are higher. Only stock issued by a C corporation qualifies, so founders who expect to sell for a large gain may accept the second tax on dividends to get the exclusion. Stock issued while a corporation is an S corporation never qualifies. An LLC that incorporates later can issue qualifying stock, but only gain that arises after the conversion can be excluded (see [Gains and Losses on Asset Disposition](../property-transactions/gains-and-losses-on-asset-disposition.md#section-1202-qualified-small-business-stock)) |
| **100% bonus depreciation made permanent** | For property acquired after January 19, 2025, a capital-intensive business can deduct the full cost of most equipment at once. In a partnership or S corporation, the deduction flows to the owners, subject to basis, at-risk, passive activity, and excess business loss limits. In a C corporation, a deduction larger than the year's income becomes an NOL that can offset only 80% of a later year's taxable income |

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

### S Corporation {/* #s-corporation */}

Forming an S corporation is a §351 transaction exactly like forming a C corporation. The S election is a separate step, made on Form 2553 with the consent of every shareholder. To take effect for the current year, it must be filed no later than 2 months and 15 days after the start of that tax year (or at any time during the preceding year); a later election takes effect the following year. The two corporate forms differ only after formation, in how income, distributions, and liquidation are taxed.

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

---

## Liquidation {/* #liquidation */}

### C Corporation {/* #c-corporation */}

A C corporation's liquidation is usually the most expensive exit, because it triggers **two levels of tax**. The corporation recognizes gain and loss on its assets as if it sold them at FMV (§336), and each shareholder recognizes capital gain or loss equal to the FMV received minus stock basis (§331). The shareholder's basis in the property is FMV.

> **Example:** Panda Industries, a C corporation, owns land (FMV \$500,000, basis \$200,000) and \$63,000 of cash. It liquidates. Its \$300,000 gain on the land produces \$63,000 of corporate tax (21%), which the cash pays. It then distributes the land to its sole shareholder, Dana, whose stock basis is \$150,000. Dana recognizes a \$350,000 capital gain (\$500,000 - \$150,000), and at 23.8% she owes \$83,300. The total tax on the liquidation is **\$146,300**.

Loss recognition is limited. No loss is allowed on property distributed to a shareholder who owns more than 50% if the distribution is not pro rata or the property was acquired in a §351 transfer or capital contribution within the previous 5 years.

**Subsidiary liquidation (§332).** When a parent corporation owns at least 80% of a subsidiary's vote and value, neither recognizes gain or loss, and the parent takes a carryover basis in the assets and inherits the subsidiary's tax attributes.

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

### S Corporation {/* #s-corporation-1 */}

An S corporation also recognizes gain and loss on its assets as if it sold them, but the gain passes through to the shareholders and increases their stock basis before they compute their own gain or loss on the stock. The result is **one level of tax**. The character can still differ: the entity-level gain keeps its character (such as ordinary depreciation recapture), while the shareholder's gain or loss on the stock is capital. If the corporation converted from C status within the last 5 years, the built-in gains tax can also apply.

> **Example:** Polar Inc., an S corporation, is owned entirely by Jordan, whose stock basis is \$100,000. Its only asset is equipment (FMV \$180,000, adjusted basis \$100,000). In liquidation, Polar recognizes an \$80,000 gain, which passes through to Jordan and raises his stock basis to \$180,000. Jordan receives the \$180,000 of equipment and has **no further gain**. He is taxed once, on the \$80,000.

### Partnership {/* #partnership */}

A partnership recognizes **no gain or loss** when it distributes property in liquidation. The partner recognizes gain only if cash received exceeds outside basis, and loss only if the partner receives nothing but cash, unrealized receivables, and inventory with a total basis below outside basis. Otherwise, the partner's remaining outside basis becomes the basis of the property received, so any gain is deferred until the partner sells it.

> **Example:** Kodiak Partners, which by now has repaid its debt, distributes \$50,000 cash and land (inside basis \$80,000, FMV \$120,000) to Dana in liquidation of her interest. Dana's outside basis is \$140,000. The cash reduces it to \$90,000, and Dana takes a **\$90,000** basis in the land. No one recognizes gain or loss. (Because Dana contributed only cash, the 7-year rules that tax a contributing partner's precontribution gain, covered in [Tax Planning for Partnerships](./tax-planning-for-partnerships.md#nonliquidating-distributions), do not apply.)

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

### Converting Between Entities {/* #converting-between-entities */}

| Conversion | Tax result |
|---|---|
| **C corporation to S corporation** | No immediate tax (except that a corporation using LIFO must include its LIFO reserve in income for its last C year, §1363(d)), but the built-in gains tax applies to appreciation that existed at conversion and is recognized within 5 years |
| **S corporation to C corporation** | No immediate tax; shareholders can take cash distributions of remaining AAA tax-free during the post-termination transition period; the corporation generally cannot re-elect S status for 5 years |
| **Partnership to corporation** | Tax-free under §351 if the 80% control test is met; gain if liabilities exceed basis |
| **C corporation to partnership or LLC** | Treated as a **liquidation** of the corporation followed by a contribution to the partnership, so it triggers both corporate and shareholder tax on all appreciation |

:::caution

Moving a C corporation's business into a partnership or LLC is the most expensive conversion, because it is taxed as a full liquidation. A client who wants pass-through treatment for an existing C corporation usually does better with an S election, which defers the corporate-level tax and eliminates it for gain recognized after the 5-year recognition period.

:::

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
