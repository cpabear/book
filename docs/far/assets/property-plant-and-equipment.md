---
uid: far-property-plant-and-equipment
---

# Property, Plant, and Equipment (PP&E)

Property, plant, and equipment (PP&E) are the **tangible, long-lived assets** a business uses to operate: its land, buildings, machinery, and vehicles. Under U.S. generally accepted accounting principles (GAAP), PP&E is carried at **historical cost** less accumulated depreciation and any impairment losses. The life of an asset gives this chapter its structure: what goes into the cost at acquisition, how that cost is spread over the asset's useful life, when the carrying amount must be written down, and what happens when the asset is held for sale or disposed of. The chapter ends with the rollforward that ties these pieces together, a common simulation format.

## What Qualifies as PP&E {/* #what-qualifies-as-ppe */}

An asset is PP&E when it is **used in operations** (not held for investment or resale), has **physical substance** (which distinguishes it from intangible assets), and has a **useful life longer than one year** or one operating cycle. Land that serves as a plant site is PP&E; land held as a speculative investment is not, and it is reported with investments. All PP&E except land is depreciated, because land has an unlimited useful life.

## Initial Measurement: Historical Cost {/* #initial-measurement-historical-cost */}

PP&E is recorded at the **total cost to acquire the asset and prepare it for its intended use**. The test is whether a cost was necessary to get the asset ready. Costs that meet it are capitalized; costs that do not, such as repairing damage caused by careless installation, are expensed.

| Cost Component | Examples |
|----------------|----------|
| Purchase price | Invoice amount less trade and cash discounts |
| Directly attributable costs | Freight, installation, testing, legal fees |
| Site preparation | Grading, draining, clearing |
| Asset retirement obligations (AROs) | Present value (PV) of legally required future removal or restoration costs (debit the asset, credit a liability) |
| Interest during construction | Capitalized for qualifying assets (see below) |

<MultipleChoice>

On March 1, Year 2, Polar Co. bought a machine for its factory. The following costs relate to the machine:

| Item | Amount |
|---|---:|
| Invoice price | \$200,000 |
| Cash discount taken for paying within the discount period | 4,000 |
| Freight to the factory | 6,000 |
| Installation | 9,000 |
| Test runs before the machine went into production | 3,000 |
| Repair of damage when Polar's workers dropped the machine during installation | 5,000 |
| One-year maintenance contract starting March 1, Year 2 | 2,400 |

What amount should Polar record as the cost of the machine?

- [o] \$214,000
  > The invoice price net of the cash discount, plus freight, installation, and testing: \$196,000 + \$6,000 + \$9,000 + \$3,000.
- \$216,400
  > This adds the maintenance contract. It pays for service over the next year, so it is a prepaid expense recognized over that year, not a cost of getting the machine ready for use.
- \$218,000
  > This uses the invoice price without the cash discount. The purchase price is the invoice amount less trade and cash discounts.
- \$219,000
  > This adds the repair. Damage caused by careless installation was not necessary to get the machine ready, so the repair is expensed.

The machine is recorded at every cost necessary to acquire it and prepare it for its intended use: (\$200,000 - \$4,000) + \$6,000 + \$9,000 + \$3,000 = \$214,000. The \$5,000 repair of installation damage is expensed, and the \$2,400 maintenance contract is a prepaid expense.

</MultipleChoice>

### Land and Land Improvements {/* #land-and-land-improvements */}

Land is recorded at all costs to acquire it and prepare it for use: the purchase price, closing costs (title search, legal fees, recording fees), any liens or back taxes the buyer assumes, permanent improvements such as grading and draining, and the cost of demolishing old structures, net of any salvage proceeds.

**Land improvements**, such as parking lots, fences, lighting, and irrigation systems, are recorded in a separate account and **are** depreciated, because they wear out:

```journal
Dr. Land improvements[a]          80,000
    Cr. Cash[a]                       80,000
```

<MultipleChoice>

Bear Co. bought a site for a new factory. The following costs relate to the site:

| Item | Amount |
|---|---:|
| Purchase price | \$400,000 |
| Title insurance and legal fees for the purchase | 6,000 |
| Back property taxes owed by the seller, assumed by Bear | 9,000 |
| Cost of razing an old building on the site | 30,000 |
| Proceeds from selling materials salvaged from the old building | 5,000 |
| Grading and draining the site | 12,000 |
| Architect's fees for the new factory | 25,000 |
| Paving a parking lot | 45,000 |

What amount should Bear record as the cost of the land?

- [o] \$452,000
  > The purchase price, the title and legal fees, the assumed back taxes, the razing cost net of the \$5,000 of salvage, and the grading: \$400,000 + \$6,000 + \$9,000 + \$25,000 + \$12,000.
- \$457,000
  > This ignores the salvage proceeds. The cost of removing an old building to prepare the land is reduced by anything recovered from the demolition.
- \$477,000
  > This adds the architect's fees. They are part of the cost of the new factory building, not of the land.
- \$497,000
  > This adds the parking lot. Paving is a land improvement, recorded in a separate account and depreciated because it wears out, while land is not depreciated.

Land is recorded at every cost needed to acquire it and make it ready for use: \$400,000 + \$6,000 + \$9,000 + (\$30,000 - \$5,000) + \$12,000 = \$452,000. The architect's fees (\$25,000) go to the building, and the parking lot (\$45,000) goes to land improvements.

</MultipleChoice>

### Basket (Lump-Sum) Purchases {/* #basket-lump-sum-purchases */}

When several assets are acquired for one price, the total cost is **allocated based on relative fair values**. The allocation matters because land is not depreciated and buildings and equipment are depreciated over different lives.

Polar Co. pays \$900,000 for land, a building, and equipment. Independent appraisals show:

| Asset | Appraised Value | Proportion | Allocated Cost |
|-------|---------------:|------------|---------------:|
| Land | \$400,000 | 40% | \$360,000 |
| Building | \$500,000 | 50% | \$450,000 |
| Equipment | \$100,000 | 10% | \$90,000 |
| **Total** | **\$1,000,000** | **100%** | **\$900,000** |

```journal
Dr. Land[a]                      360,000
Dr. Building[a]                  450,000
Dr. Equipment[a]                  90,000
    Cr. Cash[a]                      900,000
```

<MultipleChoice>

Polar Co. bought land, a building, and equipment from Grizzly Inc. for a single price of \$1,200,000 and paid \$60,000 of closing costs on the whole purchase. Amounts at the purchase date were:

| Asset | Grizzly's carrying amount | Appraised fair value |
|---|---:|---:|
| Land | \$300,000 | \$360,000 |
| Building | 400,000 | 840,000 |
| Equipment | 100,000 | 240,000 |

What amount should Polar record as the cost of the building?

- \$630,000
  > This allocates the cost in proportion to Grizzly's carrying amounts. The seller's book values say nothing about what the assets are worth; the allocation uses relative fair values.
- \$660,000
  > This records the land and equipment at their appraised values and gives the building what is left. When the total cost differs from the total fair value, every asset shares the difference in proportion to its fair value.
- \$700,000
  > This allocates only the \$1,200,000 price. The closing costs are part of the cost of acquiring the assets, so they are allocated along with the price.
- [o] \$735,000
  > The total cost of \$1,260,000 is allocated by relative fair values, and the building's \$840,000 is 7/12 of the \$1,440,000 total.

Polar's total cost is \$1,260,000 (\$1,200,000 + \$60,000). The appraised values total \$1,440,000, so the building receives \$840,000 ÷ \$1,440,000 × \$1,260,000 = \$735,000. The land receives \$315,000 and the equipment \$210,000.

</MultipleChoice>

### Donated Assets {/* #donated-assets */}

A business that **receives** a donated asset records it at **fair value** on the date of donation and recognizes contribution revenue (or a gain). If a private foundation gives Bear Co. a building worth \$500,000:

```journal
Dr. Building[a]                   500,000
    Cr. Contribution revenue[r]       500,000
```

The rule comes from Accounting Standards Codification (ASC) 958-605, which covers contributions received by business entities as well as by not-for-profit entities. Grants from governments to business entities will get their own model under ASU 2025-10 (Topic 832), which is not eligible for testing until January 1, 2029.

<MultipleChoice>

On March 1, Year 2, a private foundation gave Grizzly Inc. an office building, with no conditions attached, and Grizzly began using it in its operations. On that date, the building had a carrying amount of \$300,000 on the foundation's books, an assessed value for property taxes of \$420,000, and a fair value of \$500,000. How should Grizzly measure the building when it receives it, and how should it report the donation, respectively?

- Foundation's carrying amount; contribution revenue
  > This carries over the donor's book value. A donated asset is recorded at its fair value on the date of donation; what the foundation paid for it does not measure what Grizzly received.
- Fair value; additional paid-in capital
  > This treats the donation as an investment by owners. The foundation is not an owner of Grizzly, and a business reports a contribution it receives in income, as contribution revenue or a gain.
- [o] Fair value; contribution revenue
  > A business that receives a donated asset records it at its fair value on the date of donation and recognizes the same amount as contribution revenue (or a gain).
- No amount; disclosure in the notes only
  > This applies historical cost literally because Grizzly paid nothing. The building is a resource Grizzly controls and uses, so it is recognized at fair value.

Under ASC 958-605, which covers contributions received by business entities as well as by not-for-profit entities, Grizzly records the building at its \$500,000 fair value and recognizes \$500,000 of contribution revenue:

```journal
Mar 1, Year 2
Dr. Building[a] 500,000
    Cr. Contribution revenue[r] 500,000
```

The foundation's \$300,000 carrying amount and the \$420,000 assessed value are not used.

</MultipleChoice>

### Constructed Assets and Capitalized Interest {/* #constructed-assets-and-capitalized-interest */}

When a company builds an asset for its own use, or builds a discrete project for sale or lease (such as a ship or a real estate development), the interest it incurs during construction is part of the asset's cost. Such an asset is a **qualifying asset**. Interest is not capitalized on inventory that is routinely produced in large quantities, or on assets that are already in use or ready for use.

The amount capitalized is **avoidable interest**: the interest the company would not have incurred if it had not built the asset. It is computed in three steps:

1. **Compute weighted-average accumulated expenditures (WAAE).** Weight each expenditure by the fraction of the construction period in the year that it was outstanding.
2. **Multiply WAAE by the interest rate.** Apply the rate on any **specific** construction borrowing first. If WAAE exceeds the specific borrowing, apply the **weighted-average rate** on the company's other debt to the excess.
3. **Apply the cap.** Capitalized interest can **never exceed** the actual interest incurred during the period.

Kodiak Partners begins constructing a warehouse on January 1. Expenditures during the year are:

| Date | Amount | Months Outstanding | Weight | Weighted Amount |
|------|-------:|-------------------|--------|----------------:|
| Jan 1 | \$200,000 | 12/12 | 1.00 | \$200,000 |
| Jul 1 | \$300,000 | 6/12 | 0.50 | \$150,000 |
| Oct 1 | \$100,000 | 3/12 | 0.25 | \$25,000 |
| **WAAE** | | | | **\$375,000** |

Kodiak has a 10% construction loan of \$250,000 and \$1,000,000 of other debt at a weighted-average rate of 8%. WAAE exceeds the construction loan by \$125,000, so the 8% rate applies to that excess:

$$
\text{Avoidable interest} = (\$250{,}000 \times 10\%) + (\$125{,}000 \times 8\%) = \$25{,}000 + \$10{,}000 = \$35{,}000
$$

Actual interest incurred is \$105,000 (\$25,000 on the construction loan plus \$80,000 on other debt). Avoidable interest is below that cap, so all \$35,000 is capitalized and the remaining \$70,000 is expensed:

```journal
Dr. Building under construction[a] 35,000
Dr. Interest expense[x]            70,000
    Cr. Interest payable[l]           105,000
```

<MultipleChoice>

On January 1, Year 2, Grizzly Inc. began building a plant for its own use and completed it on December 31, Year 2. Construction expenditures were \$600,000 on January 1, \$900,000 on May 1, and \$480,000 on September 1. On January 1, Grizzly borrowed \$500,000 at 9% specifically to finance the plant. Its only other debt, outstanding throughout Year 2, was a \$2,000,000, 7% note payable and a \$1,000,000, 10% bond payable. What amount of interest should Grizzly capitalize for Year 2?

- [o] \$113,800
  > Weighted-average accumulated expenditures are \$1,360,000. The specific loan covers \$500,000 at 9% (\$45,000), and the \$860,000 excess bears the 8% weighted-average rate on other debt (\$68,800).
- \$118,100
  > This applies a simple average of the two rates (8.5%) to the excess. The rate on other borrowings is weighted by the amount of each debt: \$240,000 of interest on \$3,000,000 of debt is 8%.
- \$122,400
  > This applies the 9% construction loan rate to all \$1,360,000 of weighted-average expenditures. The specific rate applies only up to the \$500,000 borrowed; the excess uses the rate on other debt.
- \$163,400
  > This uses total expenditures of \$1,980,000 instead of weighted-average accumulated expenditures. Each expenditure accrues avoidable interest only for the part of the year it was outstanding.

Weighted-average accumulated expenditures are \$600,000 + (\$900,000 × 8/12) + (\$480,000 × 4/12) = \$600,000 + \$600,000 + \$160,000 = \$1,360,000. The weighted-average rate on other debt is (\$140,000 + \$100,000) ÷ \$3,000,000 = 8%. Avoidable interest is (\$500,000 × 9%) + (\$860,000 × 8%) = \$45,000 + \$68,800 = \$113,800, well below actual interest of \$285,000, so all of it is capitalized.

</MultipleChoice>

<MultipleChoice>

Bear Co. had general borrowings outstanding throughout Year 2, and it incurred costs during Year 2 on each of the following assets. Which of them is a qualifying asset on which Bear should capitalize interest?

- Tractors that Bear manufactures routinely, in large quantities, for sale
  > Inventory that is routinely produced in large quantities, or on a repetitive basis, is not a qualifying asset. Interest during its production is expensed.
- A machine that Bear bought ready for use and placed in service in March
  > An asset that is ready for its intended use when it is acquired needs no construction period, so there is no avoidable interest to capitalize.
- A warehouse that Bear finished building in Year 1 and used all of Year 2
  > Interest is capitalized only while an asset is being built. Once it is in use, interest on borrowings is expensed.
- [o] A cargo ship that Bear is building as a discrete project, to sell
  > A discrete project built for sale or lease, such as a ship or a real estate development, is a qualifying asset, just as an asset built for Bear's own use is.

Interest is capitalized on qualifying assets: assets a company builds for its own use and discrete projects it builds for sale or lease, such as ships and real estate developments. It is not capitalized on inventory routinely produced in large quantities or on assets that are already in use or ready for use. Only the cargo ship is under construction as a discrete project during Year 2, so Bear capitalizes avoidable interest on its weighted-average accumulated expenditures.

</MultipleChoice>

## Costs After Acquisition {/* #costs-after-acquisition */}

Once an asset is in service, the question for each new cost is whether it merely keeps the asset working or makes it better. **Ordinary repairs and maintenance** keep the asset in normal operating condition and are expensed as incurred. **Improvements and extraordinary repairs** extend the useful life or increase capacity or efficiency, and they are capitalized.

Grizzly Inc. spends \$2,500 on routine servicing of a machine (expensed) and \$15,000 on an overhaul that extends the machine's life by three years (capitalized):

```journal
Dr. Repairs and maintenance expense[x]   2,500
    Cr. Cash[a]                           2,500
```

```journal
Dr. Equipment[a]                      15,000
    Cr. Cash[a]                           15,000
```

Many textbooks debit accumulated depreciation instead of the asset when a cost extends useful life, on the theory that the overhaul restores past wear. Either way, book value rises by \$15,000.

<MultipleChoice>

During Year 2, Grizzly Inc. incurred the following costs on property it already used in its operations:

| Item | Amount |
|---|---:|
| Routine lubrication and servicing of machines | \$18,000 |
| Overhaul of a machine that extends its useful life by four years | 60,000 |
| A new wing added to the factory building | 250,000 |
| Repainting the factory's exterior, as is done every few years | 22,000 |
| Replacing a conveyor with a faster model that increases capacity | 40,000 |
| Repairing a loading dock damaged by a forklift, restoring it to its prior condition | 15,000 |

What total amount should Grizzly capitalize?

- \$290,000
  > This expenses the overhaul. An extraordinary repair that extends the machine's useful life is capitalized, either to the asset or as a debit to accumulated depreciation.
- \$310,000
  > This expenses the new conveyor as a replacement part. A replacement that increases capacity or efficiency is an improvement and is capitalized.
- [o] \$350,000
  > The overhaul (\$60,000), the new wing (\$250,000), and the faster conveyor (\$40,000) each extend useful life or add capacity.
- \$365,000
  > This also capitalizes the loading dock repair. A repair that only restores an asset to its previous condition is an ordinary repair, expensed as incurred.

Costs that extend useful life or increase capacity or efficiency are capitalized: \$60,000 + \$250,000 + \$40,000 = \$350,000. The routine servicing (\$18,000), the periodic repainting (\$22,000), and the dock repair (\$15,000) keep assets in normal operating condition, so the \$55,000 is expensed.

</MultipleChoice>

## Depreciation {/* #depreciation */}

Depreciation **systematically allocates** the cost of a tangible asset, less its salvage value, over its useful life. It is a cost allocation process, not an attempt to track the asset's market value.

$$
\text{Depreciable base} = \text{Cost} - \text{Salvage value}
$$

**Straight-line (SL)** spreads the depreciable base evenly:

$$
\text{Annual depreciation} = \frac{\text{Cost} - \text{Salvage value}}{\text{Useful life}}
$$

**Sum-of-the-years'-digits (SYD)** is an accelerated method. For an asset with a life of $n$ years, the denominator is the sum of the digits 1 through $n$, and year $k$ gets a fraction with the remaining life in the numerator:

$$
\text{SYD} = \frac{n(n+1)}{2} \qquad \text{Depreciation}_k = \frac{n - k + 1}{\text{SYD}} \times (\text{Cost} - \text{Salvage value})
$$

**Declining balance (DB)** applies a constant rate to the **beginning book value** rather than to the depreciable base:

$$
\text{DB rate} = \frac{1}{\text{Useful life}} \times \text{Multiplier}
$$

The most common multiplier is 2, which gives the **double-declining-balance (DDB)** method. Salvage value is ignored in computing each year's charge, but the asset is never depreciated below salvage value.

**Units of production** ties depreciation to use rather than time:

$$
\text{Depreciation} = \frac{\text{Cost} - \text{Salvage value}}{\text{Total estimated units}} \times \text{Units produced}
$$

<MultipleChoice>

On January 1, Year 1, Bear Co. bought equipment for \$130,000. The equipment has an estimated useful life of six years and a salvage value of \$4,000, and Bear uses the sum-of-the-years'-digits method. At December 31, Year 3, the equipment's fair value was \$70,000. What amount should Bear report as depreciation expense for Year 3?

- \$18,000
  > This uses the year's number, 3, as the numerator, counting the digits up instead of down. The numerator is the remaining life at the start of the year, so Year 3 uses 4/21.
- [o] \$24,000
  > The depreciable base of \$126,000 times 4/21, because four years of the six-year life remain at the start of Year 3.
- \$24,762
  > This applies the 4/21 fraction to the \$130,000 cost. Sum-of-the-years'-digits depreciation is based on cost less salvage value.
- \$36,000
  > This is Year 1 depreciation, 6/21 of the depreciable base. The fraction falls each year as the remaining life shrinks.

The sum of the digits for a six-year life is 21 (6 × 7 ÷ 2), and the depreciable base is \$130,000 - \$4,000 = \$126,000. Depreciation is \$36,000 in Year 1 (6/21), \$30,000 in Year 2 (5/21), and \$24,000 in Year 3 (4/21), so book value at December 31, Year 3, is \$130,000 - \$90,000 = \$40,000. The \$70,000 fair value is not used, because depreciation allocates cost rather than tracking market value.

</MultipleChoice>

### Comparing the Methods {/* #comparing-the-methods */}

Panda Industries purchases equipment for \$100,000 with a \$10,000 salvage value and a five-year useful life:

| Year | Straight-Line | SYD | DDB |
|------|-------------:|----:|----:|
| 1 | \$18,000 | \$30,000 | \$40,000 |
| 2 | \$18,000 | \$24,000 | \$24,000 |
| 3 | \$18,000 | \$18,000 | \$14,400 |
| 4 | \$18,000 | \$12,000 | \$8,640 |
| 5 | \$18,000 | \$6,000 | \$2,960 |
| **Total** | **\$90,000** | **\$90,000** | **\$90,000** |

SYD uses a denominator of 15 (5 × 6 ÷ 2), so Year 1 is 5/15 of \$90,000. DDB uses a 40% rate (2 × 1/5) applied to beginning book value: \$100,000 in Year 1, \$60,000 in Year 2, and so on. Book value at the start of Year 5 is \$12,960, so Year 5 DDB depreciation is limited to \$2,960, which brings book value down to the \$10,000 salvage value and no lower. Every method depreciates the same \$90,000 in total; only the timing differs.

Assets are rarely bought on January 1. When one is placed in service during the year, the usual approach is to depreciate it to the nearest month: the first year gets a full year's charge times the fraction of the year the asset was in service. Under the declining balance method, every later year then applies the rate to the book value at the start of that year, just as before. If Panda had bought the equipment on July 1, Year 1, DDB depreciation would be \$20,000 for Year 1 (\$100,000 × 40% × 6/12) and \$32,000 for Year 2 ((\$100,000 - \$20,000) × 40%).

<MultipleChoice>

On April 1, Year 1, Kodiak Corp. bought a machine for \$120,000. The machine has an estimated useful life of five years and a salvage value of \$12,000. Kodiak uses the double-declining-balance method and computes depreciation for partial years to the nearest month. What amount should Kodiak report as depreciation expense for the year ended December 31, Year 2?

- \$21,600
  > This is straight-line depreciation (\$108,000 ÷ 5). Kodiak uses the double-declining-balance method.
- \$28,800
  > This takes a full year of depreciation in Year 1 (\$48,000). The machine was in service for only nine months of Year 1, so Year 1 depreciation is \$36,000, and Year 2 starts from a higher book value.
- \$30,240
  > This subtracts the salvage value before applying the rate. The declining balance rate applies to the full book value; salvage value only sets the floor the book value cannot go below.
- [o] \$33,600
  > Year 1 depreciation is \$36,000 (\$120,000 × 40% × 9/12), so book value at January 1, Year 2, is \$84,000, and Year 2 depreciation is \$84,000 × 40%.

The DDB rate is 40% (2 × 1/5). Year 1 covers nine months: \$120,000 × 40% × 9/12 = \$36,000. Year 2 applies the full rate to the \$84,000 book value at the start of the year: \$33,600. Book value at the end of Year 2 is \$50,400, still well above the \$12,000 salvage value, so no limit applies yet.

</MultipleChoice>

### Component and Composite Depreciation {/* #component-and-composite-depreciation */}

**Component depreciation** depreciates each significant part of an asset separately, such as an aircraft's engines and its airframe. U.S. GAAP permits it but does not require it.

**Composite (or group) depreciation** goes the other way, depreciating a group of similar assets with a single rate:

$$
\text{Composite rate} = \frac{\text{Total annual depreciation}}{\text{Total cost}} \qquad \text{Composite life} = \frac{\text{Total depreciable base}}{\text{Total annual depreciation}}
$$

Under composite depreciation, **no gain or loss** is recognized when an individual asset is retired. The asset's cost is removed, the proceeds are recorded, and the difference goes to accumulated depreciation.

<MultipleChoice>

Kodiak Corp. depreciates its fleet of delivery trucks by the composite method at 18% of cost a year. On January 1, Year 3, it retired a truck that it had bought on January 1, Year 1, for \$40,000, and sold the truck for \$12,000. On its own, the truck had an estimated useful life of four years and a salvage value of \$4,000. What amount, if any, should Kodiak report as a loss on the retirement?

- [o] \$0
  > Under composite depreciation, no gain or loss is recognized when an individual asset is retired. The difference between the truck's cost and the proceeds goes to accumulated depreciation.
- \$10,000
  > This computes the truck's own book value from its four-year life and salvage value (\$40,000 - \$18,000 = \$22,000). The group is depreciated as a whole, so no book value is tracked for one truck.
- \$13,600
  > This applies the composite rate to the truck alone for two years, giving a book value of \$25,600. Composite depreciation does not track individual book values, so no loss is measured.
- \$28,000
  > This is cost less proceeds, with no allowance for depreciation. Under the composite method, that \$28,000 is debited to accumulated depreciation, not to a loss.

Under composite (group) depreciation, the group shares one accumulated depreciation account, so no gain or loss is recognized when an individual asset is retired. Kodiak removes the truck's cost, records the cash, and debits the difference to accumulated depreciation:

```journal
Jan 1, Year 3
Dr. Cash[a] 12,000
Dr. Accumulated depreciation[ca] 28,000
    Cr. Trucks[a] 40,000
```

</MultipleChoice>

## Depletion of Natural Resources {/* #depletion-of-natural-resources */}

Natural resources such as oil, gas, minerals, and timber are consumed as they are extracted, so their cost is allocated through **depletion**, using the units-of-production approach:

$$
\text{Depletion per unit} = \frac{\text{Cost} + \text{Development costs} + \text{Restoration costs} - \text{Residual value}}{\text{Total estimated units}}
$$

Bear Co. pays \$5,000,000 for mineral rights, incurs \$500,000 of development costs, and records an asset retirement obligation for restoration with a present value of \$300,000. It estimates 2,000,000 recoverable tons and extracts 250,000 tons in Year 1:

$$
\text{Depletion per ton} = \frac{\$5{,}000{,}000 + \$500{,}000 + \$300{,}000}{2{,}000{,}000} = \$2.90
$$

Year 1 depletion is \$725,000 (250,000 × \$2.90). Depletion is a product cost. It is charged to inventory and becomes part of cost of goods sold when the ore is sold:

```journal
Dr. Inventory (ore)[a]           725,000
    Cr. Accumulated depletion[ca]    725,000
```

<MultipleChoice>

In Year 1, Kodiak Corp. paid \$4,800,000 for the rights to a mine and spent \$600,000 to develop it. Kodiak must restore the site when mining ends, and it recorded an asset retirement obligation at the restoration costs' present value of \$400,000 (undiscounted, \$1,000,000). After restoration, the land will be worth \$300,000. Kodiak estimates that the mine holds 2,500,000 tons of ore. In Year 1, Kodiak extracted 300,000 tons and sold 240,000 tons. What amount of depletion should Kodiak include in its Year 1 cost of goods sold?

- \$489,600
  > This leaves out the asset retirement obligation. The present value of the required restoration costs is part of the cost of the mine, so it is depleted with the rest.
- [o] \$528,000
  > The depletion rate is \$2.20 a ton, (\$4,800,000 + \$600,000 + \$400,000 - \$300,000) ÷ 2,500,000, and cost of goods sold carries the depletion on the 240,000 tons sold.
- \$556,800
  > This does not subtract the land's \$300,000 residual value. Only the cost Kodiak will not recover is depleted.
- \$660,000
  > This is the depletion on all 300,000 tons extracted. Depletion is a product cost, so the \$132,000 on the 60,000 unsold tons stays in inventory until that ore is sold.

The depletion base is \$4,800,000 + \$600,000 + \$400,000 - \$300,000 = \$5,500,000, or \$2.20 a ton over 2,500,000 tons. The asset retirement obligation enters at its present value, not the \$1,000,000 undiscounted amount. Year 1 depletion of \$660,000 (300,000 × \$2.20) is charged to inventory; \$528,000 (240,000 × \$2.20) moves to cost of goods sold as the ore is sold, and \$132,000 remains in ending inventory.

</MultipleChoice>

## Impairment of Assets Held for Use {/* #impairment-of-assets-held-for-use */}

An asset's carrying amount should not exceed what the company can recover from it. Under ASC 360, a long-lived asset held for use is tested for impairment whenever events or changes in circumstances (**triggering events**) indicate that its carrying amount may not be recoverable. Examples include a significant drop in the asset's market price, a major adverse change in how it is used, or a history of operating losses tied to it. The test has two steps:

```mermaid
graph TD
    A[Triggering event occurs] --> B{"Step 1: Recoverability test"}
    B -->|Undiscounted cash flows ≥ carrying amount| C[No impairment]
    B -->|Undiscounted cash flows < carrying amount| D{"Step 2: Measurement"}
    D --> E[Impairment loss =<br/>carrying amount minus fair value]
```

In **Step 1**, compare the asset's carrying amount with the sum of its **undiscounted** expected future cash flows. If the cash flows are lower, the carrying amount is not recoverable. In **Step 2**, write the asset down to **fair value**. The loss is the carrying amount minus fair value. Notice that the two steps use different yardsticks: undiscounted cash flows decide whether there is an impairment, and fair value decides how much. An asset that does not produce cash flows on its own, such as one machine on a production line, is tested as part of an **asset group**: the lowest level at which its cash flows are largely independent of other assets' cash flows, such as the whole plant.

Cub Entertainment owns a theme park ride with a carrying amount of \$800,000. Because attendance has declined, it estimates undiscounted future cash flows of \$600,000 and a fair value of \$500,000. The ride fails the recoverability test (\$600,000 is less than \$800,000), so Cub recognizes a loss of \$300,000 (\$800,000 - \$500,000):

```journal
Dr. Impairment loss[lo]          300,000
    Cr. Accumulated depreciation[ca] 300,000
```

The \$500,000 carrying amount becomes the asset's new cost basis, and depreciation continues over the remaining useful life. For assets held for use, impairment losses are **never reversed** under U.S. GAAP, even if fair value later recovers.

<MultipleChoice>

Demand for a product made on one of Grizzly Inc.'s machines falls sharply in Year 2, so Grizzly tests the machine for impairment at December 31, Year 2. Grizzly plans to keep using the machine. The following information relates to the machine at that date:

| Item | Amount |
|---|---:|
| Cost | \$800,000 |
| Accumulated depreciation | 300,000 |
| Expected undiscounted future net cash flows | 430,000 |
| Fair value | 360,000 |
| Costs to sell | 10,000 |

What amount should Grizzly report as an impairment loss for Year 2?

- \$70,000
  > This is the shortfall of undiscounted cash flows (\$430,000) below the carrying amount (\$500,000). That comparison only shows that an impairment exists; the loss is measured with fair value.
- [o] \$140,000
  > The carrying amount of \$500,000 is not recoverable from \$430,000 of undiscounted cash flows, so the machine is written down to its fair value of \$360,000.
- \$150,000
  > This writes the machine down to fair value less costs to sell (\$350,000). Costs to sell enter the measurement only for assets held for sale, and Grizzly plans to keep using this one.
- \$440,000
  > This compares fair value with the machine's original cost. The test uses the carrying amount, which is cost less accumulated depreciation.

The machine's carrying amount is \$500,000 (\$800,000 - \$300,000). It fails the recoverability test because its undiscounted future cash flows of \$430,000 are less than \$500,000. The loss is the carrying amount minus fair value: \$500,000 - \$360,000 = \$140,000. The \$360,000 becomes the machine's new cost basis, and the loss is never reversed, even if fair value recovers.

</MultipleChoice>

## Assets Held for Sale {/* #assets-held-for-sale */}

An asset (or group of assets) that a company plans to sell is classified as **held for sale** when **all** of the following criteria are met:

1. Management, with the authority to approve the action, commits to a plan to sell.
2. The asset is available for immediate sale in its present condition, subject only to usual and customary terms.
3. An active program to locate a buyer has begun.
4. The sale is probable and is expected to be completed within one year (with limited exceptions for delays outside the company's control).
5. The asset is being actively marketed at a price that is reasonable compared with its current fair value.
6. It is unlikely that the plan will change significantly or be withdrawn.

If any criterion is not met, the asset continues to be classified as held for use, depreciated, and tested for impairment under the held-for-use model.

An asset held for sale is measured at the **lower of its carrying amount or fair value less costs to sell**, and it is presented separately on the balance sheet. Depreciation stops once the asset is classified as held for sale.

| Feature | Held for Use | Held for Sale |
|---------|-------------|-------------------|
| Depreciation | Continues | **Ceases** |
| Impairment measurement | Write down to fair value | Write down to fair value **less costs to sell** |
| Subsequent recovery | Not permitted | **Permitted**, up to the cumulative loss recognized while held for sale |

Sloth Security commits to selling an office building and meets all six criteria on June 30. The building has a carrying amount of \$410,000, a fair value of \$400,000, and estimated costs to sell of \$25,000. It is written down to \$375,000, and Sloth recognizes a \$35,000 loss:

```journal
Jun 30
Dr. Loss on write-down of asset held for sale[lo] 35,000
    Cr. Building held for sale[a]                35,000
```

If fair value less costs to sell rises to \$395,000 at year-end, Sloth recognizes a \$20,000 gain. If it rose to \$420,000, the gain would be limited to \$35,000, the loss previously recognized, so the building would never be carried above its \$410,000 carrying amount at the date it was classified as held for sale.

<MultipleChoice>

On September 30, Year 2, Polar Co. committed to a plan to sell a warehouse, and the warehouse met all the criteria for classification as held for sale that day. The warehouse cost \$900,000, had accumulated depreciation of \$380,000 at January 1, Year 2, and was depreciated at \$40,000 a year. Its fair values and estimated costs to sell were:

| Date | Fair value | Costs to sell |
|---|---:|---:|
| September 30, Year 2 | \$470,000 | \$20,000 |
| December 31, Year 2 | 525,000 | 25,000 |

The warehouse was still unsold at December 31, Year 2. What amount should Polar report for the warehouse held for sale in its December 31, Year 2, balance sheet?

- \$450,000
  > This keeps the September 30 write-down in place. An asset held for sale is remeasured at each reporting date, and an increase in fair value less costs to sell is recognized up to the losses previously recognized.
- \$480,000
  > This keeps depreciating the warehouse through December 31 (\$900,000 - \$420,000). Depreciation stops when an asset is classified as held for sale, so the carrying amount on September 30 was \$490,000.
- [o] \$490,000
  > The warehouse was written down by \$40,000, from \$490,000 to \$450,000, on September 30. The year-end recovery can be recognized only up to that \$40,000 loss.
- \$500,000
  > This is fair value less costs to sell at year-end. A recovery is limited to the cumulative loss previously recognized, so the warehouse cannot go above \$490,000.

On September 30, after nine months of depreciation (\$30,000), the carrying amount was \$900,000 - \$380,000 - \$30,000 = \$490,000. Fair value less costs to sell was \$450,000, so Polar recognized a \$40,000 loss and stopped depreciating. At December 31, fair value less costs to sell was \$500,000, but the gain is limited to the \$40,000 loss previously recognized, so the warehouse is reported at \$490,000.

</MultipleChoice>

<MultipleChoice>

On November 15, Year 2, Polar Co.'s board, which has the authority to approve the action, committed to a plan to sell Polar's headquarters building, and a broker began looking for a buyer. Which of the following facts, if true at December 31, Year 2, would prevent Polar from classifying the building as held for sale?

- Polar has listed the building at a price close to its fair value
  > Marketing the asset at a price that is reasonable compared with its current fair value is one of the criteria, so this supports classification as held for sale.
- Polar expects to complete the sale within about nine months
  > The sale must be probable and expected to be completed within one year. Nine months meets that criterion.
- Polar will need a few weeks after a sale to move its staff out
  > The time needed to vacate a building after a sale is usual and customary, so the building is still available for immediate sale in its present condition.
- [o] Polar will not vacate until its new headquarters is built
  > Polar is imposing a delay of its own, so the building is not available for immediate sale in its present condition. It stays held for use, and Polar keeps depreciating it.

All six criteria must be met for an asset to be classified as held for sale. One is that the asset is available for immediate sale in its present condition, subject only to terms that are usual and customary for such sales. A few weeks to move out after a sale is customary, but keeping the building until a replacement is built is a delay Polar imposes, so the building remains held for use: Polar continues to depreciate it and tests it for impairment under the held-for-use model.

</MultipleChoice>

## Disposals {/* #disposals */}

To record a disposal, first record depreciation up to the disposal date. Then remove the asset's cost and accumulated depreciation, and recognize a gain or loss for the difference between any proceeds and book value.

Sloth Security sells equipment with a cost of \$50,000 and accumulated depreciation of \$35,000 for \$20,000. Book value is \$15,000, so the gain is \$5,000:

```journal
Dr. Cash[a]                       20,000
Dr. Accumulated depreciation[ca]  35,000
    Cr. Equipment[a]                  50,000
    Cr. Gain on sale of equipment[g]   5,000
```

A fully depreciated asset that is scrapped with no proceeds produces no gain or loss; the entry simply removes the cost and the accumulated depreciation.

An **involuntary conversion**, such as the destruction of an asset by fire, is treated the same way, with the insurance proceeds in place of sale proceeds. If equipment with a book value of \$15,000 (cost \$50,000, accumulated depreciation \$35,000) is destroyed and the insurer pays \$60,000, the gain is \$45,000. Under U.S. GAAP, the gain or loss is recognized even if the proceeds are reinvested in replacement property.

```journal
Dr. Cash (insurance proceeds)[a]   60,000
Dr. Accumulated depreciation[ca]   35,000
    Cr. Equipment[a]                   50,000
    Cr. Gain on involuntary conversion[g]  45,000
```

<MultipleChoice>

Panda Industries bought a machine on January 1, Year 1, for \$150,000. It depreciates the machine by the straight-line method over 10 years with a \$10,000 salvage value and computes depreciation for partial years to the nearest month. On September 30, Year 4, a fire destroyed the machine. In October, Year 4, Panda's insurer paid \$120,000, and Panda used the proceeds and other cash to buy a replacement machine for \$135,000. What amount, if any, should Panda report as a gain on the involuntary conversion in its Year 4 income statement?

- \$0
  > This defers the gain because the proceeds were reinvested, which the tax law allows. Under U.S. GAAP, an involuntary conversion is a disposal, and its gain is recognized even if the proceeds buy replacement property.
- \$12,000
  > This leaves out depreciation for the nine months of Year 4 before the fire. Depreciation is recorded up to the disposal date before the gain or loss is computed.
- [o] \$22,500
  > The machine's book value on September 30, Year 4, was \$97,500 (\$150,000 less 3.75 years of \$14,000 depreciation), and the insurance proceeds exceeded it by \$22,500.
- \$26,000
  > This records a full year of depreciation for Year 4. The machine was in service for only nine months of Year 4, so that year's depreciation is \$10,500, not \$14,000.

Annual depreciation is (\$150,000 - \$10,000) ÷ 10 = \$14,000. Accumulated depreciation at September 30, Year 4, covers three years and nine months: \$52,500. Book value is \$97,500, and the gain is \$120,000 - \$97,500 = \$22,500:

```journal
Dr. Cash (insurance proceeds)[a] 120,000
Dr. Accumulated depreciation[ca] 52,500
    Cr. Equipment[a] 150,000
    Cr. Gain on involuntary conversion[g] 22,500
```

The replacement machine is a separate purchase, recorded at its \$135,000 cost.

</MultipleChoice>

## Rollforwards and Subledger Reconciliations {/* #rollforwards-and-subledger-reconciliations */}

A **PP&E rollforward** explains the change in gross cost and accumulated depreciation from the beginning of the year to the end. Each column follows the same pattern: beginning balance, plus additions, less disposals, equals ending balance. Net PP&E is gross cost less accumulated depreciation.

Grizzly Inc. reports the following for the year:

| | Gross cost | Accumulated depreciation | Net |
|---|---:|---:|---:|
| Beginning balance | \$900,000 | \$(300,000) | \$600,000 |
| Additions (purchases) | 150,000 | | 150,000 |
| Depreciation expense | | (80,000) | (80,000) |
| Disposals | (60,000) | 45,000 | (15,000) |
| **Ending balance** | **\$990,000** | **\$(335,000)** | **\$655,000** |

The disposal row removes the asset's full cost and its accumulated depreciation, so the net effect is the asset's \$15,000 book value. Any proceeds and gain or loss appear in cash and the income statement, not in the rollforward.

The fixed asset subledger lists each asset with its cost, accumulated depreciation, and location, and its totals should agree with the general ledger. When they do not, common causes are an asset disposed of in the field but never removed from the records, a repair that was capitalized (or an improvement that was expensed), an addition recorded in the ledger but not the subledger, and depreciation computed on the wrong life or method. Each difference should be traced to its source before the general ledger is adjusted. [Exercise 4 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-4-grizzly-inc-property-plant-and-equipment) rolls Grizzly's balances forward another year, with a transfer from construction in progress, a sale, a retirement, and an impairment, and reconciles a fixed asset register that disagrees with the general ledger.

<MultipleChoice>

Kodiak Corp.'s equipment records show the following for Year 2:

| Item | Amount |
|---|---:|
| Equipment at cost, January 1 | \$900,000 |
| Equipment at cost, December 31 | 980,000 |
| Purchases of equipment during Year 2 | 150,000 |
| Accumulated depreciation, January 1 | 300,000 |
| Accumulated depreciation, December 31 | 340,000 |

During Year 2, Kodiak sold equipment for \$20,000 in cash and reported a \$6,000 loss on the sale. There were no other disposals. What amount should Kodiak report as depreciation expense on equipment for Year 2?

- \$40,000
  > This is only the net increase in accumulated depreciation. The sale removed the sold equipment's accumulated depreciation, so the year's depreciation expense also had to replace that amount.
- [o] \$84,000
  > The equipment sold cost \$70,000 and had a book value of \$26,000, so \$44,000 of accumulated depreciation was removed. Depreciation is \$340,000 - \$300,000 + \$44,000.
- \$90,000
  > This treats the \$20,000 of proceeds as the book value of the equipment sold. Book value is the proceeds plus the \$6,000 loss, or \$26,000.
- \$96,000
  > This treats the \$6,000 loss as a gain, giving a book value of \$14,000. When a sale produces a loss, book value is higher than the proceeds.

Roll each column forward. Cost: \$900,000 + \$150,000 - disposals = \$980,000, so the equipment sold cost \$70,000. Its book value was \$20,000 + \$6,000 = \$26,000, so its accumulated depreciation was \$70,000 - \$26,000 = \$44,000. Accumulated depreciation: \$300,000 + depreciation - \$44,000 = \$340,000, so depreciation expense is \$84,000.

</MultipleChoice>

## Summary {/* #summary */}

| Topic                          | Key Rule                                        |
| ------------------------------ | ----------------------------------------------- |
| Initial measurement            | Historical cost (all costs to ready for use)    |
| Land                           | Never depreciated                               |
| Basket purchase                | Allocate by relative fair value                 |
| Capitalized interest           | WAAE × interest rate; capped at actual interest |
| Ordinary repairs               | Expense                                         |
| Improvements and extraordinary repairs | Capitalize                              |
| Depletion                      | Units-of-production method                      |
| Impairment (held for use)      | Undiscounted cash flow test, then write down to fair value; no reversal |
| Held for sale                  | Six criteria; lower of carrying amount or fair value less costs to sell; no depreciation; recovery allowed up to prior losses |
| Disposal                       | Gain or loss = proceeds minus book value        |
