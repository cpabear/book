---
uid: reg-pass-through-entity-reporting
---

# Pass-Through Entity Reporting for Individuals

Much of the business income in the United States is never taxed at the entity level. A partnership or S corporation computes its income but generally pays no federal income tax; instead, its income, deductions, gains, losses, and credits **pass through** to the owners, who report them on their own returns. A sole proprietorship or single-member LLC goes further, with no separate return at all.

On the exam, this shows up as a translation task: given a **Schedule K-1** or a disregarded entity's results, put each item in the right place on Form 1040. This chapter explains which entities pass items through, why some items are separately stated, where each item goes, and the self-employment tax and timing rules that come with them. The entity-level rules are covered in the entity chapters, such as [General Partnership](../taxation-of-entities/general-partnership.md) and [S Corporation](../taxation-of-entities/s-corporation.md).

---

## Types of Pass-Through Entities {/* #types-of-pass-through-entities */}

| Entity | Entity Return | What the Owner Receives | Where the Owner Reports |
|---|---|---|---|
| **Sole proprietorship** | None | Nothing; the owner keeps the books | Schedule C |
| **Single-member LLC** (disregarded entity) | None | Nothing; treated like a sole proprietorship | Schedule C (or Schedule E for rentals) |
| **Partnership** (including a multi-member LLC) | Form 1065 (information return) | Schedule K-1 (Form 1065) | Schedule E and other schedules by item |
| **S corporation** | Form 1120-S (information return) | Schedule K-1 (Form 1120-S) | Schedule E and other schedules by item |

A **disregarded entity** is a single-member LLC that has not elected to be taxed as a corporation (Reg. §301.7701-3). It files no income tax return of its own, and all of its income and expenses appear on the owner's return. Each activity goes where it would go if the owner ran it directly: a business on Schedule C, subject to self-employment tax, and rental real estate on Schedule E, which is not self-employment income.

<MultipleChoice>

Ursa owns Polar Rentals LLC, a single-member LLC that has not elected to be taxed as a corporation. The LLC owns an apartment building, and in 2026 it has \$40,000 of net rental income. Ursa approves tenants and sets the rents, but she is not a real estate dealer and the LLC provides no hotel-type services. How should Ursa report the net rental income?

- On Schedule C, subject to self-employment tax
  > A single-member LLC reports a business on Schedule C, but ordinary rental real estate goes on Schedule E, and its income is not self-employment income.
- On Form 1065, with a Schedule K-1 issued to Ursa as the owner
  > A partnership return is required only when an LLC has two or more members. A single-member LLC is disregarded unless it elects corporate status.
- On Form 1120, taxed at the 21% corporate rate
  > The LLC would file Form 1120 only if it elected to be taxed as a corporation, which Polar Rentals has not done.
- [o] On Schedule E, not subject to self-employment tax
  > A disregarded LLC's rental real estate is reported as if Ursa owned the building directly, on Schedule E, and rental income from real estate is excluded from self-employment income.

A single-member LLC that does not elect corporate status is a disregarded entity: it files no return, and its activities appear on the owner's return as if the owner carried them on directly. Rental real estate goes on Schedule E, Part I, and rents from real estate are excluded from net earnings from self-employment unless the owner is a dealer or provides substantial services, as a hotel does. Ursa's \$40,000 is subject to income tax (and possibly the net investment income tax) but not self-employment tax.

</MultipleChoice>

---

## Why Items Are Separately Stated {/* #why-items-are-separately-stated */}

The K-1 is the bridge between the entity's return and the owner's Form 1040. It reports two kinds of figures. **Ordinary business income (loss)** is the net of everything that is treated the same way for every owner: sales, cost of goods sold, salaries, rent, and regular depreciation. **Separately stated items** are reported one by one because they can affect owners differently: a capital gain is taxed at a preferential rate, a charitable contribution depends on the owner's AGI, and a §179 deduction is subject to owner-level limits (§702(a) for partnerships and §1366(a) for S corporations).

> **Example:** Grizzly Partners earns \$200,000 of ordinary business income and \$30,000 of long-term capital gain. The capital gain is separately stated, because each partner taxes it at preferential rates and nets it against his or her own capital losses.

Common separately stated items include rental real estate income, interest, dividends, capital gains and losses, §1231 gains and losses, charitable contributions, the §179 deduction, tax-exempt income, foreign taxes paid, and (for partnerships) guaranteed payments and self-employment earnings. Distributions also appear on the K-1, but they are not income; they reduce the owner's basis. The owner is taxed on his or her share of the entity's income whether or not any cash is distributed. That share follows the partnership agreement for a partner, and is strictly pro rata by shares owned and days held for an S corporation shareholder. When a shareholder sells his or her entire interest during the year, the S corporation spreads the year's items evenly over every day of the year, and the seller counts the day of the sale. The only alternative is to close the books on the date of the sale and allocate the items actually earned before and after it, which requires the agreement of the corporation and every affected shareholder (the seller and the buyers).

<MultipleChoice>

Kodiak Inc., a calendar-year S corporation, has \$365,000 of ordinary business income for 2026, of which \$100,000 was earned from January 1 through May 26. Lee owned 40% of Kodiak's stock from January 1 until May 26, when he sold all of it to Mia, so Lee is treated as holding the shares for 146 days. Before the sale, Kodiak distributed \$30,000 to Lee. The corporation and its shareholders do not elect to close the books. What amount of Kodiak's ordinary business income should Lee report for 2026?

- \$30,000
  > This reports the cash Lee received. Distributions are not income to the shareholder; he is taxed on his share of the corporation's income whether or not it is distributed.
- \$40,000
  > This is 40% of the income actually earned before the sale, the result of closing the books. Without that election, income is allocated evenly to each day of the year.
- [o] \$58,400
  > Lee's share is 40% of \$365,000, allocated to the 146 days he held the stock: \$365,000 × 40% × 146/365.
- \$146,000
  > This gives Lee 40% of the full year's income. He reports only the part allocated to the days he owned the shares; Mia reports the rest.

S corporation items are allocated per share, per day. Kodiak's \$365,000 of ordinary income works out to \$1,000 a day, and Lee's 40% share for 146 days is \$1,000 × 40% × 146 = \$58,400. Closing the books would have given him 40% of the \$100,000 actually earned through May 26, but that method requires the agreement of the corporation and both Lee and Mia. The \$30,000 distribution reduces Lee's stock basis; it is not income.

</MultipleChoice>

---

## Where K-1 Items Go on Form 1040 {/* #where-k-1-items-go-on-form-1040 */}

| K-1 Item | Where It Is Reported |
|---|---|
| Ordinary business income (loss) | **Schedule E, Part II** |
| Rental real estate income (loss) | **Schedule E, Part II** (passive activity rules apply) |
| Guaranteed payments | **Schedule E, Part II**, and Schedule SE for services |
| Interest income | **Schedule B** |
| Dividends (ordinary and qualified) | **Schedule B** |
| Short-term and long-term capital gains and losses | **Schedule D** |
| §1231 gains and losses | **Form 4797**, then Schedule D if a net gain |
| Charitable contributions | **Schedule A** if itemizing |
| §179 deduction | **Form 4562**, then Schedule E |
| Foreign taxes paid | **Form 1116** (credit) or Schedule A (deduction) |
| Tax-exempt interest | **Form 1040, line 2a** (reported but not taxed) |
| Self-employment earnings | **Schedule SE** |
| QBI information (QBI, W-2 wages, UBIA, SSTB status) | **Form 8995 or 8995-A** for the QBI deduction |

> **Example:** Salmon Entertainment, an S corporation, sends shareholder Dana a K-1 showing \$80,000 of ordinary business income, \$5,000 of qualified dividends, \$12,000 of charitable contributions, and a \$3,000 short-term capital loss. Dana reports the \$80,000 on Schedule E, the dividends on Schedule B, the contributions on Schedule A (if she itemizes), and the capital loss on Schedule D.

:::tip[Exam Tip]

**Tax-exempt income** passed through from an entity keeps its character: it is not taxed, but it **does increase** the owner's basis. Otherwise, the owner would be taxed on it later when selling the interest. Watch for it in basis questions.

:::

The QBI deduction is figured on the owner's return, not the entity's. The K-1 supplies each business's QBI, W-2 wages, and UBIA so the owner can apply the limits described in [Adjustments and Deductions](./adjustments-and-deductions.md). Guaranteed payments to a partner and reasonable compensation paid to an S corporation shareholder are not QBI. Neither are investment items that pass through on the K-1, such as interest, dividends, and capital gains, and distributions are never income at all.

<MultipleChoice>

Rene is a general partner in Grizzly Partners, a manufacturing business that is not a specified service trade or business. Rene's 2026 Schedule K-1 reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$80,000 |
| Guaranteed payments for services | 30,000 |
| Interest income | 2,000 |
| Net long-term capital gain | 5,000 |
| Cash distributions | 40,000 |

What amount of qualified business income from Grizzly should Rene use in computing the QBI deduction?

- [o] \$80,000
  > Only the ordinary business income is QBI. Guaranteed payments, investment income such as interest and capital gains, and distributions are all excluded.
- \$82,000
  > This adds the interest income. Interest that is not properly allocable to the business is investment income, not QBI.
- \$110,000
  > This adds the guaranteed payments. Guaranteed payments for services are excluded from QBI, much as an S corporation shareholder's salary is.
- \$120,000
  > This adds the cash distributions. A distribution is a withdrawal that reduces basis; it is not income, let alone QBI.

QBI is the net income from a qualified trade or business, which for a partner is the share of ordinary business income: \$80,000. Guaranteed payments are excluded by statute, and so are investment items such as interest not allocable to the business and capital gains. Distributions are not income. Because Grizzly is not an SSTB, the \$80,000 is QBI however high Rene's taxable income is, although the W-2 wage and property limit can still cap the deduction at higher incomes.

</MultipleChoice>

<MultipleChoice>

Dana owns shares of Salmon Entertainment, an S corporation. Her 2026 Schedule K-1 reports \$4,000 of tax-exempt interest in addition to her share of ordinary business income. How should Dana treat the tax-exempt interest on her return and in her stock basis?

- [o] Report it on Form 1040, line 2a, and increase her stock basis by it
  > Tax-exempt interest keeps its character: it is reported on line 2a but not taxed, and it increases basis so that it is not taxed later when Dana sells her shares.
- Report it on Form 1040, line 2a, and leave her stock basis unchanged
  > This misses the basis increase. Without it, the exempt interest would be taxed later, as extra gain when Dana sells her shares.
- Report it on Schedule B as taxable interest and increase her stock basis
  > Tax-exempt interest keeps its character when it passes through, so it is not taxable interest on Schedule B.
- Leave it off Form 1040 and leave her stock basis unchanged
  > This ignores the item because it is not taxed. Tax-exempt interest is still reported on line 2a, and it increases basis.

Each K-1 item keeps its character on the owner's return. Tax-exempt interest goes on Form 1040, line 2a, where it is reported but not taxed. It also increases Dana's stock basis, just as her share of taxable income does; otherwise the \$4,000 would come back as extra gain, or a smaller loss, when she sells her shares, and exempt income would end up taxed after all.

</MultipleChoice>

---

## Guaranteed Payments {/* #guaranteed-payments */}

Under §707(c), a **guaranteed payment** is a payment to a partner for services or for the use of capital that is determined without regard to partnership income.

| Party | Treatment |
|---|---|
| **Partner** | Ordinary income on Schedule E, included in the partner's tax year in which the partnership's year ends; a payment for services is also self-employment income |
| **Partnership** | Deductible in computing ordinary business income (or capitalized, if for a capital item) |

> **Example:** Jordan, a general partner in Grizzly Partners, receives a \$60,000 guaranteed payment for managing the business, and the partnership also allocates Jordan \$40,000 of ordinary income. Jordan reports \$100,000 on Schedule E, and all \$100,000 is self-employment income on Schedule SE (where the 92.35% factor then applies).

Guaranteed payments for services are self-employment income for every partner, including a limited partner, regardless of how much the partner participates. Students often forget this.

Because the partnership deducts a guaranteed payment before it figures ordinary business income, a large guaranteed payment can turn a profit into a loss. The partner who receives the payment then reports the full guaranteed payment as income and also his or her share of the partnership's loss.

<MultipleChoice>

Ravi is a general partner with a 40% interest in the profits and losses of Kodiak Partners, and he works full time in its business. In 2026, Kodiak pays Ravi a guaranteed payment of \$50,000 for his services. Kodiak's ordinary business income before deducting the guaranteed payment is \$30,000, and it has no other items. Ravi has enough basis and amount at risk to deduct any loss. What net amount of ordinary income from Kodiak should Ravi report for 2026?

- \$12,000
  > This treats the guaranteed payment as a distribution of profits. It is income to Ravi and a deduction to the partnership, so Ravi's share is figured after it.
- [o] \$42,000
  > Ravi reports the \$50,000 guaranteed payment and his 40% share of the partnership's \$20,000 loss after deducting it: \$50,000 - \$8,000.
- \$50,000
  > This reports the guaranteed payment but not Ravi's share of the loss that the payment creates. Kodiak's ordinary loss is \$20,000, and 40% of it is Ravi's.
- \$62,000
  > This adds 40% of the \$30,000 of income before the guaranteed payment. The partnership deducts the payment, so it has a \$20,000 loss, not \$30,000 of income.

Kodiak deducts the \$50,000 guaranteed payment in figuring ordinary business income, so it has an ordinary loss of \$50,000 - \$30,000 = \$20,000, and Ravi's 40% share is an \$8,000 loss. Ravi reports the guaranteed payment of \$50,000 as ordinary income whether or not the partnership has income, and his share of the loss offsets it: \$42,000 net, all of it self-employment income for a general partner. The other partners report the remaining \$12,000 of the loss.

</MultipleChoice>

---

## Self-Employment Tax by Entity {/* #self-employment-tax-by-entity */}

| Owner | What Is Self-Employment Income |
|---|---|
| **Sole proprietor or owner of a disregarded entity** | All net profit on Schedule C |
| **General partner** | Distributive share of ordinary business income plus guaranteed payments |
| **Limited partner** | Only guaranteed payments for services (§1402(a)(13)), unless the partner plays a significant role in running the business ([Limited Partnership](../taxation-of-entities/limited-partnership.md)) |
| **S corporation shareholder** | None; flow-through income is not SE income, but a shareholder who works for the corporation must receive **reasonable compensation** as W-2 wages subject to payroll taxes |

:::caution

The IRS scrutinizes S corporation shareholder-employees who pay themselves an unreasonably low salary and take the rest as distributions to avoid payroll taxes. If it succeeds, the distributions are recharacterized as wages.

:::

<MultipleChoice>

Jordan is a general partner in Kodiak Partners and works full time in its business. For 2026, Jordan's Schedule K-1 reports the following:

| Item | Amount |
|---|---:|
| Ordinary business income | \$50,000 |
| Guaranteed payments for services | 18,000 |
| Interest income | 2,000 |
| Net §1231 gain | 5,000 |
| Cash distributions | 30,000 |

What are Jordan's net earnings from self-employment from the partnership, before the 92.35% factor?

- \$18,000
  > This counts only the guaranteed payments, which is the rule for a limited partner. A general partner's distributive share of ordinary business income is also self-employment income.
- \$50,000
  > This omits the guaranteed payments for services, which are self-employment income for every partner.
- [o] \$68,000
  > A general partner's self-employment income is the distributive share of ordinary business income (\$50,000) plus guaranteed payments for services (\$18,000).
- \$75,000
  > This adds the interest and the §1231 gain. Investment income and gains on the sale of business property are excluded from self-employment income.

For a general partner, net earnings from self-employment are the distributive share of ordinary business income plus guaranteed payments for services: \$50,000 + \$18,000 = \$68,000. Interest, dividends, and gains from selling property, including §1231 gains, are excluded, and distributions are not income at all; they reduce basis. Schedule SE then multiplies the \$68,000 by 92.35%.

</MultipleChoice>

---

## Disregarded Entities on Schedule C {/* #disregarded-entities-on-schedule-c */}

The owner of a single-member LLC (or a sole proprietor) reports the business directly:

| Item | Where Reported |
|---|---|
| Gross receipts | Schedule C, line 1 |
| Cost of goods sold | Schedule C, line 4 |
| Business expenses | Schedule C, Part II |
| Net profit (loss) | Schedule C, line 31, which flows to Schedule 1 |
| Self-employment tax | Schedule SE |

> **Example:** Maria operates her consulting practice as a single-member LLC. She earns \$150,000 of revenue and has \$30,000 of deductible expenses. She reports \$120,000 of net profit on Schedule C and pays self-employment tax on it through Schedule SE.

<MultipleChoice>

Rita makes and sells furniture through a single-member LLC that has not elected to be taxed as a corporation. For 2026, the LLC's records show the following:

| Item | Amount |
|---|---:|
| Gross receipts | \$150,000 |
| Cost of goods sold | 40,000 |
| Rent, supplies, and advertising | 30,000 |
| Cash Rita withdrew for personal use | 50,000 |
| Rita's estimated federal income tax payments, paid from the LLC's account | 12,000 |
| Premiums for Rita's own health insurance, paid from the LLC's account | 6,000 |

What amount of net profit should Rita report on Schedule C?

- \$30,000
  > This deducts Rita's withdrawals. Cash an owner takes out of a disregarded entity is not a business expense and does not affect net profit.
- \$68,000
  > This deducts the estimated tax payments. Federal income tax is the owner's personal liability, not a business expense; the payments are credited against her tax.
- \$74,000
  > This deducts the health insurance premiums on Schedule C. A self-employed owner's own health insurance is an adjustment to income on Schedule 1, not a business expense.
- [o] \$80,000
  > Net profit is gross receipts less cost of goods sold and business expenses: \$150,000 - \$40,000 - \$30,000.

A disregarded LLC files no return of its own, so Rita reports the business on Schedule C as if she ran it directly: \$150,000 of gross receipts, less \$40,000 of cost of goods sold and \$30,000 of business expenses, is \$80,000 of net profit, which flows to Schedule 1 and to Schedule SE. Her withdrawals and her income tax payments are not expenses of the business. Her health insurance premiums may be deductible, but as an adjustment to income on Schedule 1, not on Schedule C, so they do not reduce self-employment income.

</MultipleChoice>

---

## Timing: Entity Year vs. Owner Year {/* #timing-entity-year-vs-owner-year */}

Partners and S corporation shareholders report their share of entity items in the **owner's tax year in which the entity's tax year ends**.

| Entity Year Ends | Calendar-Year Owner Reports On |
|---|---|
| December 31, 2026 | 2026 return |
| January 31, 2027 (fiscal-year partnership) | 2027 return |

An S corporation generally must use a calendar year. A partnership generally must use the tax year of its majority partners, but it may elect a fiscal year under §444, limited to a three-month deferral and conditioned on a required payment.

<MultipleChoice>

Grizzly Partners uses a fiscal year ending September 30 under a §444 election. Morgan, a calendar-year partner, receives guaranteed payments of \$5,000 a month for the partnership year from October 1, 2025, through September 30, 2026, and \$6,000 a month starting October 1, 2026. What amount of guaranteed payments should Morgan report on the 2026 return?

- \$45,000
  > This counts only the January through September 2026 payments. Morgan reports the payments for the whole partnership year that ends in 2026, including October through December 2025.
- [o] \$60,000
  > Morgan reports the guaranteed payments for the partnership year ended September 30, 2026, which ends within Morgan's 2026 year: 12 × \$5,000 = \$60,000.
- \$63,000
  > This reports the payments received during calendar 2026 (\$45,000 + \$18,000). A partner reports guaranteed payments for the partnership year that ends within the partner's year, not as received.
- \$72,000
  > This uses the new \$6,000 rate for 12 months. Payments at that rate belong to the partnership year ending September 30, 2027, which Morgan reports in 2027.

A partner reports guaranteed payments, like the distributive share, in the partner's tax year in which the partnership's tax year ends. Grizzly's year ended September 30, 2026, falls within Morgan's 2026 year, so Morgan reports the twelve \$5,000 payments for that year, \$60,000, including the three made in late 2025. The October through December 2026 payments belong to Grizzly's year ending September 30, 2027, and go on Morgan's 2027 return.

</MultipleChoice>

---

## Passive Activity Considerations {/* #passive-activity-considerations */}

Each pass-through item is also classified as **passive** or **nonpassive** on the owner's return under §469. Income or loss from a business is passive if the owner does not **materially participate**, and rental activities are generally passive regardless of participation (with an exception for real estate professionals). Passive losses can offset only passive income. See [Loss Limitations](./loss-limitations.md) for the material participation tests and the full ordering of the basis, at-risk, passive, and excess business loss rules.

> **Example:** Taylor owns 30% of Kodiak Inc., an S corporation, but does not work in the business. Taylor's \$25,000 share of its ordinary loss (assuming enough basis and amount at risk) is a **passive loss** that can offset only Taylor's passive income from other sources.

<MultipleChoice>

Uma owns 30% of the stock of Kodiak Inc., an S corporation, but does not work in its business. Her share of Kodiak's 2026 ordinary loss is \$25,000, and she has enough stock basis and amount at risk to absorb it. Uma is also a limited partner in Grizzly Partners, which allocates her \$8,000 of ordinary income for 2026; she does not participate in its business either. Her other income is \$90,000 of wages and \$4,000 of dividends. What amount of Uma's Kodiak loss is suspended for 2026?

- \$0
  > This treats the loss as nonpassive because Uma owns 30% of the stock. Ownership is not participation, and without material participation the loss is passive.
- \$13,000
  > This lets the loss offset the dividends too. Dividends are investment income, not passive income, so passive losses cannot offset them.
- [o] \$17,000
  > The passive loss can offset only Uma's \$8,000 of passive income from Grizzly Partners, so \$17,000 of it is suspended.
- \$25,000
  > This overlooks the income from Grizzly. Uma does not participate in that business either, so its income is passive, and the Kodiak loss may offset it.

Uma does not materially participate in Kodiak, so her \$25,000 share of its loss is passive, however much stock she owns. Passive losses offset only passive income. Her share of Grizzly's income is passive for the same reason, but her wages and dividends are not. She deducts \$8,000 of the loss against the Grizzly income and suspends \$17,000, which carries forward until she has more passive income or disposes of her Kodiak stock.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Pass-through taxation | The entity generally pays no income tax; owners report their shares |
| Schedule K-1 | Reports each owner's share of ordinary income and separately stated items |
| Separately stated items | Items that can affect owners differently (capital gains, charitable contributions, §179, and so on) |
| Disregarded entities | Reported on the owner's Schedule C, like a sole proprietorship |
| Guaranteed payments | Ordinary income (and SE income, if for services) to the partner; deductible by the partnership |
| SE tax | Sole proprietors and general partners pay it on business income; S corporation flow-through income is exempt |
| QBI | Computed by the owner from K-1 information |
| Timing | Report in the owner's year in which the entity's year ends |
| Passive activities | Material participation decides passive or nonpassive treatment |
