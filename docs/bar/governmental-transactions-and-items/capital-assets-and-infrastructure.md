---
uid: bar-capital-assets-and-infrastructure
---

# Capital Assets and Infrastructure Assets

A city's largest resources are usually things it cannot easily sell: roads, bridges, water mains, fire stations, and the land under them. These are its **capital assets**, and **infrastructure** (long-lived assets that are stationary and can be preserved far longer than most assets, such as roads and sewer systems) is often the biggest share. How a government reports them depends on which statements you are looking at. The government-wide and proprietary fund statements capitalize and depreciate them, while the governmental funds treat their purchase as spending.

The BAR blueprint asks you to identify the capital assets reported in the government-wide statements and to calculate net capital assets (land, buildings and improvements, machinery and equipment, and leases) with the journal entries for initial measurement, depreciation, and amortization. This chapter covers the categories of capital assets, how they are measured and depreciated, construction in progress, leases, the modified approach for infrastructure, and the note disclosures.

---

## What Counts as a Capital Asset {/* #what-counts-as-a-capital-asset */}

Capital assets are tangible and intangible assets used in operations with initial useful lives extending beyond one reporting period. Each government sets a **capitalization threshold** (for example, \$5,000 per item) below which purchases are simply expensed.

| Category | Examples | Depreciated or amortized? |
|---|---|---|
| **Land** and land improvements with indefinite lives | Parcels, right-of-way easements | No |
| **Buildings and improvements** | City hall, fire stations, libraries | Yes |
| **Improvements other than buildings** | Parking lots, fencing, landscaping | Yes |
| **Machinery and equipment** | Vehicles, computers, furniture | Yes |
| **Infrastructure** | Roads, bridges, tunnels, water and sewer systems | Yes, unless the modified approach is used |
| **Construction in progress** | Projects not yet placed in service | No, until completed |
| **Lease assets** (lessee) | Leased office space, leased equipment | Yes, amortized |
| **Other intangible assets** | Software, easements with finite terms, water rights | Yes if finite-lived |

**Works of art and historical treasures** are capital assets too, and they are generally capitalized. The exception is a collection that is held for public exhibition or research rather than financial gain, is protected and preserved, and is subject to a policy that proceeds from any sale be used to buy other collection items. A government is encouraged, but not required, to capitalize a collection that meets all three conditions. Capitalized items that are inexhaustible, such as a famous painting, are not depreciated.

---

## Where Capital Assets Are Reported {/* #where-capital-assets-are-reported */}

| Reporting level | Capital assets reported? | Depreciation reported? |
|---|---|---|
| Government-wide statements | Yes | Yes |
| Proprietary fund statements | Yes | Yes |
| Fiduciary fund statements | Yes, if the fund holds any | Yes |
| Governmental fund statements | **No** | **No** |

When a governmental fund (the General Fund or a capital projects fund) buys a capital asset, it records an **expenditure**, not an asset. The asset enters the government-wide statements through the conversion adjustments described in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md).

---

## Initial Measurement {/* #initial-measurement */}

Capital assets are recorded at **historical cost**, including the charges needed to place the asset into its intended location and condition, such as freight, site preparation, and professional fees. Donated capital assets, and assets received in a service concession arrangement, are recorded at **acquisition value**: the price that would be paid to acquire an asset with equivalent service potential on the acquisition date (an entry price, not fair value).

:::warning[No Capitalized Interest]

Under **GASB 89**, interest incurred during construction is **not** capitalized. It is reported as an expense in the government-wide and proprietary fund statements (and as an expenditure in governmental funds when due). This differs from FASB, where interest during construction is capitalized.

:::

### Example: Purchase of Equipment {/* #example-purchase-of-equipment */}

Bear City buys a fire truck for \$650,000 cash, paid from the General Fund. In the General Fund, the purchase is an expenditure:

```journal
Dr. Expenditures (Capital Outlay)[xp] 650,000
Cr. Cash[a] 650,000
```

In the government-wide statements, the same purchase is an asset:

```journal
Dr. Machinery and Equipment[a] 650,000
Cr. Cash[a] 650,000
```

### Example: Donated Land {/* #example-donated-land */}

A developer donates land for a city park. The land's acquisition value is \$1,200,000. In the government-wide statements, the donation is program revenue (capital grants and contributions) of the culture and recreation function:

```journal
Dr. Land[a] 1,200,000
Cr. Capital Grants and Contributions[r] 1,200,000
```

No entry is made in the governmental funds, because no financial resources were received.

<MultipleChoice>

During Year 2, Grizzly County built a garage for its public works department and placed it in service on November 1, Year 2. The county paid the following:

| Cost | Amount |
|---|--:|
| Payments to the construction contractor | \$3,600,000 |
| Architect and engineering fees | 180,000 |
| Building permits | 20,000 |
| Interest on money borrowed to finance construction, incurred before November 1 | 150,000 |
| Insurance on the garage for the 12 months beginning November 1, Year 2 | 12,000 |

What amount should Grizzly report as the cost of the garage in its government-wide statements?

- \$3,600,000
  > This counts only the contractor's payments. Historical cost includes all the charges needed to place the asset in service, including architect and engineering fees and permits.
- [o] \$3,800,000
  > The contract (\$3,600,000), the architect and engineering fees (\$180,000), and the permits (\$20,000). Under GASB 89, interest incurred during construction is an expense, not part of the cost.
- \$3,812,000
  > This adds the insurance, which covers the period after the garage was placed in service. It is a prepaid item that becomes an expense, not part of the asset's cost.
- \$3,950,000
  > This capitalizes the construction-period interest, as FASB requires for businesses. GASB 89 requires governments to expense interest incurred during construction.

A government records a capital asset at historical cost, which includes the charges needed to place it in its intended location and condition: \$3,600,000 + \$180,000 + \$20,000 = \$3,800,000. Under GASB 89, interest incurred before the end of construction is not capitalized; it is reported as an expense in the government-wide statements. Insurance for the period after the garage entered service is an operating cost.

</MultipleChoice>

---

## Depreciation {/* #depreciation */}

Capital assets with finite useful lives are depreciated, and intangible assets (including lease assets) are amortized, in the government-wide and proprietary fund statements. Any systematic and rational method may be used; straight-line is the most common.

$$
\text{Annual Depreciation (Straight-Line)} = \frac{\text{Cost} - \text{Salvage Value}}{\text{Useful Life}}
$$

Bear City's \$650,000 fire truck has a salvage value of \$50,000 and a useful life of 10 years:

$$
\text{Depreciation} = \frac{\$650{,}000 - \$50{,}000}{10} = \$60{,}000 \text{ per year}
$$

```journal
Dr. Depreciation Expense (Public Safety)[x] 60,000
Cr. Accumulated Depreciation (Machinery and Equipment)[ca] 60,000
```

In the statement of activities, depreciation is charged to the **function** that uses the asset, here public safety. Depreciation of an asset that serves essentially all functions, such as city hall, may be reported as a separate "unallocated depreciation" line. Depreciation of general infrastructure is usually charged to the function that builds and maintains it (often public works) or shown as a separate line.

---

## Construction in Progress {/* #construction-in-progress */}

Costs of a project that is not finished accumulate in **construction in progress (CIP)**, which is not depreciated. When the project is placed in service, CIP is reclassified to the proper asset class and depreciation begins.

Bear City spends \$4,200,000 on a new library in Year 1 and another \$1,800,000 in Year 2, when the library opens. The government-wide entries are:

```journal
Year 1
Dr. Construction in Progress[a] 4,200,000
Cr. Cash[a] 4,200,000
```

```journal
Year 2
Dr. Construction in Progress[a] 1,800,000
Cr. Cash[a] 1,800,000
```

```journal
Year 2
Dr. Buildings[a] 6,000,000
Cr. Construction in Progress[a] 6,000,000
```

---

## Leases (GASB 87) {/* #leases-gasb-87 */}

A government that leases an asset as lessee recognizes a **lease liability** and an intangible right-to-use **lease asset** at the start of the lease. GASB uses the term "lease asset" rather than FASB's "right-of-use asset," and it has a single lessee model: there is no operating and finance lease split. Short-term leases (a maximum possible term of 12 months or less) are exempt.

- The **lease liability** is the present value of the payments expected during the lease term.
- The **lease asset** is the lease liability, plus payments made at or before commencement and initial direct costs needed to place the asset into service, less lease incentives received.
- The lease asset is **amortized** over the shorter of the lease term or the useful life of the underlying asset.

Bear City leases office space for 5 years. The present value of the payments is \$420,000, and there are no other costs or incentives.

```journal
Dr. Lease Asset (Buildings)[a] 420,000
Cr. Lease Liability[l] 420,000
```

Annual amortization is \$420,000 ÷ 5 = \$84,000:

```journal
Dr. Amortization Expense (General Government)[x] 84,000
Cr. Accumulated Amortization (Lease Asset)[ca] 84,000
```

If the lease is paid from a governmental fund, the fund records the lease at commencement as an expenditure (capital outlay) and an other financing source, each equal to the initial lease liability, just as it would for a bond-financed purchase. **Subscription-based IT arrangements** (GASB 96), such as cloud software subscriptions, follow the same pattern with a subscription asset and subscription liability.

**Public-private and public-public partnerships** (GASB 94), such as a contract that lets a private company run a city's parking garage and keep the fees, work differently. The government that hands over the right to operate the facility generally keeps reporting it as a capital asset. A government on the operator side reports an intangible right-to-use asset, which is amortized and, like lease assets, disclosed separately in the capital asset note.

<MultipleChoice>

On January 1, Year 2, Bear City began a four-year lease of road maintenance equipment that has a useful life of eight years. The lease has no purchase option. At commencement, Bear City paid the first annual installment of \$80,000, paid \$6,000 of initial direct costs needed to place the equipment into service, and received a \$10,000 lease incentive from the lessor. The present value of the remaining lease payments is \$300,000. What amount of amortization expense should Bear City report for the lease asset in its Year 2 government-wide statements?

- \$47,000
  > This amortizes the lease asset over the equipment's eight-year useful life. A lease asset is amortized over the shorter of the lease term or the useful life, here four years.
- \$75,000
  > This amortizes only the \$300,000 lease liability. The lease asset also includes the payment made at commencement and the initial direct costs, less the incentive received.
- [o] \$94,000
  > The lease asset is \$300,000 + \$80,000 + \$6,000 - \$10,000 = \$376,000, amortized over the four-year lease term.
- \$99,000
  > This adds the \$10,000 lease incentive to the lease asset. Incentives received from the lessor at or before commencement reduce the lease asset.

Under GASB 87, the lease asset equals the initial lease liability (\$300,000), plus payments made at or before commencement (\$80,000) and initial direct costs needed to place the asset into service (\$6,000), less lease incentives received (\$10,000), or \$376,000. With no purchase option, it is amortized over the shorter of the lease term (four years) or the useful life (eight years): \$376,000 ÷ 4 = \$94,000.

</MultipleChoice>

---

## Calculating Net Capital Assets {/* #calculating-net-capital-assets */}

Net capital assets are historical cost less accumulated depreciation and amortization:

$$
\text{Net Capital Assets} = \text{Historical Cost} - \text{Accumulated Depreciation and Amortization}
$$

**Kodiak County governmental activities capital assets, June 30, 20X5:**

| Category | Cost | Accumulated depreciation or amortization | Net |
|---|--:|--:|--:|
| Land | \$4,500,000 | N/A | \$4,500,000 |
| Buildings | 28,000,000 | (\$8,400,000) | 19,600,000 |
| Improvements other than buildings | 6,200,000 | (2,480,000) | 3,720,000 |
| Machinery and equipment | 9,800,000 | (5,880,000) | 3,920,000 |
| Infrastructure | 52,000,000 | (15,600,000) | 36,400,000 |
| Construction in progress | 3,100,000 | N/A | 3,100,000 |
| Lease assets (buildings) | 2,100,000 | (420,000) | 1,680,000 |
| **Total** | **\$105,700,000** | **(\$32,780,000)** | **\$72,920,000** |

:::tip[Exam Tip]

When computing net capital assets, include every class: land and CIP (which have no accumulated depreciation), infrastructure, and lease assets. The common errors are leaving out CIP or infrastructure, or subtracting depreciation from land.

:::

<MultipleChoice>

Polar County reports the following capital assets for its governmental activities at June 30, Year 2:

| Capital asset class | Cost | Accumulated depreciation or amortization |
|---|--:|--:|
| Land | \$3,000,000 | \$0 |
| Buildings | 20,000,000 | 6,000,000 |
| Infrastructure | 40,000,000 | 12,000,000 |
| Construction in progress | 2,500,000 | 0 |
| Lease asset (equipment) | 1,500,000 | 500,000 |

During the year, Polar also spent \$700,000 on routine repairs and maintenance of its buildings. What amount should Polar report as capital assets, net, in its June 30, Year 2, government-wide statement of net position?

- \$46,000,000
  > This leaves out construction in progress. An unfinished project is a capital asset; it is just not depreciated until it is placed in service.
- \$47,500,000
  > This leaves out the lease asset. A lessee's right-to-use lease asset is a capital asset, reported net of its accumulated amortization.
- [o] \$48,500,000
  > Land \$3,000,000 + buildings \$14,000,000 + infrastructure \$28,000,000 + construction in progress \$2,500,000 + lease asset \$1,000,000.
- \$49,000,000
  > This reports the lease asset at its full cost. Lease assets are amortized, so the \$500,000 of accumulated amortization is subtracted.

Net capital assets are historical cost less accumulated depreciation and amortization, across every class: land and construction in progress (which are not depreciated), buildings, infrastructure, and lease assets. Cost of \$67,000,000 less \$18,500,000 of accumulated depreciation and amortization is \$48,500,000. The \$700,000 of routine repairs and maintenance is an expense, not a capital asset.

</MultipleChoice>

---

## Infrastructure and the Modified Approach {/* #infrastructure-and-the-modified-approach */}

GASB 34 offers an alternative to depreciation for **eligible infrastructure assets** that are part of a network or subsystem. Under the **modified approach**, the government does not depreciate the network. It expenses the costs of preserving it instead, on the theory that a road kept in the same condition year after year has not been "used up."

To use the modified approach, the government must:

1. Manage the assets with an **asset management system** that keeps an up-to-date inventory, performs **condition assessments** (at least every three years) and summarizes the results on a measurement scale, and estimates each year the annual amount needed to maintain and preserve the assets at the condition level the government has established and disclosed.
2. **Document** that the assets are being preserved approximately at or above that condition level.

| Cost | Treatment under the modified approach |
|---|---|
| Preservation and maintenance | Expensed when incurred |
| Additions and improvements that increase capacity or efficiency | Capitalized |
| Depreciation | Not recorded |

If the requirements stop being met, the government begins depreciating the network **prospectively**, as a change in accounting estimate. The condition assessments and the estimated versus actual preservation costs are presented as RSI (see [Required Supplementary Information](../governmental-financial-statements/required-supplementary-information.md)).

<MultipleChoice>

Grizzly County uses the modified approach for its road network and has documented that the roads are preserved at the condition level it established. During Year 2, the county spent:

| Cost | Amount |
|---|--:|
| Resurfacing roads to maintain their condition | \$1,800,000 |
| Pothole and crack repairs | 300,000 |
| Adding a lane to a highway to increase its capacity | 2,500,000 |

Straight-line depreciation on the road network would have been \$1,200,000. What amount should Grizzly report as expense for the road network in its Year 2 government-wide statement of activities?

- \$1,200,000
  > This is the depreciation the county would record without the modified approach. Under the modified approach, no depreciation is recorded; preservation costs are expensed instead.
- [o] \$2,100,000
  > Resurfacing (\$1,800,000) and repairs (\$300,000) preserve the roads, so they are expensed. The new lane adds capacity and is capitalized.
- \$3,300,000
  > This records depreciation on top of the preservation costs. The modified approach replaces depreciation; a government using it does not depreciate the network.
- \$4,600,000
  > This also expenses the new lane. Additions and improvements that increase capacity or efficiency are capitalized, even under the modified approach.

Under the modified approach, an eligible infrastructure network is not depreciated. Costs to preserve it, such as resurfacing and repairs, are expensed as incurred, and costs of additions and improvements that increase its capacity or efficiency are capitalized. Grizzly's expense is \$1,800,000 + \$300,000 = \$2,100,000, and the \$2,500,000 lane is added to infrastructure.

</MultipleChoice>

---

## Impairment {/* #impairment */}

GASB 42 requires a government to evaluate capital assets for **impairment** when events or changes in circumstances suggest that an asset's **service utility** has declined significantly and unexpectedly. Indicators include physical damage, changes in laws or environmental factors, technological obsolescence, a change in the manner or expected duration of use, and construction stoppage. An impairment loss is recognized only if the decline is large and outside the normal life cycle of the asset.

The measurement approach follows the cause:

| Cause | Measurement approach |
|---|---|
| Physical damage | Restoration cost approach |
| Changes in laws, regulations, or environmental factors; technological obsolescence | Service units approach |
| Change in manner or duration of use | Service units approach or deflated depreciated replacement cost approach |
| Construction stoppage | Lower of carrying amount or fair value |

Under the **restoration cost approach**, the loss is not simply the cost of repairs. The current cost to restore the asset is converted to historical-cost terms, for example by applying the ratio of restoration cost to current replacement cost to the asset's carrying amount.

A flood damages a Kodiak County bridge with a carrying amount of \$8,000,000. Restoring it would cost \$2,500,000 today, and replacing it would cost \$12,500,000. Restoration is 20% of replacement cost (\$2,500,000 ÷ \$12,500,000), so the impairment loss is 20% of the carrying amount, or \$1,600,000.

```journal
Dr. Impairment Loss (Public Works)[lo] 1,600,000
Cr. Accumulated Depreciation (Infrastructure)[ca] 1,600,000
```

Any insurance recovery is netted against the loss if it is recognized in the same year; otherwise it is reported as revenue when it is realized or realizable.

<MultipleChoice>

In Year 2, a fire damaged Polar County's community center. The decline in the building's service utility is significant and unexpected. Before the fire, the building had a carrying amount of \$6,000,000. Restoring it would cost \$1,500,000 today, and replacing it would cost \$10,000,000. Polar received a \$400,000 insurance recovery for the damage in Year 2. What amount should Polar report as the impairment loss, net of the insurance recovery, in its Year 2 government-wide statements?

- [o] \$500,000
  > The impairment loss is 15% of the \$6,000,000 carrying amount, or \$900,000, less the \$400,000 insurance recovery received in the same year.
- \$900,000
  > This is the impairment loss before the insurance recovery. A recovery realized in the same year as the loss is netted against it.
- \$1,100,000
  > This uses the \$1,500,000 restoration cost, less the recovery, as the loss. The restoration cost approach converts restoration cost to historical-cost terms by its ratio to current replacement cost.
- \$1,500,000
  > This treats the current restoration cost as the loss and ignores the insurance recovery. The loss is measured in historical-cost terms and netted with a same-year recovery.

Physical damage is measured with the restoration cost approach. Restoration cost is 15% of replacement cost (\$1,500,000 ÷ \$10,000,000), so the impairment loss is 15% of the \$6,000,000 carrying amount, or \$900,000. Because the \$400,000 insurance recovery was received in the same year, it is netted against the loss, leaving \$500,000.

</MultipleChoice>

---

## Note Disclosures {/* #note-disclosures */}

The capital asset note presents a rollforward (beginning balance, increases, decreases, ending balance) by major class, for governmental and business-type activities separately, with depreciation expense charged to each function. Under **GASB 104** (testable since July 1, 2025), the note must show lease assets (GASB 87), the intangible right-to-use assets an operator recognizes in a partnership (GASB 94), subscription assets (GASB 96), and other intangible assets separately from owned assets. It must also disclose **capital assets held for sale**: those the government has decided to pursue the sale of, when the sale is probable within one year of the statement date. For them, the note gives historical cost and accumulated depreciation by major class and the carrying amount of any debt they secure. The details are in [Notes to Financial Statements](../governmental-financial-statements/notes-to-financial-statements.md).

---

## Summary of Journal Entries (Government-Wide) {/* #summary-of-journal-entries-government-wide */}

| Transaction | Debit | Credit |
|---|---|---|
| Purchase a capital asset | Capital asset (by class) | Cash |
| Receive a donated capital asset | Capital asset | Capital grants and contributions (program revenue) |
| Record depreciation | Depreciation expense (by function) | Accumulated depreciation |
| Accumulate construction costs | Construction in progress | Cash or contracts payable |
| Complete a project | Capital asset (by class) | Construction in progress |
| Begin a lease | Lease asset | Lease liability |
| Amortize a lease asset | Amortization expense | Accumulated amortization |
| Record an impairment | Impairment loss | Accumulated depreciation (or the asset) |
