---
uid: tcp-partnerships
---

# Partnerships

A partnership pays no income tax. It files Form 1065 as an information return and passes its income, deductions, and credits through to the partners on Schedule K-1, and the partners pay the tax. REG covers that framework. TCP tests the record keeping that makes it work: each partner's basis and how contributions, debt, and distributions change it; the elections a partnership makes; transactions between a partner and the partnership; and what happens when an interest is sold. These are the calculations a preparer or reviewer of a partnership return makes, and this chapter takes them in that order.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) did not change the partnership basis, contribution, distribution, or election rules. Its one partnership change, to disguised payments under §707(a)(2), is covered below.

---

## Basis of a Partner's Interest {/* #basis-of-a-partners-interest */}

Two kinds of basis run through every partnership question. **Outside basis** is a partner's basis in the partnership interest itself. **Inside basis** is the partnership's basis in its own assets. Outside basis decides how much loss a partner can deduct (before the at-risk and passive activity limits, covered in [Passive Activity and At-Risk Loss Limitations](../passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations.md)), whether a distribution is taxable, and the gain or loss when the interest is sold.

### What Changes Outside Basis {/* #what-changes-outside-basis */}

| Increases | Decreases |
|---|---|
| Cash and the adjusted basis of property contributed | Cash and the partnership's basis in property distributed |
| Distributive share of taxable income and gains | Distributive share of losses and deductions |
| Share of tax-exempt income | Share of nondeductible expenses |
| Increase in share of partnership liabilities (treated as a cash contribution) | Decrease in share of partnership liabilities (treated as a cash distribution) |

Apply the increases first, then distributions, then losses. Basis can never go below zero. A loss that exceeds basis is suspended and carried forward until the partner has basis again.

### Contributions of Property (§721) {/* #contributions-of-property-721 */}

Contributing property to a partnership in exchange for an interest is generally tax-free to the partner and the partnership. Unlike a corporate formation, there is no control requirement.

| Item | Rule |
|---|---|
| **Partner's gain or loss** | None, unless the partner is relieved of liabilities in excess of basis (below) |
| **Partner's outside basis** | Basis of property and cash contributed - liabilities the partnership assumes from the partner + the partner's share of all partnership liabilities |
| **Partnership's inside basis** | **Carryover** basis from the partner |
| **Holding period** | The partnership tacks the partner's holding period for capital and §1231 assets |

Contributing mortgaged property has two effects at once. The partner is relieved of the whole debt, which is treated as a cash distribution, and the partner picks up a share of the same debt as a partnership liability, which is treated as a cash contribution. Only the net relief reduces basis. If the net relief exceeds the partner's basis, the excess is gain.

> **Example:** Jordan contributes land (FMV \$200,000, adjusted basis \$120,000, subject to a \$90,000 recourse mortgage) to Kodiak Partners for a 50% interest. The partnership assumes the mortgage, and the two partners bear its risk of loss equally.
>
> | Calculation | Amount |
> |---|---|
> | Adjusted basis of land | \$120,000 |
> | Less: mortgage assumed by the partnership | (\$90,000) |
> | Plus: Jordan's 50% share of the mortgage | \$45,000 |
> | **Jordan's outside basis** | **\$75,000** |
>
> Jordan's net relief of \$45,000 is less than his \$120,000 basis, so he recognizes no gain. Kodiak's basis in the land is \$120,000. If Jordan's basis in the land had been only \$30,000 instead, his net relief of \$45,000 would exceed that basis by \$15,000: he would recognize \$15,000 of gain (treated as gain from selling a partnership interest), and his outside basis would be zero.

### Partnership Liabilities and Partner Loans {/* #partnership-liabilities-and-partner-loans */}

A partner's outside basis includes a share of the partnership's debts. This is the main reason partners can often deduct more loss than S corporation shareholders. How a debt is shared depends on who bears the risk of repaying it:

| Debt type | Allocated to | Also increases at-risk amount? |
|---|---|---|
| **Recourse** | Partners who bear the **economic risk of loss** (typically general partners) | Yes |
| **Nonrecourse** | All partners, generally by their **profit-sharing ratios** | No |
| **Qualified nonrecourse financing** (real estate) | Like other nonrecourse debt | Yes |

When a partner lends money to the partnership, the partnership has a liability to that partner. Because the lending partner bears the risk of loss on the loan, it is a recourse liability allocated entirely to that partner, so it increases only the lender's outside basis.

> **Example:** Grizzly Partners LP has two partners who share profits equally: Jamie, the general partner, and Sarah, a limited partner. During the year, the partnership borrows \$100,000 from a bank on a recourse loan (Jamie bears the risk), borrows \$200,000 on a nonrecourse mortgage, and borrows \$40,000 from Sarah.
>
> | Liability | Jamie | Sarah |
> |---|---|---|
> | Recourse bank loan | \$100,000 | \$0 |
> | Nonrecourse mortgage (50% each) | \$100,000 | \$100,000 |
> | Loan from Sarah | \$0 | \$40,000 |
> | **Increase in outside basis** | **\$200,000** | **\$140,000** |

### Reviewing a Basis Schedule {/* #reviewing-a-basis-schedule */}

The blueprint asks you to review a partner's basis schedule against the K-1 and other source documents. Check the share of liabilities against item K1 and the deemed distributions in box 19, code D; contributions against the partner's records of adjusted basis and liabilities assumed; and the order, with distributions before losses and basis never below zero. [Review Exercise: Basis Schedules](./reviewing-basis-schedules.md) works through a general partner's schedule with errors planted in it.

---

## Partnership and Partner Elections {/* #partnership-and-partner-elections */}

Most elections that affect a partnership's income are made by the **partnership**, not by each partner (§703(b)). A few belong to the partners individually, such as whether to deduct or credit foreign taxes.

### Tax Year {/* #tax-year */}

A partnership cannot simply pick its tax year. It must use the first of these that applies:

| Order | Required year |
|---|---|
| 1 | **Majority interest** year: the tax year of partners owning more than 50% of profits and capital |
| 2 | **Principal partners'** year: the tax year of all partners owning 5% or more |
| 3 | **Least aggregate deferral**: the year that produces the least total deferral of income to the partners |

A partnership can use a different year only if it shows a business purpose (such as a natural business year, where at least 25% of gross receipts fall in the last 2 months) or makes a **§444 election**. A §444 election allows a year with no more than 3 months of deferral, and the partnership must make a required payment that roughly offsets the deferral benefit.

### Optional Basis Adjustment (§754) {/* #optional-basis-adjustment-754 */}

When a partnership interest changes hands, the buyer's outside basis reflects the price paid, but the partnership's inside basis does not change. Without an adjustment, the buyer can be taxed on gain that the buyer effectively paid for. A **§754 election** fixes this mismatch:

| Event | Code section | Adjustment |
|---|---|---|
| **Transfer of an interest** by sale, exchange, or death | **§743(b)** | Inside basis is adjusted **for the transferee partner only** |
| **Distribution of property** | **§734(b)** | Inside basis of the partnership's **remaining** property is adjusted |

Once made, the election applies to all later transfers and distributions until the IRS consents to revoke it. Even without an election, the adjustment is **mandatory** when the partnership has a **substantial built-in loss** at the time of a transfer (inside basis exceeds the FMV of its property by more than \$250,000) or a **substantial basis reduction** on a distribution. The §743(b) calculation appears under Ownership Changes below.

### Other Elections {/* #other-elections */}

| Election | What it does |
|---|---|
| **§704(c) method** | Chooses how to allocate built-in gain or loss on contributed property: the traditional method, traditional with curative allocations, or the remedial method (see [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md)) |
| **Electing out of the centralized audit regime** | A partnership with 100 or fewer partners, all of them eligible types (individuals, C and S corporations, estates), can elect each year on a timely return to be audited partner by partner |

---

## Transactions Between a Partner and the Partnership {/* #transactions-between-a-partner-and-the-partnership */}

### Services Performed by a Partner {/* #services-performed-by-a-partner */}

A partner who works for the partnership can be paid in two ways, and the difference is the capacity in which the partner acts:

| Capacity | Payment | Treatment |
|---|---|---|
| **As a partner** | **Guaranteed payment** (§707(c)), fixed without regard to partnership income | Ordinary income to the partner, included in the partner's year in which the partnership's year ends; deductible by the partnership unless it must be capitalized; subject to self-employment tax |
| **Not as a partner** (as an outsider would) | **§707(a) payment** | Treated exactly like a payment to a nonpartner: the partner reports it under the partner's own method, and the partnership deducts or capitalizes it under the normal rules |

> **Example:** Dana, a partner in Kodiak Partners, is a lawyer. If the partnership agreement pays her \$80,000 a year for managing the partnership's legal affairs, that is a guaranteed payment: ordinary income to Dana, deductible by Kodiak, and subject to self-employment tax. If she instead handles a separate lawsuit for Kodiak under an engagement letter, on the same terms she offers her other clients, the fee is a §707(a) payment. Dana reports it with the rest of her law practice's income (where self-employment tax applies, as it would for any client), and Kodiak deducts it when its accounting method allows.

Because the partnership deducts a guaranteed payment, the partners' distributive shares are figured after it, and the payment can turn a profit into a loss that every partner shares. Suppose Dana is a 30% partner, her guaranteed payment is \$80,000, and Kodiak earns \$60,000 before deducting it. Kodiak has a \$20,000 ordinary loss, of which Dana's share is \$6,000, so her net ordinary income from Kodiak is \$80,000 - \$6,000 = **\$74,000**. The other partners deduct the remaining \$14,000 of the loss.

A partner can also be paid for services with the partnership interest itself. A **capital interest** (a share of existing partnership capital) received for services is ordinary income to the partner equal to its FMV. A **profits interest** (a share only of future profits and appreciation) is generally not taxed when it is received. [Formation and Liquidation](../entity-tax-planning/formation-and-liquidation.md) compares this with equity for services in a corporation.

**Disguised payments.** If a partner performs services or transfers property and receives a related allocation and distribution that is really a payment for them, §707(a)(2) recharacterizes the arrangement as a payment to a nonpartner. For services performed and property transferred after July 4, 2025, OBBBA made this rule apply "except as provided by the Secretary", so it no longer waits on regulations. Disguised sales of property are covered under Distributions below.

<MultipleChoice>

Dana is a 40% partner in Kodiak Partners. The partnership agreement pays her a guaranteed payment of \$50,000 a year for managing the business, without regard to Kodiak's income. For 2026, Kodiak's ordinary income before deducting the guaranteed payment is \$35,000, and it distributes \$10,000 of cash to each partner. Dana's outside basis is large enough to absorb any loss. What net amount of ordinary income from Kodiak should Dana report for 2026?

- (\$6,000)
  > This is Dana's share of Kodiak's loss alone. The guaranteed payment is ordinary income to her, in addition to her distributive share.
- \$14,000
  > This is 40% of the income before the guaranteed payment, as if the payment were a distribution of Dana's share. Kodiak deducts the payment, and Dana reports it as income on its own.
- \$35,000
  > This charges the whole \$15,000 loss to Dana, as if the deduction for her payment were hers alone. The loss is shared by all partners in their loss ratio, so Dana bears 40% of it.
- [o] \$44,000
  > Dana reports the \$50,000 guaranteed payment and her 40% share of Kodiak's \$15,000 ordinary loss, a net of \$44,000.

Kodiak deducts the \$50,000 guaranteed payment, which turns its \$35,000 of income into a \$15,000 ordinary loss. Dana's 40% share of the loss is \$6,000, and the guaranteed payment is ordinary income to her (and self-employment income), so her net ordinary income from Kodiak is \$50,000 - \$6,000 = \$44,000. The \$10,000 cash distribution is not income: it reduces her outside basis.

</MultipleChoice>

### Built-In Gain on Contributed Property {/* #built-in-gain-on-contributed-property */}

Contributed property often has a built-in gain or loss: a difference between its FMV and its tax basis at contribution. Three rules keep that built-in amount with the contributing partner:

| Rule | Effect |
|---|---|
| **§704(c)** | Built-in gain or loss is allocated to the **contributing partner** when the partnership sells the property, and depreciation is allocated to account for it |
| **§724** | Contributed unrealized receivables stay ordinary income property, contributed inventory stays ordinary for 5 years, and built-in loss on contributed capital loss property stays capital for 5 years |
| **Depreciation recapture** | Recapture potential carries over to the partnership and is triggered when it sells the property |

The planning side of §704(c), including the 7-year anti-mixing-bowl rules, is in [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md).

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

A distribution that does not end the partner's interest is almost always tax-free, because the partner simply reduces outside basis.

| Distribution | Partner's gain or loss | Partner's basis in property received |
|---|---|---|
| **Cash** (including marketable securities and any decrease in the partner's share of liabilities) | Gain only if cash exceeds outside basis; never a loss | Not applicable |
| **Property** | None | **Lesser of** the partnership's inside basis or the partner's outside basis remaining after any cash |

The partnership recognizes no gain or loss. If the partner's remaining outside basis is too small to cover several distributed properties, it is assigned first to unrealized receivables and inventory, then to other property.

> **Example:** Sarah's outside basis in Grizzly Partners LP is \$50,000. The partnership distributes \$20,000 cash and equipment with an inside basis of \$40,000 (FMV \$55,000). The cash reduces her basis to \$30,000. Her basis in the equipment is the lesser of \$40,000 or \$30,000, so it is **\$30,000**, and her outside basis falls to **zero**. She recognizes no gain.

### Liquidating Distributions {/* #liquidating-distributions */}

A liquidating distribution ends the partner's entire interest, so the partner's whole outside basis must go somewhere.

| Rule | Treatment |
|---|---|
| **Gain** | Only if cash received exceeds outside basis |
| **Loss** | Only if the partner receives **nothing but** cash, unrealized receivables, and inventory, and their total basis is less than outside basis |
| **Basis in property received** | Outside basis is reduced by cash, then assigned to unrealized receivables and inventory (up to the partnership's basis), and any remainder goes to other property, even if that exceeds the partnership's basis |

> **Example:** Alex's outside basis in Kodiak Partners is \$100,000. In liquidation of his interest, he receives \$30,000 cash and land with an inside basis of \$60,000 (FMV \$90,000). The cash leaves \$70,000 of basis, all of which goes to the land, so Alex's basis in the land is **\$70,000** and he recognizes no gain or loss. If Alex had instead received \$30,000 cash and inventory with an inside basis of \$40,000, he could not step the inventory up. He would take a \$40,000 basis in the inventory and recognize a **\$30,000 capital loss** (\$100,000 - \$30,000 - \$40,000).

<MultipleChoice>

Alex's outside basis in Grizzly Partners LP is \$90,000, and Grizzly has no liabilities. In complete liquidation of Alex's interest, Grizzly distributes to him \$20,000 of cash, inventory (Grizzly's basis \$30,000, FMV \$32,000), and land held for investment (Grizzly's basis \$25,000, FMV \$50,000). What is Alex's basis in the land?

- [o] \$40,000
  > The cash reduces Alex's \$90,000 basis to \$70,000, the inventory takes Grizzly's \$30,000 basis, and the remaining \$40,000 goes to the land.
- \$50,000
  > This is the land's FMV, the basis a shareholder takes in property received in a corporate liquidation. A partner's remaining outside basis carries over to the property instead.
- \$60,000
  > This skips the cash. Cash comes out of outside basis first, before any basis is assigned to property.
- \$70,000
  > This gives all of the basis left after the cash to the land. Inventory takes Grizzly's basis in it first, and only the rest goes to other property.

In a liquidating distribution, Alex's whole outside basis must be assigned. Cash reduces it first, from \$90,000 to \$70,000. Inventory then takes Grizzly's \$30,000 basis (never more), and the remaining \$40,000 becomes the basis of the land, even though that exceeds Grizzly's \$25,000 basis. Alex recognizes no gain, because the cash is less than his basis, and no loss, because he received property other than cash, unrealized receivables, and inventory.

</MultipleChoice>

### Disguised Sales (§707(a)(2)(B)) {/* #disguised-sales-707a2b */}

A partner might try to sell property to the partnership tax-free by "contributing" it and then taking cash out. If a contribution and a related distribution occur within **2 years**, they are **presumed** to be a sale unless the facts clearly show otherwise; after 2 years, the presumption reverses. A worked example is in [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md).

---

## Ownership Changes {/* #ownership-changes */}

### Allocating the Year's Income When an Interest Is Sold {/* #allocating-the-years-income-when-an-interest-is-sold */}

When a partner sells an interest during the year, the year's income must be split between the seller and the buyer. The default is the **interim closing of the books** method, which allocates actual results before and after the sale. The partners may agree to use the **proration** method instead, which spreads the full year's results evenly by day.

> **Example:** Sam sells his 25% interest in Kodiak Partners to Pat on September 30. Kodiak earns \$80,000 in the first 9 months and \$40,000 in the last 3 months. Under an interim closing, Sam is allocated 25% × \$80,000 = **\$20,000** and Pat is allocated 25% × \$40,000 = **\$10,000**. Under proration, the \$30,000 annual share would be split by days: about \$22,438 to Sam (273 days) and \$7,562 to Pat (92 days).

### The Seller's Gain or Loss {/* #the-sellers-gain-or-loss */}

$$\text{Gain or loss} = \text{Amount realized} - \text{Outside basis}$$

The amount realized includes cash, the FMV of any property received, and the seller's share of partnership liabilities, because the seller is relieved of them. The gain is capital, except that **§751** treats the part attributable to the partnership's "hot assets" (unrealized receivables, including depreciation recapture, and inventory) as **ordinary income**.

<MultipleChoice>

Sam sells his 25% interest in Kodiak Partners to Pat for \$90,000 of cash. Sam's outside basis is \$60,000, which includes his \$20,000 share of Kodiak's liabilities; the liabilities stay with Kodiak, and Sam's share passes to Pat. Kodiak's only hot asset is inventory with a basis of \$40,000 and an FMV of \$100,000, and Kodiak has a §754 election in effect. What amounts of ordinary income and capital gain should Sam report on the sale, respectively?

- \$0; \$50,000
  > This treats the whole gain as capital. Under §751, the part of the gain that comes from Sam's share of the inventory's appreciation is ordinary income.
- \$15,000; \$15,000
  > This leaves the liabilities out of the amount realized, so the total gain is only \$30,000. Relief from Sam's \$20,000 share of the liabilities is part of what he receives.
- [o] \$15,000; \$35,000
  > Sam's \$50,000 gain (\$110,000 realized less \$60,000 basis) includes \$15,000 of ordinary income for his share of the inventory's appreciation; the other \$35,000 is capital gain.
- \$25,000; \$25,000
  > This uses Sam's share of the inventory's value (25% × \$100,000) as the ordinary part. §751 reaches only his share of the inventory's built-in gain, 25% × \$60,000.

Sam's amount realized is the \$90,000 of cash plus the \$20,000 of liabilities he is relieved of, or \$110,000, so his gain is \$110,000 - \$60,000 = \$50,000. Under §751, the part attributable to his 25% share of the inventory's \$60,000 of appreciation, \$15,000, is ordinary income, and the remaining \$35,000 is capital gain. The §754 election affects only Pat's basis in Kodiak's assets, not Sam's gain.

</MultipleChoice>

### Basis Adjustment for the Buyer (§743(b)) {/* #basis-adjustment-for-the-buyer-743b */}

With a §754 election in effect (or when the adjustment is mandatory), the buyer gets a special basis adjustment equal to the difference between the buyer's outside basis and the buyer's share of the partnership's inside basis. The adjustment is then allocated among the partnership's assets based on the buyer's share of the built-in gain or loss in each, first between ordinary income property and capital gain property (§755).

> **Example:** Continuing the sale above, Kodiak Partners has no liabilities and two assets:
>
> | Asset | Inside basis | FMV | Pat's 25% share of built-in gain |
> |---|---|---|---|
> | Inventory | \$80,000 | \$100,000 | \$5,000 |
> | Land | \$200,000 | \$260,000 | \$15,000 |
> | **Total** | **\$280,000** | **\$360,000** | **\$20,000** |
>
> Pat pays Sam \$90,000 (25% × \$360,000). Sam's outside basis is \$70,000, so Sam has \$20,000 of gain: **\$5,000 ordinary** under §751 (his share of the inventory gain) and **\$15,000 capital**. Kodiak has a §754 election, so Pat's §743(b) adjustment is \$90,000 - \$70,000 (25% of inside basis) = **\$20,000**, allocated \$5,000 to the inventory and \$15,000 to the land. When Kodiak later sells the inventory for \$100,000, Pat's \$5,000 share of the gain is offset by the \$5,000 adjustment, so Pat is not taxed on appreciation he paid for. A negative adjustment works the same way in reverse.

<MultipleChoice>

Grizzly Partners LP has a §754 election in effect and no liabilities. Its assets are:

| Asset | Inside basis | FMV |
|---|---:|---:|
| Cash | \$40,000 | \$40,000 |
| Inventory | 100,000 | 140,000 |
| Land | 160,000 | 220,000 |

Pat buys a 20% interest in Grizzly from an existing partner for \$80,000 of cash. What amount of Pat's §743(b) basis adjustment is allocated to the inventory?

- [o] \$8,000
  > Pat's 20% share of the inventory's \$40,000 built-in gain is \$8,000, so that much of the \$20,000 adjustment goes to the inventory.
- \$20,000
  > This is the whole adjustment. Under §755, it is split among the assets by Pat's share of the built-in gain in each, so \$12,000 of it goes to the land.
- \$28,000
  > This is Pat's share of the inventory's FMV (20% × \$140,000), which is what his share of its basis becomes after the adjustment. The adjustment is only the \$8,000 added to his \$20,000 share of Grizzly's basis.
- \$40,000
  > This is the inventory's entire built-in gain. The adjustment reflects only the part Pat paid for, his 20% share.

Pat's outside basis is the \$80,000 he paid, and his share of Grizzly's inside basis is 20% × \$300,000 = \$60,000, so his §743(b) adjustment is \$20,000. Section 755 allocates it by Pat's share of the gain each asset would produce on a sale at FMV: 20% × \$40,000 = \$8,000 to the inventory and 20% × \$60,000 = \$12,000 to the land. Cash has no built-in gain, so it gets none. The adjustment belongs to Pat alone; the other partners' bases in the assets do not change.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Outside basis | Increases first, then distributions, then losses; never below zero |
| Property contributions (§721) | No gain or loss; carryover inside basis; gain only if net liability relief exceeds basis |
| Liabilities | Recourse to partners with the risk of loss; nonrecourse by profit shares; a partner's loan goes to that partner |
| Tax year | Majority interest, then principal partners, then least aggregate deferral; or business purpose or §444 |
| §754 election | §743(b) adjustment for a transferee; §734(b) adjustment on distributions; mandatory for substantial built-in loss |
| Guaranteed payments | Ordinary income; deductible by the partnership; subject to self-employment tax |
| §707(a) payments | Treated as paid to a nonpartner; disguised payments recharacterized (self-executing after July 4, 2025) |
| Contributed property | §704(c) built-in gain or loss goes to the contributor; §724 preserves character |
| Nonliquidating distributions | Gain only if cash exceeds basis; no loss; property basis is the lesser of inside or outside basis |
| Liquidating distributions | Loss only with cash, receivables, and inventory alone; remaining basis goes to other property |
| Disguised sales | Contribution and distribution within 2 years presumed to be a sale |
| Sale of an interest | Interim closing (default) or proration; §751 ordinary income for hot assets; liabilities are part of amount realized |
| §743(b) adjustment | Buyer's outside basis minus share of inside basis, allocated by built-in gain (§755) |
