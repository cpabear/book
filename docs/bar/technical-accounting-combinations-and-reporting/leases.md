---
uid: bar-leases
---

# Leases

FAR covers ASC 842 from the lessee's side: right-of-use assets, lease liabilities, and the split between finance and operating leases (see the FAR [Lease Accounting](../../far/special-topics-and-transactions/lease-accounting.md) chapter, which this chapter builds on). BAR turns the lease around and looks at it from the **lessor's** side, and it adds two kinds of judgment: accounting for a **sale and leaseback** and reading a **lease agreement** to decide how the lessee should account for it. The 2027 BAR blueprint (Area II, Group I) asks you to identify the lessor classification criteria, calculate lessor balances and lease income and prepare the lessor's entries, prepare the seller-lessee's entries in a sale and leaseback, and interpret an agreement to prepare the lessee's entries. This chapter takes those tasks in that order.

---

## How a Lessor Classifies a Lease {/* #how-a-lessor-classifies-a-lease */}

A lessee has two lease categories; a lessor has three: **sales-type**, **direct financing**, and **operating**. The classification decides whether the lessor keeps the asset on its books or replaces it with a receivable, and whether it recognizes any profit at the start.

### Step 1: The Five Sales-Type Criteria {/* #step-1-the-five-sales-type-criteria */}

The lessor first applies the same five criteria a lessee uses. If **any one** is met, the lease is a **sales-type lease**, because the lessee has effectively bought the asset.

| Criterion | Test |
| --- | --- |
| **Ownership transfer** | Title transfers to the lessee by the end of the lease term |
| **Purchase option** | The lessee has an option to buy the asset that it is reasonably certain to exercise |
| **Lease term** | The lease term is a major part (75% or more is a common benchmark) of the asset's remaining economic life |
| **Present value** | The present value of the lease payments plus any residual value guaranteed by the **lessee** is substantially all (90% or more is a common benchmark) of the asset's fair value |
| **Specialized asset** | The asset is so specialized that it has no alternative use to the lessor at the end of the term |

Many textbooks remember these as **OWNES**: Ownership, Written purchase option, Ninety percent, Economic life, Specialized.

### Step 2: The Direct Financing Test {/* #step-2-the-direct-financing-test */}

If none of the five is met, the lease is a **direct financing lease** if **both** of these are true:

1. The present value of the lease payments plus any residual value guaranteed by the lessee **or any third party unrelated to the lessor** is substantially all of the asset's fair value.
2. It is **probable** that the lessor will collect the lease payments plus any amount needed to satisfy a residual value guarantee.

The difference from Step 1 is the third-party guarantee. A residual value guarantee from an insurance company, for example, counts in the direct financing test but not in the sales-type test. So a lease that fails the 90% test in Step 1 can still be a direct financing lease when a third party guarantees the residual.

### Step 3: Otherwise, Operating {/* #step-3-otherwise-operating */}

A lease that is neither sales-type nor direct financing is an **operating lease**. One more rule applies here: if a lease has variable payments that do not depend on an index or rate, and classifying it as sales-type or direct financing would produce a selling loss at commencement, the lessor classifies it as an operating lease.

```mermaid
graph TD
    A["Lease contract,<br/>lessor's view"] --> B{"Any of the five<br/>sales-type criteria met?"}
    B -->|Yes| C["Sales-type lease"]
    B -->|No| D{"PV of payments and lessee<br/>or third-party guarantee<br/>at least 90% of FV, and<br/>collection probable?"}
    D -->|"Both met"| E["Direct financing lease"]
    D -->|"Either not met"| F["Operating lease"]
    style C fill:#cfe2f3,stroke:#333
    style E fill:#d9ead3,stroke:#333
    style F fill:#fff2cc,stroke:#333
```

Because both parties apply the same five criteria, a lease that is a finance lease to the lessee is usually a sales-type lease to the lessor. The answers can differ when the two use different discount rates (a lessee often uses its incremental borrowing rate) or different estimates.

<MultipleChoice>

Bear Co. is the lessor in four equipment leases. None transfers ownership, includes a purchase option, or involves a specialized asset, and in each, collection of the lease payments and of any guaranteed residual is probable. Present values are at the rate implicit in each lease, as a percentage of the equipment's fair value:

| Lease | Lease term as a share of economic life | PV of lease payments | PV of residual value guarantee |
|---|---:|---:|---|
| Lease 1 | 90% | 70% | None |
| Lease 2 | 40% | 75% | None |
| Lease 3 | 40% | 75% | 20%, guaranteed by the lessee |
| Lease 4 | 40% | 75% | 20%, guaranteed by an unrelated insurer |

Which lease should Bear classify as a direct financing lease?

- Lease 1
  > A lease term of 90% of the economic life is a major part of it, so the lease-term criterion is met and the lease is sales-type, whatever its present value.
- Lease 2
  > The payments are only 75% of fair value and no one guarantees a residual, so neither the sales-type present value test nor the direct financing test is met. It is an operating lease.
- Lease 3
  > A residual guaranteed by the lessee counts in the sales-type present value test: 75% + 20% = 95%, substantially all of fair value. The lease is sales-type.
- [o] Lease 4
  > The insurer's guarantee does not count in the sales-type present value test (75%), but it does count in the direct financing test (95%), and collection is probable.

A lessor first applies the five sales-type criteria, in which the present value test counts only the lease payments and any residual guaranteed by the lessee. If none is met, the lease is direct financing when the payments plus any residual guaranteed by the lessee or an unrelated third party are substantially all of fair value and collection is probable. Lease 1 meets the lease-term test and Lease 3 the present value test, so both are sales-type. Lease 4 fails every sales-type test but passes the direct financing test through the insurer's guarantee. Lease 2 passes neither test and is an operating lease.

</MultipleChoice>

---

## Sales-Type Leases {/* #sales-type-leases */}

A sales-type lease is treated much like a sale on credit. At commencement, the lessor **derecognizes** the asset, records a **net investment in the lease**, and recognizes any **selling profit or loss**.

The net investment has two parts:

- The **lease receivable**: the present value, at the rate implicit in the lease, of the lease payments, including any residual value guaranteed by the lessee or a third party.
- The **unguaranteed residual asset**: the present value of the part of the expected residual value that no one guarantees.

The selling profit is revenue minus cost of goods sold, where:

- **Revenue** is the fair value of the asset (or, if lower, the lease receivable plus any lease payments received before commencement).
- **Cost of goods sold** is the asset's carrying amount minus the unguaranteed residual asset. The unguaranteed residual is excluded from both revenue and cost because the lessor has not sold that part of the asset; it will get it back.

**Initial direct costs**, such as commissions, are expensed at commencement if the fair value differs from the carrying amount (that is, if there is a selling profit or loss). If fair value equals carrying amount, they are deferred and included in the net investment.

### Example: Bear Co. Sales-Type Lease {/* #example-bear-co-sales-type-lease */}

Bear Co. manufactures a machine at a cost of \$72,000 and leases it to Polar Inc. on January 1. The machine's fair value is \$86,590, the lease term is 5 years (equal to its economic life), payments of \$20,000 are due at the end of each year, the rate implicit in the lease is 5%, and the expected residual value is zero.

Because the lease term equals the economic life, the lease-term criterion is met and the lease is sales-type. The lease receivable is the present value of the payments:

$$
\$20{,}000 \times \frac{1 - (1.05)^{-5}}{0.05} = \$20{,}000 \times 4.32948 = \$86{,}590
$$

With no unguaranteed residual, revenue is \$86,590, cost of goods sold is \$72,000, and the selling profit is \$14,590.

```journal
Jan 1
Dr. Net Investment in Lease[a] 86,590
Cr. Machinery Inventory[a] 72,000
Cr. Selling Profit on Lease[r] 14,590
```

Afterward, the lessor earns **interest income** on the net investment using the effective interest method. Each payment covers the interest and reduces the net investment by the rest:

```journal
Dec 31, Year 1
Dr. Cash[a] 20,000
Cr. Interest Income[r] 4,330
Cr. Net Investment in Lease[a] 15,670
```

| Year | Beginning net investment | Interest (5%) | Payment | Reduction | Ending net investment |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | \$86,590 | \$4,330 | \$20,000 | \$15,670 | \$70,920 |
| 2 | \$70,920 | \$3,546 | \$20,000 | \$16,454 | \$54,466 |
| 3 | \$54,466 | \$2,723 | \$20,000 | \$17,277 | \$37,189 |
| 4 | \$37,189 | \$1,859 | \$20,000 | \$18,141 | \$19,048 |
| 5 | \$19,048 | \$952 | \$20,000 | \$19,048 | \$0 |
| **Total** | | **\$13,410** | **\$100,000** | | |

Total interest income (\$13,410) is the total cash collected (\$100,000) minus the initial net investment (\$86,590). Over the lease, Bear Co. earns \$14,590 of selling profit plus \$13,410 of interest.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp., a manufacturer, leases a machine to Panda Industries for five years, equal to the machine's economic life. The machine cost Kodiak \$150,000 to make, and its fair value is \$200,000. Panda pays equal amounts at the end of each year, and the present value of those payments at the rate implicit in the lease is \$200,000. The expected residual value is zero. Kodiak pays a \$6,000 sales commission to arrange the lease. What amount should Kodiak report as its net investment in the lease on January 1, Year 1?

- \$156,000
  > This is the direct financing treatment, with the profit deferred and the commission included in the net investment. A lease term equal to the economic life makes this a sales-type lease.
- \$194,000
  > This nets the commission against the receivable. The commission is Kodiak's cost, not a reduction of what Panda owes; with a selling profit, it is expensed at commencement.
- [o] \$200,000
  > The lease receivable, the present value of the payments, with no unguaranteed residual. Because fair value differs from carrying amount, the commission is expensed rather than added.
- \$206,000
  > This adds the commission to the net investment. Initial direct costs are deferred only when fair value equals carrying amount; here there is a selling profit, so the \$6,000 is expensed at commencement.

The lease term equals the machine's economic life, so the lease is sales-type. Kodiak derecognizes the machine and records a net investment equal to the lease receivable, \$200,000. Revenue is \$200,000 and cost of goods sold \$150,000, for a \$50,000 selling profit, and because fair value differs from carrying amount, the \$6,000 commission is expensed at commencement:

```journal
Jan 1, Year 1
Dr. Net Investment in Lease[a] 200,000
Cr. Machinery Inventory[a] 150,000
Cr. Selling Profit on Lease[r] 50,000
```

```journal
Jan 1, Year 1
Dr. Commission Expense[x] 6,000
Cr. Cash[a] 6,000
```

</MultipleChoice>

### Variation: An Unguaranteed Residual {/* #variation-an-unguaranteed-residual */}

Now suppose the machine has a 7-year economic life and a fair value of \$94,425, and Bear Co. expects it to be worth \$10,000 when Polar returns it after the 5-year lease. No one guarantees that \$10,000. The payments and the 5% implicit rate are unchanged. The lease term is only 71% of the economic life, but the present value of the payments (\$86,590) is 92% of fair value, so the lease is still sales-type.

| Item | Calculation | Amount |
| --- | --- | ---: |
| Lease receivable | \$20,000 × 4.32948 | \$86,590 |
| Unguaranteed residual asset | \$10,000 × 0.78353 | \$7,835 |
| **Net investment in the lease** | | **\$94,425** |
| Revenue | The lease receivable (lower than fair value) | \$86,590 |
| Cost of goods sold | \$72,000 carrying amount - \$7,835 | \$64,165 |
| **Selling profit** | | **\$22,425** |

The selling profit equals fair value minus carrying amount (\$94,425 - \$72,000), but the unguaranteed residual is left out of both revenue and cost of goods sold. A manufacturer or dealer usually presents the revenue and cost of goods sold separately:

```journal
Jan 1
Dr. Lease Receivable[a] 86,590
Dr. Unguaranteed Residual Asset[a] 7,835
Dr. Cost of Goods Sold[x] 64,165
Cr. Sales Revenue[r] 86,590
Cr. Machinery Inventory[a] 72,000
```

Interest income then accrues on the whole \$94,425 net investment, so the residual asset grows to \$10,000 by the end of the lease.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc., a dealer, leases equipment to Polar Inc. for four years. The equipment cost Grizzly \$140,000, has a fair value of \$189,097, and has an economic life of six years. Polar pays \$50,000 at the end of each year and returns the equipment at the end of the lease. Grizzly expects the equipment to be worth \$20,000 then, and no one guarantees that amount. Collection is probable, the rate implicit in the lease is 6%, and the lease qualifies as a sales-type lease. Present value factors at 6% for four periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.792094 |
| Present value of an ordinary annuity of \$1 | 3.465106 |
| Present value of an annuity due of \$1 | 3.673012 |

What amount should Grizzly report as its net investment in the lease on January 1, Year 1?

- \$173,255
  > This is only the lease receivable, \$50,000 × 3.465106. The net investment also includes the unguaranteed residual asset, the present value of the \$20,000 Grizzly expects to get back.
- [o] \$189,097
  > The lease receivable of \$50,000 × 3.465106 = \$173,255 plus the unguaranteed residual asset of \$20,000 × 0.792094 = \$15,842.
- \$193,255
  > This adds the \$20,000 residual at its undiscounted amount. Grizzly gets the equipment back in four years, so the residual is included at its present value, \$15,842.
- \$200,000
  > This is the undiscounted total of the four payments. The lease receivable is measured at present value, using the rate implicit in the lease.

The net investment in a sales-type lease is the lease receivable (the present value of the lease payments, including any guaranteed residual) plus the unguaranteed residual asset (the present value of the residual that no one guarantees): \$173,255 + \$15,842 = \$189,097. It equals fair value here because the implicit rate is the rate that discounts the payments and the residual to the equipment's fair value. The \$140,000 cost does not affect the net investment, but it sets the selling profit: revenue of \$173,255 less cost of goods sold of \$140,000 - \$15,842 = \$124,158, or \$49,097.

</MultipleChoice>

---

## Direct Financing Leases {/* #direct-financing-leases */}

A direct financing lease is accounted for like a sales-type lease, with one difference: the lessor **does not recognize a selling profit** at commencement. Any profit is deferred and included in the net investment, so it comes into income over the lease term through the interest rate. A selling **loss**, by contrast, is recognized at commencement. Initial direct costs are included in the net investment.

Watch the timing of the payments, in this and any other lease. When payments are due at the start of each year, the first one arrives at commencement and reduces the net investment at once, so the first year's interest is earned only on the balance that remains.

### Example: Bear Co. Direct Financing Lease {/* #example-bear-co-direct-financing-lease */}

Bear Co. buys a delivery truck for \$50,000, its fair value, and leases it to Panda Industries on January 1 for 4 years. The truck's economic life is 8 years. Panda pays \$10,007 at the end of each year and returns the truck at the end of the lease. An insurance company unrelated to Bear Co. guarantees a residual value of \$16,000. The rate implicit in the lease is 4%.

| Test | Result |
| --- | --- |
| Ownership transfer, purchase option, specialized asset | Not met |
| Lease term: 4 / 8 = 50% | Not met |
| Present value of payments: \$10,007 × 3.62990 = \$36,324, or 73% of fair value (the third-party guarantee does not count here) | Not met |
| Direct financing: \$36,324 + PV of the guarantee (\$16,000 × 0.85480 = \$13,677) = \$50,001, or 100% of fair value; collection is probable | **Met** |

The lease is a direct financing lease. Because cost equals fair value, there is no selling profit to defer, and the net investment is \$50,000:

```journal
Jan 1
Dr. Net Investment in Lease[a] 50,000
Cr. Truck[a] 50,000
```

| Year | Beginning net investment | Interest (4%) | Payment | Reduction | Ending net investment |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | \$50,000 | \$2,000 | \$10,007 | \$8,007 | \$41,993 |
| 2 | \$41,993 | \$1,680 | \$10,007 | \$8,327 | \$33,666 |
| 3 | \$33,666 | \$1,347 | \$10,007 | \$8,660 | \$25,006 |
| 4 | \$25,006 | \$1,001 | \$10,007 | \$9,006 | \$16,000 |
| **Total** | | **\$6,028** | **\$40,028** | | |

(Year 4 interest includes a \$1 rounding adjustment.) The Year 1 entry is:

```journal
Dec 31, Year 1
Dr. Cash[a] 10,007
Cr. Interest Income[r] 2,000
Cr. Net Investment in Lease[a] 8,007
```

When the truck comes back at the end of Year 4, Bear Co. reclassifies the remaining net investment to the truck:

```journal
Dec 31, Year 4
Dr. Truck[a] 16,000
Cr. Net Investment in Lease[a] 16,000
```

If the truck were worth less than \$16,000, the insurer would pay Bear Co. the shortfall. Total income over the lease, \$6,028, equals the cash inflows (\$40,028 of payments plus the \$16,000 residual) minus the \$50,000 investment.

<MultipleChoice>

On January 1, Year 1, Bear Co. buys a delivery truck for \$58,707, its fair value, and leases it to Panda Industries for four years. The truck's economic life is 10 years. Panda pays \$14,000 at the beginning of each year, starting January 1, Year 1, and returns the truck at the end of the lease. An insurance company unrelated to Bear guarantees a residual value of \$8,000. The rate implicit in the lease is 5%, and collection is probable. Present value factors at 5% for four periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.822702 |
| Present value of an ordinary annuity of \$1 | 3.545951 |
| Present value of an annuity due of \$1 | 3.723248 |

What amount should Bear report as interest income from the lease for Year 1?

- \$1,906
  > This leaves the guaranteed residual out of the net investment and earns interest only on the payments (\$52,125 - \$14,000). In a direct financing lease, the receivable includes the present value of the residual the insurer guarantees.
- [o] \$2,235
  > The net investment of \$58,707, less the \$14,000 paid at commencement, times 5%.
- \$2,935
  > This earns interest on the full \$58,707. The first payment arrives on January 1, Year 1, at commencement, so it reduces the net investment before any interest accrues.
- \$14,000
  > This treats the lease as operating, with the payment as lease income. Counting the insurer's guarantee, the payments and residual are all of fair value, so the lease is direct financing, and Bear earns interest instead.

The present value of the payments alone is \$14,000 × 3.723248 = \$52,125, about 89% of fair value, so no sales-type criterion is met (the insurer's guarantee does not count there, and the lease term is 40% of the economic life). Adding the guaranteed residual, \$8,000 × 0.822702 = \$6,582, brings the total to \$58,707, all of fair value, and collection is probable, so the lease is direct financing. With cost equal to fair value, there is no profit to defer, and the net investment is \$58,707. The first payment reduces it to \$44,707 at once, so Year 1 interest is \$44,707 × 5% = \$2,235.

</MultipleChoice>

---

## Operating Leases {/* #operating-leases */}

In an operating lease, the lessor has not given up the asset in substance, so it **keeps the asset** on its balance sheet, keeps **depreciating** it, and recognizes **lease income on a straight-line basis** over the lease term (even if the payments are uneven). Initial direct costs are deferred and expensed over the lease term. If collection of the payments is not probable, lease income is limited to the cash received.

### Example: Polar Inc. Leases Office Space {/* #example-polar-inc-leases-office-space */}

Polar Inc. owns an office building that cost \$500,000 (approximately its fair value), has a 25-year useful life, and has no salvage value. On January 1, it leases the building to Sloth Security for 5 years at \$45,000 a year, paid at year-end. The lease term is only 20% of the useful life, and the present value of the payments at 6% (\$45,000 × 4.21236 = \$189,556) is only 38% of fair value. No other criterion is met, so this is an operating lease.

Each year, Polar Inc. records rental income and depreciation. Its net margin is \$45,000 - \$20,000 = \$25,000 a year.

```journal
Dec 31, Year 1
Dr. Cash[a] 45,000
Cr. Lease Income[r] 45,000
```

```journal
Dec 31, Year 1
Dr. Depreciation Expense[x] 20,000
Cr. Accumulated Depreciation (Building)[ca] 20,000
```

<MultipleChoice>

On January 1, Year 1, Polar Inc. leases an office building to Sloth Security for five years under an operating lease. Sloth pays nothing for Year 1 and \$50,000 at the end of each of Years 2 through 5. Polar paid a \$5,000 leasing commission when the lease was signed. The building cost Polar \$480,000 and is depreciated straight-line over a 30-year useful life with no salvage value. Collection of the payments is probable. What net amount should Polar report from the lease and the building in its Year 1 income before income taxes?

- \$19,000
  > This expenses the whole \$5,000 commission in Year 1. In an operating lease, initial direct costs are deferred and expensed over the lease term, \$1,000 a year.
- [o] \$23,000
  > Straight-line lease income of \$40,000 (\$200,000 over five years), less depreciation of \$16,000 and \$1,000 of the commission.
- \$33,000
  > This spreads the payments over only the four years in which Sloth pays (\$50,000 a year). Lease income is recognized straight-line over the whole five-year lease term, including the rent-free year.
- \$39,000
  > This leaves out depreciation. In an operating lease, the lessor keeps the building on its balance sheet and keeps depreciating it, \$16,000 a year.

In an operating lease, the lessor keeps and depreciates the asset and recognizes lease income straight-line over the lease term, even when the payments are uneven. Total payments of 4 × \$50,000 = \$200,000 spread over five years give \$40,000 a year, so Polar recognizes \$40,000 of lease income in Year 1 although it receives no cash, recording a receivable for the accrued rent. Depreciation is \$480,000 ÷ 30 = \$16,000, and the \$5,000 commission is expensed over the five-year term at \$1,000 a year: \$40,000 - \$16,000 - \$1,000 = \$23,000.

</MultipleChoice>

---

## Comparing the Three Lessor Classifications {/* #comparing-the-three-lessor-classifications */}

| Feature | Sales-type | Direct financing | Operating |
| --- | --- | --- | --- |
| When it applies | Any of the five criteria met | None of the five met, but PV with third-party guarantee is substantially all of FV and collection is probable | Neither |
| Underlying asset | Derecognized | Derecognized | Stays on the balance sheet and is depreciated |
| Net investment in the lease | Recognized | Recognized | None |
| Selling profit | Recognized at commencement | Deferred into the interest rate (a loss is recognized at once) | None |
| Income over the term | Interest income | Interest income, including deferred profit | Straight-line lease income, less depreciation |
| Initial direct costs | Expensed if FV differs from carrying amount; otherwise deferred | Included in the net investment | Deferred and expensed over the term |

### Practice: Classify Three Leases {/* #practice-classify-three-leases */}

Bear Co. leases three assets on January 1. None transfers ownership, has a purchase option, or is specialized.

| Asset | Facts | Classification |
| --- | --- | --- |
| Forklift | 6-year lease of a forklift with a 6-year economic life | Sales-type (lease term is the whole economic life) |
| Delivery van | 4-year lease, 10-year life; PV of payments is 73% of FV; a third party guarantees a residual that brings the PV to 98% of FV; collection probable | Direct financing |
| Office furniture | 3-year lease, 15-year life; PV of payments is 36% of FV; no guarantee | Operating |

---

## Sale and Leaseback Transactions {/* #sale-and-leaseback-transactions */}

In a **sale and leaseback**, a company (the **seller-lessee**) sells an asset to another party (the **buyer-lessor**) and immediately leases it back. Companies do this to raise cash while keeping the use of the asset. The accounting turns on one question: did the buyer actually obtain **control** of the asset, so that the transfer is a **sale** under ASC 606?

The transfer is **not** a sale in two common situations:

- The **leaseback is a finance lease** for the seller-lessee (a sales-type lease for the buyer-lessor). In that case, the seller-lessee has kept control of the asset.
- The seller-lessee has an **option to repurchase** the asset, unless the exercise price is the asset's fair value at the time of exercise and substantially similar assets are readily available in the market.

```mermaid
graph TD
    A["Sale and leaseback"] --> B{"Is the transfer a sale<br/>under ASC 606?"}
    B -->|Yes| C["Seller-lessee: derecognize asset,<br/>recognize gain or loss,<br/>account for the leaseback"]
    B -->|No| D["Failed sale: keep the asset,<br/>record a financial liability"]
    style C fill:#d9ead3,stroke:#333
    style D fill:#f4cccc,stroke:#333
```

### When the Transfer Is a Sale {/* #when-the-transfer-is-a-sale */}

If the transfer is a sale at fair value, the seller-lessee:

1. **Derecognizes** the asset and recognizes the **full gain or loss** (sale price minus carrying amount).
2. Accounts for the **leaseback** like any other lease, recording a right-of-use asset and a lease liability.

### Example: Bear Co. Sells and Leases Back Its Building {/* #example-bear-co-sells-and-leases-back-its-building */}

On January 1, Bear Co. sells a building with a carrying amount of \$400,000 to Kodiak Partners for \$600,000, its fair value, and leases it back for 10 years at \$72,000 a year, paid at year-end. The building's remaining useful life is 30 years, and Bear Co.'s incremental borrowing rate is 6%. Kodiak obtains title, and Bear Co. has no repurchase option.

To classify the leaseback, Bear Co. applies the lessee criteria. The lease term is 10 / 30 = 33% of the remaining life, and the present value of the payments is \$72,000 × 7.36009 = \$529,926, or 88% of fair value. Neither test is met, and the other three criteria do not apply (title stays with Kodiak, there is no purchase option, and the building is not specialized). The leaseback is therefore an **operating lease**, and the transfer qualifies as a sale. The gain is \$600,000 - \$400,000 = \$200,000.

```journal
Jan 1
Dr. Cash[a] 600,000
Cr. Building[a] 400,000
Cr. Gain on Sale of Building[g] 200,000
```

```journal
Jan 1
Dr. Right-of-Use Asset[a] 529,926
Cr. Lease Liability[l] 529,926
```

Because the leaseback is an operating lease with level payments, Bear Co. recognizes straight-line lease expense equal to the \$72,000 payment each year. (Behind that single expense, the liability accrues interest and the right-of-use asset is reduced by the difference.)

```journal
Dec 31, Year 1
Dr. Lease Expense[x] 72,000
Cr. Cash[a] 72,000
```

### Off-Market Terms {/* #off-market-terms */}

If the sale price or the lease payments are not at market, the seller-lessee adjusts so that the gain reflects fair value:

| Situation | Adjustment |
| --- | --- |
| Sale price **above** fair value, or lease payments **above** market | The excess is **additional financing** from the buyer-lessor, recorded as a financial liability, not as gain |
| Sale price **below** fair value, or lease payments **below** market | The shortfall is a **prepayment of rent**, added to the right-of-use asset |

Always compare the sale price with fair value before computing the gain.

<MultipleChoice>

On January 1, Year 1, Panda Industries sells a warehouse with a carrying amount of \$700,000 to Kodiak Partners for \$1,100,000 and leases it back for five years at \$70,000 a year. The warehouse's fair value is \$1,000,000, and its remaining useful life is 25 years. Kodiak obtains title, Panda has no option to repurchase the warehouse, and the leaseback is an operating lease. What amount of gain on the sale should Panda recognize in Year 1?

- \$0
  > No gain is recognized only in a failed sale, which arises when the leaseback is a finance lease or the seller-lessee has a disqualifying repurchase option. Neither applies here, so the transfer is a sale.
- \$80,000
  > This defers the \$400,000 gain and recognizes one-fifth of it in each year of the leaseback, as the superseded lease standard did. Under ASC 842, the gain on a qualifying sale is recognized in full at the sale, measured from fair value.
- [o] \$300,000
  > The gain is measured from the warehouse's \$1,000,000 fair value: \$1,000,000 - \$700,000. The \$100,000 Panda received above fair value is additional financing from Kodiak.
- \$400,000
  > This uses the \$1,100,000 sale price. Because the price is \$100,000 above fair value, the excess is financing from Kodiak, recorded as a financial liability, not as part of the gain.

The transfer is a sale: title passes, Panda has no repurchase option, and the leaseback is an operating lease rather than a finance lease. Because the price exceeds fair value, Panda adjusts so that the gain reflects fair value. The gain is \$1,000,000 - \$700,000 = \$300,000, and the \$100,000 excess is recorded as a financial liability:

```journal
Jan 1, Year 1
Dr. Cash[a] 1,100,000
Cr. Warehouse[a] 700,000
Cr. Financial Liability[l] 100,000
Cr. Gain on Sale of Warehouse[g] 300,000
```

</MultipleChoice>

### When the Transfer Is Not a Sale {/* #when-the-transfer-is-not-a-sale */}

In a **failed sale and leaseback**, neither party records a sale or purchase. The seller-lessee keeps the asset on its books, keeps depreciating it, and records the cash received as a **financial liability**:

```journal
Jan 1
Dr. Cash[a] 600,000
Cr. Financial Liability[l] 600,000
```

Its "lease" payments are then split between interest expense and repayment of the liability, like payments on a loan.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. sells its headquarters building, which has a carrying amount of \$2,000,000, to Kodiak Partners for \$3,000,000, its fair value, and leases it back for 25 years. The building's remaining economic life is 30 years, and the present value of the leaseback payments is 85% of the building's fair value. Kodiak obtains title, and Grizzly has no option to repurchase the building. How should Grizzly account for the transaction on January 1, Year 1?

- [o] Keep the building and record a \$3,000,000 financial liability
  > The 25-year leaseback covers 83% of the building's remaining life, so it is a finance lease, and the transfer fails as a sale. Grizzly keeps the building and records the cash received as a financial liability.
- Derecognize the building, recognize a \$1,000,000 gain, and record a finance lease
  > A finance leaseback means the seller-lessee keeps control of the building, so the transfer is not a sale and no gain arises. Grizzly accounts for the cash received as a borrowing.
- Derecognize the building, recognize a \$1,000,000 gain, and record an operating lease
  > This classifies the leaseback by the present value test alone (85%). A lease term of 83% of the remaining economic life is a major part of it, so the leaseback is a finance lease and the sale fails.
- Derecognize the building and defer the \$1,000,000 gain over the lease term
  > Deferring the gain over the leaseback was the treatment under the superseded lease standard. Under ASC 842, a qualifying sale recognizes the full gain at once, and this transfer does not qualify at all.

A sale and leaseback is a sale only if the buyer-lessor obtains control of the asset under ASC 606, and a leaseback that is a finance lease for the seller-lessee means control has not passed. Here the lease term is 25 ÷ 30 = 83% of the remaining economic life, a major part of it, so the leaseback is a finance lease even though the present value test (85%) is not met. Grizzly keeps the building on its books, keeps depreciating it, and records the \$3,000,000 as a financial liability:

```journal
Jan 1, Year 1
Dr. Cash[a] 3,000,000
Cr. Financial Liability[l] 3,000,000
```

</MultipleChoice>

---

## Interpreting a Lease Agreement (Lessee) {/* #interpreting-a-lease-agreement-lessee */}

The final BAR task is to read an agreement and decide how the lessee should account for it. Five questions organize the analysis:

1. **Is there a lease?** The contract must convey the right to control the use of an **identified asset** for a period of time. The customer must have the right to obtain substantially all of the asset's economic benefits and the right to direct its use. If the supplier can substitute another asset whenever it wants and would benefit from doing so, there is no identified asset.
2. **What are the components?** Separate **lease components** (the right to use the asset) from **nonlease components** (services such as maintenance), allocating the consideration on a relative standalone price basis. A lessee may instead elect, by class of asset, to treat each lease and its related services as a single lease component.
3. **What is the lease term?** The noncancelable period, plus periods covered by an option to **extend** that the lessee is reasonably certain to exercise, plus periods covered by an option to **terminate** that the lessee is reasonably certain **not** to exercise.
4. **What are the lease payments?** Fixed payments (less lease incentives), variable payments that depend on an **index or rate** (measured using the index or rate at commencement), the exercise price of a purchase option the lessee is reasonably certain to exercise, termination penalties if the term reflects termination, and amounts probable of being owed under a residual value guarantee. Variable payments based on **usage or performance**, such as a percentage of sales, are excluded and expensed as incurred.
5. **How is it classified and measured?** Apply the five criteria (finance or operating for the lessee), then measure the lease liability at the present value of the lease payments, using the rate implicit in the lease if readily determinable or otherwise the incremental borrowing rate.

Two of these rules often trip candidates. A payment tied to an index such as the consumer price index is measured at the index level at commencement, with no forecast of later changes; those changes are recognized as they occur. And a purchase option that the lessee is reasonably certain to exercise makes its exercise price a lease payment, discounted like any other, and also makes the lease a finance lease.

<MultipleChoice>

On January 1, Year 1, Bear Co. leases packaging equipment from Grizzly Inc. for four years. Bear pays \$40,000 at the end of each year, adjusted each year for the change in the consumer price index (CPI); Bear expects the CPI to rise about 3% a year. At the end of the lease, Bear may buy the equipment for \$15,000, well below its expected fair value of \$60,000 at that time, and Bear is reasonably certain to do so. The rate implicit in the lease is not readily determinable, and Bear's incremental borrowing rate is 6%. Present value factors at 6% for four periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.792094 |
| Present value of an ordinary annuity of \$1 | 3.465106 |
| Present value of an annuity due of \$1 | 3.673012 |

What amount should Bear report as its lease liability on January 1, Year 1?

- \$138,604
  > This leaves out the purchase option. The exercise price of an option the lessee is reasonably certain to exercise is a lease payment.
- [o] \$150,486
  > The payments at the CPI level at commencement (\$40,000 × 3.465106 = \$138,604) plus the \$15,000 exercise price discounted four periods (\$15,000 × 0.792094 = \$11,881).
- \$153,604
  > This adds the \$15,000 exercise price without discounting it. Bear pays it at the end of Year 4, so it is included at its present value.
- \$158,802
  > This uses the annuity due factor for the payments. Bear pays at the end of each year, so the ordinary annuity factor applies.

Lease payments include fixed payments, variable payments that depend on an index or rate (measured at the index level at commencement), and the exercise price of a purchase option the lessee is reasonably certain to exercise. Expected future CPI increases are left out and recognized as they occur. The liability is \$138,604 + \$11,881 = \$150,486, discounted at the incremental borrowing rate because the implicit rate is not readily determinable. Because Bear is reasonably certain to buy the equipment, the lease is a finance lease, and the right-of-use asset is amortized over the equipment's useful life rather than the four-year term.

</MultipleChoice>

### Example: Bear Co. Leases a Milling Machine {/* #example-bear-co-leases-a-milling-machine */}

Bear Co. signs a contract with Grizzly Inc. for a CNC milling machine. The contract's key terms:

| Term | Detail |
| --- | --- |
| Asset | CNC milling machine, serial number 4892 |
| Payments, end of each year | \$96,000 for the machine plus \$14,400 for maintenance |
| Noncancelable term | 7 years |
| Renewal option | 3 more years at the same payments; Bear Co. is reasonably certain to renew |
| Machine fair value | \$700,000 |
| Machine economic life | 12 years |
| At end of term | Machine returns to Grizzly; no purchase option |
| Bear Co.'s incremental borrowing rate | 7% (implicit rate not readily determinable) |

**Is there a lease?** Yes. The machine is identified by serial number, and Bear Co. directs its use and gets all of its output.

**Components.** Bear Co. separates the components. The \$96,000 is the lease payment; the \$14,400 for maintenance is expensed as the service is received.

**Lease term.** 7 years plus the 3-year renewal Bear Co. is reasonably certain to exercise, for **10 years**.

**Classification.** The lease term is 10 / 12 = 83% of the economic life, so the lease-term criterion is met and the lease is a **finance lease**. (The present value test is met as well.)

**Measurement.**

$$
\text{Lease liability} = \$96{,}000 \times \frac{1 - (1.07)^{-10}}{0.07} = \$96{,}000 \times 7.02358 = \$674{,}264
$$

```journal
Jan 1, Year 1
Dr. Right-of-Use Asset[a] 674,264
Cr. Lease Liability[l] 674,264
```

At the end of Year 1, interest is \$674,264 × 7% = \$47,198, so the \$96,000 payment reduces the liability by \$48,802. The right-of-use asset is amortized straight-line over the 10-year lease term (shorter than the 12-year life, since ownership does not transfer): \$674,264 / 10 = \$67,426.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 47,198
Dr. Lease Liability[l] 48,802
Cr. Cash[a] 96,000
```

```journal
Dec 31, Year 1
Dr. Amortization Expense (Right-of-Use Asset)[x] 67,426
Cr. Right-of-Use Asset[a] 67,426
```

Renewal and termination options are where agreements most often change the answer. Measured over the 7-year noncancelable term alone, this lease would cover only 58% of the machine's life; including the renewal that Bear Co. is reasonably certain to exercise turns it into a finance lease.

<MultipleChoice>

On January 1, Year 1, Bear Co. leases a packaging machine, identified by serial number, from Grizzly Inc. The noncancelable term is five years, and Bear can renew for two more years at the same payments; Bear is reasonably certain to renew. Bear pays \$60,000 at the end of each year, of which \$10,000 is for maintenance services that Grizzly provides, plus 1% of the sales of products made on the machine. For this class of equipment, Bear has elected to account for each lease component and its related nonlease components as a single lease component. The machine's economic life is 10 years, the rate implicit in the lease is not readily determinable, and Bear's incremental borrowing rate is 8%. Present value factors at 8% are:

| Factor | 5 periods | 7 periods |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 3.992710 | 5.206370 |

What amount should Bear report as its lease liability on January 1, Year 1?

- \$199,636
  > This leaves out both the renewal period and the maintenance. The renewal Bear is reasonably certain to exercise is part of the lease term, and Bear's election makes the maintenance part of the lease payments.
- \$239,563
  > This measures the lease over the five-year noncancelable term only. Periods covered by a renewal option the lessee is reasonably certain to exercise are part of the lease term, so the term is seven years.
- \$260,319
  > This separates out the \$10,000 of maintenance. Bear elected to combine lease and nonlease components for this class of asset, so the whole \$60,000 fixed payment is a lease payment.
- [o] \$312,382
  > The \$60,000 fixed payment, including maintenance under Bear's election, discounted over the seven-year lease term: \$60,000 × 5.206370.

The lease term is the five-year noncancelable period plus the two-year renewal Bear is reasonably certain to exercise, or seven years. Because Bear elected to combine lease and nonlease components, the lease payments are the full \$60,000 a year. The 1% of sales is a variable payment based on performance, not on an index or rate, so it is left out of the liability and expensed as incurred. The liability is \$60,000 × 5.206370 = \$312,382, discounted at the incremental borrowing rate because the implicit rate is not readily determinable. Without the election, the lease payments would be \$50,000 and the liability \$260,319.

</MultipleChoice>

---

## Summary {/* #summary */}

| Task | Key points |
| --- | --- |
| Classify a lease as lessor | Any of five criteria: sales-type. Otherwise, third-party guarantee test plus probable collection: direct financing. Otherwise: operating |
| Sales-type lease | Derecognize the asset; net investment = lease receivable + unguaranteed residual; selling profit at commencement; interest income after |
| Direct financing lease | Same, but selling profit is deferred into the interest rate |
| Operating lease | Keep and depreciate the asset; straight-line lease income |
| Sale and leaseback | A sale only if control transfers (no finance leaseback, no disqualifying repurchase option); then full gain plus leaseback; otherwise a financing |
| Off-market terms | Price above fair value: additional financing. Price below fair value: prepaid rent |
| Lessee analysis of an agreement | Identified asset and control; components; term with reasonably certain options; payments; classify and measure |
