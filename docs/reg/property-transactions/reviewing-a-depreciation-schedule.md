---
uid: reg-reviewing-a-depreciation-schedule
---

# Review Exercise: Depreciation Schedule

A depreciation schedule holds many of the judgment calls on a business return. Every asset on it carries a cost, a placed-in-service date, a recovery period, a convention, and often an election, and a mistake in any of them changes the deduction this year and in later years. Tax software computes flawlessly from whatever it is given, so the errors that survive are input errors: land coded as a building, a used asset coded as ineligible for bonus depreciation, a vehicle with no mileage, a date copied from the wrong document.

That is why the REG blueprint includes two cost recovery tasks at the **Analysis** skill level: "Review a tax depreciation and amortization schedule for the current year and supporting documentation, including any source data used to create the schedule, to determine the completeness and accuracy of the expense amounts deducted for tax purposes," and "Review and resolve discrepancies identified by automated diagnostic and validation checks to ensure the completeness and accuracy of the depreciation and amortization expense reported on a tax return based on the source data used to prepare the return." Both rest on three **Application** tasks: calculating MACRS depreciation with the right recovery period and convention, determining which property is eligible for bonus depreciation or a Section 179 deduction, and calculating amortization of intangibles. A task-based simulation can hand you a fixed-asset schedule, invoices, a mileage log, and a list of software messages, and ask which deductions are wrong and by how much.

This chapter starts with how to review a schedule and work the messages tax software raises, followed by a short reference. Then comes a full exercise for Kodiak Coffee Inc., a C corporation, for tax year 2026: source data, a draft schedule prepared by someone else, the software's messages, and a worked solution with the corrected schedule and Form 4562. A checklist, exam tips, and a summary close the chapter. The rules are taught in [Cost Recovery, Depreciation, and Amortization](./cost-recovery-depreciation-and-amortization.md); this chapter applies them.

---

## How to Review a Depreciation Schedule {/* #how-to-review-a-depreciation-schedule */}

A **depreciation schedule** (also called a fixed-asset report) lists every asset the business holds, with its cost, placed-in-service date, class, method, convention, and the current year's deduction. The schedule feeds **Form 4562**, Depreciation and Amortization, and Form 4562 feeds the return. Review it in the order the numbers are built:

1. **Roll the schedule forward.** Start from last year's final schedule. Beginning cost plus additions minus disposals should equal ending cost, and ending cost should agree with the book fixed-asset register. An asset sold during the year must come off; an asset on the books but missing from the tax schedule is a deduction nobody is taking.
2. **Tie each addition to its source.** Agree the cost to the invoice or closing statement, and the placed-in-service date to the delivery or installation record, not the order or payment date. An asset is placed in service when it is ready and available for its specific use, even if the business has not started using it; equipment that must be installed is placed in service when installation and testing are complete. When land and a building are bought together, the price must be [allocated between them](./determination-of-basis.md#cost-basis), and only the building is depreciable.
3. **Check the class and method.** Confirm the [recovery period](./cost-recovery-depreciation-and-amortization.md#recovery-periods) from the kind of asset or the business activity it serves, and confirm the method matches the class: 200% declining balance for 3- to 10-year property, 150% for 15- and 20-year property, and straight-line for buildings.
4. **Check the convention.** Buildings use the mid-month convention. For everything else, run the [40% test](./cost-recovery-depreciation-and-amortization.md#mid-quarter-convention): if more than 40% of the depreciable basis of the property placed in service during the year, other than buildings, was placed in service in the last quarter, the mid-quarter convention applies to all of that property. Measure basis after any Section 179 deduction and any personal-use portion but **before** bonus depreciation, and leave out buildings, land, intangibles, and assets from earlier years.
5. **Check bonus depreciation and Section 179.** [Bonus depreciation](./cost-recovery-depreciation-and-amortization.md#bonus-depreciation) applies automatically unless the taxpayer elected out for an entire class, so an eligible asset with no allowance and no election out on file is an error. The rate depends on when the property was acquired, which for property bought under a written binding contract is the date of the contract. Section 179 is elected asset by asset and cannot exceed either the dollar limit or the [business income limit](./cost-recovery-depreciation-and-amortization.md#the-limits); any excess carries forward.
6. **Check listed property.** For each vehicle, business use must come from a mileage log or other written evidence. Business use of more than 50% allows MACRS, bonus depreciation, and Section 179 on the business portion; 50% or less requires ADS straight-line. [Passenger automobiles](./cost-recovery-depreciation-and-amortization.md#listed-property-and-vehicles) are also subject to annual dollar caps, which are reduced by personal use.
7. **Check amortization.** Each intangible needs the right Code section, period, and start month. A [Section 197 intangible](./cost-recovery-depreciation-and-amortization.md#section-197-intangibles) is amortized from the month it is acquired; start-up and organizational costs from the month the business begins.
8. **Agree the totals to the forms.** The schedule's depreciation and Section 179 total should equal Form 4562, line 22, and line 22 should equal the depreciation deducted on the return (for a C corporation, Form 1120, line 20, plus any depreciation included in cost of goods sold). Amortization is totaled separately and deducted with other deductions (Form 1120, line 26).

Line numbers in this chapter follow the IRS's draft 2026 Form 4562, which splits the special depreciation allowance line into lines 14a to 14d and moves amortization from Form 4562, Part VI (lines 42 to 44), to a new **Form 4562-B**, Amortization, whose line 3 is the total. On the exam, use the form excerpt you are given.

<MultipleChoice>

Cub Bakery Inc. ordered a new commercial oven on October 20, 2026, and paid for it on November 5. The oven was delivered on December 10, and installation and testing were finished on December 28, when it was ready to bake. Cub first used it on January 8, 2027, to launch a new product line. The draft depreciation schedule shows the oven as placed in service in January 2027. When was the oven placed in service?

- October 2026, when Cub ordered it
  > Ordering an asset does not make it ready for use. The order or contract date can decide when property is acquired, which sets the bonus depreciation rate, but not when it is placed in service.
- November 2026, when Cub paid for it
  > Payment is a cash event. Depreciation begins when the asset is ready and available for its specific use, not when it is paid for.
- [o] December 2026, when it was ready
  > The oven was installed, tested, and ready for its assigned function on December 28, so it was placed in service in December 2026, even though Cub did not use it until January.
- January 2027, when Cub first used it
  > Actual use is not required: an asset that is ready and available for its function is in service even while it sits idle. The draft's date moves the oven's first year of depreciation from 2026 to 2027.

Property is placed in service when it is in a state of readiness and availability for its specifically assigned function, whether or not it is being used. Equipment that must be installed is placed in service when installation and testing are complete. The oven was ready on December 28, 2026, so it belongs on the 2026 schedule, and as a fourth-quarter addition it also counts in the 40% test for the mid-quarter convention. Tie the date to the installation record, not to the order, the payment, or the first production run.

</MultipleChoice>

### Validation Checks and Diagnostics {/* #validation-checks-and-diagnostics */}

Tax software raises two kinds of messages. **Validation checks** test whether the return agrees with itself: the schedule total equals Form 4562, line 22; line 22 equals the depreciation on the return; the Section 179 deduction on line 12 is within the dollar limit on line 5 and the business income limit on line 11; and the carryover on line 10 equals line 13 of last year's Form 4562. Many programs also compare the schedule's ending cost with the book fixed-asset register.

**Diagnostics** flag inputs that look wrong. An asset with **no placed-in-service date** gets no depreciation, or depreciation from a default date, until the real date is entered. A **vehicle without business-use data** may default to 100% business use, which the evidence rarely supports. An **addition classed as land** is flagged so the reviewer confirms that it really is land and not a land improvement such as paving or fencing, which is depreciable 15-year property. A **39-year asset with a half-year convention** means someone overrode the mid-month convention that real property requires.

Work every message the same way: find the asset and amount, trace them to the source document, apply the rule, then correct the input that caused the problem (the date, class, business-use percentage, or election) and rerun the schedule. If the item is right as reported, leave it and write a workpaper note explaining why. Never override a computed deduction or suppress a message to make it go away. Remember too that some errors raise no message, because software cannot read a mileage log or a purchase agreement; steps 1 to 7 are what find them. And fix Section 179 **last**, because the business income limit depends on every other deduction.

<MultipleChoice>

Tax software flags a 2026 addition on Polar Co.'s depreciation schedule: \$90,000 classed as land, with no recovery period. The contractor's invoice shows that the amount was paid in 2026 for paving a customer parking lot, installing curbs, and fencing the lot, on land Polar has owned since 2015. Polar did not elect out of bonus depreciation for any class of property. How should the reviewer resolve the message?

- Keep it as land with no depreciation
  > Land is never depreciable, but paving, curbs, and fences are land improvements, which wear out and are depreciable. Leaving them coded as land loses the deduction.
- [o] Recode it as 15-year land improvements
  > Paving, curbs, and fences are land improvements: 15-year property under the 150% declining balance method. Acquired in 2026, they qualify for 100% bonus depreciation, since Polar did not elect out.
- Recode it as 39-year nonresidential real property
  > Land improvements have their own 15-year class. The 39-year class is for buildings and their structural components, and a parking lot is not part of a building.
- Recode it as qualified improvement property
  > Qualified improvement property is an improvement to the interior of a nonresidential building. A parking lot is outside any building.

A message on an addition classed as land asks the reviewer to confirm that it really is land. Paving, curbs, fences, sidewalks, and landscaping are land improvements: depreciable 15-year property that, like other property with a recovery period of 20 years or less, is eligible for bonus depreciation. Because Polar acquired them in 2026 and did not elect out for 15-year property, the full \$90,000 is deductible in 2026. The reviewer corrects the class code and reruns the schedule rather than suppressing the message.

</MultipleChoice>

---

## Quick Reference {/* #quick-reference */}

### Recovery Periods and Eligibility {/* #recovery-periods-and-eligibility */}

| Asset | Recovery period and method | Convention | Bonus | §179 |
|---|---|---|---|---|
| Computers, cars, light trucks | 5-year, 200% DB | HY or MQ | Yes | Yes |
| Office furniture; machinery in many industries (food processing, for example) | 7-year, 200% DB | HY or MQ | Yes | Yes |
| Land improvements (paving, fences, sidewalks) | 15-year, 150% DB | HY or MQ | Yes | No |
| Qualified improvement property (QIP) | 15-year, 150% DB | HY or MQ | Yes | Yes |
| Nonresidential building | 39-year, straight-line | Mid-month | No | No |
| Roof, HVAC, fire protection, alarm, or security system on a nonresidential building | 39-year, straight-line | Mid-month | No | Yes |
| Land | Not depreciable | None | No | No |

**QIP** is an improvement to the interior of a nonresidential building made after the building was first placed in service (by anyone), other than an enlargement, an elevator or escalator, or the internal structural framework. Bonus depreciation is **100%** for property acquired after January 19, 2025, new or used, as long as a used asset was not previously used by the taxpayer and was not bought from a related party. Property acquired earlier, including property bought under a written binding contract signed before January 20, 2025, stays on the old phase-down: **20%** if placed in service in 2026 and nothing after that. Listed property used 50% or less for business gets neither bonus depreciation nor Section 179.

The exercise below uses three indexed amounts for 2026, which an exam question would give you. The Section 179 dollar limit is \$2,560,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,090,000, and a sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense (Rev. Proc. 2025-32). A passenger automobile placed in service in 2026 may be depreciated by no more than \$20,300 in its first year if bonus depreciation applies, or \$12,300 if it does not (Rev. Proc. 2026-15), with each cap multiplied by the business-use percentage.

<MultipleChoice>

In 2026, Grizzly Inc. makes four improvements to the office building it has owned and used since 2015. Grizzly signed every contract in 2026 and did not elect out of bonus depreciation for any class of property. Which of the following improvements is eligible for bonus depreciation?

- A replacement roof over the whole building
  > A roof is a structural part of the building, so it is 39-year property, which bonus depreciation does not cover. It can, however, be expensed under Section 179.
- A new passenger elevator for the lobby
  > Elevators and escalators are expressly excluded from qualified improvement property, so the elevator is 39-year property with no bonus depreciation.
- A two-story addition that enlarges the building
  > An enlargement is excluded from qualified improvement property. The addition is part of the building and is depreciated over 39 years.
- [o] New interior walls, ceilings, and lighting
  > Interior, nonstructural improvements to a nonresidential building made after it was first placed in service are qualified improvement property: 15-year property eligible for 100% bonus depreciation.

Qualified improvement property is an improvement to the interior of a nonresidential building made after the building was first placed in service, other than an enlargement, an elevator or escalator, or the internal structural framework. QIP is 15-year property, so it qualifies for bonus depreciation, which is 100% for property acquired after January 19, 2025. The roof, the elevator, and the addition are all 39-year property, which bonus depreciation does not reach. Of the three, only the roof can be expensed under Section 179, which covers roofs, HVAC, fire protection and alarm systems, and security systems on nonresidential buildings.

</MultipleChoice>

### Amortization Periods {/* #amortization-periods */}

| Intangible or cost | Period | Amortization begins |
|---|---|---|
| §197 intangibles (goodwill, customer lists, trade names, covenants not to compete in a business purchase) | 15 years (180 months) | Month acquired |
| Start-up and organizational costs (after the first-year deduction of up to \$5,000 each) | 180 months | Month the business begins |
| Domestic research costs (§174A) | Deductible currently, or elect at least 60 months | Month benefits are first realized, if elected |
| Foreign research costs (§174) | 15 years | Midpoint of the year paid or incurred |
| Loan costs | Term of the loan | Month the loan begins |

A covenant not to compete signed in connection with buying a business is amortized over 15 years even if it lasts only five. The rules behind the start-up, organizational, and loan cost rows are in [Determination of Basis](./determination-of-basis.md#organizational-and-start-up-costs), and the research rules in [Cost Recovery](./cost-recovery-depreciation-and-amortization.md#research-and-experimental-expenditures).

<MultipleChoice>

On October 1, 2026, Polar Co., a calendar-year corporation, buys the assets of a competing distributor. Of the purchase price, \$300,000 is allocated to goodwill and \$60,000 to the seller's agreement not to compete with Polar for four years. What is Polar's 2026 amortization deduction for the goodwill and the covenant not to compete?

- [o] \$6,000
  > Both are Section 197 intangibles amortized over 180 months from the month acquired: \$360,000 ÷ 180 = \$2,000 a month for October through December.
- \$8,750
  > This amortizes the covenant over its four-year term (\$60,000 ÷ 48 × 3 = \$3,750) and adds \$5,000 for the goodwill. A covenant signed in connection with buying a business is amortized over 15 years, however short its term.
- \$12,000
  > This applies a half-year convention to a full year's amortization (\$24,000 × ½). Section 197 amortization runs by the month, starting with the month of acquisition.
- \$24,000
  > This is a full year's amortization (\$360,000 ÷ 15). Polar acquired the intangibles on October 1, so 2026 includes only three months.

Goodwill and a covenant not to compete entered into in connection with buying a business are both Section 197 intangibles. Each is amortized straight-line over 180 months beginning with the month it is acquired, whatever its legal or useful life. Together they cost \$360,000, or \$2,000 a month, and Polar held them for October, November, and December: 3 × \$2,000 = \$6,000. On the schedule, they belong with amortization, not depreciation.

</MultipleChoice>

---

## Exercise: Kodiak Coffee Inc. {/* #exercise-kodiak-coffee-inc */}

Kodiak Coffee Inc. is a calendar-year C corporation that roasts coffee and sells it wholesale to cafes and grocers. Its roasting and handling equipment is 7-year property (asset class 20.4, manufacture of other food products). Kodiak deducts all of its depreciation on Form 1120, line 20; none is included in cost of goods sold. Its controller prepared the 2026 depreciation schedule, and you are the reviewer.

### Source Data {/* #source-data */}

The assets carried forward from the 2025 schedule all used the half-year convention:

| Asset | Placed in service | Cost | Bonus claimed | MACRS basis |
|---|---|---:|---:|---:|
| Office furniture (7-year) | March 2024 | \$50,000 | \$30,000 | \$20,000 |
| Computers (5-year) | June 2024 | \$40,000 | \$24,000 | \$16,000 |
| Roaster (7-year) | May 2023 | \$200,000 | \$160,000 | \$40,000 |

Notes from the client file for 2026:

1. **Roaster sale.** Kodiak sold the 2023 roaster to a used-equipment dealer on December 15, 2026, and the book fixed-asset register shows it as retired. The sale is correctly reported on Form 4797.
2. **SUV.** Kodiak bought a new crossover SUV with a gross vehicle weight rating of 5,200 pounds for \$52,000 in February 2026. The written mileage log shows 20,000 miles for the year: 14,000 for business and 6,000 for commuting and personal trips.
3. **Warehouse.** On April 15, 2026, Kodiak closed on a warehouse built in 1998 for \$1,500,000. An appraisal allocates \$300,000 of the price to the land and \$1,200,000 to the building.
4. **Office build-out.** Contractor invoices show \$240,000 for interior walls, ceilings, lighting, and flooring for new offices inside the warehouse, with no enlargement, elevator, or structural work. The offices were placed in service in November 2026.
5. **Forklift.** In June 2026, Kodiak bought a used forklift from an unrelated equipment dealer for \$40,000. Kodiak had never used it before.
6. **Customer list.** Kodiak signed a letter of intent in January 2026 to buy the wholesale customer list of Sun Bear Roasters, a retiring competitor, and paid a \$20,000 deposit. The purchase closed on August 3, 2026, for a total price of \$180,000.
7. **Roasting line.** Kodiak signed a written binding contract for a new roasting line on December 10, 2024. The contract has no cancellation clause. The line was installed and placed in service in November 2026 at a cost of \$500,000, and Kodiak elected to expense \$300,000 of it under Section 179, about the amount of taxable income it projected for the year.
8. **Elections and income.** Kodiak did not elect out of bonus depreciation for any class of property in 2026. Its taxable income before depreciation, amortization, and the Section 179 deduction is \$640,000, and it has no net operating loss carryforward, charitable contributions, or dividends received.

### Draft Schedule {/* #draft-schedule */}

| No. | Asset | In service | Cost | As prepared | 2026 deduction |
|---:|---|---|---:|---|---:|
| 1 | Office furniture | Mar 2024 | \$50,000 | 7-year, HY | \$3,498 |
| 2 | Computers | Jun 2024 | \$40,000 | 5-year, HY | \$3,072 |
| 3 | Roaster (2023) | May 2023 | \$200,000 | 7-year, HY | \$4,996 |
| 4 | SUV | Feb 2026 | \$52,000 | 5-year, HY, 100% bonus, capped | \$20,300 |
| 5 | Warehouse building | Apr 2026 | \$1,200,000 | 39-year, HY | \$15,385 |
| 6 | Land, warehouse site | Apr 2026 | \$300,000 | 39-year, HY | \$3,846 |
| 7 | Office build-out (QIP) | Nov 2026 | \$240,000 | 15-year, HY, 100% bonus | \$240,000 |
| 8 | Forklift (used) | Jun 2026 | \$40,000 | 7-year, HY | \$5,716 |
| 9 | Customer list | Jan 2026 | \$180,000 | §197, 180 months | \$12,000 |
| 10 | Roasting line | Nov 2026 | \$500,000 | 7-year, HY; §179 \$300,000; 20% bonus | \$362,864 |
| | **Total** | | **\$2,802,000** | | **\$671,677** |

The roasting line's \$362,864 is the \$300,000 Section 179 deduction, a 20% bonus of \$40,000 on the remaining \$200,000, and \$22,864 of MACRS on the last \$160,000.

| Draft Form 4562 and Form 1120 | Amount |
|---|---:|
| Form 4562, line 11, business income limitation | \$640,000 |
| Form 4562, line 12, Section 179 expense deduction | \$300,000 |
| Form 4562, line 14a, special depreciation allowance | \$280,000 |
| Form 4562, line 17, MACRS on assets placed in service before 2026 | \$11,566 |
| Form 4562, line 19c, 7-year property | \$28,580 |
| Form 4562, line 19j, nonresidential real property | \$19,231 |
| Form 4562, line 21, listed property | \$20,300 |
| **Form 4562, line 22, total (Form 1120, line 20)** | **\$659,677** |
| Form 4562-B, line 3, amortization (in Form 1120, line 26) | \$12,000 |
| Form 1120, line 28, taxable income before NOL and special deductions | (\$31,677) |

### Messages Raised by the Software {/* #messages-raised-by-the-software */}

| No. | Message |
|---|---|
| 1 | Asset 6, "Land, warehouse site," is assigned a 39-year recovery period. |
| 2 | Asset 5 is nonresidential real property (39-year) using the half-year convention. |
| 3 | 82.7% of the depreciable basis of property other than buildings placed in service in 2026 was placed in service in the fourth quarter. The half-year convention was entered manually for assets 4, 7, 8, and 10. |
| 4 | Asset 10 was placed in service in 2026 with a 20% special depreciation allowance. Qualified property acquired after January 19, 2025 is eligible for 100%. |
| 5 | Asset 8 is coded as used property, and no special depreciation allowance was computed. No election out is on file for 7-year property. |
| 6 | Asset 4 is a passenger automobile with no business-use percentage; 100% was assumed. Form 4562, lines 24a and 24b are blank. |
| 7 | Ending cost on the tax schedule (\$2,802,000) exceeds the book fixed-asset register (\$2,602,000) by \$200,000. |
| 8 | Form 4562, line 11 (\$640,000) was entered manually. Taxable income before the Section 179 deduction is \$268,323, and Form 1120, line 28 shows a loss. |

Before reading the solution, work each message against the source data, and check the rows that raised no message as well. Decide what each deduction should be.

### Solution {/* #solution */}

**Message 1: land depreciated.** Land is never depreciable. The appraisal in note 3 puts \$300,000 of the price on the land, so asset 6 stays on the schedule (its cost is part of the property's basis for a later sale) but is recoded as land with no recovery period. Depreciation **decreases \$3,846**. The reverse check also passes: nothing in the closing statement is a land improvement that should have been depreciated.

**Message 2: building on the half-year convention.** A nonresidential building is 39-year straight-line property under the [mid-month convention](./cost-recovery-depreciation-and-amortization.md#mid-month-convention), so a building placed in service in April gets 8.5 months in its first year (half of April plus May through December). The 39-year mid-month table in Publication 946 (Table A-7a) gives 1.819% for the fourth month, so \$1,200,000 × 1.819% = **\$21,828**. (Computing \$1,200,000 ÷ 39 × 8.5/12 directly gives \$21,795; software uses the table's rounded rates.) The draft's half-year convention allowed only 6 months, \$1,200,000 ÷ 39 × 6/12 = \$15,385. Depreciation **increases \$6,443**. Fixing a convention error does not always lower the deduction.

**Message 3: the mid-quarter convention.** Recheck the 40% test with the corrected facts. Only four additions count: the building is 39-year real property, the land is not depreciable, the customer list is amortized, and the first three assets were placed in service in earlier years. The build-out counts even though it is part of the building, because QIP is 15-year property, not 39-year real property.

| Additions counted in the 40% test | Quarter | Basis for the test |
|---|---|---:|
| SUV, business portion (\$52,000 × 70%) | First | \$36,400 |
| Forklift | Second | \$40,000 |
| Office build-out (QIP) | Fourth | \$240,000 |
| Roasting line, after the \$300,000 elected under §179 | Fourth | \$200,000 |
| **Total** | | **\$516,400** |

The fourth quarter holds \$440,000 ÷ \$516,400 = **85.2%** of the basis, far more than 40%, so the mid-quarter convention applies to all four assets. (The software's 82.7% used the SUV's full \$52,000; the conclusion is the same.) Bonus depreciation is not subtracted in this test, so the build-out counts at its full \$240,000.

The convention changes the 2026 deduction only where basis remains after Section 179 and bonus depreciation. The build-out and, once message 5 is fixed, the forklift are fully deducted by bonus depreciation, and the SUV is held to its dollar cap either way. That leaves the roasting line's \$160,000 of MACRS basis, which as 7-year property placed in service in the fourth quarter gets 1.5 months of depreciation: \$160,000 × 3.57% = **\$5,712**, against \$22,864 at 14.29% under the half-year convention. Depreciation **decreases \$17,152**, and the mid-quarter tables apply to the line in every later year too.

**Message 4: the 20% bonus rate.** No change. The 100% rate applies to property **acquired** after January 19, 2025, and property bought under a written binding contract is acquired when the contract is signed. Note 7 shows a binding contract signed December 10, 2024, so the line stays on the old phase-down schedule and gets 20% when placed in service in 2026. The draft applied the provisions in the [right order](./cost-recovery-depreciation-and-amortization.md#combining-section-179-bonus-and-macrs): Section 179 on \$300,000 first, then 20% of the remaining \$200,000, or \$40,000, then MACRS on \$160,000. The reduced bonus rate is also why Kodiak elected Section 179 for this asset rather than for property that already qualifies for 100%. Clear the message with a workpaper note citing the contract date.

**Message 5: no bonus depreciation on the used forklift.** Used property qualifies for bonus depreciation if the taxpayer did not use it before and did not buy it from a related party. Note 5 shows an unrelated dealer and no prior use by Kodiak, and the forklift was acquired in 2026, so it qualifies for 100%. Because bonus depreciation applies unless the taxpayer elects out for the whole class, and note 8 shows no election out, the allowance is required. The deduction is the full **\$40,000**, against \$5,716 of regular MACRS in the draft. Depreciation **increases \$34,284**.

**Message 6: the SUV's business use.** The log in note 2 shows 14,000 of 20,000 miles for business, or **70%**. Because business use is more than 50%, the SUV gets MACRS and bonus depreciation on its business-use basis of \$36,400. With a gross vehicle weight rating of 5,200 pounds, it is a passenger automobile, so the first-year cap of \$20,300 applies, reduced to the business-use share: \$20,300 × 70% = **\$14,210**. Bonus depreciation on \$36,400 is more than that, so the cap controls. The draft assumed 100% business use and claimed the full \$20,300. Depreciation **decreases \$6,090**. Enter the 70% on the schedule and answer lines 24a and 24b (evidence supporting business use, and whether it is written) in Part V of Form 4562. Had the SUV's gross vehicle weight rating been over 6,000 pounds, no cap would apply: bonus depreciation would deduct the whole \$36,400, and only a Section 179 election would be limited, to \$32,000.

**Message 7: the cost roll-forward.** The \$200,000 difference is exactly the cost of the 2023 roaster, which note 1 shows was sold in December. The draft left it on the schedule and depreciated it for a full year. In the year of a disposition under the half-year convention, the asset gets half a year: the fourth-year rate is 12.49%, so \$40,000 × 12.49% × ½ = **\$2,498**, against \$4,996 in the draft. Depreciation **decreases \$2,498**. Marking the asset as disposed brings ending cost to \$2,602,000, in agreement with the book register. The gain is already on Form 4797; its taxation is covered in TCP under [Section 1245 Depreciation Recapture](../../tcp/property-transactions/gains-and-losses-on-asset-disposition.md#section-1245-depreciation-recapture).

**No message: the customer list.** Rows 1, 2, and 7 raised no message, and checking them against the source data confirms them. The furniture is in its third year (\$20,000 × 17.49% = \$3,498), the computers are in their third year (\$16,000 × 19.20% = \$3,072), and the build-out is interior, nonstructural work placed in service after the building was first placed in service, so it is QIP eligible for 100% bonus depreciation. Row 9 also raised no message, but it is wrong. The draft started amortization in January, the month of the letter of intent and the deposit, and claimed 12 months. A Section 197 intangible is amortized from the month it is **acquired**, and note 6 shows the purchase closed on August 3. The \$180,000 list is amortized at \$180,000 ÷ 180 = \$1,000 a month for August through December, or **\$5,000**, against \$12,000 in the draft. Amortization **decreases \$7,000**. No software check could catch this; only the purchase agreement shows it.

**Message 8: Section 179 above the business income limit.** Leave this for last. For a corporation, the business income limit on line 11 is taxable income before the Section 179 deduction, the net operating loss deduction, and special deductions. The controller entered taxable income before **all** depreciation and amortization, \$640,000. The message's \$268,323 is no better, because it uses the draft's wrong deductions. With every other correction made, depreciation other than Section 179 is \$370,818 and amortization is \$5,000, so:

$$\text{Business income} = \$640{,}000 - \$370{,}818 - \$5{,}000 = \$264{,}182$$

The dollar limit does not bind, since Kodiak's Section 179 property is far below the \$4,090,000 threshold, so line 5 is the full \$2,560,000 and line 9 is the \$300,000 elected. Line 12 is line 9 plus any carryover from 2025 on line 10 (Kodiak has none), limited to line 11, or **\$264,182**, and the remaining **\$35,818** goes on line 13 as a carryover to 2027, where it will be deductible on line 10 subject to that year's limits. The deduction **decreases \$35,818**. The full \$300,000 elected still reduces the roasting line's basis, so its bonus and MACRS amounts above do not change; if Kodiak sold the line before using the carryover, the unused amount would be added back to the line's basis.

The corrected schedule, with the roasting line split between its Section 179 deduction and its other depreciation:

| No. | Asset | Draft | Corrected | Change |
|---:|---|---:|---:|---:|
| 1 | Office furniture | \$3,498 | \$3,498 | \$0 |
| 2 | Computers | \$3,072 | \$3,072 | \$0 |
| 3 | Roaster (2023, sold) | \$4,996 | \$2,498 | (\$2,498) |
| 4 | SUV | \$20,300 | \$14,210 | (\$6,090) |
| 5 | Warehouse building | \$15,385 | \$21,828 | \$6,443 |
| 6 | Land | \$3,846 | \$0 | (\$3,846) |
| 7 | Office build-out (QIP) | \$240,000 | \$240,000 | \$0 |
| 8 | Forklift (used) | \$5,716 | \$40,000 | \$34,284 |
| 10 | Roasting line, bonus and MACRS | \$62,864 | \$45,712 | (\$17,152) |
| | **Depreciation other than §179** | **\$359,677** | **\$370,818** | **\$11,141** |
| 10 | Roasting line, §179 | \$300,000 | \$264,182 | (\$35,818) |
| | **Form 4562, line 22** | **\$659,677** | **\$635,000** | **(\$24,677)** |
| 9 | Customer list (amortization) | \$12,000 | \$5,000 | (\$7,000) |
| | **Total deductions** | **\$671,677** | **\$640,000** | **(\$31,677)** |

The corrected amounts flow to the forms as follows:

| Form line | Draft | Corrected |
|---|---:|---:|
| Form 4562, line 11, business income limitation | \$640,000 | \$264,182 |
| Form 4562, line 12, Section 179 expense deduction | \$300,000 | \$264,182 |
| Form 4562, line 13, carryover to 2027 | \$0 | \$35,818 |
| Form 4562, line 14a, special depreciation allowance | \$280,000 | \$320,000 |
| Form 4562, line 17, assets placed in service before 2026 | \$11,566 | \$9,068 |
| Form 4562, line 19c, 7-year property | \$28,580 | \$5,712 |
| Form 4562, line 19j, nonresidential real property | \$19,231 | \$21,828 |
| Form 4562, line 21, listed property | \$20,300 | \$14,210 |
| **Form 4562, line 22 (Form 1120, line 20)** | **\$659,677** | **\$635,000** |
| Form 4562-B, line 3 (in Form 1120, line 26) | \$12,000 | \$5,000 |
| **Form 1120, line 28** | **(\$31,677)** | **\$0** |

Line 14a now holds the bonus depreciation on the build-out (\$240,000), the forklift (\$40,000), and the roasting line (\$40,000). The forklift has left line 19c, so the only 2026 MACRS on that line is the roasting line's \$5,712. The SUV's deduction is reported in Part V and carried to line 21.

Three things stand out. First, corrected taxable income before the NOL deduction is exactly zero. That is the signature of a binding business income limit: Section 179 can bring taxable income down to zero but never below, while bonus depreciation can create a loss, so the draft's \$31,677 loss was itself a sign that something was wrong. Second, the six depreciation corrections net to only \$11,141, although they range from \$2,498 to \$34,284. Comparing the total with last year's would miss almost all of them; only an asset-by-asset review against source documents finds them. Third, several corrections carry into later years: the land comes off for good, the roasting line follows the mid-quarter tables until it is fully depreciated, and the \$35,818 carryover goes on line 10 of the 2027 Form 4562.

<MultipleChoice>

In 2026, Grizzly Inc. places in service the following new property, all acquired during the year. It elects to expense \$60,000 of the computers under Section 179 and elects out of bonus depreciation for every class of property.

| Asset | Placed in service | Cost |
|---|---|---:|
| Machinery (7-year) | February | \$150,000 |
| Computers (5-year) | November | 140,000 |
| Warehouse building | December | 800,000 |

Which convention applies to the machinery and the computers?

- The mid-month convention for both assets
  > The mid-month convention is only for residential rental and nonresidential real property. Machinery and computers are personal property, which uses the half-year or mid-quarter convention.
- The mid-quarter convention for both assets
  > This result comes from counting the \$60,000 expensed under Section 179 (\$140,000 of \$290,000 is 48%) or the warehouse (86%) in the test. Both are left out.
- The mid-quarter convention for the computers only
  > When the mid-quarter convention applies, it applies to all personal property placed in service during the year, not just the fourth-quarter assets. In any case, the 40% test is not met here.
- [o] The half-year convention for both assets
  > After the Section 179 expense, only \$80,000 of the \$230,000 of basis in the test was placed in service in the fourth quarter, about 35%. That is not more than 40%, so the half-year convention applies.

The 40% test compares the basis placed in service in the fourth quarter with the basis of all property placed in service during the year, leaving out residential rental and nonresidential real property and measuring basis after any Section 179 expense (but before bonus depreciation). The warehouse is left out, and the computers count at \$140,000 - \$60,000 = \$80,000. The fourth quarter holds \$80,000 ÷ (\$150,000 + \$80,000) = 34.8%, which is not more than 40%, so the machinery and computers both use the half-year convention. The warehouse uses the mid-month convention.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Roll forward.** Beginning cost plus additions minus disposals equals ending cost, which agrees with the book register.
- **Additions.** Cost and placed-in-service date agree with the invoice or closing statement and the installation record; land is split out and not depreciated.
- **Class and convention.** Each asset has the right recovery period and method, buildings use mid-month, and the 40% test is run on basis after Section 179 and before bonus depreciation.
- **Bonus depreciation and Section 179.** Every eligible asset, new or used, has the allowance at the rate its acquisition date sets, unless its class was elected out. Section 179 stays within the dollar limit and the business income limit, with any excess on line 13.
- **Vehicles.** Business use comes from a written log, and passenger automobile caps are reduced for personal use.
- **Disposals and intangibles.** Assets sold or retired come off with a partial year's depreciation; each intangible is amortized from the right month and reported as amortization.
- **Forms.** The schedule agrees with Form 4562, line 22, and the return; amortization agrees with Form 4562-B (Part VI of Form 4562 before 2026); last year's carryover is on line 10.

:::tip[Exam Tips]

Diagnostic flags in a simulation often point to a handful of errors: depreciating land, using the half-year convention on a building or when the mid-quarter test was met, claiming bonus depreciation on a building, missing bonus depreciation on used property, a vehicle at 100% business use, and Section 179 above the business income limit. Check those first, then read the source documents for errors that raise no message, such as an amortization start date or a disposal still on the schedule. Expect at least one message that is right as reported, like 20% bonus depreciation on property bought under a binding contract signed before January 20, 2025; the correct response is an explanation, not a change. Work Section 179 last, because its business income limit depends on every other correction.

:::

---

## Summary {/* #summary */}

| Check | Rule applied in the exercise |
|---|---|
| Land | Never depreciable; split a combined price from the building |
| Buildings | 39-year straight-line, mid-month convention; no bonus depreciation |
| Mid-quarter test | More than 40% of the year's basis (other than buildings; after §179, before bonus) in the fourth quarter |
| Bonus depreciation | Automatic unless elected out by class; 100% if acquired after January 19, 2025; 20% in 2026 if acquired earlier |
| Section 179 | Limited to business income after all other deductions; excess carries forward |
| Vehicles | Business use from the log; caps multiplied by business use |
| Disposals | Half a year's depreciation under the half-year convention |
| Section 197 | 180 months from the month acquired, reported as amortization |
