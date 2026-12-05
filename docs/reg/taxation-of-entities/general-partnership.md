---
uid: reg-general-partnership
---

# General Partnership

A **general partnership** is an unincorporated business with two or more owners carrying on a trade or business for profit. Legally it is a separate entity in many respects, but for federal income tax it is a **pass-through**: the partnership files a return and pays no income tax, and the partners pay tax on their shares of its income whether or not any cash is distributed.

For REG, the partnership rules come down to three skills: computing ordinary business income and separately stated items, computing a partner's basis, and applying the limits on losses. This chapter covers formation, the Form 1065 computation, guaranteed payments, start-up costs, the QBI deduction, basis, losses, self-employment tax, and distributions. The same rules apply to limited partnerships and to LLCs taxed as partnerships.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Two or more general partners.
- **Liability:** Each general partner generally has **unlimited personal liability** for partnership obligations.
- **Federal return:** **Form 1065**, an information return; the partnership usually pays no federal income tax.
- **Tax character:** Items flow through to partners on **Schedule K-1**.

---

## Formation and basis rules {/* #formation-and-basis-rules */}

### Contributions to the partnership {/* #contributions-to-the-partnership */}

When a partner contributes cash or property in exchange for a partnership interest, neither the partner nor the partnership generally recognizes gain or loss (§721).

### Outside basis {/* #outside-basis */}

A partner's **outside basis** (tax basis in the partnership interest) starts with:

- Cash contributed
- Plus the adjusted basis of property contributed
- Plus the partner's share of partnership liabilities
- Minus any of the partner's own liabilities that the partnership assumes (the other partners' share of that debt is treated as a cash distribution to the contributing partner)

> **Example:** Jordan contributes equipment with an adjusted basis of \$60,000 and a fair market value of \$90,000 to Grizzly Partners for a one-third interest. The equipment is subject to a \$30,000 loan that the partnership assumes, and the partnership has no other debt. Jordan's basis starts at the \$60,000 basis of the equipment, falls by the \$30,000 of debt he is relieved of, and rises by his one-third share of the partnership's new \$30,000 liability, \$10,000: \$60,000 - \$30,000 + \$10,000 = **\$40,000**. The net decrease in his debt, \$20,000, is a deemed cash distribution. Because it does not exceed his basis, he recognizes no gain; if it did, the excess would be gain.

### Inside basis {/* #inside-basis */}

The partnership's **inside basis** in contributed property is the partner's **carryover basis**, and the partner's holding period carries over as well.

These basis rules matter because outside basis decides how much loss a partner can deduct, whether a distribution is taxable, and the gain or loss when the partner sells the interest.

<MultipleChoice>

Sarah contributes land to Grizzly Partners, a general partnership, for a 25% interest in capital and profits. The land has an adjusted basis of \$30,000 and a fair market value of \$50,000, and it is subject to a \$20,000 mortgage that the partnership assumes. Grizzly Partners has no other liabilities, and Sarah's share of its liabilities is 25%. What is Sarah's basis in her partnership interest immediately after the contribution?

- \$10,000
  > This subtracts the whole \$20,000 mortgage but forgets to add back Sarah's 25% share of it, \$5,000, which she still bears as a partner.
- [o] \$15,000
  > Her \$30,000 basis in the land, minus the \$20,000 mortgage she is relieved of, plus her \$5,000 share of the partnership's new liability.
- \$30,000
  > This ignores the mortgage. When the partnership assumes it, Sarah is relieved of \$20,000 of debt and takes on a \$5,000 share, and the net \$15,000 decrease is a deemed distribution that reduces her basis.
- \$35,000
  > This starts from the land's \$50,000 fair market value. A contribution is tax free under §721, so Sarah's basis carries over from the land's \$30,000 adjusted basis.

Outside basis starts with the adjusted basis of the property contributed, \$30,000. The partnership's assumption of the \$20,000 mortgage is treated as a distribution of cash to Sarah, and her 25% share of the partnership's liability, \$5,000, as a contribution of cash. Her basis is \$30,000 - \$20,000 + \$5,000 = \$15,000. The net deemed distribution of \$15,000 does not exceed her \$30,000 basis, so she recognizes no gain. The partnership's inside basis in the land is \$30,000.

</MultipleChoice>

---

## Flow-through taxation {/* #flow-through-taxation */}

### How Form 1065 works {/* #how-form-1065-works */}

The partnership files **Form 1065** to report its income, deductions, gains, losses, and credits. Schedule K summarizes the partnership-level totals, and each partner receives a **Schedule K-1** showing his or her share. Each partner then reports those items on his or her own return.

:::info

Form 1065 is due by the **15th day of the 3rd month** after the end of the partnership's tax year (March 15 for a calendar-year partnership), one month earlier than an individual return, so partners have their K-1s in time. A six-month extension is available.

:::

### Ordinary business income vs. separately stated items {/* #ordinary-business-income-vs-separately-stated-items */}

**Ordinary business income (loss)** is the net of items that every partner treats the same way: sales, cost of goods sold, operating expenses, guaranteed payments, and regular depreciation. These are netted on page 1 of Form 1065.

**Separately stated items** are reported individually because each partner may face different limits or rates:

| Category | Why It Is Separately Stated |
|----------|----------|
| Short-term and long-term capital gains and losses | Preferential rates; netted with the partner's other capital items |
| §1231 gains and losses | Netted with the partner's other §1231 items |
| Charitable contributions | Subject to the partner's own AGI limits |
| Interest and dividend income | Portfolio income; qualified dividends get preferential rates |
| Tax-exempt income | Excluded from income but increases basis |
| Rental real estate income and losses | Subject to passive activity rules at the partner level |
| §179 expense | Subject to dollar and business income limits at the partner level |
| Foreign taxes paid | Credit or deduction at the partner level |
| Investment interest expense | Limited to the partner's net investment income |
| Guaranteed payments and self-employment earnings | Used for the partner's SE tax |

> **Example:** Grizzly Partners, a general partnership with two equal partners, Jamie and Sarah, has \$600,000 of sales, \$250,000 of cost of goods sold, \$70,000 of employee wages, a \$60,000 guaranteed payment to Jamie for managing the business, \$20,000 of depreciation, \$30,000 of long-term capital gain, and \$10,000 of charitable contributions. Ordinary business income is \$600,000 - \$250,000 - \$70,000 - \$60,000 - \$20,000 = **\$200,000**. Each partner's K-1 shows \$100,000 of ordinary income, \$15,000 of long-term capital gain, and \$5,000 of charitable contributions, and Jamie's also shows the \$60,000 guaranteed payment. The contributions are separately stated because each partner's deduction depends on his or her own AGI.

When you review a draft Form 1065, check that nothing with its own partner-level limit or rate (capital gains and losses, charitable contributions, portfolio income, §179 expense) has been netted into ordinary business income, that nondeductible items have not been deducted, and that guaranteed payments are both deducted on page 1 and reported on the receiving partner's K-1. Distributions to partners are never deducted. To practice finding these errors in a draft return and its diagnostic messages, see the [Review Exercise: Forms 1120-S and 1065](./reviewing-forms-1120-s-and-1065.md).

<MultipleChoice>

Polar Partners, a calendar-year general partnership, reports the following for 2026:

| Item | Amount |
|---|---:|
| Service revenue | \$500,000 |
| Employee wages | 180,000 |
| Guaranteed payment to Sarah for managing the business | 50,000 |
| Rent | 40,000 |
| Regular MACRS depreciation | 30,000 |
| Section 179 expense on new equipment | 20,000 |
| Interest income on a business savings account | 3,000 |
| Charitable contributions | 6,000 |
| Cash distributions to partners | 60,000 |

What amount should Polar Partners report as ordinary business income on its 2026 Form 1065?

- \$140,000
  > This deducts the \$60,000 of distributions. A distribution is a withdrawal of profits the partners are already taxed on, so it is never deductible.
- \$180,000
  > This deducts the \$20,000 of §179 expense on page 1. Section 179 expense is separately stated because its dollar and business income limits apply again at the partner level.
- [o] \$200,000
  > Revenue of \$500,000 less wages, the guaranteed payment, rent, and regular depreciation (\$300,000). The §179 expense, interest, and contributions are separately stated, and distributions are not deductible.
- \$250,000
  > This leaves out the guaranteed payment. A guaranteed payment for services is deductible by the partnership in computing ordinary business income and is ordinary income to Sarah.

Ordinary business income nets the items every partner treats the same way: \$500,000 - \$180,000 - \$50,000 - \$40,000 - \$30,000 = \$200,000. The guaranteed payment is deducted here and also reported to Sarah on her K-1. The §179 expense, the interest income, and the charitable contributions go to Schedule K as separately stated items, and the \$60,000 of distributions reduces the partners' bases but is not a deduction.

</MultipleChoice>

---

## Guaranteed payments {/* #guaranteed-payments */}

A **guaranteed payment** is a payment to a partner for services or for the use of capital, determined **without regard** to the partnership's income (§707(c)).

| Aspect | Treatment |
|--------|-----------|
| To the **partnership** | Deductible as an ordinary business expense (reduces ordinary income) |
| To the **receiving partner** | **Ordinary income**, whether or not the partnership has income |
| Self-employment tax | A payment for services is **subject to SE tax** |
| Timing | Included in the partner's tax year in which the partnership's tax year ends |

> **Example:** Jamie receives the \$60,000 guaranteed payment from Grizzly Partners for management services. Grizzly Partners deducts the \$60,000. Jamie reports \$60,000 of ordinary income, and it is self-employment income to her, even if Grizzly Partners has a loss for the year.

:::tip[Guaranteed Payments vs. Distributions]

Guaranteed payments are compensation: deductible by the partnership and income to the partner. A **distribution** is a withdrawal of the partner's share of profits or capital: it is not deductible, is not separately taxed (the partner was already taxed on the income), and reduces outside basis. Expect a question that tests the difference.

:::

---

## Organizational and start-up costs {/* #organizational-and-start-up-costs */}

A partnership may **deduct up to \$5,000** of organizational expenditures in the year it begins business and **amortize the rest over 180 months**. The same rule applies separately to **start-up costs**. Each \$5,000 deduction is **reduced dollar for dollar** once that category's total costs exceed **\$50,000**. These amounts are fixed by statute.

| Cost Type | Examples | Treatment |
|-----------|----------|-----------|
| **Organizational** | Legal fees for drafting the partnership agreement, filing fees, accounting fees for setting up the books | Up to \$5,000 deducted; rest over 180 months |
| **Start-up** | Market research, advertising before operations begin, training employees | Up to \$5,000 deducted; rest over 180 months |
| **Syndication** | Commissions and fees for selling partnership interests | **Never deductible or amortizable** (capitalized) |

> **Example:** Grizzly Partners incurs \$3,500 of organizational costs and \$52,000 of start-up costs. It deducts all \$3,500 of organizational costs. For start-up costs, the \$5,000 deduction is reduced by \$2,000 (\$52,000 - \$50,000), so it deducts \$3,000 and amortizes the remaining \$49,000 over 180 months.

---

## Qualified business income (QBI) deduction {/* #qualified-business-income-qbi-deduction */}

Partners may claim the **§199A QBI deduction** of up to **20%** of the qualified business income that flows through from the partnership. The One Big Beautiful Bill Act (OBBBA, P.L. 119-21) made the deduction permanent. It is computed on each partner's own return, using QBI, W-2 wage, and property information from the K-1. A partner's **guaranteed payments are not QBI**.

For partners with taxable income above the threshold, the deduction can be limited by the W-2 wages the partnership paid, by the unadjusted basis of its qualified property, and by whether the business is a **specified service trade or business (SSTB)**. See [Adjustments and Deductions](../taxation-of-individuals/adjustments-and-deductions.md) for the full computation.

> **Example:** Jamie's share of Grizzly Partners' qualified business income is \$100,000 (her \$60,000 guaranteed payment is not QBI), and her taxable income is below the threshold. Her QBI deduction is 20% × \$100,000 = **\$20,000** (assuming 20% of her taxable income is at least that much), claimed on her own return.

---

## Partner's tax basis (outside basis) {/* #partners-tax-basis-outside-basis */}

### The BASE mnemonic {/* #the-base-mnemonic */}

:::tip[BASE: Memorize This]

| Letter | Component |
|--------|-----------|
| **B** | **Beginning** tax basis |
| **A** | **Add**: contributions, all income items (ordinary, separately stated, and tax-exempt), and any increase in the partner's share of partnership liabilities |
| **S** | **Subtract**: distributions, all losses and deductions, nondeductible expenses (for example, the disallowed 50% of meals, and penalties), and any decrease in the partner's share of partnership liabilities |
| **E** | **Ending** tax basis (never below zero) |

:::

A partner's share of **partnership liabilities**, recourse and nonrecourse, is part of basis. An increase in that share is treated as a cash contribution, and a decrease is treated as a **cash distribution**, which can trigger gain if it exceeds basis. This is the most important difference from an S corporation, where entity-level debt never adds to a shareholder's basis.

**Example: outside basis computation.** Sarah contributes \$40,000 of cash to Grizzly Partners for a 50% interest. The partnership borrows \$100,000 from a bank, and Sarah's share of that liability is \$50,000, so her initial outside basis is \$90,000. During the year, the partnership earns \$60,000 of ordinary income and \$10,000 of tax-exempt interest and distributes \$20,000 of cash to Sarah.

| Adjustment | Amount |
|-----------|-------:|
| Beginning basis (\$40,000 cash + \$50,000 share of liabilities) | \$90,000 |
| + Share of ordinary income (50%) | \$30,000 |
| + Share of tax-exempt income (50%) | \$5,000 |
| - Cash distribution | (\$20,000) |
| **Ending outside basis** | **\$105,000** |

If the partnership later repays \$40,000 of the loan, Sarah's share of liabilities falls by \$20,000. That decrease is a deemed cash distribution that reduces her basis to \$85,000.

<MultipleChoice>

At January 1, 2026, Jamie's outside basis in Grizzly Partners is \$40,000, which includes her \$10,000 share of partnership liabilities. Her 2026 Schedule K-1 shows the following:

| Item | Amount |
|---|---:|
| Share of ordinary business income | \$28,000 |
| Share of tax-exempt interest | 2,000 |
| Share of nondeductible expenses | 1,000 |
| Cash distributions | 30,000 |
| Share of partnership liabilities at December 31 | 16,000 |

What is Jamie's outside basis at December 31, 2026?

- \$39,000
  > This ignores the \$6,000 increase in Jamie's share of partnership liabilities, which is treated as a cash contribution and adds to basis.
- \$43,000
  > This leaves out the tax-exempt interest. Tax-exempt income increases basis; otherwise the partner would pay tax on it later, as extra gain when the interest is sold.
- [o] \$45,000
  > \$40,000 + \$28,000 + \$2,000 + \$6,000 increase in her liability share - \$30,000 distributed - \$1,000 of nondeductible expenses.
- \$55,000
  > This adds the full \$16,000 year-end share of liabilities. The beginning basis already includes \$10,000 of that share, so only the \$6,000 increase is added.

Using BASE: beginning basis of \$40,000; add ordinary income of \$28,000, tax-exempt interest of \$2,000, and the \$6,000 increase in her share of liabilities (from \$10,000 to \$16,000); subtract the \$30,000 distribution and \$1,000 of nondeductible expenses. Ending basis is \$45,000. The distribution is tax free because it does not exceed her basis before it.

</MultipleChoice>

---

## Limits on deducting partnership losses {/* #limits-on-deducting-partnership-losses */}

A partner can deduct passed-through losses only to the extent of **outside basis**. Losses above basis are **suspended** and carry forward indefinitely until the partner has more basis, from contributions, income allocations, or a larger share of liabilities.

:::warning[Losses Lost on Disposal]

Losses suspended for lack of basis are **lost** if the partner sells or otherwise disposes of the interest before restoring basis. They cannot be deducted on the final return.

:::

> **Example:** Jamie's outside basis in Grizzly Partners is \$15,000, and her share of the year's ordinary loss is \$22,000. She deducts \$15,000, reducing her basis to zero, and the remaining \$7,000 is suspended. If she sells her interest next year without restoring basis, the \$7,000 is never deductible.

A loss that passes the basis test must then clear the at-risk limit (§465), the passive activity limit (§469), and the excess business loss limit (§461(l)), in that order. See [Loss Limitations](../taxation-of-individuals/loss-limitations.md).

---

## Self-employment tax {/* #self-employment-tax */}

A general partner's distributive share of ordinary business income is **self-employment income**, and so is any guaranteed payment for services. A **limited partner's** distributive share is generally not self-employment income, although guaranteed payments for services still are.

In the Grizzly Partners example, Jamie's self-employment income is her \$100,000 share of ordinary business income plus her \$60,000 guaranteed payment, or \$160,000, and Sarah's is her \$100,000 share. Their shares of the capital gain are not self-employment income.

---

## LLCs taxed as partnerships {/* #llcs-taxed-as-partnerships */}

A domestic LLC with two or more members is taxed as a partnership by default. It follows every rule in this chapter (Form 1065, K-1s, basis, guaranteed payments, SE tax) while giving its members limited liability. See [Limited Liability Company](./limited-liability-company.md) for the classification rules.

---

## Distributions {/* #distributions */}

### Nonliquidating (current) distributions {/* #nonliquidating-current-distributions */}

A current distribution is generally tax free. The partner recognizes gain only if **cash** distributed, including a deemed cash distribution from a decrease in the partner's share of liabilities, exceeds outside basis. Distributed property generally takes the partnership's basis, limited to the partner's remaining outside basis, and reduces outside basis by that amount.

### Liquidating distributions {/* #liquidating-distributions */}

A liquidating distribution ends the partner's interest. The partner's remaining outside basis is allocated to the assets received. A loss can be recognized only when the partner receives nothing but cash, unrealized receivables, and inventory, and the total is less than outside basis.

---

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | General Partnership |
| --- | --- |
| Tax regime | Pass-through taxation |
| Formation | Flexible and easy to organize |
| Liability protection | None for general partners |
| Basis flexibility | Shares of partnership debt increase outside basis |
| Management | Partners can participate directly |

## REG quick hits {/* #reg-quick-hits */}

- Form 1065 is an information return, due **March 15** for a calendar-year partnership.
- Each partner receives a Schedule K-1 showing his or her share of every item.
- Use **BASE** to compute outside basis; it never goes below zero.
- A partner's share of partnership liabilities increases basis; a decrease is a deemed cash distribution.
- Losses above outside basis carry forward indefinitely but are **lost on disposal**.
- Guaranteed payments are deductible by the partnership, ordinary income to the partner, and SE income if for services.
- General partners pay SE tax on their share of business income; limited partners generally do not.
- Organizational and start-up costs: \$5,000 each deducted, rest over 180 months, reduced dollar for dollar above \$50,000. **Syndication costs are never deductible.**
- Partners claim the QBI deduction (up to 20%) on their own returns; guaranteed payments are not QBI.

## Bottom line {/* #bottom-line */}

A general partnership combines pass-through taxation with management flexibility, at the cost of unlimited liability for the partners. On the exam, the recurring themes are separately stated items, guaranteed payments, basis (including liability shares), the loss limits, SE tax, and the treatment of distributions.
