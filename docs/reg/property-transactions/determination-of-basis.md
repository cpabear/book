---
uid: reg-determination-of-basis
---

# Determination of Basis

**Basis** is the taxpayer's investment in an asset for tax purposes. It is the starting point for depreciation while the taxpayer owns the asset and for gain or loss when the taxpayer sells it, so an error in basis carries through every later computation. How basis is determined depends on how the taxpayer acquired the property. This chapter starts with property bought for cash, then covers property received as a gift or inheritance, stock acquired in a wash sale, property converted from personal to business use, and intangible assets such as start-up costs. Along the way it explains the related rule for when a cost must be capitalized into basis rather than deducted.

---

## Purchased Property {/* #purchased-property */}

### Cost Basis {/* #cost-basis */}

When a taxpayer buys property, basis is its **cost**: the purchase price plus the amounts paid to acquire the asset and get it ready for use. Cost includes:

- The purchase price, including any debt the buyer assumes or takes the property subject to
- Sales tax
- Freight and installation
- Legal fees, recording fees, and transfer taxes connected with the purchase

When a taxpayer buys land and a building together, the cost must be **allocated** between them in proportion to their fair market values, because the building can be depreciated and the land cannot.

### Adjusted Basis {/* #adjusted-basis */}

Over time, basis changes. Capital improvements increase it, and depreciation, amortization, casualty losses, and Section 179 expensing decrease it:

$$\text{Adjusted Basis} = \text{Cost} + \text{Capital Improvements} - \text{Depreciation and Other Recoveries}$$

> **Example:** Bear Co. buys a delivery truck for \$48,000 and pays \$2,000 of sales tax and delivery charges. Its cost basis is \$50,000. Bear Co. elects out of bonus depreciation and depreciates the truck as 5-year MACRS property. After two years it has claimed \$26,000 of depreciation (20% + 32% of \$50,000), so its adjusted basis is \$50,000 - \$26,000 = **\$24,000**.

### Holding Period {/* #holding-period */}

For purchased property, the holding period starts the **day after** the acquisition date and includes the day of sale. If Jamie buys stock on March 1, her holding period begins on March 2. The holding period decides whether a later gain or loss is short-term or long-term, as explained in [Gains and Losses](./gains-and-losses.md#holding-period).

### Digital Assets {/* #digital-assets */}

The same cost rule applies to **digital assets** such as cryptocurrency, stablecoins, and NFTs. Basis is generally the amount paid in U.S. dollars, plus fees and commissions. A digital asset received as **income**, such as payment for services or a staking reward, takes a basis equal to the fair market value that was included in income.

When a taxpayer holds units of the same asset bought at different prices, basis is tracked **wallet by wallet** (or account by account) starting January 1, 2025. The taxpayer identifies which units were sold by **specific identification**; otherwise, the units held longest in that wallet or account are treated as sold first (**FIFO**).

> **Example:** Priya buys 2 units of a cryptocurrency in her exchange account for \$30,000, paying a \$150 fee. Her basis is \$30,150, or \$15,075 per unit. If she later receives a third unit as a staking reward when it is worth \$16,000, she includes \$16,000 in income and takes a \$16,000 basis in that unit.

---

## Capitalize or Expense? {/* #capitalize-or-expense */}

A cost that creates or improves an asset is **capitalized**: added to basis and recovered through depreciation or amortization. A cost that only keeps property in its ordinary operating condition is **expensed**: deducted in the current year.

| Capitalize | Expense |
|---|---|
| Improvements that better, restore, or adapt property to a new use | Routine repairs and maintenance |
| Additions to property | Supplies used up during the year |
| A new roof, HVAC system, or structural change | Painting, patching, and cleaning |

Two simplifying rules let taxpayers deduct small items:

- **Materials and supplies** may be deducted if an item costs **\$200 or less** or has a useful life of **12 months or less**.
- Under the **de minimis safe harbor**, an annual election, a taxpayer may deduct items costing up to **\$5,000** per item or invoice if it has an **applicable financial statement** (such as audited financial statements), or up to **\$2,500** if it does not. The taxpayer must also expense these items on its books. A taxpayer with an applicable financial statement must have a written accounting policy to that effect at the start of the year.

> **Example:** Polar Co. has audited financial statements and buys 20 laptops at \$2,400 each. Each laptop costs less than \$5,000, so Polar Co. may elect to deduct the full \$48,000 under the de minimis safe harbor instead of depreciating the laptops.

---

## Gifted Property {/* #gifted-property */}

Property received as a gift generally keeps the donor's basis, but a special rule prevents a donor from passing a built-in **loss** to the donee.

### When FMV Is at Least the Donor's Basis {/* #when-fmv-is-at-least-the-donors-basis */}

If the property's **fair market value (FMV)** at the date of the gift equals or exceeds the donor's adjusted basis, the donee simply takes the **donor's adjusted basis** (a **carryover basis**). The donor's holding period **tacks on** to the donee's. If the donor paid gift tax, the donee's basis is increased by the part of the gift tax attributable to the property's appreciation while the donor held it:

$$\text{Basis Increase} = \text{Gift Tax Paid} \times \frac{\text{FMV} - \text{Donor's Basis}}{\text{Taxable Gift}}$$

The taxable gift is the FMV minus the annual exclusion. For example, a donor gives land with a basis of \$40,000 and an FMV of \$100,000. Assume the taxable gift is \$80,000 and the donor pays \$16,000 of gift tax. The increase is \$16,000 × \$60,000 ÷ \$80,000 = \$12,000, so the donee's basis is \$40,000 + \$12,000 = **\$52,000**.

### When FMV Is Below the Donor's Basis: The Dual Basis Rule {/* #when-fmv-is-below-the-donors-basis-the-dual-basis-rule */}

If the FMV at the date of the gift is **less than** the donor's adjusted basis, the donee's basis depends on the price at which the donee later sells:

| Donee Sells For | Basis Used | Result |
|---|---|---|
| **More than** the donor's basis | Donor's basis | Gain |
| **Less than** FMV at the date of the gift | FMV at the date of the gift | Loss |
| **Between** FMV and the donor's basis | Neither | No gain and no loss |

> **Example:** Sarah receives stock from her uncle. His adjusted basis was \$10,000, and the FMV on the date of the gift was \$7,000.
>
> - If Sarah sells for \$12,000, she uses the donor's basis: \$12,000 - \$10,000 = **\$2,000 gain**.
> - If Sarah sells for \$5,000, she uses the FMV at the gift date: \$5,000 - \$7,000 = **\$2,000 loss**.
> - If Sarah sells for \$8,500, the price falls between \$7,000 and \$10,000, so there is **no gain or loss**.

The holding period follows the basis used. When the donor's basis is used, the donor's holding period tacks on. When the FMV at the gift date is used to compute a loss, the holding period starts on the date of the gift.

<MultipleChoice>

Marcus received shares of Polar Co. stock as a gift from his father. His father's adjusted basis in the shares was \$25,000, and their fair market value on the date of the gift was \$18,000. No gift tax was paid. Two years later, Marcus sold the shares to an unrelated buyer for \$14,000. What amount of loss does Marcus recognize on the sale?

- \$0
  > The no-gain, no-loss result applies only when the price falls between the fair market value at the gift date and the donor's basis. Marcus sold for less than both.
- [o] \$4,000
  > Because the shares were worth less than the donor's basis at the gift date and Marcus sold at a loss, his basis is the \$18,000 fair market value: \$14,000 - \$18,000.
- \$7,000
  > This is the decline in value while his father held the shares (\$25,000 - \$18,000). The dual basis rule keeps that loss from passing to the donee at all.
- \$11,000
  > This uses the donor's \$25,000 basis. For a loss on gifted property worth less than the donor's basis at the gift date, the basis is that lower fair market value.

When gifted property is worth less than the donor's basis at the date of the gift, the donee's basis depends on the sale price. A sale below the fair market value at the gift date uses that value as basis, so Marcus recognizes a loss of \$18,000 - \$14,000 = \$4,000. Because the loss is computed with the gift-date value, his holding period starts on the date of the gift; he held the shares two years, so the loss is long-term.

</MultipleChoice>

---

## Inherited Property {/* #inherited-property */}

### Basis Is FMV at Death {/* #basis-is-fmv-at-death */}

The basis of property acquired from a decedent is generally its **FMV at the date of death**. This differs sharply from the carryover rule for gifts.

- **Step-up:** if the decedent bought property for \$10,000 and it was worth \$50,000 at death, the heir's basis is \$50,000. The \$40,000 of appreciation is never taxed as income.
- **Step-down:** if the property was worth only \$8,000 at death, the heir's basis is \$8,000. The \$2,000 decline is never deductible by anyone.

### Alternative Valuation Date {/* #alternative-valuation-date */}

The executor may elect the **alternative valuation date** for the estate, but only if the election reduces **both** the value of the gross estate **and** the estate tax. The election applies to all of the estate's property. Each asset is then valued at the earlier of **6 months after death** or the date it is distributed or sold.

> **Example:** An asset is worth \$100,000 at the date of death and \$90,000 six months later, and it is still in the estate. If the executor validly elects the alternative valuation date, the heir's basis is **\$90,000**.

<MultipleChoice>

When Jamie's aunt died, she owned stock she had bought for \$40,000. The stock was worth \$100,000 at her death. The executor distributed the stock to Jamie 4 months after the date of death, when it was worth \$92,000. Six months after the date of death, it was worth \$85,000. The executor validly elected the alternative valuation date for the estate. What is Jamie's basis in the stock?

- \$40,000
  > This is the aunt's cost, the carryover basis that applies to gifts. Property acquired from a decedent takes a basis equal to its value for estate tax purposes.
- \$85,000
  > This is the value 6 months after death. That date applies only to property the estate still holds then; this stock was distributed earlier.
- [o] \$92,000
  > With the alternative valuation date elected, property distributed within 6 months after death is valued on the date of distribution.
- \$100,000
  > This is the value at the date of death, which would be Jamie's basis without the election. The executor elected the alternative valuation date.

Inherited property generally takes a basis equal to its fair market value at the date of death. When the executor elects the alternative valuation date, every asset in the estate is valued instead at the earlier of 6 months after death or the date it is distributed or sold. Jamie received the stock 4 months after death, when it was worth \$92,000, so that is her basis. The aunt's \$40,000 cost does not matter, and Jamie's holding period is long-term.

</MultipleChoice>

### Holding Period {/* #holding-period-1 */}

Property acquired from a decedent is **always long-term**, however briefly the decedent or the heir held it.

### Income in Respect of a Decedent {/* #income-in-respect-of-a-decedent */}

The FMV rule does not apply to **income in respect of a decedent (IRD)**: amounts the decedent earned or was entitled to but had not yet included in income, such as traditional IRA and 401(k) balances, unpaid wages, and installment sale receivables. The heir takes the decedent's basis (often zero for pre-tax retirement accounts) and reports the income as it is received, with the same character it would have had for the decedent. If the IRD also bore estate tax, the heir may deduct the estate tax attributable to it.

| Feature | Gifted Property | Inherited Property |
|---|---|---|
| **Basis** | Donor's basis (carryover) | FMV at death (or alternative valuation date) |
| **Built-in loss** | Dual basis rule: FMV at gift date for losses | Lost permanently (step-down) |
| **Holding period** | Tacks on when the donor's basis is used | Always long-term |

:::caution[Common Pitfall]

Do not mix up the gift and inheritance rules. A **gift** carries over the donor's basis, subject to the dual basis rule for built-in losses. An **inheritance** gets a new basis equal to FMV at death. Exam questions often test the two side by side.

:::

---

## Stock Acquired in a Wash Sale {/* #stock-acquired-in-a-wash-sale */}

A **wash sale** occurs when a taxpayer sells stock or securities at a loss and buys substantially identical stock or securities within 30 days before or after the sale. The loss is disallowed, but it is not lost: it is **added to the basis** of the replacement shares, and the holding period of the old shares **tacks on** to the new ones. The disallowance rule itself is covered in [Gains and Losses](./gains-and-losses.md#wash-sales).

$$\text{Basis of Replacement Shares} = \text{Cost of Replacement Shares} + \text{Disallowed Loss}$$

> **Example:** Sarah sells 100 shares of Grizzly Inc. for \$4,000. Her basis was \$7,000, so she has a \$3,000 loss. Fifteen days later she buys 100 shares of Grizzly Inc. for \$4,500. The loss is disallowed, and her basis in the new shares is \$4,500 + \$3,000 = **\$7,500**.

---

## Property Converted from Personal to Business Use {/* #property-converted-from-personal-to-business-use */}

When a taxpayer converts personal-use property, such as a home, to business or rental use, the basis rules keep the taxpayer from deducting a decline in value that occurred during personal use. Only the building is depreciable; any land must be separated out.

**Basis for depreciation** is the **lesser of** the property's adjusted basis or its FMV on the date of conversion.

**Basis for a later sale** depends on the result:

| Purpose | Basis Used |
|---|---|
| **Computing a gain** | Adjusted basis at conversion, minus depreciation taken after conversion |
| **Computing a loss** | Lesser of adjusted basis or FMV at conversion, minus depreciation taken after conversion |

If the sale price falls between the two figures, there is no gain or loss.

> **Example:** Marcus bought a home for \$300,000 (all figures here are for the building only). He converts it to a rental when its FMV is \$250,000.
>
> - **Depreciation basis:** the lesser of \$300,000 or \$250,000, which is **\$250,000**. A rental home is 27.5-year residential rental property, so a full year's depreciation is \$250,000 ÷ 27.5 = \$9,091. If he converts it on July 1, the mid-month convention allows 5.5 months in the first year: \$9,091 × 5.5/12 = **\$4,167**.
> - If he later sells for \$350,000 after claiming \$30,000 of depreciation, his gain basis is \$300,000 - \$30,000 = \$270,000, and his gain is \$350,000 - \$270,000 = **\$80,000**.
> - If he instead sells for \$200,000, his loss basis is \$250,000 - \$30,000 = \$220,000, and his loss is \$200,000 - \$220,000 = **(\$20,000)**.
> - A sale for any price between \$220,000 and \$270,000 produces no gain or loss.

---

## Intangible Assets {/* #intangible-assets */}

### Purchased Intangibles {/* #purchased-intangibles */}

A purchased intangible, such as a patent, trademark, customer list, or goodwill, has a basis equal to its **cost**. When intangibles are acquired as part of a business, the purchase price is allocated among the assets acquired, and the amount allocated to each intangible becomes its basis. Most intangibles acquired with a business are **Section 197 intangibles**, amortized over **15 years**, as described in [Cost Recovery](./cost-recovery-depreciation-and-amortization.md#amortization-of-intangibles).

### Organizational and Start-Up Costs {/* #organizational-and-start-up-costs */}

A new business incurs two kinds of costs before it starts operating. **Organizational costs** are the costs of creating the legal entity. **Start-up costs** are the costs of investigating or getting ready to operate the business before it opens.

| Cost Type | Examples |
|---|---|
| **Organizational costs** | Legal fees for drafting the charter or partnership agreement, state filing fees, accounting fees to set up the entity |
| **Start-up costs** | Market research, training employees before opening, advertising the opening, consultant fees for choosing a site |

Each category is treated separately, under the same three-step rule:

1. The taxpayer may deduct **up to \$5,000** in the year the business begins.
2. The \$5,000 is reduced dollar for dollar by the amount by which the category's total costs exceed **\$50,000**, so it disappears at \$55,000.
3. The rest is amortized ratably over **180 months**, beginning with the month the business begins.

Costs of issuing or selling stock or partnership interests, such as underwriting commissions, are neither organizational nor start-up costs and are never deductible.

> **Example:** Salmon Entertainment LLC begins business on January 1 after incurring \$8,000 of organizational costs and \$42,000 of start-up costs.
>
> - **Organizational costs:** deduct \$5,000 now and amortize the remaining \$3,000 over 180 months (\$16.67 a month).
> - **Start-up costs:** deduct \$5,000 now and amortize the remaining \$37,000 over 180 months (\$205.56 a month).
>
> The two categories are never combined: each gets its own \$5,000 deduction and its own \$50,000 phase-out.

<MultipleChoice>

Cub Bakery LLC, a calendar-year taxpayer, began business on September 1, 2026. Before opening, it incurred \$53,600 of start-up costs, such as market research and employee training, and \$3,000 of legal fees to organize the LLC. What is Cub Bakery's total deduction for start-up costs for 2026?

- \$1,400
  > This is only the reduced first-year deduction. The remaining \$52,200 is amortized starting in September, adding 4 months of amortization in 2026.
- [o] \$2,560
  > The \$5,000 deduction is reduced by the \$3,600 of costs above \$50,000, to \$1,400. The remaining \$52,200 amortizes at \$290 a month for 4 months, or \$1,160.
- \$4,880
  > This takes 12 months of amortization. Amortization begins with the month the business begins, so 2026 has only 4 months.
- \$6,080
  > This takes the full \$5,000 deduction. Start-up costs over \$50,000 reduce the \$5,000 dollar for dollar.

Start-up costs total \$53,600, which is \$3,600 over \$50,000, so the immediate deduction falls from \$5,000 to \$1,400. The other \$53,600 - \$1,400 = \$52,200 is amortized over 180 months, or \$290 a month, starting with September: 4 × \$290 = \$1,160. The 2026 deduction is \$1,400 + \$1,160 = \$2,560. The \$3,000 of legal fees are organizational costs, a separate category with its own \$5,000 deduction, so they do not affect this computation.

</MultipleChoice>

### Loan Costs {/* #loan-costs */}

Fees a business pays to obtain a loan, such as points, commitment fees, and legal fees for the loan documents, are capitalized and **amortized over the term of the loan**. If the loan is paid off early, any unamortized balance is deducted then.

> **Example:** Kodiak Partners pays \$6,000 of fees to obtain a 5-year business loan on July 1. It amortizes \$100 a month (\$6,000 ÷ 60 months), deducting \$600 in the first year.
