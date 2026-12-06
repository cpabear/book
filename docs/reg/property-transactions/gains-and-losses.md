---
uid: reg-gains-and-losses
---

# Gains and Losses

When a taxpayer sells or exchanges property, three questions decide the tax result: **how much** gain or loss there is, what **character** it has (capital or ordinary), and, for capital assets, whether it is **short-term or long-term**. The answers determine the rate on a gain and how much of a loss can be deducted. This chapter takes the questions in that order, applies them to digital assets, and then covers the netting rules for individuals, the exclusion for selling a home, and the losses the Code disallows. Dispositions of business property under Sections 1231, 1245, and 1250, like-kind exchanges, and installment sales are tested in TCP and covered in [Gains and Losses on Asset Disposition](../../tcp/property-transactions/gains-and-losses-on-asset-disposition.md).

---

## Computing Gain or Loss {/* #computing-gain-or-loss */}

The basic formula is:

$$\text{Gain or Loss} = \text{Amount Realized} - \text{Adjusted Basis}$$

The **amount realized** is everything the seller receives:

- Cash
- The fair market value (FMV) of any property or services received
- Any debt of the seller that the buyer assumes or takes the property subject to
- Minus selling expenses, such as commissions, legal fees, and transfer taxes

**Adjusted basis** is the seller's cost or other basis, increased by improvements and reduced by depreciation and similar recoveries, as explained in [Determination of Basis](./determination-of-basis.md).

> **Example:** Bear Co. sells a warehouse for \$500,000 cash, and the buyer also assumes Bear Co.'s \$200,000 mortgage. Bear Co. pays \$30,000 of selling costs. It bought the warehouse for \$450,000 and has claimed \$120,000 of depreciation.
>
> - Amount realized = \$500,000 + \$200,000 - \$30,000 = **\$670,000**
> - Adjusted basis = \$450,000 - \$120,000 = **\$330,000**
> - Gain = \$670,000 - \$330,000 = **\$340,000**

A **realized** gain or loss is usually also **recognized**, meaning it is reported in income now. A few nonrecognition rules defer it, such as those for like-kind exchanges of real property and involuntary conversions.

<MultipleChoice>

Polar Co. sells land it held for investment. The buyer pays \$150,000 in cash, transfers equipment with a fair market value of \$40,000 (the buyer's adjusted basis in the equipment is \$25,000), and assumes Polar's \$100,000 mortgage on the land. Polar pays a \$15,000 broker's commission. Polar's adjusted basis in the land is \$180,000. What is Polar's realized gain or loss on the sale?

- (\$5,000)
  > This leaves out the \$100,000 mortgage the buyer assumed: \$175,000 - \$180,000. Debt of the seller that the buyer assumes is part of the amount realized.
- \$55,000
  > This leaves out the equipment: \$235,000 - \$180,000. Property received is part of the amount realized, at its fair market value.
- \$80,000
  > This counts the equipment at the buyer's \$25,000 basis: \$260,000 - \$180,000. The seller includes property received at its fair market value, \$40,000.
- [o] \$95,000
  > The amount realized is \$150,000 + \$40,000 + \$100,000 - \$15,000 = \$275,000, and \$275,000 - \$180,000 = \$95,000.

The amount realized is everything Polar receives, less its selling expenses: \$150,000 of cash, equipment at its \$40,000 fair market value, and the \$100,000 mortgage the buyer assumed, less the \$15,000 commission, for \$275,000. Subtracting Polar's \$180,000 adjusted basis gives a realized gain of \$95,000. The buyer's basis in the equipment matters only to the buyer.

</MultipleChoice>

---

## Character: Capital or Ordinary {/* #character-capital-or-ordinary */}

### Capital Assets {/* #capital-assets */}

A **capital asset** is defined by exclusion: every asset a taxpayer holds is a capital asset unless §1221 excludes it. Common capital assets include:

- Stocks, bonds, and other investments
- Digital assets held as investments
- Personal-use property, such as a home, car, or furniture
- Land held for investment

### Assets That Are Not Capital {/* #assets-that-are-not-capital */}

| Excluded Asset | Example |
|---|---|
| Inventory and property held for sale to customers | Merchandise in a store |
| Accounts and notes receivable from sales or services | Amounts customers owe |
| Depreciable property and real property used in a trade or business | Equipment and buildings (these are **§1231 assets**) |
| Copyrights, artistic works, and (since 2018) patents and inventions held by the person who created them | A novel held by its author |
| Supplies used in a trade or business | Office supplies |

Business property used for more than a year (§1231 property) is not a capital asset, but a net §1231 gain for the year is taxed as a long-term capital gain, while a net §1231 loss is fully deductible as an ordinary loss.

<MultipleChoice>

Ray owns and runs a furniture store as a sole proprietor. During the current year he sold the following assets, each held for more than one year, at the gains shown:

| Asset | Gain |
|---|---:|
| Polar Inc. stock held as an investment | \$6,000 |
| A painting that hung in his home | \$3,000 |
| A delivery truck used in the store's business | \$4,000 |
| Sofas from the store's inventory | \$15,000 |

What is the total gain from the sale of capital assets?

- [o] \$9,000
  > Only the stock and the painting are capital assets. The truck is §1231 property used in the business, and the sofas are inventory.
- \$13,000
  > This adds the delivery truck's gain. Depreciable property used in a trade or business is excluded from capital assets; the truck is §1231 property.
- \$24,000
  > This adds the inventory's gain because the sofas were held for more than a year. Property held for sale to customers is never a capital asset, however long it is held.
- \$28,000
  > This treats every asset held for more than a year as a capital asset. The holding period sets whether a capital gain is long-term or short-term, not whether the asset is capital.

Every asset is a capital asset unless §1221 excludes it. The Polar stock is an investment and the painting is personal-use property, so both are capital assets: \$6,000 + \$3,000 = \$9,000. The delivery truck is depreciable property used in a trade or business (§1231 property), and the sofas are inventory held for sale to customers, so neither is a capital asset. The painting's gain is a collectibles gain taxed at up to 28%, but it is still a capital gain.

</MultipleChoice>

---

## Holding Period {/* #holding-period */}

The holding period decides whether a capital gain or loss is **short-term** or **long-term**:

- **Short-term:** held **one year or less**
- **Long-term:** held **more than one year**

The holding period begins the **day after** the property is acquired and includes the day it is sold. Some property takes the holding period of earlier property:

- **Gifts:** the donor's holding period **tacks on** when the donee uses the donor's basis.
- **Wash sales:** the holding period of the shares sold tacks on to the replacement shares.
- **Inherited property:** always **long-term**, however briefly the decedent or the heir held it.

> **Example:** A parent held shares for 3 months before dying, the estate held them for 2 months, and the heir sold them 1 month after receiving them. The heir's gain or loss is **long-term**, even though the combined holding period was only 6 months.

<MultipleChoice>

In each case below, Jamie sells shares of stock that she holds as an investment. Which sale produces a long-term capital gain or loss?

- Shares she bought on March 1, 2026, and sold at a gain on March 1, 2027
  > Her holding period began on March 2, 2026, so on March 1, 2027, she had held the shares exactly one year. Long-term requires more than one year.
- Gifted shares worth less than the donor's basis, held 3 years by the donor and 8 months by Jamie, sold below their value at the gift date
  > The loss is computed from the value at the gift date, so Jamie's holding period starts on the date of the gift and does not include the donor's 3 years. Eight months is short-term.
- Gifted shares worth less than the donor's basis, held 5 months by the donor and 4 months by Jamie, sold above the donor's basis
  > Because the gain is computed with the donor's basis, the donor's holding period tacks on, but 5 + 4 = 9 months is still one year or less.
- [o] Gifted shares worth more than the donor's basis, held 10 months by the donor and 4 months by Jamie, sold at a gain
  > Jamie uses the donor's basis, so the donor's 10 months tack on to her 4, a holding period of 14 months, more than one year.

A holding period begins the day after the property is acquired and includes the day of sale, and a gain or loss is long-term only if the property was held more than one year. For gifted property, the donor's holding period tacks on whenever the donee uses the donor's basis. When the value at the gift date is used to compute a loss, the holding period starts on the date of the gift. Only the gift with 10 months of donor holding and 4 months of Jamie's own reaches more than a year.

</MultipleChoice>

---

## Digital Assets {/* #digital-assets */}

A **digital asset** is a digital representation of value recorded on a cryptographically secured ledger, such as a blockchain. The term covers cryptocurrency, stablecoins, and non-fungible tokens (NFTs). The 2027 REG blueprint names digital assets, alongside stocks and bonds, as investments whose sale you may need to report.

**Property, not currency.** For federal tax purposes, digital assets are **property**. A digital asset held as an investment is a **capital asset**, so its sale produces a capital gain or loss, long-term if the taxpayer held it for **more than one year**. Basis is generally the cost in U.S. dollars plus fees, tracked wallet by wallet (see [Determination of Basis](./determination-of-basis.md#digital-assets)). An NFT that represents a collectible, such as a piece of art, can be a **collectible** taxed at up to 28%.

**What triggers a gain or loss.** A taxpayer recognizes gain or loss when they:

- **Sell** a digital asset for U.S. dollars or another currency
- **Exchange** one digital asset for another
- **Use** a digital asset to pay for goods or services

Buying a digital asset with dollars, simply holding it, and moving it between one's own wallets or accounts are **not** taxable events. Exchanges of digital assets do not qualify for like-kind treatment, because §1031 applies only to real property. Digital assets received as **payment** for services or as mining or staking rewards are ordinary income at their FMV when received; that amount becomes their basis.

**Reporting.** Brokers, such as custodial trading platforms, report sales of digital assets on **Form 1099-DA**. They report **gross proceeds** for sales on or after January 1, 2025, and also report **basis** for sales on or after January 1, 2026 of assets acquired in the account on or after that date. The taxpayer reports each sale on **Form 8949**, which has separate boxes for digital asset transactions (whether or not a Form 1099-DA was received), and carries the totals to **Schedule D**. Form 1040 also asks every filer whether they received or disposed of any digital asset during the year.

> **Example:** In March 2025, Derek buys 2 units of a cryptocurrency for \$8,000, including fees, so each unit has a \$4,000 basis. In June 2026, he exchanges 1 unit for an NFT worth \$6,500. The exchange is a taxable disposition. Derek has a **long-term** capital gain of \$6,500 - \$4,000 = **\$2,500**, because he held the unit for more than a year. His basis in the NFT is \$6,500, and its holding period starts the day after the exchange.

Under current law, the **wash sale rule** applies only to stock and securities. It does not reach digital assets that are not securities, such as bitcoin, so a loss on selling and quickly rebuying such an asset is not disallowed by §1091.

<MultipleChoice>

In March 2025, Derek bought 4 units of a cryptocurrency as an investment for \$16,000, including fees, a basis of \$4,000 per unit. In April 2026, he moved 2 units from his exchange account to his own hardware wallet when each was worth \$6,000. In June 2026, he exchanged 1 unit for another digital asset worth \$7,000, and he used 1 unit to pay a contractor for remodeling his kitchen when the unit was worth \$6,500. He also received a staking reward worth \$500. What amount of capital gain does Derek recognize for 2026?

- [o] \$5,500
  > The exchange produces \$7,000 - \$4,000 = \$3,000 of gain, and paying the contractor produces \$6,500 - \$4,000 = \$2,500.
- \$6,000
  > This adds the \$500 staking reward. A staking reward is ordinary income when received, not a capital gain.
- \$9,500
  > This also taxes the move to his own hardware wallet, \$2,000 a unit. Moving digital assets between one's own wallets or accounts is not a disposition.
- \$13,500
  > This counts the full \$7,000 and \$6,500 received as gain. Each unit's \$4,000 basis is subtracted from the value received for it.

Exchanging one digital asset for another and using a digital asset to pay for goods or services are both taxable dispositions. Derek recognizes \$7,000 - \$4,000 = \$3,000 on the exchange and \$6,500 - \$4,000 = \$2,500 on the payment, a \$5,500 long-term capital gain, because he held the units more than a year. Moving units to his own wallet is not a disposition. The \$500 staking reward is ordinary income, and it becomes the basis of the units he received.

</MultipleChoice>

---

## Capital Gains and Losses of Individuals {/* #capital-gains-and-losses-of-individuals */}

### Rates {/* #rates */}

Short-term capital gains are taxed at **ordinary income rates**. Long-term capital gains are taxed at preferential maximum rates that depend on the kind of gain:

| Maximum Rate | Applies To |
|---|---|
| **0%, 15%, or 20%** | Most long-term capital gains, such as stock held more than a year; the rate depends on taxable income, and the breakpoints are indexed |
| **25%** | Unrecaptured §1250 gain: the part of a gain on depreciable real estate that reflects straight-line depreciation |
| **28%** | Gains on **collectibles** (art, antiques, coins, stamps, and collectible NFTs) and the taxable part of gain on qualified small business stock |

Higher-income taxpayers may also owe the **3.8% net investment income tax** on capital gains and other investment income.

Gain on **qualified small business stock** held by an individual may be partly or fully excluded under §1202. For stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years, and the taxable part of a partial exclusion is taxed at up to 28%. Stock acquired after September 27, 2010 and before July 5, 2025 qualifies only if held more than 5 years, and then its gain is fully excluded. Either way, the exclusion is capped per issuing corporation.

<MultipleChoice>

In August 2025, Pat paid \$100,000 for stock issued directly to her by a qualified small business corporation. In October 2029, she sells all of the stock for \$500,000. Her gain is well under the per-issuer cap, and her other taxable income for 2029 is \$180,000. What amount of Pat's gain is excluded from gross income under §1202?

- \$0
  > This applies the rule for stock acquired before July 5, 2025, which requires a holding period of more than 5 years. Pat's stock was acquired after July 4, 2025, so the tiered exclusion applies.
- \$200,000
  > This uses the 50% exclusion for stock held at least 3 years. Pat held the stock for more than 4 years, which earns the 75% tier.
- [o] \$300,000
  > Pat held the stock for more than 4 but less than 5 years, so 75% of her \$400,000 gain is excluded.
- \$400,000
  > This excludes the whole gain. A full exclusion requires holding the stock for at least 5 years, and Pat held it for about 4 years and 2 months.

Pat's gain is \$500,000 - \$100,000 = \$400,000. For qualified small business stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4 years, and 100% after 5 years. Pat held the stock from August 2025 to October 2029, more than 4 years but less than 5, so she excludes 75% × \$400,000 = \$300,000. The remaining \$100,000 is a long-term capital gain taxed at a maximum rate of 28%. Her other income does not affect the exclusion.

</MultipleChoice>

### Netting Gains and Losses {/* #netting-gains-and-losses */}

Because long-term gains are taxed at different rates, an individual cannot simply add up all gains and losses. Instead, the gains and losses are sorted into groups and netted in a set order.

**Step 1: Net within each group.**

- **Short-term:** assets held one year or less
- **28% group:** long-term gains and losses on collectibles and qualified small business stock
- **25% group:** unrecaptured §1250 gain
- **0/15/20% group:** all other long-term gains and losses

**Step 2: Net across groups.** A net loss in one group offsets net gains in the others, starting with the group taxed at the highest rate. A **net short-term capital loss** offsets the 28% group first, then the 25% group, and then the 0/15/20% group. A net loss in the 28% group offsets the 25% group and then the 0/15/20% group, and a net loss in the 0/15/20% group offsets the 28% group first.

> **Example:** During the year, an individual has:
>
> - A short-term capital loss of \$50,000 on stock
> - A collectibles gain of \$40,000 on a vintage guitar collection
> - A long-term capital gain of \$25,000 on mutual funds held for 3 years
>
> The \$50,000 short-term loss first offsets the entire \$40,000 collectibles gain, which would otherwise be taxed at up to 28%. The remaining \$10,000 offsets the long-term gain, leaving \$25,000 - \$10,000 = \$15,000. The taxpayer reports a **net long-term capital gain of \$15,000**, taxed at the 0%, 15%, or 20% rate.

:::caution[Common Pitfall]

Do not apply the \$3,000 loss deduction until all netting is finished, and do not offset the 0/15/20% group before the 28% group. A net short-term loss always absorbs the most heavily taxed gains first.

:::

<MultipleChoice>

Priya, an individual, has the following capital gains and losses for the current year:

| Item | Amount |
|---|---:|
| Short-term capital gain on stock | \$8,000 |
| Long-term gain on collectible coins | 20,000 |
| Unrecaptured §1250 gain on a rental building | 15,000 |
| Long-term capital loss on stock held 3 years | (30,000) |

What amounts of her net gain are taxed at maximum rates of 25% and 28%, respectively?

- \$0; \$5,000
  > This applies the \$30,000 loss to the 25% group first. A net loss in the 0/15/20% group offsets the 28% group first, then the 25% group.
- [o] \$5,000; \$0
  > The \$30,000 loss wipes out the \$20,000 collectibles gain, and the remaining \$10,000 reduces the \$15,000 unrecaptured §1250 gain to \$5,000.
- \$13,000; \$0
  > This first uses \$8,000 of the long-term loss against the short-term gain. Losses net within the long-term groups first; the short-term gain is a separate net gain taxed at ordinary rates.
- \$15,000; \$20,000
  > This leaves the long-term loss stuck in its own group. A net loss in one group offsets net gains in the other groups.

Netting within each group gives a net short-term gain of \$8,000, a 28% group gain of \$20,000, a 25% group gain of \$15,000, and a 0/15/20% group loss of \$30,000. A net loss in the 0/15/20% group offsets the 28% group first, eliminating it, and the remaining \$10,000 offsets the 25% group, leaving \$5,000. The \$8,000 net short-term gain is not a loss, so it does not enter the long-term netting; it is taxed at ordinary rates. Priya has \$5,000 taxed at up to 25% and nothing at 28%.

</MultipleChoice>

### The \$3,000 Loss Limit and Carryforwards {/* #the-3000-loss-limit-and-carryforwards */}

If losses exceed gains after netting, an individual may deduct up to **\$3,000** of the net capital loss against ordinary income each year (**\$1,500** if married filing separately). This amount is fixed by statute. Any unused loss carries forward **indefinitely** and keeps its character as short-term or long-term.

> **Example:** Jamie has \$2,000 of short-term capital gain and \$12,000 of long-term capital loss. Her net capital loss is \$10,000, all long-term. She deducts \$3,000 against ordinary income this year and carries forward a \$7,000 long-term capital loss.

<MultipleChoice>

Alex and Morgan file a joint return for the current year. Their other taxable income is \$140,000, and they have the following capital gains and losses:

| Item | Amount |
|---|---:|
| Short-term capital gain | \$4,000 |
| Short-term capital loss | 1,000 |
| Long-term capital gain | 2,000 |
| Long-term capital loss | 15,000 |

What amount of net capital loss may Alex and Morgan deduct against ordinary income for the current year?

- [o] \$3,000
  > Their net capital loss is \$10,000 (a \$3,000 net short-term gain against a \$13,000 net long-term loss), and a joint return may deduct \$3,000 of it.
- \$6,000
  > This doubles the limit for a married couple. The \$3,000 limit applies per return, including a joint return; spouses filing separately get \$1,500 each.
- \$10,000
  > This is the full net capital loss. An individual may deduct only \$3,000 of it against ordinary income; the rest carries forward.
- \$13,000
  > This is the net long-term loss before netting. The \$3,000 net short-term gain must first absorb part of it.

Within each group, the short-term items net to a \$3,000 gain (\$4,000 - \$1,000) and the long-term items to a \$13,000 loss (\$2,000 - \$15,000). Across groups, the short-term gain offsets the long-term loss, leaving a \$10,000 net capital loss. Alex and Morgan deduct \$3,000 against ordinary income and carry forward the other \$7,000 as a long-term capital loss, with no expiration.

</MultipleChoice>

### C Corporations {/* #c-corporations */}

C corporations follow different rules: their capital gains get no preferential rate, their capital losses can offset only capital gains, and an unused net capital loss is carried back 3 years and forward 5 years as a short-term loss. See [C Corporation](../taxation-of-entities/c-corporation.md#capital-gains-and-losses).

---

## Sale of a Principal Residence (§121) {/* #sale-of-a-principal-residence-121 */}

An individual who sells a **principal residence** may exclude up to **\$250,000** of gain (**\$500,000** on a joint return) if the taxpayer **owned** the home and **used** it as a principal residence for at least **2 of the 5 years** before the sale. The two years of ownership and use need not be the same years or consecutive. For the \$500,000 joint exclusion, either spouse may meet the ownership test, but both must meet the use test. The exclusion is available only once every **2 years**.

> **Example:** Alex and Morgan, who file jointly, bought their home 7 years ago for \$350,000 and have lived in it ever since. They sell it for \$900,000, realizing a \$550,000 gain. They exclude **\$500,000** and report a **\$50,000** long-term capital gain.

A taxpayer who fails the 2-year tests because of a **change in place of employment**, **health**, or **unforeseen circumstances** may claim a **partial exclusion**:

$$\text{Partial Exclusion} = \text{Maximum Exclusion} \times \frac{\text{Months of Qualifying Ownership and Use}}{24}$$

The exclusion applies only to gains. A loss on selling a personal residence is not deductible, because the home is personal-use property.

<MultipleChoice>

Taylor, who is single, bought a home for \$300,000 and lived in it as her principal residence for 15 months. Her employer then transferred her to an office 400 miles away, and she sold the home for \$500,000, with no selling costs. She has never excluded gain on the sale of another home. What amount of gain must Taylor recognize on the sale?

- \$0
  > The full \$250,000 exclusion requires 2 years of ownership and use. A move for a new job allows only a partial exclusion, here less than the \$200,000 gain.
- [o] \$43,750
  > The partial exclusion is \$250,000 × 15/24 = \$156,250, so \$200,000 - \$156,250 of the gain is taxed.
- \$75,000
  > This applies the 15/24 fraction to the gain instead of to the \$250,000 maximum exclusion. The fraction scales the exclusion, not the gain.
- \$200,000
  > This allows no exclusion because Taylor failed the 2-year tests. A sale forced by a change in place of employment qualifies for a partial exclusion.

Taylor's realized gain is \$500,000 - \$300,000 = \$200,000. She owned and used the home for only 15 months, so she misses the 2-year tests, but the move for her job qualifies her for a partial exclusion: the \$250,000 maximum for a single filer times 15/24, or \$156,250. She recognizes \$200,000 - \$156,250 = \$43,750, a long-term capital gain because she owned the home for more than a year.

</MultipleChoice>

<MultipleChoice>

Dana, who is single, rented a house and lived in it as her principal residence for 10 months. She then bought the house from her landlord for \$300,000 and lived in it for 14 more months. Wanting a larger home, she sold it for \$500,000 and paid \$20,000 of real estate commissions. She has never excluded gain on the sale of another home. What amount of gain must Dana recognize on the sale?

- \$0
  > This counts the 10 months as a tenant toward the ownership test. Dana used the house for 24 months but owned it for only 14, so she fails the 2-year ownership test.
- \$34,167
  > This allows a partial exclusion of \$250,000 × 14/24. A partial exclusion requires a sale because of a change in place of employment, health, or unforeseen circumstances, and wanting a larger home is none of these.
- [o] \$180,000
  > Dana fails the ownership test and has no qualifying reason for a partial exclusion, so her whole gain of \$480,000 - \$300,000 is recognized.
- \$200,000
  > This ignores the \$20,000 of commissions. Selling expenses reduce the amount realized, and so the gain.

The amount realized is \$500,000 - \$20,000 = \$480,000, and the realized gain is \$480,000 - \$300,000 = \$180,000. Dana meets the use test, because her 24 months as a resident count whether she rented or owned, but she owned the house for only 14 months, so she fails the 2-year ownership test. Moving to a larger home is not a change in place of employment, health, or unforeseen circumstances, so no partial exclusion is available. She recognizes the full \$180,000 as a long-term capital gain.

</MultipleChoice>

---

## Disallowed Losses {/* #disallowed-losses */}

Several losses are disallowed, either permanently or for now. A helpful mnemonic is **WRaP**: **W**ash sales, **R**elated parties, and **P**ersonal-use property.

### Wash Sales {/* #wash-sales */}

A **wash sale** occurs when a taxpayer sells stock or securities at a loss and buys **substantially identical** stock or securities within **30 days before or after** the sale, a 61-day window. The loss is **disallowed**, but it is added to the basis of the replacement shares, so the taxpayer recovers it when those shares are sold. The rule applies only to losses, and only to stock and securities (including options to buy them).

> **Example:** On November 10, Sarah sells 100 shares of Grizzly Inc. stock for \$4,000, a \$3,000 loss on her \$7,000 basis. On November 25, she buys 100 shares of Grizzly Inc. for \$4,500.
>
> - The \$3,000 loss is **disallowed**.
> - Her basis in the new shares is \$4,500 + \$3,000 = **\$7,500**.
> - Her holding period for the new shares includes the time she held the old ones.

<MultipleChoice>

Morgan had the following stock transactions in the current year. Morgan bought the Polar shares he sold on November 10 several years ago.

| Date | Transaction |
|---|---|
| October 25 | Bought 100 shares of Polar Inc. stock |
| November 10 | Sold 100 shares of Polar Inc. stock at a \$3,000 loss |
| November 15 | Sold 50 shares of Grizzly Inc. stock at a \$2,000 gain |
| November 30 | Bought 50 shares of Grizzly Inc. stock |
| December 1 | Sold 200 shares of Panda Industries stock at a \$1,500 loss |
| December 12 | Bought call options to buy 200 shares of Panda Industries stock |

What is Morgan's net recognized gain or loss from the three sales?

- (\$1,000)
  > This allows the Polar loss because Morgan bought the replacement shares before the sale. The 61-day window runs 30 days before and 30 days after the sale, so the October 25 purchase makes it a wash sale.
- \$0
  > This defers the Grizzly gain as well as the losses. The wash sale rule applies only to losses, so a gain is recognized even if identical shares are bought back.
- \$500
  > This allows the Panda loss because Morgan bought options rather than shares. Options to buy substantially identical stock count as replacement securities.
- [o] \$2,000
  > Both losses are disallowed as wash sales, and only the Grizzly gain is recognized.

The Polar loss is disallowed because Morgan bought identical shares 16 days before the sale, inside the 30-day window. The Panda loss is disallowed because he bought options to acquire the same stock 11 days after the sale. The Grizzly sale produced a gain, and the wash sale rule does not apply to gains. Morgan recognizes the \$2,000 gain, and each disallowed loss is added to the basis of the replacement shares or options.

</MultipleChoice>

### Related Party Losses (§267) {/* #related-party-losses-267 */}

A loss on a sale or exchange between **related parties** is disallowed. Related parties include:

- Family members: a spouse, brothers and sisters, ancestors, and lineal descendants (but **not** in-laws, aunts, uncles, nieces, nephews, or cousins)
- An individual and a corporation in which the individual owns, directly or indirectly, more than 50% of the stock
- Other relationships listed in §267(b), such as a trust's grantor and its fiduciary

The buyer takes a cost basis. If the buyer later sells to an unrelated party at a **gain**, the buyer may use the seller's disallowed loss to reduce that gain, but not below zero. The disallowed loss never creates or increases a loss for the buyer.

> **Example:** Marcus sells land to his daughter Priya for \$60,000. His adjusted basis was \$80,000, so he has a \$20,000 loss, which is **disallowed**.
>
> - If Priya later sells the land to an unrelated buyer for \$90,000, her realized gain is \$30,000. She offsets it with Marcus's \$20,000 disallowed loss and reports a **\$10,000 gain**.
> - If she sells for \$65,000 instead, her \$5,000 gain is offset by \$5,000 of the disallowed loss, so she reports **no gain**. The other \$15,000 is lost permanently.

TCP tests related-party transactions in more depth, including constructive ownership and imputed interest. See [Related Party Transactions](../../tcp/property-transactions/related-party-transactions.md).

<MultipleChoice>

During the current year, Marcus sells shares of four different stocks at a loss, each at its fair market value. Which of the following sales produces a deductible loss?

- A sale to his sister
  > A sister is a family member under §267, so the loss is disallowed. The buyer may use it later only to reduce a gain on her own sale.
- A sale to a corporation in which he owns 60% of the stock
  > A corporation in which Marcus owns more than 50% of the stock is a related party, so the loss is disallowed.
- [o] A sale to his wife's brother
  > In-laws are not related parties under §267, so a sale at fair market value to a brother-in-law produces a deductible capital loss.
- A sale on an exchange, with identical shares bought back 20 days later
  > Buying substantially identical shares within 30 days makes this a wash sale. The loss is disallowed and added to the basis of the new shares.

Section 267 disallows losses on sales between related parties: family members (spouse, siblings, ancestors, and lineal descendants) and an individual and a corporation more than 50% owned by that individual, among others. In-laws are not on the list, so the sale to Marcus's brother-in-law produces a deductible loss. The wash sale rule separately disallows the loss on shares bought back within 30 days, deferring it through the basis of the new shares.

</MultipleChoice>

<MultipleChoice>

Marcus sells shares of Kodiak Corp. stock to his son Jordan for \$30,000, their fair market value. Marcus's adjusted basis in the shares was \$45,000. Two years later, Jordan sells the shares to an unrelated buyer for \$38,000. What amount of Marcus's loss is lost permanently?

- \$0
  > This treats the disallowed loss like a wash sale loss, carried in full to the buyer's basis. Under §267 the buyer takes a cost basis and may use the loss only to reduce a later gain.
- [o] \$7,000
  > Jordan's \$8,000 gain absorbs \$8,000 of the \$15,000 disallowed loss, and the other \$7,000 is never deducted by anyone.
- \$8,000
  > This is the part of the disallowed loss that Jordan uses to offset his gain. The part that is lost is what remains after that offset.
- \$15,000
  > This assumes the disallowed loss is lost entirely. When the related buyer later sells at a gain, the seller's disallowed loss reduces that gain.

Marcus realizes a \$15,000 loss (\$30,000 - \$45,000), which §267 disallows because Jordan is his son. Jordan's basis is his \$30,000 cost, so his sale for \$38,000 produces an \$8,000 realized gain. He may offset that gain with \$8,000 of Marcus's disallowed loss and reports no gain. The other \$15,000 - \$8,000 = \$7,000 of the loss is lost permanently.

</MultipleChoice>

### Personal-Use Property {/* #personal-use-property */}

A loss on selling **personal-use property**, such as a personal residence, car, furniture, or jewelry, is not deductible. A **gain** on the same property is taxable as a capital gain. This asymmetry appears often on the exam.

> **Example:** Taylor sells a personal boat for \$5,000 that cost \$12,000. The \$7,000 loss is **nondeductible**. If Taylor had sold the boat for \$15,000 instead, the \$3,000 gain would be a **taxable capital gain**.

<MultipleChoice>

During the current year, Taylor, who is single, sold three assets, each held for more than one year: her personal car at a \$12,000 loss, a personal-use boat at a \$4,000 gain, and stock held as an investment at a \$9,000 loss. She had no other capital gains or losses and no carryovers from earlier years. What amount of capital loss carryforward does Taylor have to next year?

- [o] \$2,000
  > The boat's \$4,000 gain and the stock's \$9,000 loss net to a \$5,000 capital loss. Taylor deducts \$3,000 and carries \$2,000 forward.
- \$5,000
  > This is the full net capital loss. Taylor deducts \$3,000 of it against ordinary income this year, so only \$2,000 carries forward.
- \$6,000
  > This leaves out the boat's gain. A gain on personal-use property is a taxable capital gain, and it offsets the stock loss.
- \$14,000
  > This includes the \$12,000 loss on the personal car. A loss on personal-use property is not deductible and never enters the netting.

The car loss is nondeductible because the car is personal-use property, but the boat gain is a taxable capital gain. Netting the capital items gives \$4,000 - \$9,000 = a \$5,000 net long-term capital loss. Taylor deducts \$3,000 against ordinary income and carries the remaining \$2,000 forward as a long-term capital loss, with no expiration.

</MultipleChoice>
