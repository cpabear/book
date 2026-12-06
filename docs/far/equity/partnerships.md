---
uid: far-partnerships
---

# Partnership Accounting

A **partnership** is an association of two or more persons who carry on a business as co-owners for profit. Instead of common stock and retained earnings, a partnership tracks each owner's stake in a separate **capital account**, and most of partnership accounting is about moving amounts into, out of, and between those accounts. The FAR blueprint lists capital account activity in pass-through entities among the equity transactions you should be able to journalize. For a partnership, that activity is forming the partnership, dividing profits and recording drawings, admitting a new partner, a partner's withdrawal, and liquidation. Limited liability companies (LLCs) taxed as partnerships keep a capital account for each member and use the same entries. This chapter takes the events in the order a partnership lives through them.

## Capital Accounts and Taxation {/* #capital-accounts-and-taxation */}

Each partner's capital account increases with contributions and allocated income, and decreases with withdrawals (drawings) and allocated losses:

$$\text{Ending capital} = \text{Beginning capital} + \text{Contributions} + \text{Share of income} - \text{Drawings} - \text{Share of losses}$$

Partnerships are **not separate taxable entities**. Income and losses pass through to the partners, who report them on their own tax returns. The partnership files an information return but pays no federal income tax, which is why partnership financial statements show no income tax expense.

| Feature | Partnership | Corporation |
|---|---|---|
| **Taxation** | Pass-through (no entity-level tax) | Taxed at entity level (C corporation) or pass-through (S corporation) |
| **Ownership tracking** | Capital accounts | Stockholders' equity (stock, additional paid-in capital, retained earnings) |
| **Life** | Limited; a partner's withdrawal or death can end it, though under the Revised Uniform Partnership Act the business often buys out the departing partner and continues | Perpetual |
| **Liability** | General partners have unlimited liability | Shareholders have limited liability |

<MultipleChoice>

Polar is a partner in Kodiak Partners. Polar's capital balance was \$150,000 at January 1, Year 2. During Year 2, Polar contributed equipment that had cost Polar \$22,000 and had a fair value of \$30,000, and withdrew \$25,000 in cash. Polar's share of Kodiak's Year 2 net income was \$45,000, which included a \$20,000 salary allowance. Polar paid \$12,000 of personal income tax on that share. What is Polar's capital balance at December 31, Year 2?

- \$192,000
  > This records the equipment at Polar's \$22,000 cost. A partner's contribution is credited to capital at the fair value of the assets contributed.
- [o] \$200,000
  > Beginning capital of \$150,000, plus the \$30,000 contribution at fair value and the \$45,000 share of net income, less \$25,000 of drawings.
- \$220,000
  > This adds the \$20,000 salary allowance on top of Polar's share of net income. The allowance is a step in dividing net income, so it is already part of the \$45,000.
- \$225,000
  > This leaves out the drawings. Withdrawals are closed to the partner's capital account at year-end and reduce it.

Ending capital is beginning capital plus contributions and the share of income, less drawings: \$150,000 + \$30,000 + \$45,000 - \$25,000 = \$200,000. The \$12,000 of income tax is Polar's own. A partnership is not a separate taxable entity: its income passes through to the partners, who pay tax on their shares, so the tax does not appear on the partnership's books.

</MultipleChoice>

---

## Formation {/* #formation */}

Each partner's contribution is recorded at **fair value** on the date of contribution, because that is the economic value each partner is putting at risk. If the partnership assumes a liability attached to a contributed asset, that partner's capital account is credited for the net amount.

Bear and Polar form Kodiak Partners. Bear contributes cash of \$80,000. Polar contributes equipment with a fair value of \$120,000 and a remaining mortgage of \$20,000, which the partnership assumes:

```journal
Dr. Cash[a] 80,000
    Cr. Bear, Capital[e] 80,000
```

```journal
Dr. Equipment[a] 120,000
    Cr. Mortgage Payable[l] 20,000
    Cr. Polar, Capital[e] 100,000
```

After formation, total partnership capital is \$180,000 (Bear \$80,000 + Polar \$100,000). Polar's original cost for the equipment does not matter for the partnership's books.

<MultipleChoice>

Grizzly and Panda form Kodiak Partners. Grizzly contributes land with a fair value of \$250,000, which Grizzly bought years ago for \$140,000. The land is subject to a \$90,000 mortgage, which the partnership assumes. Panda contributes \$60,000 of cash and inventory with a fair value of \$45,000. What amount should the partnership credit to Grizzly's capital account?

- \$50,000
  > This uses Grizzly's \$140,000 cost for the land. Contributed assets are recorded at fair value at the date of contribution; what the partner paid for them does not matter on the partnership's books.
- \$140,000
  > This is Grizzly's original cost for the land, with no deduction for the mortgage. The land goes on the books at fair value, and the mortgage the partnership assumes reduces Grizzly's net contribution.
- [o] \$160,000
  > The land's \$250,000 fair value, less the \$90,000 mortgage the partnership assumes, is Grizzly's net contribution.
- \$250,000
  > This credits Grizzly with the land's full fair value. The partnership also takes on the \$90,000 mortgage, so Grizzly's capital is credited for the net amount.

Each partner's contribution is recorded at fair value, and a liability the partnership assumes reduces the contributing partner's capital:

```journal
Dr. Land[a] 250,000
    Cr. Mortgage Payable[l] 90,000
    Cr. Grizzly, Capital[e] 160,000
```

Panda's capital is \$105,000 (\$60,000 + \$45,000), so total partnership capital after formation is \$265,000.

</MultipleChoice>

---

## Dividing Profits and Losses {/* #dividing-profits-and-losses */}

Partners share profits and losses according to their **partnership agreement**. If the agreement is **silent**, partners share them **equally**, regardless of capital balances or time devoted to the business. If it states a ratio for profits but not for losses, losses are shared in the profit ratio. Agreements commonly combine three steps:

- **Salary allowances**: fixed amounts that compensate partners for services
- **Interest on capital balances**: a return on invested capital
- **Residual ratio**: the remaining profit (or loss), split by an agreed ratio

Bear, Polar, and Panda are partners in Kodiak Partners. Their agreement provides salary allowances of \$40,000, \$30,000, and \$20,000; interest of 10% on beginning capital balances of \$200,000, \$150,000, and \$100,000; and a residual ratio of 40%, 35%, and 25%. Net income for the year is \$170,000:

| Step | Bear | Polar | Panda | Total |
|---|--:|--:|--:|--:|
| Salary allowances | \$40,000 | \$30,000 | \$20,000 | \$90,000 |
| Interest (10% of capital) | \$20,000 | \$15,000 | \$10,000 | \$45,000 |
| Subtotal allocated | \$60,000 | \$45,000 | \$30,000 | \$135,000 |
| Remainder (\$170,000 - \$135,000 = \$35,000) | \$14,000 | \$12,250 | \$8,750 | \$35,000 |
| **Total share of income** | **\$74,000** | **\$57,250** | **\$38,750** | **\$170,000** |

```journal
Dec 31
Dr. Income Summary[clr] 170,000
    Cr. Bear, Capital[e] 74,000
    Cr. Polar, Capital[e] 57,250
    Cr. Panda, Capital[e] 38,750
```

Salary and interest allowances are **not expenses** of the partnership. They are only steps in dividing profit, and they are allocated in full even if net income is less than the total allowances. In that case, the remainder is **negative** and is allocated to the partners as a loss in the residual ratio. If Kodiak had earned only \$115,000, the remainder would be a \$20,000 loss, and Bear's share would be \$52,000 (\$60,000 - 40% × \$20,000).

<MultipleChoice>

Bear and Polar are partners in Kodiak Partners. Their partnership agreement provides that profits are divided 60% to Bear and 40% to Polar, and it says nothing about losses. At the start of Year 2, Bear's capital balance was \$100,000 and Polar's was \$150,000. Polar works full-time in the business, and Bear works half-time. Kodiak reported a net loss of \$60,000 for Year 2. What amount of the loss should be allocated to Polar?

- [o] \$24,000
  > The agreement's 40% profit share applies to losses too, because the agreement states a ratio for profits and none for losses.
- \$30,000
  > This splits the loss equally, the rule when an agreement is silent on both profits and losses. Kodiak's agreement states a profit ratio, which also governs losses.
- \$36,000
  > This uses Polar's 60% share of beginning capital. Capital balances affect the division only when the agreement says so, for example through interest on capital.
- \$40,000
  > This divides the loss by time worked, giving Polar two-thirds. Time devoted to the business affects the division only when the agreement provides for it, for example through salary allowances.

When a partnership agreement states how profits are divided but is silent on losses, losses are shared in the profit ratio. Polar absorbs 40% × \$60,000 = \$24,000, and Bear absorbs \$36,000.

</MultipleChoice>

<MultipleChoice>

Bear and Polar are partners in Kodiak Partners. Their agreement provides salary allowances of \$50,000 to Bear and \$40,000 to Polar, interest of 10% on beginning capital balances of \$250,000 for Bear and \$200,000 for Polar, and any remainder shared equally. For Year 2, Kodiak earned revenues of \$600,000 and incurred operating expenses of \$400,000, which include no amounts for the partners' allowances. What amount should Kodiak report as net income for Year 2?

- \$65,000
  > This deducts both the \$90,000 of salary allowances and the \$45,000 of interest allowances as expenses. Both are only steps in dividing net income among the partners.
- \$110,000
  > This deducts the salary allowances as if they were wages paid to employees. Partners are owners, and their salary allowances divide net income rather than reduce it.
- \$155,000
  > This deducts the interest allowances as if they were interest expense. Interest on capital is a return to the owners, allocated as part of net income.
- [o] \$200,000
  > Revenues of \$600,000 less operating expenses of \$400,000. Salary and interest allowances are not expenses of the partnership.

Net income is \$600,000 - \$400,000 = \$200,000. It is then divided: salary allowances of \$90,000 and interest of \$45,000 (10% of \$450,000) leave a remainder of \$65,000, shared equally. Bear's share is \$50,000 + \$25,000 + \$32,500 = \$107,500, and Polar's is \$40,000 + \$20,000 + \$32,500 = \$92,500.

</MultipleChoice>

### Drawings {/* #drawings */}

Partners often withdraw cash during the year in anticipation of their share of profit. Each withdrawal is debited to the partner's **drawing account**, a temporary account that is closed to the capital account at year-end. Drawings are distributions to owners, not expenses, so they do not affect net income or its division. If Bear withdrew \$50,000 during the year, the closing entry is:

```journal
Dec 31
Dr. Bear, Capital[e] 50,000
    Cr. Bear, Drawing[ce] 50,000
```

Bear's ending capital is \$224,000: beginning capital of \$200,000, plus the \$74,000 share of income, less \$50,000 of drawings.

<MultipleChoice>

Bear and Polar are partners in Kodiak Partners. Their agreement provides salary allowances of \$30,000 to Bear and \$20,000 to Polar, interest of 10% on beginning capital balances of \$100,000 for Bear and \$60,000 for Polar, and any remainder shared 60% to Bear and 40% to Polar. Kodiak's net income for Year 1 is \$50,000. During Year 1, Bear withdrew \$35,000 and Polar withdrew \$15,000. What amount of Year 1 net income should be allocated to Polar?

- [o] \$19,600
  > Polar's \$20,000 salary and \$6,000 of interest, less 40% of the \$16,000 by which the allowances exceed net income (\$6,400).
- \$20,000
  > This splits net income in the 60:40 residual ratio alone. The residual ratio applies only to what is left after the salary and interest allowances.
- \$25,000
  > This splits net income equally, the rule when the agreement is silent. Kodiak's agreement sets out how profits are divided.
- \$26,000
  > This gives Polar its full salary and interest allowances but ignores the shortfall. The allowances total \$66,000, more than net income, so the \$16,000 difference is allocated as a loss in the residual ratio.

The allowances are allocated in full even when net income does not cover them, and the shortfall is shared in the residual ratio:

| Step | Bear | Polar | Total |
|---|---:|---:|---:|
| Salary allowances | \$30,000 | \$20,000 | \$50,000 |
| Interest (10% of beginning capital) | 10,000 | 6,000 | 16,000 |
| Remainder (\$50,000 - \$66,000), 60:40 | (9,600) | (6,400) | (16,000) |
| Share of net income | \$30,400 | \$19,600 | \$50,000 |

Drawings are distributions to the partners, not expenses, so the \$35,000 and \$15,000 withdrawals do not affect the division of net income. They reduce the capital accounts when the drawing accounts are closed.

</MultipleChoice>

---

## Admitting a New Partner {/* #admitting-a-new-partner */}

A new partner can join in one of two ways, and the accounting is completely different.

**Buying an interest from an existing partner.** The payment goes to the selling partner personally, not to the partnership, so the partnership's assets do not change. The partnership simply transfers capital from the seller's account to the buyer's account, whatever price the two agree on. If Panda pays Bear \$70,000 for half of Bear's \$120,000 capital interest, the partnership records only:

```journal
Dr. Bear, Capital[e] 60,000
    Cr. Panda, Capital[e] 60,000
```

**Contributing assets to the partnership.** Total assets and capital increase. The accounting depends on how the contribution compares with the book value of the ownership share the new partner receives. If they are equal, the entry is simple. Kodiak Partners has total capital of \$200,000. Panda contributes \$100,000 for a one-third interest. Total capital after admission is \$300,000, and one-third of it is \$100,000, exactly what Panda paid, so Panda's capital account is credited for \$100,000 and no adjustment is needed.

When the contribution and the share differ, the partnership agreement specifies one of two methods. The **bonus method** keeps total capital equal to prior capital plus the contribution and reallocates capital among the partners. The **goodwill method** records goodwill so that each partner's capital reflects the implied value of the business. The examples below all start from the same partnership: Kodiak Partners has total capital of \$200,000 (Bear \$120,000, Polar \$80,000), and Bear and Polar share profits equally.

<MultipleChoice>

Kodiak Partners has total capital of \$200,000: Bear \$120,000 and Polar \$80,000. Bear and Polar share profits and losses equally. With Bear's consent, Cub pays Polar \$70,000 of Cub's own money for one-half of Polar's capital interest. What are Cub's capital balance and Kodiak's total capital immediately after the purchase, respectively?

- [o] \$40,000; \$200,000
  > The partnership transfers half of Polar's \$80,000 capital to Cub. Its assets and total capital do not change, because Cub paid Polar personally.
- \$54,000; \$270,000
  > This treats the \$70,000 as a contribution to the partnership under the bonus method, giving Cub 20% of \$270,000. Cub paid Polar, not the partnership, so no assets came in.
- \$70,000; \$270,000
  > This credits Cub with the price paid and adds it to partnership capital. The price is a private matter between Cub and Polar; the partnership records only a transfer at book value.
- \$70,000; \$350,000
  > This applies the goodwill method, as if Cub's payment set a value for the whole partnership. A purchase from an existing partner brings in no partnership assets, so no goodwill is recorded.

When a new partner buys an interest from an existing partner, the payment goes to the seller, so the partnership records only a transfer between capital accounts:

```journal
Dr. Polar, Capital[e] 40,000
    Cr. Cub, Capital[e] 40,000
```

Polar's \$30,000 profit on the sale (\$70,000 - \$40,000) is Polar's own and does not appear on the partnership's books.

</MultipleChoice>

### Bonus Method {/* #bonus-method */}

**Bonus to existing partners.** Grizzly contributes \$160,000 for a 25% interest. Total capital after admission is \$360,000 (\$200,000 + \$160,000), so Grizzly's 25% share is \$90,000. Grizzly paid \$70,000 more than the book value received, and that excess is a bonus to Bear and Polar in their profit-and-loss ratio (\$35,000 each):

```journal
Dr. Cash[a] 160,000
    Cr. Grizzly, Capital[e] 90,000
    Cr. Bear, Capital[e] 35,000
    Cr. Polar, Capital[e] 35,000
```

**Bonus to the new partner.** Cub contributes only \$40,000 for a 25% interest, perhaps because Cub brings valuable skills. Total capital after admission is \$240,000, so Cub's share is \$60,000. The \$20,000 difference is a bonus to Cub, taken from Bear and Polar in their profit-and-loss ratio (\$10,000 each):

```journal
Dr. Cash[a] 40,000
Dr. Bear, Capital[e] 10,000
Dr. Polar, Capital[e] 10,000
    Cr. Cub, Capital[e] 60,000
```

<MultipleChoice>

Bear and Polar are partners in Kodiak Partners, with capital balances of \$90,000 and \$60,000, and they share profits and losses equally. Grizzly is admitted to the partnership with a cash contribution of \$50,000 for a 30% interest in capital. The partners use the bonus method. What is Bear's capital balance immediately after Grizzly's admission?

- \$84,000
  > This charges Bear with 60% of the \$10,000 bonus, in proportion to the capital balances. A bonus is shared in the profit-and-loss ratio, which is equal here.
- [o] \$85,000
  > Grizzly's 30% share of the \$200,000 total capital is \$60,000, \$10,000 more than Grizzly contributed. Bear and Polar each give up half of that bonus, so Bear's capital falls by \$5,000.
- \$90,000
  > This leaves Bear's capital unchanged, as if Grizzly were credited with the \$50,000 contributed or the difference were recorded as goodwill. Under the bonus method, Grizzly's capital is 30% of total capital, and the difference comes from the existing partners.
- \$95,000
  > This gives the bonus to the existing partners. Grizzly contributed less than the book value of the interest received, so the bonus goes to Grizzly, not to Bear and Polar.

Under the bonus method, total capital after admission is the old capital plus the contribution: \$150,000 + \$50,000 = \$200,000. Grizzly's 30% interest is \$60,000, so Grizzly receives a \$10,000 bonus, taken from Bear and Polar in their equal profit-and-loss ratio:

```journal
Dr. Cash[a] 50,000
Dr. Bear, Capital[e] 5,000
Dr. Polar, Capital[e] 5,000
    Cr. Grizzly, Capital[e] 60,000
```

Bear's capital becomes \$85,000 and Polar's \$55,000.

</MultipleChoice>

### Goodwill Method {/* #goodwill-method */}

**Goodwill to existing partners.** Use the same facts as the first bonus example: Grizzly contributes \$160,000 for a 25% interest. If \$160,000 buys 25%, the whole partnership is implicitly worth \$640,000 (\$160,000 ÷ 0.25). Recorded capital after the contribution would be only \$360,000, so the implied goodwill is \$280,000, credited to the existing partners in their profit-and-loss ratio:

```journal
Dr. Goodwill[a] 280,000
    Cr. Bear, Capital[e] 140,000
    Cr. Polar, Capital[e] 140,000
```

```journal
Dr. Cash[a] 160,000
    Cr. Grizzly, Capital[e] 160,000
```

After these entries, capital is Bear \$260,000 + Polar \$220,000 + Grizzly \$160,000 = \$640,000, and Grizzly's share is 25%, as agreed.

**Goodwill to the new partner.** Sloth contributes \$30,000 for a 20% interest, and the partners agree that Sloth brings goodwill (an established client base, for example). Now the existing partners' capital is the basis for valuing the business: their \$200,000 represents the remaining 80%, so implied total capital is \$250,000 (\$200,000 ÷ 0.80). Sloth's 20% share is \$50,000, and the \$20,000 Sloth did not contribute in cash is recorded as goodwill brought in by Sloth:

```journal
Dr. Cash[a] 30,000
Dr. Goodwill[a] 20,000
    Cr. Sloth, Capital[e] 50,000
```

After this entry, capital is Bear \$120,000 + Polar \$80,000 + Sloth \$50,000 = \$250,000, and Sloth's share is 20%.

The goodwill method records goodwill that was never purchased in a business combination, which GAAP otherwise does not allow, so many accountants prefer the bonus method. On the exam, use whichever method the question specifies.

:::tip[Which partner does the bonus or goodwill go to?]

Compare the contribution with the book value of the share received. If the new partner pays **more**, the existing partners benefit (bonus to them, or goodwill credited to them). If the new partner pays **less**, the new partner benefits. The bonus method never changes total capital beyond the cash contributed; the goodwill method adds an intangible asset.

:::

<MultipleChoice>

Kodiak Partners has capital balances of Bear \$80,000 and Polar \$120,000, and Bear and Polar share profits and losses equally. Grizzly is admitted with a cash contribution of \$160,000 for a one-third interest in capital and profits. The partners use the goodwill method. What is Bear's capital balance immediately after Grizzly's admission?

- \$100,000
  > This applies the bonus method: Grizzly's one-third of \$360,000 is \$120,000, and the \$40,000 bonus is split equally. The partners use the goodwill method, which records the value of the business implied by Grizzly's price.
- \$128,000
  > This credits the goodwill in the ratio of the capital balances, 40% to Bear. Goodwill, like any gain, is shared in the profit-and-loss ratio, which is equal.
- [o] \$140,000
  > Grizzly's \$160,000 for one-third implies a \$480,000 partnership. Recorded capital after the contribution is \$360,000, so goodwill of \$120,000 is credited equally to Bear and Polar.
- \$220,000
  > This measures goodwill as the \$480,000 implied value less capital before Grizzly's contribution. The \$160,000 Grizzly contributes is recorded too, so goodwill is \$480,000 - \$360,000.

Grizzly paid more than one-third of recorded capital, so the goodwill goes to the existing partners. The implied value of the partnership is \$160,000 ÷ 1/3 = \$480,000, and recorded capital after the contribution is \$200,000 + \$160,000 = \$360,000, so goodwill is \$120,000:

```journal
Dr. Goodwill[a] 120,000
    Cr. Bear, Capital[e] 60,000
    Cr. Polar, Capital[e] 60,000
```

Capital is then Bear \$140,000, Polar \$180,000, and Grizzly \$160,000, a total of \$480,000, of which Grizzly holds one-third.

</MultipleChoice>

<MultipleChoice>

Bear and Polar are partners in Kodiak Partners, with capital balances of \$150,000 and \$90,000, and they share profits and losses 60:40. Sloth is admitted with a cash contribution of \$40,000 for a 20% interest in capital and profits. Because Sloth brings an established client base, the partners agree to use the goodwill method and to attribute the goodwill to Sloth. What is Sloth's capital balance immediately after admission?

- \$40,000
  > This credits Sloth with only the cash contributed. The partners agreed that Sloth also brings goodwill, which is recorded and credited to Sloth.
- \$48,000
  > This takes 20% of the existing partners' \$240,000 of capital, as if their capital were the whole partnership. It is the remaining 80%, so the whole is \$300,000.
- \$56,000
  > This applies the bonus method, giving Sloth 20% of the \$280,000 of capital after the contribution. Under the goodwill method, Sloth's capital is based on the value implied by the existing partners' capital.
- [o] \$60,000
  > The existing partners' \$240,000 is 80% of an implied total of \$300,000, so Sloth's 20% is \$60,000: \$40,000 of cash and \$20,000 of goodwill.

Sloth pays less than its 20% share of recorded capital after the contribution (\$56,000), so the goodwill goes to Sloth. The existing partners' capital is the basis for valuing the business: \$240,000 ÷ 80% = \$300,000, and Sloth's 20% is \$60,000. The \$20,000 Sloth did not contribute in cash is recorded as goodwill:

```journal
Dr. Cash[a] 40,000
Dr. Goodwill[a] 20,000
    Cr. Sloth, Capital[e] 60,000
```

Capital is then Bear \$150,000, Polar \$90,000, and Sloth \$60,000, a total of \$300,000, of which Sloth holds 20%.

</MultipleChoice>

---

## Withdrawal of a Partner {/* #withdrawal-of-a-partner */}

When a partner withdraws and is paid from partnership assets, the payment rarely equals the partner's capital balance. The difference is handled with either the bonus or the goodwill method.

Grizzly withdraws from a three-partner firm. Capital balances are Bear \$100,000, Polar \$80,000, and Grizzly \$70,000, and the partners share profits and losses equally. The partnership pays Grizzly \$85,000.

**Bonus method.** Grizzly receives \$15,000 more than the capital balance. That bonus comes from the remaining partners in their profit-and-loss ratio:

```journal
Dr. Grizzly, Capital[e] 70,000
Dr. Bear, Capital[e] 7,500
Dr. Polar, Capital[e] 7,500
    Cr. Cash[a] 85,000
```

If Grizzly instead accepted \$60,000, the \$10,000 difference would be a bonus to Bear and Polar (\$5,000 each).

**Goodwill method.** The \$15,000 premium implies that the partnership has unrecorded goodwill. Because Grizzly's profit-and-loss share is one-third, the \$15,000 represents one-third of the total, so implied goodwill is \$45,000 (\$15,000 ÷ 1/3). The partnership records it in all three capital accounts:

```journal
Dr. Goodwill[a] 45,000
    Cr. Bear, Capital[e] 15,000
    Cr. Polar, Capital[e] 15,000
    Cr. Grizzly, Capital[e] 15,000
```

Grizzly's capital is now \$85,000, and the partnership pays it out by debiting Grizzly, Capital and crediting Cash.

<MultipleChoice>

Bear, Polar, and Grizzly share the profits and losses of Kodiak Partners 50:30:20, and their capital balances are \$150,000, \$100,000, and \$50,000. Grizzly withdraws, and the partnership pays Grizzly \$70,000 for its interest. The partners use the goodwill method and record the total goodwill implied by the payment. What is Bear's capital balance after Grizzly's withdrawal?

- \$137,500
  > This applies the bonus method, charging Bear five-eighths of the \$20,000 paid above Grizzly's capital. Under the goodwill method, the premium is recorded as goodwill, which increases the remaining partners' capital.
- \$150,000
  > This records only Grizzly's \$20,000 share of goodwill, so Bear's capital does not change. The partners record the total goodwill implied by the payment, which is credited to all three partners.
- \$170,000
  > This treats the \$20,000 premium as one-third of total goodwill, as if the partners shared equally. Grizzly's share is 20%, so implied goodwill is \$100,000.
- [o] \$200,000
  > The \$20,000 premium is Grizzly's 20% share of implied goodwill of \$100,000, and Bear is credited with 50% of that goodwill.

Grizzly is paid \$20,000 more than its \$50,000 capital balance. Because Grizzly's profit-and-loss share is 20%, the premium implies total goodwill of \$20,000 ÷ 20% = \$100,000, credited 50:30:20:

```journal
Dr. Goodwill[a] 100,000
    Cr. Bear, Capital[e] 50,000
    Cr. Polar, Capital[e] 30,000
    Cr. Grizzly, Capital[e] 20,000
```

Grizzly's capital is now \$70,000, which the partnership pays out. Bear's capital is \$200,000 and Polar's \$130,000.

</MultipleChoice>

---

## Liquidation {/* #liquidation */}

**Liquidation** winds down the partnership: it sells its assets, pays its creditors, and distributes what is left to the partners. The steps are always in this order:

1. **Sell the noncash assets** (called realization) and recognize the gains or losses.
2. **Allocate the gains or losses** to the partners in their **profit-and-loss ratio**.
3. **Pay the liabilities** to outside creditors.
4. **Distribute the remaining cash** to the partners according to their **capital balances**.

The last step is the most commonly tested point. After gains and losses have been allocated, each capital balance is exactly what that partner is owed, so the profit-and-loss ratio no longer matters.

### A Simple Liquidation {/* #a-simple-liquidation */}

Bear, Polar, and Panda decide to liquidate Kodiak Partners. They share profits and losses 50:30:20. Before liquidation, the partnership has cash of \$30,000, noncash assets of \$270,000, liabilities of \$60,000, and capital balances of Bear \$120,000, Polar \$72,000, and Panda \$48,000. The noncash assets are sold for \$180,000, a loss of \$90,000:

```journal
Dr. Cash[a] 180,000
Dr. Bear, Capital[e] 45,000
Dr. Polar, Capital[e] 27,000
Dr. Panda, Capital[e] 18,000
    Cr. Noncash Assets[a] 270,000
```

The partnership pays the \$60,000 of liabilities, leaving cash of \$150,000 (\$30,000 + \$180,000 - \$60,000), which is distributed according to the capital balances:

| Partner | Original Capital | Loss Allocation | Ending Capital and Cash Received |
|---|--:|--:|--:|
| Bear | \$120,000 | (\$45,000) | \$75,000 |
| Polar | \$72,000 | (\$27,000) | \$45,000 |
| Panda | \$48,000 | (\$18,000) | \$30,000 |
| **Total** | **\$240,000** | **(\$90,000)** | **\$150,000** |

<MultipleChoice>

Bear, Polar, and Panda share the profits and losses of Kodiak Partners 50:30:20 and decide to liquidate it. Before liquidation, Kodiak has cash of \$40,000, noncash assets of \$160,000, and liabilities of \$50,000, and the capital balances are Bear \$90,000, Polar \$30,000, and Panda \$30,000. Kodiak sells the noncash assets for \$220,000 and pays its liabilities. How much cash should Polar receive in the final distribution?

- \$42,000
  > This allocates the \$60,000 gain in the ratio of the capital balances, giving Polar 20%. Gains and losses on realization are allocated in the profit-and-loss ratio, which gives Polar 30%.
- [o] \$48,000
  > Polar's \$30,000 capital plus its 30% share of the \$60,000 gain on the sale. After gains and losses are allocated, each partner receives its capital balance.
- \$50,000
  > This shares the gain equally, the rule when a partnership agreement is silent. Kodiak's agreement sets a 50:30:20 ratio, and that ratio governs gains on realization.
- \$63,000
  > This distributes the \$210,000 of cash in Polar's 30% profit-and-loss ratio. After gains and losses are allocated, cash is distributed according to the capital balances.

The noncash assets sell for \$60,000 more than their \$160,000 carrying amount, and the gain is allocated 50:30:20. Cash after paying the liabilities is \$40,000 + \$220,000 - \$50,000 = \$210,000, which equals total capital and is paid out according to the final balances:

| Partner | Capital before | Gain | Cash received |
|---|---:|---:|---:|
| Bear | \$90,000 | \$30,000 | \$120,000 |
| Polar | 30,000 | 18,000 | 48,000 |
| Panda | 30,000 | 12,000 | 42,000 |
| Total | \$150,000 | \$60,000 | \$210,000 |

</MultipleChoice>

### Capital Deficiencies {/* #capital-deficiencies */}

A **capital deficiency** occurs when a partner's capital account has a **debit balance** after realization losses are allocated. The deficient partner owes that amount to the partnership.

Change the facts: capital balances are Bear \$130,000, Polar \$80,000, and Panda \$30,000 (still \$240,000 in total), and the noncash assets sell for only \$60,000, a loss of \$210,000:

| Partner | Original Capital | Loss (50:30:20) | Ending Capital |
|---|--:|--:|--:|
| Bear | \$130,000 | (\$105,000) | \$25,000 |
| Polar | \$80,000 | (\$63,000) | \$17,000 |
| Panda | \$30,000 | (\$42,000) | **(\$12,000)** |
| **Total** | **\$240,000** | **(\$210,000)** | **\$30,000** |

After the \$60,000 of liabilities is paid, cash is \$30,000, which equals total capital. Panda has a \$12,000 **deficiency**, and there are two possible outcomes.

**The deficient partner pays.** Panda contributes \$12,000, bringing its capital to zero. Cash is now \$42,000, and it is distributed to Bear (\$25,000) and Polar (\$17,000).

**The deficient partner cannot pay.** Bear and Polar absorb the deficiency in their **relative profit-and-loss ratio**, 50:30, or 5:3. Bear absorbs \$7,500 (\$12,000 × 5/8) and Polar absorbs \$4,500 (\$12,000 × 3/8):

```journal
Dr. Bear, Capital[e] 7,500
Dr. Polar, Capital[e] 4,500
    Cr. Panda, Capital[e] 12,000
```

Capital balances are now Bear \$17,500, Polar \$12,500, and Panda \$0, and the \$30,000 of cash is distributed in those amounts:

```journal
Dr. Bear, Capital[e] 17,500
Dr. Polar, Capital[e] 12,500
    Cr. Cash[a] 30,000
```

Either way, the cash distributed equals the remaining capital balances.

```mermaid
flowchart TD
    A[Sell noncash assets] --> B["Allocate gain or loss<br/>in profit-and-loss ratio"]
    B --> C[Pay liabilities]
    C --> D{Any capital deficiency?}
    D -- No --> E["Distribute cash<br/>per capital balances"]
    D -- Yes --> F{Deficient partner pays?}
    F -- Yes --> E
    F -- No --> G["Other partners absorb it<br/>in their relative ratio"]
    G --> E
```

<MultipleChoice>

Bear, Polar, and Panda share the profits and losses of Kodiak Partners 50:30:20 and decide to liquidate it. Before liquidation, Kodiak has cash of \$20,000, noncash assets of \$200,000, and liabilities of \$40,000, and the capital balances are Bear \$90,000, Polar \$70,000, and Panda \$20,000. Kodiak sells the noncash assets for \$80,000 and pays its liabilities. Panda is personally insolvent and cannot contribute anything. How much cash should Polar receive in the final distribution?

- \$18,000
  > This distributes the \$60,000 of cash in Polar's 30% profit-and-loss ratio. After gains and losses are allocated, cash is distributed according to the capital balances.
- \$32,000
  > This splits Panda's \$4,000 deficiency equally between Bear and Polar. The remaining partners absorb it in their relative profit-and-loss ratio, 50:30.
- [o] \$32,500
  > Polar's capital falls to \$34,000 after its 30% share of the \$120,000 loss, and Polar then absorbs three-eighths of Panda's \$4,000 deficiency (\$1,500).
- \$34,000
  > This ignores Panda's deficiency. Panda cannot pay its \$4,000 debit balance, so Bear and Polar must absorb it; the \$60,000 of cash cannot pay both of them their full balances.

The \$120,000 loss on the sale (\$200,000 - \$80,000) is allocated 50:30:20, and Bear and Polar then absorb Panda's deficiency in their relative ratio of 5:3:

| Partner | Capital before | Loss | Balance | Panda's deficiency | Cash received |
|---|---:|---:|---:|---:|---:|
| Bear | \$90,000 | (\$60,000) | \$30,000 | (\$2,500) | \$27,500 |
| Polar | 70,000 | (36,000) | 34,000 | (1,500) | 32,500 |
| Panda | 20,000 | (24,000) | (4,000) | 4,000 | 0 |
| Total | \$180,000 | (\$120,000) | \$60,000 | \$0 | \$60,000 |

Cash after the sale and the payment of liabilities is \$20,000 + \$80,000 - \$40,000 = \$60,000, which equals the total of the capital balances, and it is paid out according to the final balances.

</MultipleChoice>
