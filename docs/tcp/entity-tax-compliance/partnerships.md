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

<MultipleChoice>

At the start of 2026, Jamie's outside basis in Grizzly Partners LP is \$40,000. For 2026, Jamie's distributive share includes a \$60,000 ordinary loss and \$5,000 of tax-exempt interest. Grizzly distributes \$10,000 of cash to Jamie during the year, and Jamie's share of Grizzly's liabilities decreases by \$10,000. What amount of the ordinary loss can Jamie deduct for 2026, before the at-risk and passive activity limits?

- [o] \$25,000
  > Basis is \$40,000 + \$5,000 of tax-exempt income - \$10,000 of cash - \$10,000 deemed distribution from the lower liability share, leaving \$25,000 for the loss.
- \$35,000
  > This leaves out the \$10,000 decrease in Jamie's share of liabilities. A decrease is treated as a cash distribution and reduces basis.
- \$45,000
  > This deducts the loss before the distributions. Distributions reduce basis before losses, so the loss is limited to the basis left after them.
- \$60,000
  > This deducts the whole loss. A partner's loss is limited to outside basis; the \$35,000 excess is suspended until Jamie has basis again.

Start with the increases: \$40,000 + \$5,000 of tax-exempt interest = \$45,000. Then subtract the distributions, the \$10,000 of cash and the \$10,000 decrease in Jamie's share of liabilities, which is treated as cash: \$25,000. The loss comes last and is limited to that basis, so Jamie deducts \$25,000, Jamie's basis falls to zero, and \$35,000 of the loss is suspended.

</MultipleChoice>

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

The other partners' bases move too. The contributed debt is now a partnership liability, and each other partner's share of it increases that partner's outside basis as if the partner had contributed that much cash.

<MultipleChoice>

Alex and Blake form Kodiak Partners as equal partners. Alex contributes land with an adjusted basis of \$50,000 and an FMV of \$250,000, subject to a \$150,000 recourse mortgage that the partnership assumes. Blake contributes \$100,000 of cash. Alex and Blake bear the economic risk of loss on the mortgage equally. What gain does Alex recognize, and what is Blake's outside basis, respectively?

- \$0; \$100,000
  > This ignores the mortgage on both sides. Alex's net relief of \$75,000 exceeds his \$50,000 basis, and Blake's \$75,000 share of the mortgage increases his basis.
- \$0; \$175,000
  > This treats a §721 contribution as always tax-free. Gain results when the net relief from liabilities exceeds the contributing partner's basis.
- \$25,000; \$100,000
  > This gets Alex's gain right but leaves out Blake's \$75,000 share of the assumed mortgage, which is treated as a cash contribution by Blake.
- [o] \$25,000; \$175,000
  > Alex's net relief of \$150,000 - \$75,000 = \$75,000 exceeds his \$50,000 basis by \$25,000. Blake's basis is his \$100,000 cash plus his \$75,000 share of the mortgage.

Alex is relieved of the \$150,000 mortgage but takes on a \$75,000 share of it as a partnership liability, a net deemed distribution of \$75,000. That exceeds his \$50,000 basis in the land, so he recognizes \$25,000 of gain and his outside basis is zero. Blake's share of the mortgage, \$75,000, is a deemed cash contribution, so his outside basis is \$100,000 + \$75,000 = \$175,000.

</MultipleChoice>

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

<MultipleChoice>

Sarah is a limited partner with a 40% share of the profits and losses of Grizzly Partners LP; Jamie, the general partner, has the other 60%. During the year, Grizzly takes on three liabilities: a \$100,000 recourse bank loan, for which Jamie alone bears the economic risk of loss; a \$50,000 nonrecourse note to the seller of equipment, which is not qualified nonrecourse financing; and a \$200,000 nonrecourse bank mortgage on its office building, which is qualified nonrecourse financing. By what amounts do these liabilities increase Sarah's outside basis and her amount at risk, respectively?

- \$80,000; \$80,000
  > This leaves the seller note out of basis. Every nonrecourse liability is shared by profit ratios for basis; only the at-risk amount excludes the seller note.
- [o] \$100,000; \$80,000
  > Sarah's basis includes 40% of both nonrecourse liabilities, \$100,000. Only her share of the qualified nonrecourse financing, \$80,000, also increases her amount at risk.
- \$100,000; \$100,000
  > This treats all nonrecourse debt as at risk. Only qualified nonrecourse financing on real estate increases a partner's amount at risk.
- \$140,000; \$80,000
  > This gives Sarah 40% of the recourse loan. A recourse liability goes to the partner who bears the economic risk of loss, here Jamie alone.

The recourse loan is allocated entirely to Jamie, who bears its risk of loss. The two nonrecourse liabilities are shared by profit ratios, so Sarah's outside basis increases by 40% × (\$50,000 + \$200,000) = \$100,000. For the at-risk rules, nonrecourse debt counts only if it is qualified nonrecourse financing, so her amount at risk increases by 40% × \$200,000 = \$80,000.

</MultipleChoice>

<MultipleChoice>

Sarah, a limited partner, has a 40% share of the profits and losses of Grizzly Partners LP; Jamie, the general partner, has the other 60%. During 2026, Sarah lends Grizzly \$60,000 at 7% interest. Grizzly also borrows \$50,000 from a bank on a recourse loan, for which Jamie alone bears the economic risk of loss, and \$100,000 on a nonrecourse note. By what amount do these liabilities increase Sarah's outside basis?

- \$40,000
  > This leaves out Sarah's own loan. A loan from a partner is a partnership liability, and it increases the lending partner's outside basis.
- \$64,000
  > This shares Sarah's loan by the profit ratios. She alone bears the risk of loss on her loan, so all \$60,000 of it is allocated to her.
- [o] \$100,000
  > Sarah is allocated all \$60,000 of her own loan, a recourse liability to her, and 40% of the \$100,000 nonrecourse note.
- \$120,000
  > This also gives Sarah 40% of the recourse bank loan. A recourse liability goes to the partner who bears its economic risk of loss, here Jamie.

When a partner lends money to the partnership, the partner bears the risk of loss on the loan, so it is a recourse liability allocated entirely to that partner: all \$60,000 goes to Sarah. The bank's recourse loan goes to Jamie, who bears its risk of loss. The nonrecourse note is shared by profit ratios, 40% × \$100,000 = \$40,000 to Sarah. Her outside basis increases by \$60,000 + \$40,000 = \$100,000. The 7% interest Grizzly pays her is income to her and does not change her basis.

</MultipleChoice>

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

<MultipleChoice>

Kodiak Partners' partners and their tax years are shown below. Each partner's share of profits equals its share of capital.

| Partner | Share of profits and capital | Tax year ends |
|---|---:|---|
| Polar Inc. | 25% | June 30 |
| Panda Industries | 25% | June 30 |
| Sloth Security Inc. | 4% | September 30 |
| 46 individuals, 1% each | 46% | December 31 |

Kodiak has no business purpose for a different year and makes no §444 election. Which tax year must Kodiak use, and under which test?

- December 31, under the majority interest test
  > The individuals own only 46%, not more than 50%. That most partners by number use the calendar year does not matter; the tests look at interests.
- June 30, under the majority interest test
  > Polar and Panda together own exactly 50%. The majority interest test needs more than 50%, so it does not apply.
- December 31, under the least aggregate deferral test
  > Least aggregate deferral applies only when the first two tests fail. Here the principal partners test sets the year.
- [o] June 30, under the principal partners test
  > No group with the same year owns more than 50%, so the next test applies. The only 5% partners, Polar and Panda, both use June 30.

The tests apply in order. Majority interest: no group of partners with the same tax year owns more than 50% of profits and capital (June 30 partners own 50%, calendar-year partners 46%). Principal partners: the partners owning 5% or more are Polar and Panda, and both use June 30, so Kodiak must use a June 30 year. Least aggregate deferral is never reached.

</MultipleChoice>

### Optional Basis Adjustment (§754) {/* #optional-basis-adjustment-754 */}

When a partnership interest changes hands, the buyer's outside basis reflects the price paid, but the partnership's inside basis does not change. Without an adjustment, the buyer can be taxed on gain that the buyer effectively paid for. A **§754 election** fixes this mismatch:

| Event | Code section | Adjustment |
|---|---|---|
| **Transfer of an interest** by sale, exchange, or death | **§743(b)** | Inside basis is adjusted **for the transferee partner only** |
| **Distribution of property** | **§734(b)** | Inside basis of the partnership's **remaining** property is adjusted |

Once made, the election applies to all later transfers and distributions until the IRS consents to revoke it. Even without an election, the adjustment is **mandatory** when the partnership has a **substantial built-in loss** at the time of a transfer (inside basis exceeds the FMV of its property by more than \$250,000) or a **substantial basis reduction** on a distribution. The §743(b) calculation appears under Ownership Changes below.

<MultipleChoice>

Kodiak Partners has no §754 election in effect and no liabilities. Its assets have a total inside basis of \$1,500,000 and a total FMV of \$1,100,000. Pat buys a 25% interest from an existing partner for \$275,000 of cash. What is Pat's §743(b) basis adjustment?

- (\$400,000)
  > This is the partnership's whole built-in loss. The adjustment reflects only Pat's share: his outside basis less his share of inside basis.
- [o] (\$100,000)
  > Inside basis exceeds FMV by \$400,000, more than \$250,000, so the adjustment is mandatory: \$275,000 - 25% × \$1,500,000.
- \$0
  > This assumes no adjustment without a §754 election. A substantial built-in loss, more than \$250,000 here, makes the adjustment mandatory.
- \$100,000
  > This gets the direction backward. Pat's outside basis is less than his share of inside basis, so the adjustment reduces his basis in the assets.

Without a §754 election, a §743(b) adjustment is still required when the partnership has a substantial built-in loss at the time of the transfer, meaning its inside basis exceeds the FMV of its property by more than \$250,000. Kodiak's is \$400,000. Pat's adjustment is his \$275,000 outside basis minus his 25% share of inside basis, \$375,000, or a \$100,000 decrease. The rule keeps Pat from deducting a loss that arose before he bought in.

</MultipleChoice>

### Other Elections {/* #other-elections */}

| Election | What it does |
|---|---|
| **§704(c) method** | Chooses how to allocate built-in gain or loss on contributed property: the traditional method, traditional with curative allocations, or the remedial method (see [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md)) |
| **Electing out of the centralized audit regime** | A partnership with 100 or fewer partners, all of them eligible types (individuals, C and S corporations, estates), can elect each year on a timely return to be audited partner by partner |

<MultipleChoice>

Four partnerships want to elect out of the centralized partnership audit regime for 2026, so that any audit adjustments are made partner by partner. Each has gross receipts of more than \$5 million, and each will make the election on its timely filed 2026 return. Their partners are described below. Which partnership is eligible to elect out?

- [o] Kodiak Partners, with 40 individuals and 2 C corporations
  > Kodiak has 42 partners, no more than 100, and individuals and C corporations are both eligible types of partner.
- Bear Partners, with 120 individual partners
  > Individuals are eligible partners, but a partnership can elect out only if it has 100 or fewer partners.
- Grizzly Partners, with 30 individuals and a trust
  > A trust is not an eligible partner. One ineligible partner keeps the partnership in the centralized regime, however few partners it has.
- Polar Partners, with 20 individuals and another partnership
  > A partnership is not an eligible partner, so a partnership with another partnership among its partners cannot elect out.

A partnership may elect out of the centralized audit regime, one year at a time on a timely filed return, if it has 100 or fewer partners and every partner is an eligible type: an individual, a C corporation, an S corporation, or an estate. Kodiak's 42 partners are all individuals and C corporations, so it qualifies. Bear has too many partners, and Grizzly and Polar each have a partner of an ineligible type, a trust and a partnership. The size of a partnership's gross receipts does not matter.

</MultipleChoice>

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

<MultipleChoice>

On July 1, 2026, Pat receives a fully vested 20% interest in the capital and profits of Kodiak Partners for services she performed in opening its new store. She contributes no cash or property. Just before she joins, Kodiak's assets have a total adjusted basis of \$200,000 and a total FMV of \$500,000, and Kodiak has no liabilities. Kodiak expects to earn \$150,000 of ordinary income for 2026. What amount of ordinary income must Pat report because she received the interest?

- \$0
  > This treats the interest as a profits interest, or the exchange as a tax-free §721 contribution. Services are not property, and a capital interest received for them is taxed when it is received.
- \$40,000
  > This values Pat's interest at 20% of Kodiak's adjusted basis. The income is the interest's FMV, measured by the value of the assets.
- \$60,000
  > This taxes Pat only on 20% of the assets' \$300,000 of appreciation. A capital interest gives her a share of all of the capital, basis included.
- [o] \$100,000
  > Pat received a share of existing capital for services, so she has ordinary income equal to its FMV, 20% × \$500,000.

A capital interest gives Pat a share of the capital Kodiak already has: if Kodiak liquidated right after she joined, she would receive 20% of its \$500,000 of assets. Received for services, it is compensation, so Pat reports ordinary income of 20% × \$500,000 = \$100,000, and her outside basis starts at that amount. A profits interest, a share only of future profits and appreciation, is generally not taxed when it is received. Kodiak's expected income is allocated to the partners as it is earned and does not change the value Pat received on July 1.

</MultipleChoice>

### Built-In Gain on Contributed Property {/* #built-in-gain-on-contributed-property */}

Contributed property often has a built-in gain or loss: a difference between its FMV and its tax basis at contribution. Three rules keep that built-in amount with the contributing partner:

| Rule | Effect |
|---|---|
| **§704(c)** | Built-in gain or loss is allocated to the **contributing partner** when the partnership sells the property, and depreciation is allocated to account for it |
| **§724** | Contributed unrealized receivables stay ordinary income property, contributed inventory stays ordinary for 5 years, and built-in loss on contributed capital loss property stays capital for 5 years |
| **Depreciation recapture** | Recapture potential carries over to the partnership and is triggered when it sells the property |

The planning side of §704(c), including the 7-year anti-mixing-bowl rules, is in [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md).

<MultipleChoice>

Alex, a real estate dealer, and Blake form Kodiak Partners as equal partners. Alex contributes lots he held for sale to customers (basis \$40,000, FMV \$100,000), and Blake contributes \$100,000 of cash. Kodiak holds the lots as an investment and, three years later, sells them to an unrelated buyer for \$120,000. Kodiak uses the traditional method under §704(c). What amount of gain is allocated to Alex, and what is its character?

- \$40,000 of ordinary income
  > This splits the whole \$80,000 gain equally. Under §704(c), the \$60,000 built-in gain at contribution goes to Alex first; only the later \$20,000 is shared.
- \$70,000 of capital gain
  > This uses Kodiak's investment purpose for character. The lots were inventory in Alex's hands, so gain on a sale within 5 years of the contribution is ordinary under §724.
- [o] \$70,000 of ordinary income
  > Alex is allocated the \$60,000 built-in gain plus half of the \$20,000 of later appreciation, and §724 keeps the gain ordinary because the sale is within 5 years.
- \$80,000 of ordinary income
  > This gives Alex the entire gain. Only the built-in gain at contribution must go to him; the \$20,000 of appreciation while Kodiak held the lots is shared equally.

Kodiak's gain is \$120,000 - \$40,000 = \$80,000. Section 704(c) allocates the \$60,000 of built-in gain at contribution (\$100,000 - \$40,000) to Alex, and the remaining \$20,000 is split equally, so Alex is allocated \$70,000 and Blake \$10,000. Because the lots were inventory in Alex's hands and Kodiak sold them within 5 years of the contribution, §724 makes all of the gain ordinary income, Blake's share included.

</MultipleChoice>

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

A distribution that does not end the partner's interest is almost always tax-free, because the partner simply reduces outside basis.

| Distribution | Partner's gain or loss | Partner's basis in property received |
|---|---|---|
| **Cash** (including marketable securities and any decrease in the partner's share of liabilities) | Gain only if cash exceeds outside basis; never a loss | Not applicable |
| **Property** | None | **Lesser of** the partnership's inside basis or the partner's outside basis remaining after any cash |

The partnership recognizes no gain or loss. If the partner's remaining outside basis is too small to cover several distributed properties, it is assigned first to unrealized receivables and inventory, then to other property.

> **Example:** Sarah's outside basis in Grizzly Partners LP is \$50,000. The partnership distributes \$20,000 cash and equipment with an inside basis of \$40,000 (FMV \$55,000). The cash reduces her basis to \$30,000. Her basis in the equipment is the lesser of \$40,000 or \$30,000, so it is **\$30,000**, and her outside basis falls to **zero**. She recognizes no gain.

<MultipleChoice>

Sarah's outside basis in Grizzly Partners LP is \$40,000. In a nonliquidating distribution, Grizzly distributes to her \$25,000 of cash and land with an inside basis of \$30,000 and an FMV of \$50,000. On the same day, Grizzly uses other cash to pay off a \$50,000 nonrecourse bank loan, which reduces Sarah's share of its liabilities by \$20,000. Grizzly has no income, gain, loss, or deduction for the year. What gain does Sarah recognize, and what is her basis in the land, respectively?

- \$0; \$0
  > This assigns the land the right basis but treats the excess cash as tax-free. Cash, including a decrease in liabilities, in excess of outside basis is gain.
- \$0; \$15,000
  > This leaves out the \$20,000 decrease in Sarah's share of liabilities, which is treated as a cash distribution.
- \$5,000; \$30,000
  > This carries over Grizzly's inside basis in the land. A partner's basis in distributed property cannot exceed her outside basis remaining after cash, here zero.
- [o] \$5,000; \$0
  > The \$25,000 of cash and \$20,000 deemed cash distribution exceed her \$40,000 basis by \$5,000, which is gain, and no basis remains for the land.

The decrease in Sarah's share of Grizzly's liabilities is treated as a distribution of \$20,000 of cash, so she receives \$45,000 of cash in all against a \$40,000 basis. The \$5,000 excess is gain. Cash comes out of basis before property, so her outside basis is zero when the land is distributed, and the land takes the lesser of Grizzly's \$30,000 basis or her remaining \$0. Her basis in the land is \$0.

</MultipleChoice>

<MultipleChoice>

Sarah's outside basis in Grizzly Partners LP is \$60,000, and her share of its profits is 25%. In a distribution that does not end her interest, Grizzly distributes to her land held for investment with an inside basis of \$30,000 and an FMV of \$50,000. Grizzly has no liabilities, and it distributes no cash. What are Sarah's basis in the land and her outside basis after the distribution, respectively?

- \$30,000; \$10,000
  > This gives the land Grizzly's basis but reduces Sarah's outside basis by the land's FMV. Outside basis falls by the basis she takes in the land.
- [o] \$30,000; \$30,000
  > The land takes the lesser of Grizzly's \$30,000 basis or Sarah's \$60,000 outside basis, and her outside basis falls by that \$30,000.
- \$50,000; \$10,000
  > This gives the land its FMV, the basis a shareholder takes in property a corporation distributes. A partner takes the partnership's basis, limited to outside basis.
- \$60,000; \$0
  > This assigns all of Sarah's outside basis to the land, which happens only in a liquidating distribution. In a nonliquidating distribution she keeps the basis the land does not take.

With no cash in the distribution, Sarah recognizes no gain. Her basis in the land is the lesser of Grizzly's \$30,000 inside basis or her \$60,000 outside basis, so it is \$30,000, and her outside basis falls by that amount to \$60,000 - \$30,000 = \$30,000. The land's \$20,000 of appreciation stays in its basis, to be taxed when Sarah sells it, and Grizzly recognizes no gain on the distribution.

</MultipleChoice>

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

<MultipleChoice>

Alex has been a partner in Kodiak Partners for six years, and his outside basis is \$80,000. Kodiak has no liabilities. In complete liquidation of Alex's interest, Kodiak distributes to him \$20,000 of cash and inventory with an inside basis of \$35,000 and an FMV of \$45,000. What loss does Alex recognize, and what is his basis in the inventory, respectively?

- \$0; \$60,000
  > This assigns all of the basis left after the cash to the inventory, as it would be assigned to other property. Inventory never takes more than the partnership's basis in it, so the excess is a loss.
- \$15,000; \$45,000
  > This gives the inventory its FMV. A partner's basis in distributed inventory is limited to the partnership's \$35,000 basis.
- [o] \$25,000; \$35,000
  > Alex received only cash and inventory, so the \$25,000 of outside basis that neither of them absorbs is recognized as a capital loss.
- \$45,000; \$35,000
  > This skips the cash. The \$20,000 of cash reduces outside basis first, before any basis is assigned to the inventory.

The cash reduces Alex's \$80,000 outside basis to \$60,000. The inventory takes Kodiak's \$35,000 basis and can take no more. Because Alex received nothing but cash and inventory, the \$25,000 of basis left over has no other property to go to and is recognized as a loss: \$80,000 - \$20,000 - \$35,000 = \$25,000. The loss is treated as a loss on the sale of his partnership interest, so it is a capital loss. Had Kodiak also distributed land, the \$25,000 would have become part of the land's basis, and Alex would have recognized no loss.

</MultipleChoice>

### Disguised Sales (§707(a)(2)(B)) {/* #disguised-sales-707a2b */}

A partner might try to sell property to the partnership tax-free by "contributing" it and then taking cash out. If a contribution and a related distribution occur within **2 years**, they are **presumed** to be a sale unless the facts clearly show otherwise; after 2 years, the presumption reverses. A worked example is in [Tax Planning for Partnerships](../entity-tax-planning/tax-planning-for-partnerships.md).

<MultipleChoice>

On March 1, 2025, Jordan contributes land (adjusted basis \$60,000, FMV \$150,000) to Kodiak Partners for a 30% interest. On November 1, 2026, Kodiak makes a special distribution of \$90,000 of cash to Jordan, which the other partners do not share. Nothing in the facts shows that the contribution and the distribution are unrelated. How are the two transfers treated?

- As a contribution and a distribution, because the distribution came more than a year later
  > The presumption is not limited to one year. A contribution and a distribution within 2 years of each other are presumed to be a sale.
- [o] As a sale of part of the land to Kodiak, because the transfers are presumed to be a sale
  > The distribution came 20 months after the contribution, within 2 years, and nothing in the facts rebuts the presumption.
- As a contribution and a distribution, because §721 makes every contribution tax-free
  > Section 721 covers a true contribution. A contribution followed by a related distribution can be a disguised sale under §707(a)(2)(B).
- As a sale of part of the land, but only if the IRS proves that the transfers are related
  > This reverses the presumption. Only transfers more than 2 years apart are presumed not to be a sale unless the facts clearly show one.

Under §707(a)(2)(B), a contribution of property and a related distribution to the contributing partner can be a disguised sale. Transfers within 2 years of each other are presumed to be a sale unless the facts clearly show otherwise; after 2 years, they are presumed not to be a sale. Jordan received the cash 20 months after contributing the land, and nothing rebuts the presumption, so he is treated as selling part of the land to Kodiak for \$90,000 and contributing the rest. He recognizes gain on the part sold, instead of receiving the cash tax-free as a reduction of his outside basis. His 30% share of Kodiak does not change the result.

</MultipleChoice>

---

## Ownership Changes {/* #ownership-changes */}

### Allocating the Year's Income When an Interest Is Sold {/* #allocating-the-years-income-when-an-interest-is-sold */}

When a partner sells an interest during the year, the year's income must be split between the seller and the buyer. The default is the **interim closing of the books** method, which allocates actual results before and after the sale. The partners may agree to use the **proration** method instead, which spreads the full year's results evenly by day.

> **Example:** Sam sells his 25% interest in Kodiak Partners to Pat on September 30. Kodiak earns \$80,000 in the first 9 months and \$40,000 in the last 3 months. Under an interim closing, Sam is allocated 25% × \$80,000 = **\$20,000** and Pat is allocated 25% × \$40,000 = **\$10,000**. Under proration, the \$30,000 annual share would be split by days: about \$22,438 to Sam (273 days) and \$7,562 to Pat (92 days).

The partnership's tax year closes for the seller on the date of the sale, and the income allocated to the seller for the part of the year before the sale increases the seller's outside basis before the gain on the sale is figured. The buyer's outside basis starts at the price paid plus the buyer's share of partnership liabilities, and the buyer's share of income after the sale increases it.

<MultipleChoice>

On June 30, 2026, Sam sells his 25% interest in Kodiak Partners to Pat for \$80,000 of cash. Sam's outside basis on January 1, 2026, was \$50,000, and he received no distributions in 2026. Kodiak has no liabilities and no unrealized receivables or inventory. It earns \$60,000 of ordinary income from January 1 through June 30 and \$40,000 from July 1 through December 31, and the partners do not agree to use the proration method. What gain does Sam recognize on the sale?

- \$5,000
  > This adds Sam's 25% share of the full year's \$100,000 of income to his basis. Under an interim closing, he is allocated only the income earned through June 30.
- [o] \$15,000
  > Sam's basis rises by 25% × \$60,000 = \$15,000 of income through June 30, to \$65,000, and \$80,000 - \$65,000 = \$15,000.
- \$20,000
  > This allocates Sam the income from July through December. Under an interim closing, the seller gets the results before the sale and the buyer the results after it.
- \$30,000
  > This uses Sam's January 1 basis. The income allocated to him for the part of the year before the sale increases his basis first.

With no agreement to prorate, the interim closing method applies. Sam is allocated 25% × \$60,000 = \$15,000 of ordinary income for January through June, and that income raises his outside basis from \$50,000 to \$65,000. His capital gain on the sale is \$80,000 - \$65,000 = \$15,000; with no hot assets, none of it is ordinary under §751. Pat is allocated 25% × \$40,000 = \$10,000 for the rest of the year.

</MultipleChoice>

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
