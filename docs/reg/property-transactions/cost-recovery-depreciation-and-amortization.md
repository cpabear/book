---
uid: reg-cost-recovery-depreciation-and-amortization
---

# Cost Recovery, Depreciation, and Amortization

## Introduction {/* #introduction */}

A business that buys an asset lasting more than a year generally cannot deduct the cost right away. It recovers the cost over time through **depreciation** (for tangible property) or **amortization** (for intangibles). For most tangible property, the rules come from the **Modified Accelerated Cost Recovery System (MACRS)**. Two provisions let a business deduct much more in the first year: **bonus depreciation** and the **Section 179** election. Both were expanded by the One Big Beautiful Bill Act (OBBBA) in 2025, so they matter more on the exam than ever.

This chapter covers MACRS recovery periods, methods, and conventions; then bonus depreciation and Section 179 and how they fit together; then listed property, amortization of intangibles, and research expenditures. The blueprint also tests reviewing a depreciation schedule against its source data, which has its own chapter, [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md).

---

## MACRS Depreciation {/* #macrs-depreciation */}

### Recovery Periods {/* #recovery-periods */}

MACRS assigns each asset a **recovery period** based on its class. The **General Depreciation System (GDS)** applies unless the taxpayer must or chooses to use the Alternative Depreciation System (ADS) described below.

| Recovery Period | Examples |
|---|---|
| **3-year** | Tractor units for over-the-road use, certain racehorses |
| **5-year** | Automobiles, light trucks, computers, copiers and other office equipment, research equipment |
| **7-year** | Office furniture and fixtures, agricultural machinery, and any property with no assigned class |
| **10-year** | Vessels and barges, single-purpose agricultural structures |
| **15-year** | Land improvements (sidewalks, fences, parking lots) and qualified improvement property (QIP), meaning interior improvements to nonresidential buildings |
| **20-year** | Farm buildings, municipal sewers |
| **27.5-year** | Residential rental property |
| **39-year** | Nonresidential real property, such as offices, warehouses, and stores |

Land is never depreciable.

> **Example:** Polar Co. buys office furniture for \$70,000 and a warehouse for \$500,000. The furniture is 7-year property, and the warehouse is 39-year property.

### Methods {/* #methods */}

| Property | Method |
|---|---|
| 3-, 5-, 7-, and 10-year property | **200% declining balance**, switching to straight-line when that gives a larger deduction |
| 15- and 20-year property | **150% declining balance**, switching to straight-line |
| 27.5- and 39-year real property | **Straight-line** |

On the exam, you will usually be given a MACRS percentage table. The first-year rate for 5-year property under the half-year convention, for example, is 20%: the 200% declining balance rate of 2 ÷ 5 = 40%, for half a year.

### The Alternative Depreciation System {/* #the-alternative-depreciation-system */}

**ADS** uses the **straight-line method** over longer recovery periods. It is **required** for listed property used 50% or less for business, property used mainly outside the United States, property financed with tax-exempt bonds, and the buildings and QIP of a real property business that elects out of the business interest limit. A taxpayer may also elect it for any class of property. ADS is also used to compute earnings and profits.

| Property | ADS Recovery Period |
|---|---|
| Automobiles and computers | 5 years |
| Office furniture | 10 years |
| Qualified improvement property | 20 years |
| Residential rental property | 30 years |
| Nonresidential real property | 40 years |

---

## Conventions {/* #conventions */}

A **convention** sets how much depreciation is allowed in the year an asset is placed in service and the year it is disposed of.

### Half-Year Convention {/* #half-year-convention */}

The default for personal property. Every asset placed in service or disposed of during the year is treated as if it happened at the **midpoint of the year**, so the first year gets half a year of depreciation.

### Mid-Quarter Convention {/* #mid-quarter-convention */}

The mid-quarter convention replaces the half-year convention for **all** personal property placed in service during the year if **more than 40%** of the year's depreciable basis in that property was placed in service in the **last quarter**. Each asset is then treated as placed in service at the midpoint of its quarter, so an asset placed in service in the first quarter gets 10.5 months of depreciation, and one placed in service in the fourth quarter gets only 1.5 months. Property expensed under Section 179 is left out of the 40% test.

> **Example:** Kodiak Inc. places \$30,000 of equipment in service in March and \$50,000 in November. Because \$50,000 ÷ \$80,000 = 62.5% of the year's basis was placed in service in the fourth quarter, more than 40%, the mid-quarter convention applies to **both** purchases.
>
> If Kodiak elects out of bonus depreciation and the equipment is 7-year property (a 200% declining balance rate of 2 ÷ 7), the March purchase gets 10.5 months and the November purchase 1.5 months: \$30,000 × 2/7 × 10.5/12 = \$7,500, plus \$50,000 × 2/7 × 1.5/12 = \$1,786, for a total of **\$9,286**. The half-year convention would have allowed \$80,000 × 2/7 × 6/12 = \$11,429.

### Mid-Month Convention {/* #mid-month-convention */}

Real property (27.5-year and 39-year) uses the **mid-month** convention: the property is treated as placed in service, or disposed of, in the middle of the month.

> **Example:** Panda Industries places a commercial building in service on March 8. Under the mid-month convention, depreciation begins in mid-March, so the first year includes 9.5 months (half of March plus April through December). If the building cost \$390,000 (not counting the land), a full year's depreciation is \$390,000 ÷ 39 = \$10,000, and the first year's is \$10,000 × 9.5/12 = **\$7,917**.

<MultipleChoice>

On August 20, 2026, Panda Industries buys an office building for \$1,170,000 and places it in service the same day. An appraisal allocates \$195,000 of the price to the land. Panda also spends \$12,000 that month on new office furniture for the building. Computing depreciation directly rather than from the IRS percentage tables, what is Panda's 2026 depreciation deduction for the building?

- \$8,333
  > This starts depreciation in September, the first full month. The mid-month convention treats the building as placed in service in the middle of August, so the first year also gets half of August.
- [o] \$9,375
  > The building's basis is \$975,000 (\$1,170,000 less \$195,000 for the land). A full year's depreciation is \$975,000 ÷ 39 = \$25,000, and 4.5 months gives \$25,000 × 4.5/12 = \$9,375.
- \$11,250
  > This depreciates the land too: \$1,170,000 ÷ 39 × 4.5/12. Land is never depreciable, so the \$195,000 allocated to it comes out first.
- \$12,500
  > This applies the half-year convention, which is for personal property. Nonresidential real property uses the mid-month convention.

An office building is 39-year nonresidential real property, depreciated straight-line under the mid-month convention. Only the building is depreciable: \$1,170,000 - \$195,000 = \$975,000, so a full year's depreciation is \$975,000 ÷ 39 = \$25,000. Placed in service in August, the building gets half of August plus September through December, or 4.5 months: \$25,000 × 4.5/12 = \$9,375. The furniture is 7-year personal property with its own convention and does not affect the building's deduction.

</MultipleChoice>

---

## Bonus Depreciation {/* #bonus-depreciation */}

### The Rule {/* #the-rule */}

**Bonus depreciation** (§168(k)), also called the special depreciation allowance, lets a business deduct a percentage of an eligible asset's cost in the year it is placed in service, before regular MACRS depreciation. OBBBA restored a **permanent 100%** rate for property **acquired after January 19, 2025**. Property counts as acquired before that date if a written binding contract for it was entered into before January 20, 2025.

Property acquired **before** January 20, 2025 stays on the old phase-down schedule: 40% if placed in service in 2025, 20% in 2026, and nothing after that. For the first tax year ending after January 19, 2025, a taxpayer may also elect a reduced 40% rate on property acquired after January 19, 2025.

Bonus depreciation applies automatically. A taxpayer that does not want it must **elect out** for an entire class of property for the year (for example, all 5-year property).

### Eligible Property {/* #eligible-property */}

- MACRS property with a recovery period of **20 years or less**, such as equipment, vehicles, furniture, and land improvements
- **Qualified improvement property**
- Off-the-shelf computer software
- **Used** property, if the taxpayer did not use it before and did not buy it from a related party

Buildings themselves (27.5-year and 39-year property) are not eligible. OBBBA added a separate, elective 100% allowance for **qualified production property**: the part of a new nonresidential building used as an integral part of manufacturing, production, or refining, if construction begins after January 19, 2025 and before 2029 and the building is placed in service before 2031. Offices and other non-production space in the building do not qualify, and the deduction is recaptured if the use changes within 10 years. Qualified production property is also treated as §1245 property, so on a sale the deduction is recaptured as ordinary income, not just the excess over straight-line.

Bonus depreciation has **no dollar limit** and **no taxable income limit**, so it can create or increase a net operating loss.

---

## Section 179 Expensing {/* #section-179-expensing */}

### The Election {/* #the-election */}

**Section 179** lets a taxpayer elect to **expense** the cost of eligible property in the year it is placed in service instead of depreciating it. Unlike bonus depreciation, it is chosen asset by asset, and it is subject to two limits.

Eligible property includes:

- Tangible personal property bought for use in the active conduct of a trade or business (more than 50% business use)
- Off-the-shelf computer software
- **Qualified improvement property**
- Certain improvements to nonresidential buildings: roofs, HVAC systems, fire protection and alarm systems, and security systems

Because Section 179 covers these building improvements, which bonus depreciation does not (except for QIP), it remains useful even with 100% bonus depreciation.

### The Limits {/* #the-limits */}

1. **Dollar limit with phase-out.** The deduction is capped at a maximum amount, and the cap is reduced **dollar for dollar** by the cost of Section 179 property placed in service during the year above an investment threshold. OBBBA set the cap at **\$2,500,000** and the threshold at **\$4,000,000** for 2025; both are indexed after 2025 (\$2,560,000 and \$4,090,000 for 2026; \$2,640,000 and \$4,230,000 for 2027).
2. **Business income limit.** The deduction cannot exceed the taxpayer's taxable income from all active trades or businesses. Any amount disallowed by this limit carries forward indefinitely.

> **Example:** In 2025, Grizzly Partners places \$4,050,000 of equipment in service. The cost exceeds the \$4,000,000 threshold by \$50,000, so the maximum Section 179 deduction is \$2,500,000 - \$50,000 = **\$2,450,000**. If the partnership's business income is only \$1,000,000, the deduction is limited to \$1,000,000, and \$1,450,000 carries forward.

A taxpayer may revoke a Section 179 election for any property on an amended return, but a revocation cannot later be undone.

<MultipleChoice>

In 2027, Polar Co., a calendar-year C corporation, buys and places in service \$4,300,000 of new equipment, all of it Section 179 property, and elects to expense the largest amount Section 179 allows. For 2027, the Section 179 dollar limit is \$2,640,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,230,000. Polar's taxable income from the active conduct of its business, computed before the Section 179 deduction, is \$2,000,000, and it has no Section 179 carryover from earlier years. What is Polar's Section 179 deduction for 2027?

- [o] \$2,000,000
  > The dollar limit is \$2,640,000 - (\$4,300,000 - \$4,230,000) = \$2,570,000, and the business income limit then holds the deduction to Polar's \$2,000,000 of business income.
- \$2,570,000
  > This applies the phase-out correctly but stops there. The deduction also cannot exceed taxable income from the active conduct of a trade or business, which is \$2,000,000.
- \$2,640,000
  > This is the full dollar limit. Polar placed \$70,000 of property in service above the \$4,230,000 threshold, which reduces the limit dollar for dollar, and the business income limit is lower still.
- \$4,300,000
  > This expenses the entire cost, as bonus depreciation could. Section 179 has its own dollar limit and business income limit; cost it does not expense is left for bonus depreciation or MACRS.

Section 179 applies two limits in turn. The dollar limit comes first: \$4,300,000 of property exceeds the \$4,230,000 threshold by \$70,000, so the limit is \$2,640,000 - \$70,000 = \$2,570,000. Then the business income limit: the deduction cannot exceed the \$2,000,000 of taxable income from Polar's active business. Polar deducts \$2,000,000, and the other \$570,000 it elected carries forward indefinitely. Unlike bonus depreciation, Section 179 can never create a loss.

</MultipleChoice>

### Combining Section 179, Bonus, and MACRS {/* #combining-section-179-bonus-and-macrs */}

When a taxpayer uses more than one provision on the same asset, they apply in this order:

1. **Section 179** first, on the amount elected
2. **Bonus depreciation** on the remaining basis
3. **Regular MACRS** on whatever basis is left

> **Example:** In June 2026, Salmon Entertainment places in service \$200,000 of 5-year studio equipment it bought that year (its only purchase of the year, so the half-year convention applies), and it elects to expense \$50,000 under Section 179.
>
> - **With 100% bonus depreciation**, bonus covers the remaining \$150,000. The first-year deduction is \$50,000 + \$150,000 = **\$200,000**, the entire cost.
> - **If Salmon elects out of bonus depreciation** for 5-year property, the remaining \$150,000 is depreciated under MACRS at the first-year rate of 20%, or \$30,000. The first-year deduction is \$50,000 + \$30,000 = **\$80,000**.

<MultipleChoice>

In May 2026, Kodiak Corp. buys and places in service new machinery costing \$300,000. The machinery is 7-year property and is the only property Kodiak places in service during the year. Kodiak elects to expense \$100,000 of the cost under Section 179 and elects out of bonus depreciation for all 7-year property placed in service in 2026. Kodiak's business income is far above \$100,000. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Kodiak's total 2026 deduction for the machinery?

- \$28,580
  > This is only the MACRS on the \$200,000 left after Section 179. The \$100,000 expensed under Section 179 is also part of the first-year deduction.
- \$42,870
  > This applies 14.29% to the full \$300,000 and ignores the Section 179 election. The \$100,000 expensed comes first and reduces the basis left for MACRS.
- \$100,000
  > This stops after Section 179. The remaining \$200,000 of basis is still depreciated under MACRS in the first year.
- [o] \$128,580
  > Section 179 expenses \$100,000, bonus depreciation is zero because Kodiak elected out, and MACRS on the remaining \$200,000 is \$200,000 × 14.29% = \$28,580.

The provisions apply in order: Section 179 first (\$100,000), then bonus depreciation on the remaining basis (none, because Kodiak elected out for the class), then regular MACRS on whatever basis is left (\$200,000 × 14.29% = \$28,580). The first-year deduction is \$100,000 + \$28,580 = \$128,580. Had Kodiak not elected out, 100% bonus depreciation would have deducted the remaining \$200,000, for a total of \$300,000.

</MultipleChoice>

---

## Listed Property and Vehicles {/* #listed-property-and-vehicles */}

**Listed property** is property that lends itself to personal use, mainly **passenger automobiles** and other vehicles. Two rules apply:

1. If business use is **50% or less**, the taxpayer must use **ADS straight-line** depreciation and may not claim Section 179 or bonus depreciation. If business use later drops to 50% or less, excess depreciation claimed in earlier years is recaptured as income.
2. **Passenger automobiles** are subject to annual dollar caps on depreciation (often called the luxury auto limits), including a higher first-year cap when bonus depreciation is claimed. The caps are indexed each year, so an exam question will give them.

A sport utility vehicle with a gross vehicle weight rating of more than **6,000 pounds** is not a passenger automobile, so the annual caps do not apply. Its Section 179 deduction, however, is limited to a separate indexed amount (\$32,000 for 2026, \$33,100 for 2027).

> **Example:** Honey Security buys a \$55,000 sedan used 100% for business. Assume the first-year cap for a passenger automobile with bonus depreciation is \$20,000. Honey Security's first-year depreciation is limited to **\$20,000**, even though the full cost would otherwise qualify for bonus depreciation. The unrecovered cost is deducted in later years, subject to the caps for those years.

---

## Amortization of Intangibles {/* #amortization-of-intangibles */}

### Section 197 Intangibles {/* #section-197-intangibles */}

Most intangibles acquired in the purchase of a business are **Section 197 intangibles**, amortized **straight-line over 15 years** (180 months) beginning in the month of acquisition. They include:

- Goodwill and going-concern value
- Customer lists, supplier relationships, and workforce in place
- Covenants not to compete entered into in connection with buying a business
- Franchises, trademarks, and trade names
- Patents, copyrights, and software acquired as part of a business
- Licenses and permits granted by a government

**Self-created** intangibles, such as a patent the taxpayer develops, generally are not Section 197 intangibles. If the taxpayer sells or abandons one Section 197 intangible at a loss while keeping others acquired in the same transaction, the loss is not deductible; it is added to the basis of the intangibles kept.

> **Example:** Cub Records buys a competitor's business for \$1,500,000, and \$300,000 of the price is allocated to a customer list. Cub Records amortizes the customer list over 15 years, or \$300,000 ÷ 15 = **\$20,000** for each full year.

Organizational costs, start-up costs, and loan costs have their own amortization rules, covered in [Determination of Basis](./determination-of-basis.md#organizational-and-start-up-costs).

### Research and Experimental Expenditures {/* #research-and-experimental-expenditures */}

Starting with tax years beginning after 2024, **domestic** research and experimental expenditures, including software development costs, can again be **deducted currently** under new §174A. A taxpayer may instead elect to capitalize them and amortize them over at least 60 months. **Foreign** research costs must still be amortized over **15 years**. A taxpayer that capitalized domestic research costs in 2022 through 2024, as the law then required, may deduct the unamortized balance in its first tax year beginning after 2024 or spread it over two years. A business that claims the research credit must coordinate it with the deduction.

---

## Reviewing a Depreciation Schedule {/* #reviewing-a-depreciation-schedule */}

The blueprint asks candidates to review a depreciation and amortization schedule against its source data and to resolve the discrepancies that tax software flags. A reviewer ties each addition to its invoice and placed-in-service date, checks every class, convention, and election against the rules in this chapter, and agrees the schedule to Form 4562 and the return. [Review Exercise: Depreciation Schedule](./reviewing-a-depreciation-schedule.md) walks through that review and a full exercise with planted errors, software messages, and a worked solution.

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| MACRS methods | 200% declining balance for 3- to 10-year property; 150% for 15- and 20-year; straight-line for real property |
| Half-year convention | Default for personal property |
| Mid-quarter convention | Required when more than 40% of the year's personal property basis is placed in service in the fourth quarter |
| Mid-month convention | Real property |
| Bonus depreciation | 100% for property acquired after January 19, 2025; no dollar or income limit; election out by class |
| Section 179 | Elective; dollar cap with phase-out (\$2,500,000 and \$4,000,000 for 2025, then indexed); limited to business income |
| Order | Section 179, then bonus, then MACRS |
| Listed property | 50% or less business use requires ADS straight-line; passenger auto caps apply |
| Section 197 | 15-year straight-line amortization |
| Domestic research costs | Deductible currently under §174A (or elect 60-month amortization); foreign research over 15 years |
