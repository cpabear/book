---
uid: tcp-gains-and-losses-on-asset-disposition
---

# Gains and Losses on Asset Disposition

## Introduction {/* #introduction */}

Selling a business asset raises two questions: how much gain or loss, and what kind. The amount is the familiar amount realized minus adjusted basis, as in REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter. The character is where TCP goes beyond REG. Gain on depreciable property can be partly ordinary income (depreciation recapture), partly gain taxed at a maximum 25% rate, and partly long-term capital gain, while losses on the same kind of property can be fully ordinary.

This chapter builds the character analysis in the order you apply it: Section 1231, recapture under Sections 1245 and 1250, unrecaptured Section 1250 gain, and then the netting and lookback steps that finish the job. It then covers small business stock under Sections 1244 and 1202 and installment sales, and it closes with a pointer to the review exercise that applies these rules to a client's schedule of asset dispositions.

---

## Three Kinds of Property {/* #three-kinds-of-property */}

Every asset falls into one of three groups, and the group sets the starting point for character:

| Group | Examples | Character of Gain or Loss |
|---|---|---|
| **Capital assets** | Investment stocks and bonds, investment land, personal-use property | Capital; long-term if held more than 1 year |
| **Section 1231 property** | Depreciable property and land used in a trade or business and held more than 1 year | Net gain is long-term capital gain; net loss is ordinary (after recapture) |
| **Ordinary assets** | Inventory, accounts receivable, business property held 1 year or less | Ordinary |

**Digital assets**, such as cryptocurrency, stablecoins, and NFTs, are property, not currency. Held for investment, they are capital assets. Basis is the cost in dollars plus fees, a holding period of more than one year gives long-term treatment, and trading one digital asset for another or using one to buy goods is a taxable disposition. An NFT that represents a collectible, such as artwork, can be taxed at the 28% collectibles rate. Brokers report sales on Form 1099-DA starting with 2025 sales, and since January 1, 2025, basis must be tracked separately for each wallet or account.

<MultipleChoice>

In March 2025, Morgan bought 1 bitcoin as an investment for \$60,000 and paid a \$600 transaction fee. In August 2027, when the bitcoin is worth \$95,000, Morgan transfers half of it to a dealer in exchange for a used car worth \$47,500, which Morgan will drive for personal purposes. What amount of gain does Morgan recognize on the transfer?

- \$0
  > This treats bitcoin as currency, so that buying a car with it is a purchase rather than a sale. Digital assets are property, and using one to buy goods is a taxable disposition.
- [o] \$17,200
  > Morgan receives a car worth \$47,500 for half of the bitcoin, whose basis is half of the \$60,600 cost including the fee, or \$30,300.
- \$17,500
  > This leaves the \$600 transaction fee out of basis. Basis is the cost in dollars plus fees.
- \$34,400
  > This is the gain on the whole bitcoin (\$95,000 - \$60,600). Morgan disposed of only half, so only half of the basis and half of the value count.

Using a digital asset to pay for goods is a sale of the asset for the fair market value of what is received. Morgan's basis in the whole bitcoin is \$60,000 + \$600 = \$60,600, so the half given up has a basis of \$30,300, and the gain is \$47,500 - \$30,300 = \$17,200. Morgan held the bitcoin more than one year, so the gain is a long-term capital gain. The half Morgan keeps has a \$30,300 basis and the same March 2025 holding period.

</MultipleChoice>

---

## Section 1231: Trade or Business Property {/* #section-1231-trade-or-business-property */}

### What Qualifies {/* #what-qualifies */}

**Section 1231 property** is depreciable property and real property used in a trade or business and held for **more than one year**. It also includes involuntary conversions of business property and of capital assets held in connection with a business.

| Qualifies as §1231 Property | Does Not Qualify |
|---|---|
| Machinery and equipment used in business (held > 1 year) | Inventory or property held for sale to customers |
| Buildings and land used in business (held > 1 year) | Personal-use property (home, personal car) |
| Timber, coal, and iron ore (under the applicable rules) | Securities and investment assets (capital assets) |
| Unharvested crops sold with the land | Business property held 1 year or less (ordinary) |
| Livestock held for draft, breeding, dairy, or sporting purposes (with required holding periods) | Copyrights and artistic works held by their creator |

<MultipleChoice>

Avery, a sole proprietor, had the following sales in 2027, all to unrelated buyers:

| Property sold | Holding period | Gain (loss) |
|---|---|---:|
| Land used as a parking lot for the business | 6 years | \$40,000 |
| Machine used in the business | 8 months | (5,000) |
| Land held as an investment | 3 years | 25,000 |
| Delivery truck used in the business | 3 years | (12,000) |

What is Avery's net §1231 gain for 2027?

- [o] \$28,000
  > Only the parking lot and the delivery truck are §1231 property: business property held more than one year. Their \$40,000 gain and \$12,000 loss net to \$28,000.
- \$40,000
  > This leaves out the truck's loss, treating it as ordinary because the truck is depreciable. Recapture applies only to gains; a loss on business equipment held more than one year is a §1231 loss.
- \$48,000
  > This nets all four sales. The machine was held only 8 months, so its loss is ordinary, and the investment land is a capital asset.
- \$53,000
  > This adds the investment land's gain. Land held for investment is a capital asset, so its gain is a long-term capital gain outside §1231.

Section 1231 property is depreciable property and real property used in a trade or business and held more than one year. The parking lot and the truck qualify, so the net §1231 gain is \$40,000 - \$12,000 = \$28,000. The machine's \$5,000 loss is an ordinary loss, because business property held one year or less is an ordinary asset, and the investment land's \$25,000 gain is a long-term capital gain.

</MultipleChoice>

### The §1231 Netting Process {/* #the-1231-netting-process */}

Section 1231 property is technically excluded from the definition of a capital asset, but it gets the better of both treatments. At year end, all §1231 gains and losses (after recapture) are netted:

- A **net §1231 gain** is treated as **long-term capital gain**, taxed at preferential rates.
- A **net §1231 loss** is an **ordinary loss**, fully deductible with no \$3,000 capital loss limit.

Casualty and theft gains and losses on business property held more than a year are netted among themselves first. If the casualty losses exceed the casualty gains, they are ordinary and stay out of §1231; otherwise they join the main netting.

> **Example:** Avery, a sole proprietor, sells two business assets held more than one year: land used as a parking lot, at a \$200,000 gain, and a delivery truck for \$8,000, less than its \$25,000 adjusted basis, at a \$17,000 loss. (A sale at a loss has no depreciation recapture.) Avery's net §1231 gain is \$200,000 - \$17,000 = \$183,000, treated as long-term capital gain unless the lookback rule applies.

<MultipleChoice>

Dana, a sole proprietor, had the following results in 2027 on business property held more than one year. The shed was depreciated straight-line, so its gain includes no recapture, and Dana will not replace the destroyed property.

| Event | Gain (loss) |
|---|---:|
| Sale of land used as a storage yard | \$60,000 |
| Sale of equipment for less than its adjusted basis | (8,000) |
| Casualty gain: insurance above the adjusted basis of a storage shed destroyed by fire | 10,000 |
| Casualty loss: uninsured delivery truck destroyed in a flood | (25,000) |

Dana had no §1231 losses in the prior five years. What is Dana's net §1231 gain for 2027?

- \$27,000
  > This puts the casualty loss into the main netting and leaves out the casualty gain. The casualty items are netted with each other first, and their net result decides where both go.
- \$37,000
  > This puts both casualty items into the main netting. Because the casualty loss exceeds the casualty gain, both stay out of §1231 and are ordinary.
- [o] \$52,000
  > The casualty items net to a \$15,000 loss, which is ordinary and stays out of §1231. The land gain and the equipment loss net to \$52,000.
- \$62,000
  > This keeps the casualty gain in §1231 and drops the casualty loss. The two are netted together first, and their net loss is ordinary.

Casualty and theft gains and losses on business property held more than one year are netted first. Here the \$25,000 loss exceeds the \$10,000 gain, so both are ordinary, a \$15,000 net ordinary loss. The rest of the netting is the land's \$60,000 gain less the equipment's \$8,000 loss, a \$52,000 net §1231 gain, all long-term capital gain because Dana has no §1231 losses in the lookback period. Had the casualty gain exceeded the casualty loss, the net casualty gain would have joined the main netting.

</MultipleChoice>

<MultipleChoice>

Morgan, a sole proprietor, sells three business assets to unrelated buyers in 2027, all held more than one year:

| Asset | Depreciation taken | Gain (loss) |
|---|---:|---:|
| Land used as a parking lot | \$0 | \$7,000 |
| Delivery truck | 30,000 | 12,000 |
| Equipment | 65,000 | (50,000) |

Morgan also earns \$80,000 of wages from a part-time job and had no §1231 losses in the prior five years. What amount of net §1231 loss can Morgan deduct as an ordinary loss for 2027?

- \$3,000
  > This treats the net §1231 loss as a capital loss, deductible against ordinary income only up to \$3,000 a year. A net §1231 loss is ordinary and fully deductible.
- \$31,000
  > This puts the truck's gain into the §1231 netting. The truck's gain is less than its depreciation, so all of it is §1245 ordinary income, and none of it is §1231 gain.
- [o] \$43,000
  > After recapture, the land's \$7,000 gain and the equipment's \$50,000 loss net to a \$43,000 §1231 loss, which is ordinary.
- \$50,000
  > This deducts the equipment loss without netting the land gain against it. All §1231 gains and losses for the year are netted first.

Recapture comes first. The truck's \$12,000 gain is less than its \$30,000 of depreciation, so all of it is §1245 ordinary income. The equipment was sold at a loss, which has no recapture. The §1231 netting is then the land's \$7,000 gain less the equipment's \$50,000 loss, a \$43,000 net §1231 loss. A net §1231 loss is ordinary, so Morgan deducts all of it against the wages and other income, with no \$3,000 limit. The lookback rule applies only to net gains, but this loss will make up to \$43,000 of Morgan's net §1231 gains in the next 5 years ordinary income.

</MultipleChoice>

### The §1231 Lookback Rule {/* #the-1231-lookback-rule */}

Without a limit, a taxpayer could sell loss assets in one year for ordinary losses and gain assets the next year for capital gains. The **lookback rule** closes that gap. A current net §1231 gain is **ordinary income** to the extent of **nonrecaptured net §1231 losses** from the **prior 5 years**, meaning losses deducted as ordinary in those years that have not already been recaptured.

> **Example:** Bear Co. reported these §1231 results:
>
> | Year | Net §1231 Result | Treatment |
> |---|---|---|
> | Year 1 | (\$30,000) | Ordinary loss |
> | Year 2 | (\$10,000) | Ordinary loss |
> | Year 3 | \$0 | None |
> | Year 4 | \$15,000 | Ordinary income (lookback recapture of \$15,000) |
> | Year 5 | \$0 | None |
> | Year 6 (current) | \$50,000 | See below |
>
> Nonrecaptured losses from Years 1 through 5: \$30,000 + \$10,000 - \$15,000 = **\$25,000**. Of the \$50,000 net §1231 gain in Year 6, **\$25,000** is ordinary income and **\$25,000** is long-term capital gain.

:::caution

The lookback rule is easy to overlook. Before you call a net §1231 gain capital, always check for nonrecaptured §1231 losses in the prior 5 years.

:::

<MultipleChoice>

Polar Inc. had no §1231 transactions before 2022. Its net §1231 results since then are:

| Year | Net §1231 gain (loss) |
|---|---:|
| 2022 | (\$30,000) |
| 2023 | 0 |
| 2024 | 12,000 |
| 2025 | (7,000) |
| 2026 | 0 |

In 2027, Polar has a net §1231 gain of \$45,000. What amount of the 2027 gain is ordinary income?

- \$0
  > This treats the whole net §1231 gain as long-term capital gain. The lookback rule makes it ordinary to the extent of nonrecaptured §1231 losses from the prior 5 years.
- \$7,000
  > This looks back only to the most recent loss. The lookback covers all 5 prior years, 2022 through 2026.
- [o] \$25,000
  > The nonrecaptured losses are the \$30,000 and \$7,000 losses less the \$12,000 already recaptured in 2024. That much of the 2027 gain is ordinary, and the other \$20,000 is long-term capital gain.
- \$37,000
  > This counts both losses but forgets that the 2024 gain already recaptured \$12,000 of the 2022 loss.

The lookback period for 2027 is 2022 through 2026. Polar deducted \$37,000 of net §1231 losses as ordinary in those years, and \$12,000 of them was recaptured when the 2024 gain was treated as ordinary income. The remaining \$25,000 makes \$25,000 of the 2027 gain ordinary income, and the other \$20,000 is long-term capital gain. After 2027, no nonrecaptured losses remain.

</MultipleChoice>

---

## Section 1245 Depreciation Recapture {/* #section-1245-depreciation-recapture */}

### The Rule {/* #the-rule */}

Depreciation reduces ordinary income while the asset is used. If the asset is then sold at a gain, that gain exists largely because of the depreciation. **Section 1245** prevents the taxpayer from converting ordinary deductions into capital gain: gain is ordinary income to the extent of **all** depreciation and amortization taken.

Section 1245 property includes:

- **Tangible personal property** used in a business: machinery, equipment, vehicles, furniture, and computers
- **Amortizable §197 intangibles**, such as patents, customer lists, and purchased goodwill
- **Single-purpose agricultural and horticultural structures**
- **Qualified production property**: the part of a new factory building expensed under OBBBA's 100% election for production property is treated as §1245 property, so the expensed amount is recaptured as ordinary income

$$
\text{\S 1245 Ordinary Income} = \min(\text{Gain Realized},\ \text{Total Depreciation Taken})
$$

Any gain **above** total depreciation is §1231 gain and joins the §1231 netting.

> **Example:** Polar Inc. bought equipment for \$120,000 and claimed \$45,000 of depreciation, leaving an adjusted basis of \$75,000.
>
> | Sale Price | Gain | §1245 Ordinary Income | §1231 Gain |
> |---|---|---|---|
> | \$100,000 | \$25,000 | \$25,000 (all of it, because gain is less than depreciation) | \$0 |
> | \$140,000 | \$65,000 | \$45,000 (limited to depreciation) | \$20,000 |

Recapture applies to **all** depreciation, whatever the method, and that includes **bonus depreciation** and **§179 expensing**. With 100% bonus depreciation now permanent for property acquired after January 19, 2025, this matters often. If Polar Inc. expenses an \$80,000 machine in full and later sells it for \$50,000, the entire \$50,000 gain is ordinary income.

<MultipleChoice>

In 2024, Panda Industries bought a machine for \$150,000 and placed it in service. Its tax depreciation through the date of sale totals \$125,000: a \$50,000 §179 deduction, \$60,000 of bonus depreciation, and \$15,000 of regular MACRS depreciation. Because the market price of the machine has risen, Panda sells it in 2027 for \$165,000. What amount of the gain is §1231 gain?

- [o] \$15,000
  > The \$140,000 gain is ordinary income up to all \$125,000 of depreciation, §179 and bonus included. Only the \$15,000 above the machine's original cost is §1231 gain.
- \$65,000
  > This leaves the \$50,000 §179 deduction out of recapture. For §1245, a §179 deduction is treated as depreciation.
- \$125,000
  > This recaptures only the regular MACRS depreciation. Section 1245 recaptures all depreciation and amortization, including §179 and bonus depreciation.
- \$140,000
  > This treats the whole gain as §1231 gain. Gain on §1245 property is ordinary income to the extent of the depreciation taken.

The machine's adjusted basis is \$150,000 - \$125,000 = \$25,000, so the gain is \$165,000 - \$25,000 = \$140,000. Section 1245 makes the gain ordinary income up to the total depreciation, \$125,000, whatever the method. The remaining \$15,000, the excess of the sale price over original cost, is §1231 gain that joins the year's §1231 netting.

</MultipleChoice>

<MultipleChoice>

In 2022, Bear Co. bought the assets of a competing business, and \$150,000 of the price was allocated to its customer list. Bear has claimed \$50,000 of §197 amortization on the list. In 2027, Bear sells the customer list to an unrelated buyer for \$170,000. What amount of the gain on the customer list is §1231 gain?

- \$0
  > This treats the whole gain as ordinary income. Recapture is limited to the \$50,000 of amortization taken, and the gain above it is §1231 gain.
- [o] \$20,000
  > The \$70,000 gain is ordinary income up to the \$50,000 of amortization, and the other \$20,000 is §1231 gain.
- \$50,000
  > This is the §1245 recapture, the part of the gain that equals the amortization taken. It is ordinary income, not §1231 gain.
- \$70,000
  > This leaves amortization out of recapture. Amortizable §197 intangibles are §1245 property, so their amortization is recaptured like depreciation.

The customer list's adjusted basis is \$150,000 - \$50,000 = \$100,000, so the gain is \$170,000 - \$100,000 = \$70,000. A customer list acquired with a business is a §197 intangible, which is §1245 property, so the gain is ordinary income up to the \$50,000 of amortization taken. The remaining \$20,000, the excess of the price over the list's original cost, is §1231 gain.

</MultipleChoice>

### Sale at a Loss {/* #sale-at-a-loss */}

Recapture can never create or increase a loss. If §1245 property is sold at a loss, there is nothing to recapture, and the loss is a §1231 loss.

> **Example:** Jordan sells office furniture that cost \$30,000, with \$22,000 of accumulated depreciation (adjusted basis \$8,000), for \$5,000. The \$3,000 loss is a §1231 loss, and there is no recapture.

<MultipleChoice>

In 2027, Grizzly Inc. sells two machines it has used in its business for more than one year, both to unrelated buyers:

| | Machine A | Machine B |
|---|---:|---:|
| Cost | \$100,000 | \$80,000 |
| Depreciation taken | 70,000 | 30,000 |
| Sale price | 50,000 | 35,000 |

Grizzly has no other §1231 transactions in 2027 and none in the prior five years. What amount of §1245 recapture should Grizzly report for 2027?

- \$5,000
  > This nets the two machines first. Recapture is computed asset by asset, so Machine B's loss cannot reduce Machine A's recapture.
- [o] \$20,000
  > Machine A's \$20,000 gain is less than its \$70,000 of depreciation, so all of it is recapture. Machine B was sold at a loss, which has no recapture.
- \$70,000
  > This recaptures all of Machine A's depreciation. Recapture is limited to the gain on the asset, here \$20,000.
- \$100,000
  > This recaptures the depreciation on both machines. Recapture is limited to each asset's gain, and Machine B has none.

Machine A's adjusted basis is \$100,000 - \$70,000 = \$30,000, so its gain is \$20,000, all §1245 recapture because it is less than the depreciation taken. Machine B's adjusted basis is \$80,000 - \$30,000 = \$50,000, so its sale for \$35,000 produces a \$15,000 loss. Recapture can never create or increase a loss, so that loss is a §1231 loss, and with no other §1231 transactions it is a net §1231 loss, which is ordinary. Grizzly reports \$20,000 of ordinary income and a \$15,000 ordinary loss.

</MultipleChoice>

---

## Section 1250 Depreciation Recapture (Real Property) {/* #section-1250-depreciation-recapture-real-property */}

### The Rule {/* #the-rule-1 */}

**Section 1250** applies to depreciable real property: buildings and their structural components. It is gentler than §1245. It recaptures as ordinary income only **excess depreciation**, the amount by which accelerated depreciation exceeded what straight-line depreciation would have been.

$$
\text{\S 1250 Ordinary Income} = \min(\text{Gain Realized},\ \text{Excess Depreciation})
$$

$$
\text{Excess Depreciation} = \text{Depreciation Taken} - \text{Straight-Line Depreciation}
$$

Buildings placed in service after 1986 must be depreciated straight-line: residential rental property over 27.5 years and nonresidential real property over 39 years (31.5 years before May 13, 1993). With no accelerated depreciation, excess depreciation is zero, so **§1250 recapture is usually zero for buildings placed in service after 1986**. You will see it mainly for older buildings that used accelerated methods.

> **Example:** Morgan bought an apartment building in 1985 for \$500,000 (excluding land) and used accelerated depreciation, claiming \$320,000. Straight-line depreciation would have been \$280,000. Ten years after buying it, Morgan sells the building for \$400,000.
>
> - Adjusted basis = \$500,000 - \$320,000 = **\$180,000**
> - Gain = \$400,000 - \$180,000 = **\$220,000**
> - Excess depreciation = \$320,000 - \$280,000 = **\$40,000**, which is §1250 ordinary income
> - The remaining **\$180,000** is §1231 gain, all of it unrecaptured §1250 gain (explained below), because it is less than the \$280,000 of straight-line depreciation

<MultipleChoice>

Jordan, a sole proprietor, placed a warehouse in service in 2015 at a cost of \$500,000, excluding land, and has claimed \$150,000 of straight-line depreciation on it. In 2027, Jordan sells the warehouse to an unrelated buyer for \$540,000, excluding land. Jordan has no other §1231 transactions in 2027. What amount of the gain is §1231 gain, and what amount is §1250 ordinary income, respectively?

- \$40,000; \$0
  > This counts only the gain above original cost as §1231 gain. The \$150,000 that reflects depreciation is unrecaptured §1250 gain, which is still §1231 gain.
- \$40,000; \$150,000
  > This recaptures all of the depreciation, as §1245 would. Section 1250 recaptures only depreciation in excess of straight-line, and Jordan used straight-line.
- \$160,000; \$30,000
  > This applies §291, which makes 20% of the depreciation-related gain ordinary only for C corporations. Jordan is an individual.
- [o] \$190,000; \$0
  > Straight-line depreciation leaves no excess depreciation to recapture, so the whole \$190,000 gain is §1231 gain.

The warehouse's adjusted basis is \$500,000 - \$150,000 = \$350,000, so the gain is \$540,000 - \$350,000 = \$190,000. Section 1250 recaptures only excess depreciation, the amount above straight-line, and a building placed in service after 1986 must be depreciated straight-line, so there is none. The whole \$190,000 is §1231 gain. Of it, \$150,000, the depreciation taken, is unrecaptured §1250 gain, taxed at up to 25% if the netting produces a net gain.

</MultipleChoice>

### Bonus Depreciation and §179 on Real Property {/* #bonus-depreciation-and-179-on-real-property */}

Recapture on real property is not only a pre-1987 issue. **Qualified improvement property (QIP)**, the 15-year interior improvements to a nonresidential building, is §1250 property that is eligible for bonus depreciation. The regulations treat bonus depreciation as **not** straight-line, so when the building is sold, the depreciation claimed on the QIP in excess of straight-line is §1250 ordinary income. Real property improvements expensed under **§179**, such as a new roof or HVAC system on a nonresidential building, go further: they are §1245 property to the extent of the §179 deduction, so that amount is recaptured in full.

> **Example:** Avery adds \$100,000 of QIP to an office building and claims 100% bonus depreciation. Avery later sells the building, and \$100,000 of the gain is attributable to the improvements, whose basis is now zero. Straight-line depreciation on them through the date of sale would have been \$20,000. Of the \$100,000 gain, **\$80,000** (\$100,000 - \$20,000) is §1250 ordinary income, and **\$20,000** is unrecaptured §1250 gain.

<MultipleChoice>

Riley, a sole proprietor, placed an office building in service in 2012 at a cost of \$600,000, excluding land, and has claimed \$230,000 of straight-line depreciation on it. In 2025, she added \$90,000 of qualified improvement property and claimed 100% bonus depreciation on it. Straight-line depreciation on the improvements through the date of sale would have been \$12,000. In 2027, Riley sells the building, with the improvements, to an unrelated buyer for \$700,000, excluding land. What amount of the gain is ordinary income under §1250?

- \$0
  > This applies the rule that a building depreciated straight-line has no §1250 recapture. The bonus depreciation on the improvements is not straight-line, so its excess is recaptured.
- \$12,000
  > This is the straight-line depreciation on the improvements, the part that is not excess depreciation. It is unrecaptured §1250 gain, taxed at up to 25%.
- [o] \$78,000
  > The \$90,000 of bonus depreciation exceeds the \$12,000 of straight-line depreciation by \$78,000, and the \$330,000 gain covers it.
- \$90,000
  > This recaptures all of the bonus depreciation, as §1245 would. Section 1250 recaptures only the excess over straight-line.

The adjusted basis is \$600,000 - \$230,000 = \$370,000 for the building and \$0 for the improvements, so the gain is \$700,000 - \$370,000 = \$330,000. The building's straight-line depreciation produces no §1250 recapture. The improvements are §1250 property, and the regulations treat bonus depreciation as not straight-line, so the excess depreciation, \$90,000 - \$12,000 = \$78,000, is ordinary income. Of the remaining \$252,000 of §1231 gain, \$242,000 (the rest of the \$320,000 of depreciation) is unrecaptured §1250 gain, and \$10,000 is taxed at 0%, 15%, or 20%.

</MultipleChoice>

<MultipleChoice>

Casey, a sole proprietor, placed a retail building in service in 2016 at a cost of \$500,000, excluding land, and has claimed \$140,000 of straight-line depreciation on it. In 2025, Casey replaced the building's roof at a cost of \$120,000 and deducted the full cost under §179. Straight-line depreciation on the roof through the date of sale would have been \$6,000. In 2027, Casey sells the building, with its new roof, to an unrelated buyer for \$620,000, excluding land, and \$120,000 of the gain is attributable to the roof. What amount of the gain is ordinary income?

- \$114,000
  > This recaptures only the §179 deduction in excess of straight-line, the §1250 rule for bonus depreciation on QIP. Real property expensed under §179 is §1245 property to the extent of the deduction, so all of it is recaptured.
- [o] \$120,000
  > The roof is §1245 property to the extent of the \$120,000 §179 deduction, so the gain attributable to it is all ordinary income. The building's straight-line depreciation produces no recapture.
- \$148,000
  > This adds 20% of the building's \$140,000 of straight-line depreciation under §291. That rule applies only to C corporations, and Casey is an individual.
- \$260,000
  > This recaptures the building's straight-line depreciation too, as if the whole building were §1245 property. Only the roof's §179 deduction is recaptured in full.

The building's adjusted basis is \$500,000 - \$140,000 = \$360,000, and the roof's is \$0, so the gain is \$620,000 - \$360,000 = \$260,000. A roof expensed under §179 is §1245 property to the extent of the deduction, so the \$120,000 of gain attributable to it is ordinary income. The rest of the gain, \$140,000, comes from the building, which was depreciated straight-line, so it has no §1250 recapture. That \$140,000 is §1231 gain, all of it unrecaptured §1250 gain because it does not exceed the building's depreciation.

</MultipleChoice>

### Corporations: The §291 Add-On {/* #corporations-the-291-add-on */}

C corporations get no capital gain rate preference, so the 25% rate discussed next does not apply to them. Instead, **§291** makes a corporation treat **20%** of the depreciation-related gain on real property as ordinary income: 20% of the lesser of the gain or the straight-line depreciation (more precisely, of the excess of what §1245 would have recaptured over the §1250 recapture). The rest is §1231 gain.

<MultipleChoice>

Grizzly Inc., a C corporation, placed a warehouse in service in 2012 at a cost of \$600,000 for the building, excluding land, and has claimed \$200,000 of straight-line depreciation on it. In 2027, Grizzly sells the building to an unrelated buyer for \$700,000. What amount of the gain on the building is §1231 gain?

- \$100,000
  > This recaptures all \$200,000 of depreciation, as if the building were §1245 property. A straight-line building is §1250 property, and §291 makes only 20% of the depreciation ordinary.
- \$240,000
  > This applies the 20% to the whole \$300,000 gain. Section 291 takes 20% of the lesser of the gain or the depreciation, here \$200,000.
- [o] \$260,000
  > Section 291 makes 20% of the \$200,000 of depreciation (\$40,000) ordinary income, and the rest of the \$300,000 gain is §1231 gain.
- \$300,000
  > This treats the whole gain as §1231 gain, which is right for an individual's straight-line building but not for a C corporation, which must apply §291.

The building's adjusted basis is \$600,000 - \$200,000 = \$400,000, so the gain is \$300,000. There is no §1250 recapture, because the depreciation was straight-line. Section 291 makes a corporation treat as ordinary income 20% of the excess of what §1245 would have recaptured (the lesser of the \$300,000 gain or the \$200,000 of depreciation) over the §1250 recapture (\$0): 20% × \$200,000 = \$40,000. The other \$260,000 is §1231 gain.

</MultipleChoice>

<MultipleChoice>

Bear Co., a C corporation, placed a warehouse in service in 2012. It paid \$1,000,000 for the building and \$200,000 for the land, and it has claimed \$400,000 of straight-line depreciation on the building. In 2027, Bear sells the property to an unrelated buyer for \$900,000, of which \$660,000 is for the building and \$240,000 is for the land. What amount of Bear's gain is ordinary income under §291?

- [o] \$12,000
  > Section 291 makes ordinary 20% of the lesser of the building's \$60,000 gain or its \$400,000 of depreciation.
- \$20,000
  > This applies the 20% to the land's \$40,000 gain as well. Land is not depreciable, so §291 reaches only the gain on the building.
- \$60,000
  > This recaptures the building's whole gain, as §1245 would. A straight-line building is §1250 property, and §291 makes only 20% of the depreciation-related gain ordinary.
- \$80,000
  > This takes 20% of all \$400,000 of depreciation. The base is the lesser of the gain or the depreciation, and the gain is only \$60,000.

The building's adjusted basis is \$1,000,000 - \$400,000 = \$600,000, so its gain is \$660,000 - \$600,000 = \$60,000. Straight-line depreciation leaves no §1250 recapture, so §291 makes 20% of the lesser of the \$60,000 gain or the \$400,000 of depreciation ordinary: 20% × \$60,000 = \$12,000. The building's other \$48,000 and the land's \$40,000 gain (\$240,000 - \$200,000) are §1231 gain.

</MultipleChoice>

---

## Unrecaptured Section 1250 Gain {/* #unrecaptured-section-1250-gain */}

### The Rule {/* #the-rule-2 */}

After any §1250 recapture, the rest of the gain on a building is §1231 gain. For individuals, and for partners and S corporation shareholders who receive their share of it, the part of that gain attributable to depreciation is **unrecaptured §1250 gain**, taxed at a **maximum rate of 25%** rather than 0%, 15%, or 20%.

$$
\text{Unrecaptured \S 1250 Gain} = \min(\text{Gain},\ \text{Total Depreciation}) - \text{\S 1250 Ordinary Income}
$$

For a post-1986 building, §1250 recapture is zero, so unrecaptured §1250 gain is simply the lesser of the gain or the depreciation taken.

Unrecaptured §1250 gain is **still §1231 gain**. It enters the §1231 netting with everything else, and the 25% rate matters only if the netting produces a net gain. When it does, the 25% portion cannot exceed the net §1231 gain, and any lookback recapture comes out of the 25% portion first.

| Layer of Gain on a Building | Character | Maximum Rate |
|---|---|---|
| **1. §1250 recapture** (excess depreciation) | Ordinary income | Ordinary rates |
| **2. Unrecaptured §1250 gain** (rest of the depreciation) | §1231 gain; long-term capital gain if the netting produces a net gain | 25% |
| **3. Remaining gain** (appreciation above original cost) | §1231 gain; long-term capital gain if the netting produces a net gain | 0%, 15%, or 20% |

> **Example:** Riley bought a commercial building in 2005 for \$800,000 (excluding land) and claimed \$250,000 of straight-line depreciation. Riley sells it for \$900,000.
>
> - Adjusted basis = \$800,000 - \$250,000 = **\$550,000**
> - Gain = \$900,000 - \$550,000 = **\$350,000**
> - §1250 recapture = **\$0** (straight-line)
> - Unrecaptured §1250 gain = min(\$350,000, \$250,000) = **\$250,000**, at a maximum 25%
> - Remaining gain = **\$100,000**, at 0%, 15%, or 20%
>
> All \$350,000 is §1231 gain. If Riley has no other §1231 transactions and no prior §1231 losses, \$250,000 is taxed at up to 25% and \$100,000 at the regular capital gain rates. If Grizzly Inc., a C corporation, had sold the same building, §291 would make 20% × \$250,000 = \$50,000 ordinary income, and the other \$300,000 would be §1231 gain.

:::tip[Exam Tip]

For post-1986 buildings, §1250 recapture is almost always zero, so the real issue is **unrecaptured §1250 gain**: the depreciation taken, capped at the gain, taxed at up to 25% for individuals. For corporations, think §291 instead.

:::

<MultipleChoice>

Quinn, who is single, sells two business properties to unrelated buyers in 2027, both held more than one year. An office building placed in service in 2009, with \$200,000 of straight-line depreciation, is sold at a gain of \$250,000. Land used as a parking lot is sold at a loss of \$90,000. Quinn had no other §1231 transactions in 2027 and none in the prior five years. What amount of Quinn's 2027 gain is taxed at a maximum rate of 25%?

- \$0
  > This confuses §1250 recapture, which is zero for straight-line depreciation, with unrecaptured §1250 gain, the part of the §1231 gain that reflects depreciation.
- \$50,000
  > This is the building's gain above the depreciation, the layer taxed at 0%, 15%, or 20%. The 25% layer is the part of the gain that reflects depreciation.
- \$110,000
  > This subtracts the whole land loss from the depreciation layer. The 25% portion is the lesser of the unrecaptured §1250 gain or the net §1231 gain, so the loss reduces it only to the extent the net gain falls below \$200,000.
- [o] \$160,000
  > The building's unrecaptured §1250 gain is \$200,000, but the 25% portion cannot exceed the \$160,000 net §1231 gain.

The building has no §1250 recapture, so its whole \$250,000 gain is §1231 gain, of which \$200,000, the lesser of the gain or the depreciation, is unrecaptured §1250 gain. Netting with the \$90,000 land loss leaves a \$160,000 net §1231 gain, all long-term capital gain because there is no lookback recapture. The 25% portion is limited to the net §1231 gain, so all \$160,000 is taxed at up to 25%, and nothing is left for the 0%, 15%, and 20% rates.

</MultipleChoice>

---

## Putting It Together: The Order of Operations {/* #putting-it-together-the-order-of-operations */}

When a taxpayer sells business property during the year, characterize the results in this order:

1. **Compute the gain or loss** on each asset.
2. **Apply recapture** to each asset sold at a gain: §1245 (all depreciation), §1250 (excess depreciation), and, for corporations, §291. Recapture is ordinary income. If the buyer is a related controlled entity, §1239 makes the entire gain on depreciable property ordinary (see [Related Party Transactions](/tcp/property-transactions/related-party-transactions)).
3. **Treat the rest as §1231 gain or loss** for business property held more than one year. For buildings sold by noncorporate taxpayers, note how much of the §1231 gain is unrecaptured §1250 gain.
4. **Net all §1231 gains and losses.** A net loss is ordinary, and you are done.
5. **Apply the lookback rule** to a net gain: it is ordinary income to the extent of nonrecaptured net §1231 losses from the prior 5 years.
6. **Tax the rest as long-term capital gain.** The 25% portion is the unrecaptured §1250 gain, limited to the net §1231 gain and reduced first by any lookback recapture. The balance is taxed at 0%, 15%, or 20%.

> **Example:** Dana, a sole proprietor, sells three business assets this year, all held more than one year. Dana has \$20,000 of nonrecaptured net §1231 losses from two years ago.
>
> | Asset | Type | Cost | Depreciation | Adjusted Basis | Sale Price | Gain (Loss) |
> |---|---|---|---|---|---|---|
> | Equipment | §1245 | \$200,000 | \$80,000 | \$120,000 | \$185,000 | \$65,000 |
> | Building | §1250, post-1986 | \$500,000 | \$150,000 | \$350,000 | \$575,000 | \$225,000 |
> | Land | §1231 | \$100,000 | \$0 | \$100,000 | \$70,000 | (\$30,000) |
>
> **Step 1, recapture.** The equipment's \$65,000 gain is less than its \$80,000 of depreciation, so all \$65,000 is §1245 ordinary income. The building used straight-line depreciation, so it has no §1250 recapture.
>
> **Step 2, §1231 gains and losses.** The building's entire \$225,000 gain is §1231 gain, of which \$150,000 (the depreciation taken) is unrecaptured §1250 gain. The land produces a \$30,000 §1231 loss.
>
> **Step 3, netting.** \$225,000 - \$30,000 = \$195,000 net §1231 gain.
>
> **Step 4, lookback.** \$20,000 of the net gain is ordinary income. The remaining \$175,000 is long-term capital gain.
>
> **Step 5, rate layers.** The 25% portion is \$150,000 (less than the \$195,000 net gain) minus the \$20,000 lookback, or \$130,000. The other \$45,000 is taxed at 0%, 15%, or 20%.
>
> | Component | Amount | Character |
> |---|---|---|
> | §1245 recapture | \$65,000 | Ordinary income |
> | §1231 lookback recapture | \$20,000 | Ordinary income |
> | Unrecaptured §1250 gain | \$130,000 | Long-term capital gain, maximum 25% |
> | Other net §1231 gain | \$45,000 | Long-term capital gain, 0%, 15%, or 20% |
> | **Total** | **\$260,000** | Equals \$65,000 + \$225,000 - \$30,000 |
>
> The prior \$20,000 of §1231 losses is now fully recaptured, so none carries into future lookback years.

<MultipleChoice>

Bear Co., a C corporation, sells three business assets to unrelated buyers in 2027, all held more than one year:

| Asset | Depreciation taken | Gain (loss) |
|---|---:|---:|
| Equipment | \$80,000 | \$50,000 |
| Warehouse (straight-line) | 150,000 | 200,000 |
| Land | 0 | (40,000) |

Bear's 2024 return reported a net §1231 loss of \$15,000, and Bear had no other §1231 gains or losses from 2022 through 2026. What total amount of ordinary income does Bear report from these sales?

- \$55,000
  > This subtracts the land loss from the ordinary income. The land loss is a §1231 loss, netted against the §1231 gain left after recapture.
- \$65,000
  > This leaves out the §291 amount on the warehouse. A corporation treats 20% of the lesser of the gain or the depreciation on a building as ordinary income.
- \$80,000
  > This stops after recapture and §291. The net §1231 gain is also ordinary to the extent of the \$15,000 of nonrecaptured §1231 losses from 2024.
- [o] \$95,000
  > The \$50,000 of §1245 recapture, the \$30,000 §291 amount, and \$15,000 of lookback recapture are all ordinary income.

Recapture comes first. The equipment's \$50,000 gain is less than its depreciation, so all of it is §1245 recapture. The warehouse has no §1250 recapture, but §291 makes 20% × \$150,000 = \$30,000 ordinary, leaving \$170,000 of §1231 gain. Netting with the \$40,000 land loss gives a \$130,000 net §1231 gain, and the lookback makes \$15,000 of it ordinary. Ordinary income is \$50,000 + \$30,000 + \$15,000 = \$95,000, and the other \$115,000 is long-term capital gain.

</MultipleChoice>

---

## Section 1244 Small Business Stock {/* #section-1244-small-business-stock */}

### The Rule {/* #the-rule-3 */}

Investors in a small corporation that fails would normally have a capital loss, usable only against capital gains plus \$3,000 a year. **Section 1244** turns that loss into an **ordinary loss**, up to an annual limit, so it can offset salary and other ordinary income right away.

| Requirement | Detail |
|---|---|
| **Issuing corporation** | A domestic corporation (C or S) |
| **Capitalization limit** | Total money and property the corporation received for stock, as of the time the stock is issued, did not exceed **\$1,000,000** |
| **Consideration** | Issued for money or property, **not services** (and not in exchange for other stock or securities) |
| **Original holder** | Only an individual (or a partnership) who acquired the stock **directly from the corporation** qualifies; later buyers do not |
| **Active business** | For the 5 years before the loss (or the corporation's life, if shorter), more than **50%** of gross receipts came from sources other than passive income such as rents, royalties, dividends, and interest |

| Filing Status | Maximum Ordinary Loss Per Year |
|---|--:|
| Single, head of household, or married filing separately | **\$50,000** |
| Married filing jointly | **\$100,000** |

These amounts are fixed in the statute. Any loss above the annual limit is a capital loss.

> **Example:** Alex, who is single, bought 1,000 shares of qualifying §1244 stock directly from Honey Entertainment Inc. for \$80,000 and later sells all of it for \$15,000.
>
> - Loss = \$15,000 - \$80,000 = **(\$65,000)**
> - §1244 ordinary loss = **\$50,000** (single limit)
> - Capital loss = **\$15,000** (long-term, assuming Alex held the shares more than 1 year)
>
> Alex deducts the \$50,000 against ordinary income. The \$15,000 capital loss offsets capital gains first, then up to \$3,000 of ordinary income, with any rest carried forward.

If Sam and Priya, who file jointly, had invested \$40,000 each in §1244 stock that became worthless, their entire \$80,000 loss would be ordinary, because it is within the \$100,000 joint limit.

:::caution

Watch for facts that knock out §1244: stock received for **services**, a corporation whose capitalization exceeded \$1,000,000 when the stock was issued, or shares **bought from another shareholder** rather than from the corporation.

:::

<MultipleChoice>

Sam and Priya file a joint return for 2027. In 2021, Sam paid \$90,000 for 900 shares issued to him by Cub Outfitters Inc., a domestic operating company that had received \$800,000 in total for its stock. In 2027, the Cub shares became worthless. Also in 2027, Priya sold for \$5,000 shares of Sloth Security Inc. that she had bought in 2022 for \$40,000 from one of its founders. Sloth otherwise meets every §1244 requirement. What amount of ordinary loss can Sam and Priya deduct for 2027 under §1244?

- \$50,000
  > This applies the \$50,000 limit for single filers. On a joint return, the limit is \$100,000.
- [o] \$90,000
  > Sam's \$90,000 loss on stock issued to him by a qualifying corporation is ordinary and within the \$100,000 joint limit. Priya's loss is capital, because she did not buy her shares from the corporation.
- \$100,000
  > This adds Priya's \$35,000 loss to Sam's and caps the total at the joint limit. Only an original holder of §1244 stock gets an ordinary loss.
- \$125,000
  > This treats both losses as ordinary, with no annual limit. Priya's shares do not qualify, and the joint limit is \$100,000.

Sam acquired his shares directly from Cub for money, and Cub's capitalization was within \$1,000,000, so his \$90,000 loss qualifies. Worthless stock is treated as sold on the last day of the year. The \$90,000 is within the \$100,000 annual limit for a joint return, so all of it is ordinary. Priya bought her Sloth shares from a founder, not from Sloth, so her \$35,000 loss is a long-term capital loss, deductible against capital gains and then up to \$3,000 of ordinary income.

</MultipleChoice>

---

## Section 1202 Qualified Small Business Stock {/* #section-1202-qualified-small-business-stock */}

Section 1244 helps when a small business fails. **Section 1202** helps when it succeeds. A noncorporate taxpayer who sells **qualified small business stock (QSBS)** can exclude some or all of the gain. QSBS is stock of a domestic C corporation acquired at original issuance for money, property, or services, where the corporation's gross assets did not exceed a limit when the stock was issued and at least 80% of its assets are used in an active qualified business. Most service businesses, such as health, law, accounting, and consulting, cannot qualify.

OBBBA expanded the exclusion for stock acquired after July 4, 2025. These changes have been eligible for testing since July 1, 2026.

| Rule | Stock Acquired After July 4, 2025 | Older Stock |
|---|---|---|
| **Exclusion** | 50% if held at least 3 years, 75% at 4 years, 100% at 5 years or more | Requires more than 5 years; the percentage depends on when the stock was acquired (100% for stock acquired after September 27, 2010) |
| **Per-issuer gain cap** | Greater of \$15,000,000 (indexed after 2026; \$15,480,000 for 2027) or 10 times basis | Greater of \$10,000,000 or 10 times basis |
| **Gross assets limit at issuance** | \$75,000,000 (indexed after 2026; \$77,390,000 for 2027) | \$50,000,000 |

The excluded gain on the newer stock is not an AMT preference. When a partial exclusion applies, the part of the gain left taxable is taxed at a maximum 28% rate.

> **Example:** Casey buys newly issued QSBS from Grizzly Inc., a manufacturer, in September 2025 for \$1,000,000 and sells it in October 2029, more than 4 years but less than 5 years later, for \$5,000,000. The \$4,000,000 gain is well under the per-issuer cap. Of the gain, 75% (\$3,000,000) is excluded, and the remaining \$1,000,000 is taxed at a maximum 28%. Had Casey held the stock for at least 5 years, the entire gain would have been excluded.

<MultipleChoice>

In September 2025, Riley paid \$500,000 for newly issued common stock of Panda Industries Inc., a domestic C corporation that manufactures furniture. Panda's gross assets were \$30 million when the stock was issued, and it meets the active business requirement. Riley plans to sell all of the shares in November 2029 for \$2,500,000. What amount of the gain will Riley exclude from gross income under §1202?

- \$0
  > This applies the older rule, which requires a holding period of more than 5 years. Stock acquired after July 4, 2025, earns a partial exclusion after 3 years.
- \$500,000
  > This is the 25% of the gain that remains taxable, not the 75% that is excluded.
- \$1,000,000
  > This uses the 50% exclusion for stock held at least 3 years. Riley will have held the stock more than 4 years, which raises the exclusion to 75%.
- [o] \$1,500,000
  > Riley will have held the stock at least 4 years but less than 5, so 75% of the \$2,000,000 gain is excluded.

Riley's gain will be \$2,500,000 - \$500,000 = \$2,000,000, well under the per-issuer cap. For stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4, and 100% after 5. A sale in November 2029, about 4 years and 2 months after the purchase, excludes \$1,500,000, and the other \$500,000 is taxed at a maximum 28% rate. Holding the shares until September 2030, 5 years after the purchase, would exclude the entire gain.

</MultipleChoice>

<MultipleChoice>

In August 2025, Avery paid \$3,000,000 for newly issued common stock of Polar Inc., a domestic C corporation that manufactures outdoor gear. Polar's gross assets were \$60 million when the stock was issued, and it meets the active business requirement. In September 2030, Avery sells all of the shares for \$38,000,000. Avery has never sold any other Polar stock. Assume the indexed per-issuer dollar cap for 2030 is \$16,500,000. What amount of Avery's gain is included in gross income?

- \$0
  > This excludes the whole gain. The exclusion is limited to the per-issuer cap, here 10 times Avery's basis.
- [o] \$5,000,000
  > The cap is the greater of the dollar cap or 10 times the \$3,000,000 basis, so \$30,000,000 of the \$35,000,000 gain is excluded.
- \$18,500,000
  > This limits the exclusion to the dollar cap. The cap is the greater of the dollar cap or 10 times basis, and 10 times basis is larger.
- \$35,000,000
  > This applies the \$50,000,000 gross assets limit for older stock. For stock issued after July 4, 2025, the limit is \$75,000,000, so Polar's stock qualifies.

Avery's gain is \$38,000,000 - \$3,000,000 = \$35,000,000. Polar's \$60 million of gross assets is within the \$75,000,000 limit for stock issued after July 4, 2025, and Avery held the stock more than 5 years, so the exclusion is 100%, up to the per-issuer cap. The cap is the greater of the \$16,500,000 dollar cap or 10 × \$3,000,000 = \$30,000,000. Avery excludes \$30,000,000, and the other \$5,000,000 is long-term capital gain.

</MultipleChoice>

---

## Installment Sales (IRC §453) {/* #installment-sales-irc-453 */}

### The Rule {/* #the-rule-4 */}

An **installment sale** is a sale of property in which at least one payment is received after the year of sale. The installment method matches tax to cash: the seller recognizes gain **in proportion to the payments received**, rather than all in the year of sale. It applies automatically unless the seller elects out.

$$
\text{Gross Profit} = \text{Selling Price} - \text{Adjusted Basis} - \text{Selling Expenses}
$$

$$
\text{Contract Price} = \text{Selling Price} - \text{Mortgage Assumed by Buyer} + \text{Excess of Mortgage over Basis}
$$

$$
\text{Gross Profit Percentage} = \frac{\text{Gross Profit}}{\text{Contract Price}}
$$

$$
\text{Gain Recognized in a Year} = \text{Payments Received} \times \text{Gross Profit Percentage}
$$

A mortgage the buyer assumes is not a payment, except for any part that exceeds the seller's basis (plus selling expenses). That excess is treated as a payment received in the year of sale.

### Basic Installment Sale {/* #basic-installment-sale */}

> **Example:** Taylor sells investment land with an adjusted basis of \$60,000 for \$200,000. The buyer pays \$40,000 at closing and \$40,000 a year for the next 4 years. There are no selling expenses.
>
> - Gross profit = \$200,000 - \$60,000 = \$140,000
> - Contract price = \$200,000 (no mortgage)
> - Gross profit percentage = \$140,000 ÷ \$200,000 = **70%**
>
> Taylor recognizes \$40,000 × 70% = **\$28,000** of gain in each of the 5 years, \$140,000 in total.

<MultipleChoice>

In 2027, Casey sells investment land with an adjusted basis of \$90,000 to an unrelated buyer for \$300,000 and pays \$15,000 of commissions and closing costs. The buyer pays \$60,000 at closing and gives a note for the rest, payable in four annual installments of \$60,000 beginning in 2028, with interest above the applicable federal rate. Casey does not elect out of the installment method. What amount of gain does Casey recognize in 2027?

- [o] \$39,000
  > Gross profit is \$300,000 - \$90,000 - \$15,000 = \$195,000, which is 65% of the \$300,000 contract price, and 65% of the \$60,000 payment is \$39,000.
- \$42,000
  > This leaves the selling expenses out of gross profit, giving a 70% gross profit percentage. Selling expenses reduce gross profit.
- \$60,000
  > This treats the whole payment as gain. Each payment is partly a recovery of basis, so only the gross profit percentage of it is gain.
- \$195,000
  > This recognizes the whole gain in the year of sale. The installment method applies automatically unless the seller elects out.

Gross profit is the selling price less the adjusted basis and selling expenses: \$300,000 - \$90,000 - \$15,000 = \$195,000. With no mortgage, the contract price is the \$300,000 selling price, so the gross profit percentage is 65%. Casey recognizes 65% × \$60,000 = \$39,000 in 2027 and the same amount as each later installment arrives, \$195,000 in all. Interest on the note is ordinary income, reported separately.

</MultipleChoice>

### Installment Sale with a Mortgage {/* #installment-sale-with-a-mortgage */}

> **Example:** Panda Industries sells a commercial building with an adjusted basis of \$200,000 for \$500,000. The buyer assumes Panda's \$150,000 mortgage, pays \$50,000 at closing, and pays the remaining \$300,000 at \$100,000 a year for 3 years.
>
> - The mortgage (\$150,000) does not exceed basis (\$200,000), so none of it is a payment.
> - Gross profit = \$500,000 - \$200,000 = **\$300,000**
> - Contract price = \$500,000 - \$150,000 = **\$350,000**
> - Gross profit percentage = \$300,000 ÷ \$350,000 = **85.71%** (6/7)
>
> | Year | Payment | Gain Recognized |
> |---|---|---|
> | Year 1 (closing) | \$50,000 | \$42,857 |
> | Year 2 | \$100,000 | \$85,714 |
> | Year 3 | \$100,000 | \$85,714 |
> | Year 4 | \$100,000 | \$85,714 |
> | **Total** | **\$350,000** | **\$300,000** (after rounding) |

<MultipleChoice>

In 2027, Kai sells investment land with an adjusted basis of \$200,000 to an unrelated buyer for \$500,000. The buyer assumes Kai's \$100,000 mortgage on the land, pays \$80,000 at closing, and gives a note for the remaining \$320,000, payable in four annual installments beginning in 2028, with adequate stated interest. There are no selling expenses. What amount of gain does Kai recognize in 2027?

- \$40,000
  > This subtracts the mortgage from the gross profit as well as from the contract price. Gross profit is the selling price less basis; only the contract price excludes the mortgage.
- \$48,000
  > This divides the gross profit by the \$500,000 selling price. The contract price excludes a mortgage the buyer assumes, so the percentage is 75%, not 60%.
- [o] \$60,000
  > Gross profit of \$300,000 divided by the \$400,000 contract price is 75%, and 75% of the \$80,000 received at closing is \$60,000.
- \$108,000
  > This treats the assumed mortgage as a payment received at closing, at a 60% percentage based on the selling price. A mortgage the buyer assumes is not a payment unless it exceeds the seller's basis.

Gross profit is \$500,000 - \$200,000 = \$300,000. The \$100,000 mortgage does not exceed Kai's \$200,000 basis, so it is not a payment, and the contract price is \$500,000 - \$100,000 = \$400,000. The gross profit percentage is \$300,000 ÷ \$400,000 = 75%. Kai recognizes 75% × \$80,000 = \$60,000 in 2027 and 75% of each \$80,000 installment later, \$300,000 in all.

</MultipleChoice>

### Mortgage Exceeding Basis {/* #mortgage-exceeding-basis */}

> **Example:** Cub Entertainment sells property with an adjusted basis of \$180,000 for \$400,000, and the buyer assumes Cub's \$250,000 mortgage.
>
> - Excess of mortgage over basis = \$250,000 - \$180,000 = **\$70,000**, treated as a Year 1 payment
> - Gross profit = \$400,000 - \$180,000 = **\$220,000**
> - Contract price = \$400,000 - \$250,000 + \$70,000 = **\$220,000**
> - Gross profit percentage = \$220,000 ÷ \$220,000 = **100%**
>
> Every dollar Cub receives, including the \$70,000 deemed payment, is gain.

<MultipleChoice>

In 2027, Jordan sells investment land with an adjusted basis of \$150,000 to an unrelated buyer for \$500,000. The buyer assumes Jordan's \$250,000 mortgage on the land, pays \$50,000 at closing, and gives a note for the remaining \$200,000, payable in four annual installments beginning in 2028, with adequate stated interest. There are no selling expenses. What amount of gain does Jordan recognize in 2027?

- \$35,000
  > This ignores the mortgage in excess of basis and divides the gross profit by the selling price. The excess is a payment, and the contract price includes it.
- \$50,000
  > This applies the 100% gross profit percentage to the cash but leaves out the \$100,000 of mortgage in excess of basis, which is treated as a payment in the year of sale.
- \$100,000
  > This counts the mortgage in excess of basis but leaves out the \$50,000 of cash received at closing.
- [o] \$150,000
  > The \$100,000 by which the mortgage exceeds basis is a deemed payment, and the gross profit percentage is 100%, so the \$50,000 of cash and the deemed payment are all gain.

Gross profit is \$500,000 - \$150,000 = \$350,000. The buyer assumes a \$250,000 mortgage, which exceeds Jordan's basis by \$100,000, and that excess is treated as a payment in the year of sale. The contract price is \$500,000 - \$250,000 + \$100,000 = \$350,000, so the gross profit percentage is 100%. In 2027 Jordan recognizes the \$50,000 of cash plus the \$100,000 deemed payment, or \$150,000, and each later \$50,000 installment is all gain.

</MultipleChoice>

### Depreciation Recapture Is Never Deferred {/* #depreciation-recapture-is-never-deferred */}

All §1245 and §1250 recapture is recognized **in the year of sale**, even if no cash is received that year. Only the gain above the recapture can be spread over the payments. The recapture is added to basis when computing the gross profit percentage, so it is not taxed twice. Unrecaptured §1250 gain is different: it is not recapture, so it is spread over the payments like other §1231 gain, and the regulations treat it as received first, ahead of gain taxed at 0%, 15%, or 20%.

> **Example:** Quinn sells equipment (§1245 property) for \$300,000. It cost \$220,000, and \$120,000 of depreciation was taken, so its adjusted basis is \$100,000. The buyer pays \$100,000 at closing and \$100,000 in each of the next 2 years.
>
> - Gain = \$300,000 - \$100,000 = **\$200,000**
> - §1245 recapture = min(\$200,000, \$120,000) = **\$120,000**, all ordinary income in Year 1
> - Gain eligible for the installment method = \$200,000 - \$120,000 = **\$80,000**
> - Gross profit percentage = \$80,000 ÷ \$300,000 = **26.67%**
>
> | Year | Payment | Installment Gain | §1245 Recapture | Total Gain Recognized |
> |---|---|---|---|---|
> | Year 1 | \$100,000 | \$26,667 | \$120,000 | \$146,667 |
> | Year 2 | \$100,000 | \$26,667 | \$0 | \$26,667 |
> | Year 3 | \$100,000 | \$26,667 | \$0 | \$26,667 |
> | **Total** | **\$300,000** | **\$80,000** (after rounding) | **\$120,000** | **\$200,000** |

<MultipleChoice>

In 2027, Avery sells business equipment (§1245 property) to an unrelated buyer for \$200,000. The equipment cost \$180,000, and Avery has claimed \$100,000 of depreciation, so its adjusted basis is \$80,000. The buyer pays \$50,000 at closing in 2027 and \$50,000 in each of 2028, 2029, and 2030, with adequate stated interest. What amount of gain does Avery recognize in 2027?

- \$30,000
  > This applies the installment method to the whole \$120,000 gain (60% of the \$50,000 payment). Depreciation recapture cannot be deferred.
- \$100,000
  > This reports the recapture but leaves out the installment gain on the \$50,000 received in 2027.
- [o] \$105,000
  > All \$100,000 of recapture is recognized in 2027, plus 10% of the \$50,000 payment for the remaining \$20,000 of gain.
- \$120,000
  > This recognizes the whole gain in the year of sale. Only the recapture is accelerated; the \$20,000 above it is reported as the payments arrive.

Avery's gain is \$200,000 - \$80,000 = \$120,000. The first \$100,000, equal to the depreciation taken, is §1245 recapture, all ordinary income in 2027. The recapture is added to basis in computing gross profit, so the gross profit percentage is (\$200,000 - \$80,000 - \$100,000) ÷ \$200,000 = 10%. Each \$50,000 payment brings \$5,000 of §1231 gain, so Avery recognizes \$100,000 + \$5,000 = \$105,000 in 2027 and \$5,000 in each later year.

</MultipleChoice>

### When the Installment Method Is Not Available {/* #when-the-installment-method-is-not-available */}

| Transaction | Reason |
|---|---|
| Sales of **inventory** and other dealer dispositions | Gain recognized in full at sale (limited exceptions for farm property and timeshares) |
| Sales of **publicly traded stock or securities** | Readily marketable, so gain is recognized in full |
| Sales at a **loss** | The method applies only to gains |
| The **recapture** part of the gain | Recognized in full in the year of sale |
| **Depreciable property sold to a controlled entity** (a related person under §1239) | All payments are treated as received in the year of sale, unless tax avoidance was not a principal purpose |

<MultipleChoice>

In 2027, Derek makes four sales, each for a note payable over five years with adequate stated interest. Which one may Derek report under the installment method?

- Shares of a publicly traded company held as an investment
  > Stock or securities traded on an established market cannot use the installment method, so the gain is recognized in the year of sale.
- Investment land, sold at a loss to an unrelated buyer
  > The installment method spreads gain only. A loss is recognized in the year of sale.
- Business equipment, sold to a corporation he owns entirely
  > Depreciable property sold to a controlled entity is treated as paid for in full in the year of sale, unless Derek shows that avoiding tax was not a principal purpose.
- [o] Investment land, sold at a gain to his adult daughter
  > A sale to a family member can use the installment method. The related party rule accelerates the gain only if the daughter resells within 2 years.

The installment method reports a gain as payments arrive when at least one payment is received after the year of sale. It is not available for publicly traded stock or securities, for losses, or, generally, for depreciable property sold to a controlled entity, where all payments are treated as received in the year of sale. A gain on land sold to a child qualifies, although the second disposition rule would accelerate Derek's remaining gain if his daughter resold the land within 2 years.

</MultipleChoice>

### Related Party Installment Sales {/* #related-party-installment-sales */}

Installment sales between family members invite a simple abuse: the seller defers gain while the related buyer resells the property for cash right away. Under the **second disposition rule** of §453(e), if a related buyer (as defined by the §267 and §318 attribution rules) resells the property within **2 years** of the first sale, the original seller is treated as receiving, at the time of the resale, the lesser of the resale price or the original contract price, minus the payments already received.

> **Example:** Derek sells land with a basis of \$50,000 to his daughter Jamie for \$150,000: \$30,000 down and the rest over 4 years. Derek's gross profit percentage is \$100,000 ÷ \$150,000 = 66.67%, so he reports \$20,000 of gain in the year of sale. Six months later, Jamie resells the land to an unrelated buyer for \$155,000.
>
> - Deemed payment to Derek = lesser of \$155,000 or \$150,000, minus the \$30,000 already received = **\$120,000**
> - Gain Derek recognizes that year = \$120,000 × 66.67% = **\$80,000**
>
> All \$100,000 of Derek's gain is now recognized. Jamie's later installment payments are tax-free to Derek.

:::danger

The second disposition rule is a common trap. The exceptions are narrow: a resale after the death of either party, an involuntary conversion, or a showing that neither sale had a principal purpose of avoiding tax.

:::

<MultipleChoice>

On March 1, 2026, Riley sells investment land with an adjusted basis of \$60,000 to her son, Blake, for \$200,000. Blake pays \$50,000 at closing and \$37,500 on March 1 of each of the next four years, with adequate stated interest. On January 10, 2027, Blake sells the land to an unrelated buyer for \$180,000 in cash, and on March 1, 2027, he pays Riley the first \$37,500 installment. No exception to the related party rule applies. What amount of gain does Riley recognize in 2027?

- [o] \$91,000
  > Riley is treated as having received the \$180,000 resale price, which is less than the contract price, minus the \$50,000 received in 2026. That \$130,000 times her 70% gross profit percentage is \$91,000.
- \$105,000
  > This uses the \$200,000 contract price. Riley is treated as receiving the lesser of the resale price or the contract price, and here the resale price is lower.
- \$117,250
  > This taxes the March 2027 installment on top of the deemed payment. Payments received by the end of the year count toward the amount treated as received, so they are not taxed twice.
- \$126,000
  > This applies the gross profit percentage to the whole resale price. The \$50,000 Riley received and reported in 2026 is subtracted first.

Riley's gross profit percentage is (\$200,000 - \$60,000) ÷ \$200,000 = 70%, so she recognized 70% × \$50,000 = \$35,000 in 2026. Her son resold the land within 2 years, so by the end of 2027 she is treated as having received the lesser of the \$180,000 resale price or the \$200,000 contract price, less the \$50,000 received in 2026. That \$130,000, which includes the \$37,500 installment, brings 70% × \$130,000 = \$91,000 of gain in 2027. Later installments are not taxed until Blake's total payments exceed \$180,000.

</MultipleChoice>

### Farmland Sold to Farmers (§1062) {/* #farmland-sold-to-farmers-1062 */}

OBBBA added a separate election for sales of qualified farmland to a qualified farmer in tax years beginning after July 4, 2025. The seller may pay the net income tax on the gain in **four equal annual installments**. The land must have been farmed, or leased to a farmer, for substantially all of the 10 years before the sale, and it must carry a 10-year covenant restricting it to farming. The election defers payment of the tax, not recognition of the gain, so it is not the §453 installment method.

<MultipleChoice>

In 2027, Jordan sells farmland to a qualified farmer for \$1,500,000 in cash. Jordan's basis in the land is \$500,000. Jordan has leased the land to farmers for the last 15 years, and the deed restricts the land to farming for the next 10 years. Jordan makes the §1062 election for sales of farmland to farmers. Which of the following describes how the \$1,000,000 gain is taxed?

- [o] The gain is recognized in 2027, and the tax is paid over four years
  > The election defers payment of the tax on the gain, in four equal annual installments, not recognition of the gain.
- The gain is recognized in 2027, and all of the tax is due with that return
  > That is the result without the election. The §1062 election lets Jordan pay the tax on the gain in four equal annual installments.
- One-fourth of the gain is recognized in each year from 2027 through 2030
  > This spreads the gain itself over four years. The election spreads only the payment of the tax; the whole gain is recognized in the year of sale.
- The gain is excluded if the land is used for farming for 10 more years
  > This treats the 10-year farming covenant as a condition for an exclusion. The covenant is a requirement for the election, which only defers payment of the tax.

Jordan's sale qualifies: the land was leased to farmers for substantially all of the 10 years before the sale, the buyer is a qualified farmer, and the land carries a 10-year covenant restricting it to farming. The election lets Jordan pay the net income tax on the \$1,000,000 gain in four equal annual installments. It does not defer or exclude the gain, which is all recognized in 2027, and because the buyer paid in cash, the §453 installment method does not apply either.

</MultipleChoice>

---

## Reviewing Asset Disposition Schedules {/* #reviewing-asset-disposition-schedules */}

The blueprint also asks you to review a client's schedule of asset dispositions and the source data behind it, to confirm the amount and character of every gain and loss and to resolve the discrepancies tax software flags. The review applies this chapter's rules in order: find every disposition, confirm the amount realized and the tax basis, then apply the related party rules, recapture, §1231 netting, and the lookback. [Review Exercise: Asset Disposition Schedules](./reviewing-asset-disposition-schedules.md) shows how to work the review, maps each kind of disposition to Form 4797 and Schedule D, and works two full exercises with planted errors.

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Digital assets** | Property, not currency; capital assets when held for investment; exchanges are taxable |
| **§1231 property** | Depreciable and real property used in business, held more than 1 year |
| **§1231 netting** | Net gain is long-term capital gain; net loss is ordinary |
| **§1231 lookback** | Net gain is ordinary to the extent of nonrecaptured §1231 losses from the prior 5 years |
| **§1245 recapture** | Ordinary income up to **all** depreciation, including bonus and §179 |
| **§1250 recapture** | Ordinary income up to **excess** depreciation; usually zero for buildings placed in service after 1986, but bonus depreciation on QIP counts as excess |
| **§291** | Corporations treat 20% of the depreciation-related gain on buildings as ordinary |
| **Unrecaptured §1250 gain** | Depreciation portion of §1231 gain on buildings; maximum 25% for individuals; limited to net §1231 gain and reduced first by lookback recapture |
| **§1244 stock** | Ordinary loss up to \$50,000 (\$100,000 MFJ) a year; excess is capital |
| **§1202 stock** | Gain exclusion; for stock acquired after July 4, 2025, 50%, 75%, or 100% after 3, 4, or 5 years |
| **Installment sales** | Gain = payments × gross profit percentage; recapture is recognized in the year of sale |
| **Related party installment sales** | Resale by a related buyer within 2 years accelerates the seller's gain; no installment method for depreciable property sold to a controlled entity |
