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

<MultipleChoice>

Bear Co., a calendar-year C corporation that manufactures furniture, is reviewing its draft 2026 Form 1120. Form 4562, line 22, shows \$310,000 of depreciation, of which \$120,000 is for factory machinery and is included in cost of goods sold on Form 1125-A. Form 4562-B shows \$18,000 of amortization of a purchased customer list. Depreciation expense on Bear's books is \$250,000. What amount should Bear report as depreciation on Form 1120, line 20?

- [o] \$190,000
  > Line 20 takes the Form 4562 depreciation that is not claimed elsewhere on the return: \$310,000 less the \$120,000 already deducted through cost of goods sold.
- \$208,000
  > This adds the \$18,000 of amortization. Amortization is totaled separately on Form 4562-B and deducted with other deductions on line 26, not with depreciation.
- \$250,000
  > This is book depreciation. The return deducts tax depreciation from Form 4562; the difference between the two is a book-tax difference reconciled on Schedule M-1.
- \$310,000
  > This is the full Form 4562 total. The \$120,000 for factory machinery is already deducted through cost of goods sold, so including it on line 20 would deduct it twice.

Form 4562, line 22, should equal the depreciation deducted on the return, wherever it is deducted. For a manufacturer, part of it is a production cost that flows through cost of goods sold on Form 1125-A, and only the rest goes on Form 1120, line 20: \$310,000 - \$120,000 = \$190,000. Amortization from Form 4562-B is a separate deduction on line 26. When the totals do not tie, look first for depreciation in cost of goods sold and for amortization mixed in with depreciation.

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

<MultipleChoice>

Tax software flags a new sedan that Polar Co., a calendar-year corporation, bought for \$45,000 and placed in service in March 2026: no business-use percentage was entered, so 100% was assumed. The car is driven by Polar's president, who owns all of its stock, and the mileage log shows 9,000 of the year's 20,000 miles for business and the rest for commuting and personal trips. Polar did not elect out of bonus depreciation, and the car is its only addition for 2026. For a passenger automobile placed in service in 2026, the first-year depreciation cap is \$20,300 with bonus depreciation and \$12,300 without it. The ADS recovery period for automobiles is 5 years. What is Polar's 2026 depreciation deduction for the sedan?

- [o] \$2,025
  > Business use of 45% is not more than 50%, so the car must use ADS straight-line with no bonus depreciation: \$45,000 × 45% = \$20,250, depreciated over 5 years with half a year in the first year, or 10%.
- \$4,050
  > This applies the regular 200% declining balance rate for 5-year property (20% in the first year). Listed property used 50% or less for business must use ADS straight-line.
- \$9,135
  > This claims bonus depreciation up to the cap, reduced for personal use (\$20,300 × 45%). Bonus depreciation and Section 179 require more than 50% business use.
- \$20,300
  > This is the software's default: 100% business use with bonus depreciation, capped. The log supports only 45%.

The log puts business use at 45%, and because the driver owns more than 5% of Polar, the personal miles cannot be counted as business use. Listed property used 50% or less for business gets no bonus depreciation and no Section 179 and must be depreciated under ADS straight-line. The business-use basis is \$45,000 × 45% = \$20,250, and the first-year ADS rate for 5-year property under the half-year convention is 10%, so the deduction is \$2,025. The cap without bonus depreciation, \$12,300 × 45% = \$5,535, is higher and does not bind. The reviewer enters 45% on the schedule and answers the evidence questions in Part V of Form 4562.

</MultipleChoice>

### Errors From Earlier Years {/* #errors-from-earlier-years */}

Some errors began before the current year: an asset that was never entered, a wrong recovery period, a convention someone overrode. Fixing the current year is not enough, and how to fix the earlier years depends on how long the error has run. If the wrong depreciation was claimed on only **one** return, the taxpayer generally corrects it on an amended return for that year. If an impermissible method, including not depreciating an asset at all, was used on **two or more consecutive** returns, the taxpayer has adopted it as a method of accounting, and amending those returns is not allowed. Instead the taxpayer changes to a permissible method by filing **Form 3115**, Application for Change in Accounting Method, with the current year's return under the IRS's automatic consent procedures. The cumulative difference between the depreciation allowable and the depreciation claimed is taken into account as a **§481(a) adjustment**. An adjustment that reduces income, such as depreciation never claimed, is deducted in full in the year of the change; one that increases income is generally spread over four years.

The error does not protect basis. Basis is reduced by the depreciation **allowed or allowable**: the amount claimed, but never less than the amount the taxpayer was entitled to claim. An asset left off the schedule still loses basis every year, so if it is sold before the missed depreciation is recovered, the taxpayer is taxed on a gain computed as if the depreciation had been taken, without ever having deducted it.

> **Example:** Panda Industries placed a \$60,000 machine in service in 2024 and depreciated it correctly that year, but left it off its 2025 return. Only one return is wrong, so Panda can amend its 2025 return to claim the missing depreciation. If the machine had been missing from both its 2024 and 2025 returns, Panda would instead file Form 3115 with its 2026 return and deduct the depreciation allowable for both years as a negative §481(a) adjustment in 2026.

<MultipleChoice>

While reviewing Grizzly Inc.'s 2026 depreciation schedule, a reviewer finds that a \$70,000 packaging machine placed in service in June 2024 was never entered on the schedule. Grizzly claimed no depreciation for it on its timely filed 2024 and 2025 returns, and the statute of limitations is open for both years. How should Grizzly recover the depreciation it missed?

- Amend the 2024 and 2025 returns to claim it
  > Amending corrects an error on a single return. Omitting the machine on two consecutive returns means Grizzly adopted an impermissible method, which only a change in accounting method can fix.
- Spread it over the machine's remaining recovery years
  > Depreciation for later years comes from the MACRS tables; it is not increased to absorb past omissions. The missed amount is recovered through a §481(a) adjustment in the year of change.
- Forgo it, since basis is not reduced for depreciation never claimed
  > Basis is reduced by depreciation allowed or allowable, so the machine loses basis whether or not Grizzly claims it. Forgoing the deduction leaves Grizzly with the lower basis and no deduction.
- [o] File Form 3115 and deduct it in 2026 under §481(a)
  > Using an impermissible method on two or more consecutive returns adopts a method of accounting. Grizzly changes it with Form 3115 and deducts the missed depreciation as a negative §481(a) adjustment in 2026.

Not depreciating an asset is an impermissible method of accounting, and a taxpayer adopts a method by using it on two or more consecutive returns. So Grizzly may not amend. It files Form 3115 with its 2026 return under the automatic consent procedures, claims the correct 2026 depreciation, and deducts the depreciation allowable for 2024 and 2025 as a negative §481(a) adjustment, all in 2026. Had the machine been missing from only the 2025 return, an amended 2025 return would have fixed it.

</MultipleChoice>

<MultipleChoice>

In March 2024, Kodiak Corp. bought a machine for \$100,000 and placed it in service. It is 7-year property, Kodiak elected out of bonus depreciation for 7-year property that year, and the half-year convention applies. Kodiak claimed \$14,290 of depreciation for 2024 but left the machine off its 2025 schedule, so it claimed nothing for 2025, when \$24,490 was allowable. In July 2026, Kodiak sells the machine for \$85,000, and it will claim \$8,745 of depreciation for 2026, half of the full year's amount under the half-year convention. What is Kodiak's gain on the sale?

- \$8,035
  > This reduces basis only by the depreciation Kodiak claimed. Basis is reduced by depreciation allowed or allowable, so the \$24,490 that Kodiak could have claimed for 2025 reduces it anyway.
- \$23,780
  > This leaves out the 2026 depreciation. In the year of a sale, the asset gets depreciation under its convention, here half a year, and that depreciation also reduces basis.
- [o] \$32,525
  > Adjusted basis is \$100,000 - \$14,290 - \$24,490 - \$8,745 = \$52,475, so the gain is \$85,000 - \$52,475.
- \$41,270
  > This takes a full year's 2026 depreciation (\$17,490). Under the half-year convention, an asset sold during the year gets only half of that year's amount.

Basis is reduced by the depreciation allowed or allowable: the amount claimed, but not less than the amount allowable. Kodiak's adjusted basis reflects all three years: \$100,000 - \$14,290 for 2024 - \$24,490 for 2025 (allowable, though not claimed) - \$8,745 for 2026 (half a year) = \$52,475. The gain is \$85,000 - \$52,475 = \$32,525. Kodiak can still recover the missed \$24,490: because the error appears on only one return, it can amend its 2025 return.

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

<MultipleChoice>

In 2026, Grizzly Inc. builds a customer parking lot next to the office building it has owned and used since 2012. It pays \$50,000 for the land under the lot, \$100,000 for paving, curbs, and fencing, and \$200,000 for a new HVAC system for the office building. Grizzly signed every contract in 2026, did not elect out of bonus depreciation, and elects Section 179 for any of these costs that qualify for it but not for bonus depreciation. Neither Section 179 limit binds. What total amount may Grizzly deduct for 2026 through bonus depreciation and Section 179?

- \$100,000
  > This takes bonus depreciation on the land improvements but treats the HVAC system as part of the 39-year building. HVAC on a nonresidential building is excluded from bonus depreciation but qualifies for Section 179.
- \$200,000
  > This expenses the HVAC system but misses the land improvements. Paving, curbs, and fencing are 15-year property, which qualifies for 100% bonus depreciation.
- [o] \$300,000
  > Bonus depreciation of \$100,000 on the land improvements, plus Section 179 expense of \$200,000 on the HVAC system. The land is never depreciable.
- \$350,000
  > This includes the \$50,000 for the land. Land is not depreciable and qualifies for neither bonus depreciation nor Section 179.

Sort each cost into its class before computing. The land is not depreciable. The paving, curbs, and fencing are land improvements: 15-year property that qualifies for 100% bonus depreciation because it was acquired after January 19, 2025. The HVAC system is a component of a nonresidential building, so it is 39-year property with no bonus depreciation, but Section 179 covers HVAC systems on nonresidential buildings placed in service after the building itself. The total is \$100,000 + \$200,000 = \$300,000.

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

<MultipleChoice>

Cub Bakery Inc., a calendar-year corporation, incurred \$41,000 of start-up costs in 2025 for market research, pre-opening advertising, and training its first employees. It opened for business on April 1, 2026, and did not elect to forgo the first-year deduction. What amount, if any, may Cub deduct for start-up costs on its 2026 return?

- \$0
  > This assumes the costs belonged to 2025, when they were paid. Start-up costs are deducted and amortized only from the year the active business begins, which is 2026.
- [o] \$6,800
  > The first-year deduction is \$5,000 (the costs are under \$50,000, so it is not reduced), and the remaining \$36,000 is amortized from April: \$36,000 ÷ 180 × 9 = \$1,800.
- \$7,050
  > This amortizes the full \$41,000 (\$41,000 ÷ 180 × 9 = \$2,050) on top of the \$5,000 deduction. Only the costs left after the first-year deduction are amortized.
- \$7,400
  > This amortizes for 12 months (\$36,000 ÷ 15 = \$2,400). Amortization begins in the month the business begins, so 2026 has 9 months.

Start-up costs are deductible only once the active trade or business begins, even if they were paid in an earlier year. In that year the business deducts up to \$5,000, reduced dollar for dollar by costs above \$50,000 (not the case here), and amortizes the rest over 180 months beginning with the month it opens. Cub deducts \$5,000 + (\$41,000 - \$5,000) ÷ 180 × 9 = \$5,000 + \$1,800 = \$6,800 for 2026. A schedule that starts the amortization in the month the costs were paid, or in January, needs correcting.

</MultipleChoice>

### Year of Disposition {/* #year-of-disposition */}

An asset sold, scrapped, or retired during the year still gets depreciation for that year, but only for the part of the year its convention allows. Start with a full year's depreciation for the asset's current recovery year, then take the share the convention gives:

| Convention | Asset treated as disposed of at | Share of the year's depreciation |
|---|---|---|
| Half-year | Midpoint of the year | 50% |
| Mid-quarter | Midpoint of the quarter of disposition | 12.5%, 37.5%, 62.5%, or 87.5% for a disposal in the first, second, third, or fourth quarter |
| Mid-month | Midpoint of the month of disposition | Full months before the month of disposition, plus half a month, divided by 12 |

An asset keeps the convention it was placed in service under. Equipment that went in under the mid-quarter convention uses the mid-quarter rule in the year it is sold, whatever convention that year's additions use. A schedule that still shows a full year's depreciation for an asset sold during the year, as in the exercise below, overstates the deduction. If the gain on the sale is figured from the schedule's adjusted basis, the gain is overstated by the same amount, because the extra depreciation lowers basis.

> **Example:** Polar Co. sells a 7-year machine in its fourth recovery year. It was placed in service under the half-year convention, and a full fourth year's depreciation would be \$10,000. Polar deducts \$10,000 × 50% = \$5,000. Had the machine been placed in service under the mid-quarter convention and sold in October, Polar would deduct 87.5% of the full fourth year's amount under the mid-quarter table.

<MultipleChoice>

In November 2024, Panda Industries placed in service \$80,000 of new 5-year equipment. The mid-quarter convention applied to its 2024 additions, and Panda elected out of bonus depreciation for 5-year property that year. Panda sells the equipment on May 10, 2026, and places no other property in service in 2026. Under the MACRS table for 5-year property placed in service in the fourth quarter, the rate for the third recovery year is 22.80%. What amount, if any, may Panda deduct as 2026 depreciation on the equipment?

- \$0
  > Depreciation is allowed for the year of disposition. The convention decides how much of that year counts, not whether any of it does.
- [o] \$6,840
  > A full year's depreciation is \$80,000 × 22.80% = \$18,240. Under the mid-quarter convention, equipment sold in the second quarter is treated as sold at its midpoint, after 4.5 months: \$18,240 × 37.5%.
- \$9,120
  > This applies the half-year convention to the sale. The equipment was placed in service under the mid-quarter convention, so it keeps that convention when it is sold.
- \$18,240
  > This is a full year's depreciation. An asset sold during the year gets depreciation only up to the point at which the convention treats it as sold.

Start with the full-year amount for the third recovery year: \$80,000 × 22.80% = \$18,240. The equipment was placed in service under the mid-quarter convention, so in the year of disposition it is treated as disposed of at the midpoint of the quarter in which it is sold. May falls in the second quarter, whose midpoint is 4.5 months into the year, so Panda deducts \$18,240 × 4.5/12 = \$6,840. The convention for the year's additions does not matter; the equipment keeps its own.

</MultipleChoice>

<MultipleChoice>

On September 12, 2026, Polar Co. sells a warehouse it placed in service in 2015. The building's depreciable basis, excluding the land, is \$936,000, and Polar has depreciated it straight-line over 39 years. Computing depreciation directly rather than from the IRS tables, what is Polar's 2026 depreciation deduction for the building?

- \$12,000
  > This applies the half-year convention. Real property uses the mid-month convention in the year of sale, just as it does in the year it is placed in service.
- [o] \$17,000
  > A full year is \$936,000 ÷ 39 = \$24,000. The building is treated as sold in the middle of September, after 8.5 months: \$24,000 × 8.5/12.
- \$18,000
  > This counts all of September, 9 months. Under the mid-month convention, the month of sale counts as half a month.
- \$24,000
  > This is a full year's depreciation. A building sold in September gets depreciation only through the middle of that month.

Nonresidential real property uses the mid-month convention in the year of disposition: the building is treated as disposed of at the midpoint of the month of sale. Polar gets January through August (8 months) plus half of September, so its deduction is \$936,000 ÷ 39 × 8.5/12 = \$17,000. The same 8.5 months would apply to a residential rental building sold in September, over 27.5 years instead of 39.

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
2. **SUV.** Kodiak bought a new crossover SUV with a gross vehicle weight rating of 5,200 pounds for \$52,000 in February 2026. It is driven by Kodiak's president, who owns all of its stock. The written mileage log shows 20,000 miles for the year: 14,000 for business and 6,000 for commuting and personal trips.
3. **Warehouse.** On April 15, 2026, Kodiak closed on a warehouse built in 1998 for \$1,500,000. An appraisal allocates \$300,000 of the price to the land and \$1,200,000 to the building.
4. **Office build-out.** Contractor invoices show \$240,000 for interior walls, ceilings, lighting, and flooring for new offices inside the warehouse, with no enlargement, elevator, or structural work. The offices were placed in service in November 2026.
5. **Forklift.** In June 2026, Kodiak bought a used forklift from an unrelated equipment dealer for \$40,000. Kodiak had never used it before.
6. **Customer list.** Kodiak signed a letter of intent in January 2026 to buy the wholesale customer list of Sun Bear Roasters, a retiring competitor, and paid a \$20,000 deposit. The purchase closed on August 3, 2026, for a total price of \$180,000.
7. **Roasting line.** Kodiak signed a written binding contract for a new roasting line on December 10, 2024. The contract has no cancellation clause. The line was installed and placed in service in November 2026 at a cost of \$500,000, and Kodiak elected to expense \$300,000 of it under Section 179, about the amount of taxable income it projected for the year.
8. **Elections and income.** Kodiak did not elect out of bonus depreciation for any class of property in 2026. Its taxable income before depreciation, amortization, and the Section 179 deduction is \$640,000, and it has no net operating loss carryforward, charitable contributions, or dividends received.

<MultipleChoice>

In April 2026, Bear Co., a calendar-year corporation, buys a new crossover SUV with a gross vehicle weight rating of 5,800 pounds for \$48,000. The SUV is driven by Bear's president, who owns 30% of its stock, and the written mileage log shows 15,000 of the year's 20,000 miles for business and the rest for commuting and personal trips. Bear did not elect out of bonus depreciation and makes no Section 179 election. For a passenger automobile placed in service in 2026, the first-year depreciation cap is \$20,300 with bonus depreciation and \$12,300 without it, and the first-year MACRS rate for 5-year property under the half-year convention is 20%. What is Bear's 2026 depreciation deduction for the SUV?

- \$7,200
  > This applies only regular MACRS, 20% of the \$36,000 business-use basis. Business use is more than 50% and Bear did not elect out, so bonus depreciation applies.
- [o] \$15,225
  > Bonus depreciation on the \$36,000 business-use basis is more than the cap, so the cap controls, reduced to the 75% business-use share: \$20,300 × 75%.
- \$20,300
  > This applies the full cap without reducing it for personal use. The cap is multiplied by the business-use percentage.
- \$36,000
  > This deducts the whole business-use basis with no cap. A vehicle with a gross vehicle weight rating of 6,000 pounds or less is a passenger automobile, so the cap applies.

The log shows 15,000 ÷ 20,000 = 75% business use, and because the president owns more than 5% of Bear, the commuting and personal miles cannot count as business use. Business use is more than 50%, so the SUV qualifies for bonus depreciation on its business-use basis of \$48,000 × 75% = \$36,000. At 5,800 pounds it is a passenger automobile, so the first-year cap of \$20,300, reduced to \$20,300 × 75% = \$15,225, limits the deduction.

</MultipleChoice>

<MultipleChoice>

In February 2026, Cub Bakery Inc., a calendar-year corporation, signed a letter of intent to buy the wholesale customer list of a retiring competitor and paid a \$25,000 deposit. The purchase closed on September 10, 2026, for a total price of \$270,000, including the deposit. The draft depreciation schedule amortizes the list from February. What is Cub's 2026 amortization deduction for the customer list?

- [o] \$6,000
  > The list is amortized at \$1,500 a month from September, the month the purchase closed, through December: 4 months.
- \$9,000
  > This takes half a year, as if the half-year convention applied. Section 197 intangibles are amortized monthly from the month they are acquired, with no convention.
- \$16,500
  > This starts amortization in February, the month of the letter of intent and the deposit, as the draft did. The list is acquired when the purchase closes.
- \$18,000
  > This claims a full year of amortization, \$270,000 ÷ 15. Amortization starts in the month the intangible is acquired, so 2026 gets only 4 months.

A customer list is a Section 197 intangible, amortized straight-line over 180 months beginning with the month it is acquired. The \$270,000 cost, which includes the deposit, gives \$270,000 ÷ 180 = \$1,500 a month. Cub acquired the list when the purchase closed on September 10, so it amortizes September through December: \$1,500 × 4 = \$6,000. Only the purchase agreement shows this; the reviewer corrects the start month on the schedule.

</MultipleChoice>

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

<MultipleChoice>

On November 15, 2024, Panda Industries signed a written binding contract, with no cancellation clause, to buy a new machine for \$400,000. The machine is 7-year property, and Panda placed it in service in June 2026, its only addition for the year. Panda elects to expense \$100,000 of the machine under Section 179, and neither Section 179 limit binds. Panda did not elect out of bonus depreciation. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Panda's total 2026 deduction for the machine?

- [o] \$194,296
  > Section 179 takes \$100,000 first, bonus depreciation takes 20% of the remaining \$300,000, or \$60,000, and MACRS applies to the last \$240,000: \$34,296.
- \$202,870
  > This applies MACRS to \$300,000 without first subtracting the \$60,000 of bonus depreciation. Bonus depreciation reduces the basis that MACRS depreciates.
- \$211,438
  > This takes the 20% bonus on the full \$400,000 before Section 179. Section 179 comes first, and bonus depreciation applies only to the basis left after it.
- \$400,000
  > This uses the 100% bonus rate. Property bought under a binding contract signed before January 20, 2025, is acquired on the contract date, so it gets 20% when placed in service in 2026.

Because Panda signed the binding contract before January 20, 2025, the machine was acquired then, and the old phase-down schedule gives it a 20% bonus rate when placed in service in 2026. The provisions apply in order. Section 179 expenses \$100,000, leaving \$300,000. Bonus depreciation is 20% × \$300,000 = \$60,000, leaving \$240,000. MACRS for the first year is \$240,000 × 14.29% = \$34,296. The total is \$100,000 + \$60,000 + \$34,296 = \$194,296, the same order the draft used for Kodiak's roasting line.

</MultipleChoice>

<MultipleChoice>

In 2026, Sun Bear Foods Inc., a calendar-year corporation, places in service new 7-year machinery costing \$100,000 in February and qualified improvement property costing \$150,000 in November, its only additions for the year. It elects out of bonus depreciation for 7-year property but not for 15-year property, and it makes no Section 179 election. First-year MACRS rates for 7-year property are 14.29% under the half-year convention, 25.00% for property placed in service in the first quarter under the mid-quarter convention, and 3.57% for the fourth quarter. What is Sun Bear's 2026 depreciation deduction for the machinery?

- \$3,570
  > This applies the fourth-quarter rate to the machinery. Under the mid-quarter convention, each asset uses the rate for the quarter it was placed in service, and the machinery went into service in the first quarter.
- \$14,290
  > This subtracts the bonus depreciation on the qualified improvement property before the 40% test, which leaves no fourth-quarter basis. The test uses basis before bonus depreciation.
- [o] \$25,000
  > The fourth quarter holds \$150,000 of the \$250,000 of basis, 60%, so the mid-quarter convention applies, and machinery placed in service in the first quarter gets 25.00%.
- \$28,571
  > This claims a full year of 200% declining balance depreciation, \$100,000 × 2/7, as if no convention applied. Every MACRS asset uses a convention in its first year.

Qualified improvement property is 15-year property, not nonresidential real property, so it counts in the 40% test, at its basis before bonus depreciation. The fourth quarter holds \$150,000 ÷ (\$100,000 + \$150,000) = 60% of the basis, more than 40%, so the mid-quarter convention applies to all personal property placed in service during the year. The machinery, placed in service in the first quarter, gets 25.00%: \$100,000 × 25.00% = \$25,000. The qualified improvement property is fully deducted by bonus depreciation.

</MultipleChoice>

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

<MultipleChoice>

Tax software flags an asset on Polar Co.'s draft 2026 depreciation schedule: a forklift that cost \$40,000 is coded as used property, no special depreciation allowance was computed, and no election out is on file for 7-year property. Polar bought the forklift in March 2026 from Grizzly Inc., which owns 90% of Polar's stock and had used it in its own warehouse for three years. Polar had never used the forklift before. How should the reviewer resolve the message?

- Add 100% bonus depreciation, because Polar had never used the forklift
  > This checks only Polar's own prior use. Used property also fails to qualify when it is bought from a related party, and Grizzly owns 90% of Polar.
- Add 20% bonus depreciation, the rate for used property placed in service in 2026
  > Qualifying used property gets the same rate as new property. The 20% rate is for property acquired before January 20, 2025, and this forklift does not qualify at any rate.
- [o] Leave regular MACRS and note that the seller is a related party
  > Used property qualifies for bonus depreciation only if it was not bought from a related party. Grizzly's 90% ownership makes it one, so the schedule is right as reported.
- Elect out of bonus depreciation for 7-year property to clear the message
  > An election out covers every 7-year asset placed in service during the year, so it would give up the allowance on any other 7-year additions. It is not needed, because the forklift does not qualify anyway.

Used property qualifies for bonus depreciation only if the taxpayer did not use it before and did not acquire it from a related party. Polar meets the first condition but not the second: Grizzly owns 90% of Polar, so the two corporations are related. The forklift gets regular MACRS with no special allowance, which is what the draft shows. The reviewer clears the message with a workpaper note citing the seller's relationship to Polar.

</MultipleChoice>

<MultipleChoice>

Tax software flags Grizzly Inc.'s draft 2026 depreciation schedule: ending cost on the tax schedule exceeds the book fixed-asset register by \$75,000. The book register shows a delivery truck that cost \$75,000, placed in service in 2024 under the half-year convention, as sold in September 2026, and the sale is reported on Form 4797. The draft schedule still carries the truck and claims a full year of 2026 depreciation for it. How should the reviewer resolve the message?

- Adjust the book register to agree with the tax schedule's ending cost
  > The book register already reflects the sale, which Form 4797 confirms. The tax schedule is the one that missed the disposition.
- Leave the truck on the schedule, because the year of sale gets depreciation
  > The truck does get depreciation in the year of sale, but only half a year, and it must come off the schedule's ending cost.
- Remove the truck from the schedule and claim no 2026 depreciation for it
  > This drops the depreciation for the year of sale. Under the half-year convention, an asset disposed of during its recovery period gets half a year of depreciation in that year.
- [o] Mark the truck as disposed of and allow half of its 2026 depreciation
  > The \$75,000 difference is the truck's cost. Marking it as disposed brings ending cost into agreement with the book register, and the half-year convention allows half a year of depreciation for the year of sale.

A difference between the tax schedule's ending cost and the book register that equals one asset's cost points to a disposition recorded in one place but not the other. Here the register and Form 4797 both show the September sale, so the tax schedule is wrong. The truck, 5-year property in its third recovery year, gets half of the full year's 2026 depreciation under the half-year convention. The reviewer also confirms that the adjusted basis on Form 4797 reflects the corrected depreciation.

</MultipleChoice>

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

**Message 6: the SUV's business use.** The log in note 2 shows 14,000 of 20,000 miles for business, or **70%**. Because the president owns more than 5% of Kodiak, the commuting and personal miles cannot be counted as business use, even if their value is reported as wages (that relief is only for employees who are not 5% owners or related persons). Because business use is more than 50%, the SUV gets MACRS and bonus depreciation on its business-use basis of \$36,400. With a gross vehicle weight rating of 5,200 pounds, it is a passenger automobile, so the first-year cap of \$20,300 applies, reduced to the business-use share: \$20,300 × 70% = **\$14,210**. Bonus depreciation on \$36,400 is more than that, so the cap controls. The draft assumed 100% business use and claimed the full \$20,300. Depreciation **decreases \$6,090**. Enter the 70% on the schedule and answer lines 24a and 24b (evidence supporting business use, and whether it is written) in Part V of Form 4562. Had the SUV's gross vehicle weight rating been over 6,000 pounds, no cap would apply: bonus depreciation would deduct the whole \$36,400, and only a Section 179 election would be limited, to \$32,000.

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

<MultipleChoice>

Bear Co., a calendar-year C corporation, elects to expense \$150,000 of new equipment under Section 179 for 2026, and its 2025 Form 4562 shows a \$30,000 Section 179 carryover to 2026. Bear's 2026 taxable income before depreciation, amortization, and the Section 179 deduction is \$400,000. Its other 2026 depreciation is \$210,000 of bonus depreciation and \$50,000 of regular MACRS, and it has no amortization. The Section 179 dollar limit does not bind. What are Bear's 2026 Section 179 deduction and its Section 179 carryover to 2027, respectively?

- \$140,000; \$0
  > The deduction is right, but the amount above the business income limit is not lost. It carries forward indefinitely and goes on line 13 of Form 4562.
- \$140,000; \$10,000
  > This leaves out the \$30,000 carried over from 2025. The carryover joins the current year's election on line 10, and whatever the business income limit does not allow carries forward again.
- [o] \$140,000; \$40,000
  > The business income limit is \$400,000 - \$210,000 - \$50,000 = \$140,000. Bear has \$180,000 available (\$150,000 elected plus the \$30,000 carryover), so \$40,000 carries to 2027.
- \$180,000; \$0
  > This measures business income before bonus depreciation. The limit is taxable income after every other deduction, including bonus depreciation, so only \$140,000 is deductible.

Section 179 is computed last. The business income limit is taxable income from the active business after every other deduction, including bonus depreciation and regular MACRS: \$400,000 - \$210,000 - \$50,000 = \$140,000. On Form 4562, line 9 is the \$150,000 elected, line 10 the \$30,000 carryover, line 11 the \$140,000 limit, and line 12 the lesser of \$180,000 and \$140,000. The remaining \$40,000 goes on line 13 and carries to 2027. Bonus depreciation can create a loss; Section 179 can only bring taxable income down to zero.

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

<MultipleChoice>

Tax software raises four messages on Grizzly Inc.'s draft 2026 depreciation schedule. Each message concerns property Grizzly acquired in 2026, and Grizzly did not elect out of bonus depreciation for any class of property. Which message should the reviewer clear with a workpaper note rather than a change to the schedule?

- A warehouse placed in service in May is set to the half-year convention
  > A nonresidential building must use the mid-month convention, so the convention has to be corrected.
- New fencing around the parking lot has no bonus depreciation
  > Fencing is a 15-year land improvement, which qualifies for 100% bonus depreciation unless the taxpayer elected out for the class. Grizzly did not, so the allowance is missing.
- New interior walls in its 2010 office building are coded as 39-year property
  > Interior, nonstructural improvements made after a building was first placed in service are qualified improvement property: 15-year property eligible for bonus depreciation.
- [o] A new roof on the office building has Section 179 expense and no bonus
  > A roof is a structural component of a nonresidential building, 39-year property that bonus depreciation does not cover but Section 179 does. The schedule is right as reported.

Expect at least one message that is right as reported. A roof is a structural component of a nonresidential building, so it is 39-year property with no bonus depreciation, but Section 179 expressly covers roofs, HVAC, fire protection and alarm systems, and security systems on nonresidential buildings. The reviewer leaves it and documents why. Each of the other messages points to a real error: the warehouse needs the mid-month convention, the fencing needs its 100% allowance, and the interior walls are QIP, which is 15-year property.

</MultipleChoice>

<MultipleChoice>

In February 2026, Polar Co. buys and places in service new computers for \$30,000, new copiers for \$40,000, and new office furniture for \$50,000, its only additions for the year. With its 2026 return, Polar attaches an election out of bonus depreciation for 5-year property, and it makes no Section 179 election. The first-year MACRS rates under the half-year convention are 20% for 5-year property and 14.29% for 7-year property. What is Polar's 2026 depreciation deduction for these assets?

- \$21,145
  > This applies the election out to the furniture too. An election out covers only the class it names, so the 7-year furniture still gets 100% bonus depreciation.
- [o] \$64,000
  > The election covers all 5-year property, so the computers and copiers get regular MACRS (\$70,000 × 20% = \$14,000), and the 7-year furniture gets 100% bonus depreciation (\$50,000).
- \$78,000
  > This uses the full-year 200% declining balance rate of 40% on the 5-year property. The half-year convention allows half of that, 20%, in the first year.
- \$120,000
  > This ignores the election out. An election out of bonus depreciation for a class applies to every asset in that class placed in service during the year.

A taxpayer elects out of bonus depreciation by class, not asset by asset: Polar's election removes the allowance from all 5-year property placed in service in 2026 and from nothing else. The computers and copiers, \$70,000 of 5-year property, get regular MACRS of \$70,000 × 20% = \$14,000, and the furniture keeps its 100% allowance of \$50,000, for a total of \$64,000. In a review, check that every asset in an elected-out class has no allowance and that every other eligible asset has one.

</MultipleChoice>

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

<MultipleChoice>

On November 4, 2024, Kodiak Corp. signed a written binding contract, with no cancellation clause, to buy a new packaging machine for \$250,000. Delivery slipped, and the machine was placed in service in February 2027. It is 7-year property and Kodiak's only addition for 2027, and Kodiak made no Section 179 election and no election out of bonus depreciation. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Kodiak's 2027 depreciation deduction for the machine?

- [o] \$35,725
  > The contract date makes the machine property acquired before January 20, 2025, and the old phase-down schedule allows no bonus depreciation for such property placed in service after 2026. Only MACRS applies: \$250,000 × 14.29% = \$35,725.
- \$78,580
  > This applies the 20% rate, which covers property acquired before January 20, 2025, and placed in service in 2026. The machine went into service in 2027, after the phase-down ended.
- \$121,435
  > This applies the 40% rate, which covered property acquired before January 20, 2025, and placed in service in 2025. The rate follows the year the machine was placed in service, here 2027.
- \$250,000
  > This applies the 100% rate based on the 2027 delivery. Property bought under a written binding contract is acquired when the contract is signed, here in 2024.

The bonus rate depends on when the property was acquired and when it was placed in service. A written binding contract fixes the acquisition date on the day it is signed, so the 2024 contract leaves the machine on the old phase-down schedule: 40% for property placed in service in 2025, 20% in 2026, and nothing after 2026. The permanent 100% rate is only for property acquired after January 19, 2025. Placed in service in 2027, the machine gets no bonus depreciation, and regular MACRS gives \$250,000 × 14.29% = \$35,725. A schedule that wrote off the full cost at the 100% rate would overstate the deduction by \$214,275.

</MultipleChoice>

<MultipleChoice>

In June 2026, Grizzly Inc. buys a new sport utility vehicle with a gross vehicle weight rating of 6,500 pounds for \$70,000. Its mileage log shows 80% business use. Grizzly did not elect out of bonus depreciation and makes no Section 179 election. For 2026, the first-year depreciation cap for a passenger automobile is \$20,300 with bonus depreciation and \$12,300 without it, and the Section 179 limit for a sport utility vehicle over 6,000 pounds is \$32,000. What is Grizzly's 2026 depreciation deduction for the vehicle?

- \$9,840
  > This applies the passenger automobile cap without bonus depreciation, reduced for personal use (\$12,300 × 80%). The vehicle is not a passenger automobile, and bonus depreciation applies to it.
- \$16,240
  > This applies the passenger automobile cap with bonus depreciation (\$20,300 × 80%). A vehicle rated over 6,000 pounds is not a passenger automobile, so the caps do not apply.
- \$32,000
  > This is the limit for heavy sport utility vehicles, which applies only to a Section 179 election. Bonus depreciation has no such limit.
- [o] \$56,000
  > Business use is more than 50%, so the business-use basis of \$70,000 × 80% = \$56,000 qualifies for 100% bonus depreciation, with no dollar cap.

A vehicle with a gross vehicle weight rating over 6,000 pounds is not a passenger automobile, so the annual depreciation caps do not apply. Because business use is more than 50%, Grizzly claims 100% bonus depreciation on the business-use portion of the cost, \$70,000 × 80% = \$56,000. The \$32,000 limit applies only to a Section 179 election on such a vehicle. Had the rating been 6,000 pounds or less, the cap would have held the deduction to \$20,300 × 80% = \$16,240.

</MultipleChoice>
