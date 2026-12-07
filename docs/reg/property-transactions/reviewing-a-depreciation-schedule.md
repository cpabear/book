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
3. **Check the class and method.** Confirm the [recovery period](./cost-recovery-depreciation-and-amortization.md#recovery-periods) from the kind of asset or the business activity it serves, and confirm the method matches the class: 200% declining balance for 3- to 10-year property, 150% for 15- and 20-year property, and straight-line for buildings and for qualified improvement property.
4. **Check the convention.** Buildings use the mid-month convention. For everything else, run the [40% test](./cost-recovery-depreciation-and-amortization.md#mid-quarter-convention): if more than 40% of the depreciable basis of the property placed in service during the year, other than buildings, was placed in service in the last quarter, the mid-quarter convention applies to all of that property. Measure basis after any Section 179 deduction and any personal-use portion but **before** bonus depreciation, and leave out buildings, land, intangibles, and assets from earlier years.
5. **Check bonus depreciation and Section 179.** [Bonus depreciation](./cost-recovery-depreciation-and-amortization.md#bonus-depreciation) applies automatically unless the taxpayer elected out for an entire class, so an eligible asset with no allowance and no election out on file is an error. The rate depends on when the property was acquired, which for property bought under a written binding contract is the date of the contract. Section 179 is elected asset by asset and cannot exceed either the dollar limit or the [business income limit](./cost-recovery-depreciation-and-amortization.md#the-limits); any excess carries forward.
6. **Check listed property.** For each vehicle, business use must come from a mileage log or other written evidence. Business use of more than 50% allows MACRS, bonus depreciation, and Section 179 on the business portion; 50% or less requires ADS straight-line. [Passenger automobiles](./cost-recovery-depreciation-and-amortization.md#listed-property-and-vehicles) are also subject to annual dollar caps, which are reduced by personal use.
7. **Check amortization.** Each intangible needs the right Code section, period, and start month. A [Section 197 intangible](./cost-recovery-depreciation-and-amortization.md#section-197-intangibles) is amortized from the month it is acquired; start-up and organizational costs from the month the business begins.
8. **Agree the totals to the forms.** The schedule's depreciation and Section 179 total should equal Form 4562, line 22, and line 22 should equal the depreciation deducted on the return (for a C corporation, Form 1120, line 20, plus any depreciation included in cost of goods sold). Amortization is totaled separately and deducted with other deductions (Form 1120, line 26).

Line numbers in this chapter follow the IRS's draft 2026 Form 4562, which splits the special depreciation allowance line into lines 14a to 14d and moves amortization from Form 4562, Part VI (lines 42 to 44), to a new **Form 4562-B**, Amortization, whose line 3 is the total. On the exam, use the form excerpt you are given.

<MultipleChoice id="q-bvtbz6">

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

<MultipleChoice id="q-289wre">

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

<MultipleChoice id="q-nv3vkg">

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

<MultipleChoice id="q-uxc76v">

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

<MultipleChoice id="q-vpeyaw">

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

<MultipleChoice id="q-egqpv3">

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

### Correcting a Section 179 Election {/* #correcting-a-section-179-election */}

Sometimes a review shows that the problem with an earlier year was the election, not the arithmetic: the taxpayer could have expensed an asset and did not, or expensed one it would rather have depreciated. The two first-year elections are corrected very differently.

Section 179 is flexible. It is elected asset by asset for the year the property is placed in service, and the taxpayer may make, change, or revoke the election on an amended return for that year without the IRS's consent, as long as the year is still open. A revocation is final: once revoked, the election for that property cannot be made again. The deduction also belongs only to the placed-in-service year. An asset that was not expensed in that year cannot be expensed on a later return; its remaining basis is simply depreciated. The fix is an amended return, not Form 3115.

The election out of bonus depreciation is rigid by comparison. It is made on a timely filed return (including extensions) for the placed-in-service year and covers every asset in the class, and once made, it generally can be revoked only with the IRS's consent.

> **Example:** Polar Co. placed a \$60,000 machine (7-year property) in service in 2025, elected out of bonus depreciation for 7-year property, and claimed \$8,574 of MACRS (14.29%). Reviewing the 2026 schedule, its controller sees that Polar's 2025 taxable income could easily have absorbed the machine's full cost. Polar can amend its 2025 return to expense the \$60,000 under Section 179, which replaces the 2025 MACRS and leaves nothing to depreciate in 2026. Claiming Section 179 on the 2026 return would not work, and dropping the election out would need the IRS's consent.

<MultipleChoice id="q-gy3ps9">

In June 2025, Bear Co., a calendar-year C corporation, placed in service a \$90,000 packaging machine (7-year property). On its timely filed 2025 return, Bear elected out of bonus depreciation for 7-year property and claimed \$12,861 of MACRS on the machine. In March 2027, while reviewing the 2026 schedule, Bear's controller finds that Bear's 2025 taxable income was large enough to absorb the machine's full cost, and Bear would like to deduct that cost in the year the machine was placed in service. The 2025 return is still open for amendment. What should Bear do?

- Elect Section 179 on its 2026 return for the machine's remaining basis
  > Section 179 is available only for the year the property is placed in service. The machine went into service in 2025, so an election on the 2026 return cannot reach it.
- Amend its 2025 return to revoke the election out of bonus depreciation
  > Once made, an election out of bonus depreciation generally can be revoked only with the IRS's consent, so Bear cannot simply undo it on an amended return.
- File Form 3115 to change its depreciation method for the machine
  > Form 3115 changes a method of accounting, such as an impermissible method used on two or more returns. Bear's MACRS was correct given its election; what it wants is a Section 179 election, which is made on an amended return.
- [o] Amend its 2025 return to elect Section 179 for the machine
  > A Section 179 election can be made on an amended return for the placed-in-service year without the IRS's consent while that year is open, so Bear can expense the \$90,000 for 2025.

Section 179 is elected for the year property is placed in service, and the regulations let a taxpayer make, change, or revoke the election on an amended return for that year without the IRS's consent. Bear amends its 2025 return to expense the \$90,000, which its 2025 business income can absorb; that replaces the \$12,861 of 2025 MACRS and leaves no basis to depreciate on the 2026 schedule. The election out of bonus depreciation, by contrast, generally needs the IRS's consent to revoke, and Section 179 cannot be claimed in a year after the property was placed in service.

</MultipleChoice>

### Property Converted From Personal Use {/* #property-converted-from-personal-use */}

A sole proprietor's schedule often includes property the owner used personally before putting it to work in the business: a car, a computer, or part of a home. Two inputs need checking. The placed-in-service date is the date of conversion, not the date of purchase. And the depreciable basis is the **lesser** of the property's adjusted basis and its fair market value on the date of conversion, so a decline in value while the property was personal is never deducted as depreciation. Software usually takes cost as the basis, so the reviewer enters the lower value when there is one.

A **home office** adds a classification trap. The business part of a home is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention, even though the home itself is residential; the 27.5-year period is for buildings rented out as dwellings. Only the building is depreciated, so the land is split out of both the adjusted basis and the fair market value before the lesser one is chosen.

> **Example:** Morgan bought a home for \$330,000, of which \$50,000 was for the land. In March 2026 she began using a converted bedroom, 10% of the home, regularly and exclusively as her office. The home was then worth \$300,000, including land worth \$60,000. The building's adjusted basis is \$280,000 and its value is \$240,000, so the office's depreciable basis is 10% × \$240,000 = \$24,000. Morgan depreciates it over 39 years from the middle of March: \$24,000 ÷ 39 × 9.5/12 = \$487 for 2026.

<MultipleChoice id="q-59gs7u">

Sam, a self-employed graphic designer, began using a spare room as a regular and exclusive home office on August 1, 2026. The room is 10% of the home. Sam bought the home in 2018 for \$464,000, of which \$100,000 was for the land, and has made no improvements. On August 1, 2026, the home was worth \$422,000, including land worth \$110,000. Sam figures the home office deduction under the regular method, and his business income is far more than his home office expenses. Computing depreciation directly rather than from the IRS tables, what is Sam's 2026 depreciation deduction for the home office?

- [o] \$300
  > The basis is 10% of the lesser of the building's adjusted basis (\$364,000) and its value (\$312,000), or \$31,200, depreciated over 39 years for 4.5 months: \$31,200 ÷ 39 × 4.5/12.
- \$350
  > This uses the building's adjusted basis, \$36,400 for the office. For property converted from personal use, the depreciable basis is the lesser of adjusted basis and fair market value at conversion.
- \$425
  > This uses the 27.5-year period for residential rental property. The business part of a home is nonresidential real property, depreciated over 39 years.
- \$800
  > This is a full year's depreciation. The office was placed in service in August, and the mid-month convention allows half of August plus September through December.

The building's adjusted basis is \$464,000 - \$100,000 = \$364,000, and its value at conversion is \$422,000 - \$110,000 = \$312,000. The lesser, \$312,000, times the 10% business part gives a depreciable basis of \$31,200. A home office is nonresidential real property, depreciated straight-line over 39 years under the mid-month convention: \$31,200 ÷ 39 = \$800 a year, times 4.5/12 for half of August and all of September through December, or \$300.

</MultipleChoice>

### Business Use That Falls to 50% or Less {/* #business-use-that-falls-to-50-or-less */}

The more-than-50% test for listed property is not passed once and forgotten. It applies in every year of the recovery period, so each year's schedule needs that year's business-use percentage from that year's log. Tax software usually carries last year's percentage forward until someone changes it, which is how a vehicle that has drifted into mostly personal use keeps getting accelerated depreciation.

When business use of listed property falls to 50% or less after the first year, two things happen. First, the taxpayer **recaptures** the excess depreciation: the depreciation claimed in earlier years, including bonus depreciation and any Section 179 deduction, minus the depreciation ADS straight-line would have allowed for those years at their actual business use. The excess is ordinary income in the year business use drops, figured on Form 4797, Part IV, and it is added to the property's basis. Second, from that year on, the property is depreciated under ADS straight-line, as if ADS had applied from the start, on each year's business-use percentage.

> **Example:** In 2025 Rowan, a self-employed electrician, bought a new pickup truck with a gross vehicle weight rating of 7,500 pounds for \$40,000. It is listed property but not a passenger automobile, so no dollar cap applies. Business use was 90%, and Rowan claimed 100% bonus depreciation on the business portion, \$36,000. In 2026 business use falls to 40%. ADS for 2025 would have been \$36,000 × 10% = \$3,600, so Rowan includes \$36,000 - \$3,600 = \$32,400 in 2026 income. Her 2026 depreciation is the second-year ADS rate on the 2026 business-use basis: \$40,000 × 40% × 20% = \$3,200.

<MultipleChoice id="q-aje4b2">

Jordan, a self-employed home inspector, bought a new pickup truck with a gross vehicle weight rating of 7,000 pounds for \$50,000 in May 2025. Business use was 80% in 2025, and Jordan claimed 100% bonus depreciation on the business portion, \$40,000. In 2026, Jordan's mileage log shows 40% business use. The truck is 5-year property; the ADS rates for 5-year property under the half-year convention are 10% for the first year and 20% for the second, and the regular MACRS rates are 20% and 32%. What amount of excess depreciation must Jordan include in income for 2026?

- \$32,000
  > This compares the bonus depreciation with regular MACRS for 2025 (\$40,000 × 20% = \$8,000). Excess depreciation is measured against ADS straight-line.
- [o] \$36,000
  > Jordan claimed \$40,000 for 2025, and ADS would have allowed \$40,000 × 10% = \$4,000, so \$36,000 is recaptured.
- \$38,000
  > This figures 2025 ADS on the 2026 business-use percentage (\$50,000 × 40% × 10% = \$2,000). The comparison uses each earlier year's actual business use, 80% for 2025.
- \$40,000
  > This recaptures all of the bonus depreciation. Only the excess over what ADS would have allowed is recaptured.

Listed property must stay above 50% business use in every year of its recovery period. When business use falls to 50% or less, the taxpayer includes in income the depreciation claimed in earlier years, here \$40,000 of bonus depreciation, minus the depreciation ADS would have allowed for those years: \$50,000 × 80% × 10% = \$4,000. Jordan includes \$36,000 in 2026 income, adds it to the truck's basis, and depreciates the truck under ADS from 2026 on: \$50,000 × 40% × 20% = \$4,000 for 2026.

</MultipleChoice>

<MultipleChoice id="q-4pju29">

In March 2025, Bear Co., a calendar-year corporation, bought a new sport utility vehicle with a gross vehicle weight rating of 6,500 pounds for \$60,000. It is driven by Bear's president, who owns 60% of Bear's stock. Business use was 75% in 2025; Bear elected out of bonus depreciation for 5-year property, made no Section 179 election, and claimed \$9,000 of MACRS. The draft 2026 schedule carries the 75% forward, but the 2026 log shows 45% business use. For 5-year property under the half-year convention, the rates for the first two years are 20% and 32% under MACRS and 10% and 20% under ADS. What is Bear's 2026 depreciation deduction for the vehicle?

- [o] \$5,400
  > Business use is now 50% or less, so the vehicle switches to ADS, at the second-year rate on the 2026 business-use basis: \$60,000 × 45% × 20%.
- \$8,640
  > This keeps regular MACRS at the second-year rate (\$60,000 × 45% × 32%). Once business use is 50% or less, only ADS straight-line is allowed.
- \$9,000
  > This applies the ADS rate to last year's 75% business use. Each year's deduction uses that year's business-use percentage, from that year's log.
- \$14,400
  > This is the draft's figure: regular MACRS on the 75% carried forward from 2025 (\$60,000 × 75% × 32%). The log shows 45%, which also ends MACRS.

Business use fell from 75% to 45%, so for 2026 and later years the vehicle is depreciated under ADS straight-line on each year's business-use basis: \$60,000 × 45% × 20% = \$5,400. Bear also recaptures the excess of the \$9,000 it claimed for 2025 over the \$4,500 ADS would have allowed (\$60,000 × 75% × 10%), including \$4,500 in 2026 income and adding it to the vehicle's basis. Because the president owns more than 5% of Bear, his personal miles cannot count as business use.

</MultipleChoice>

---

## Quick Reference {/* #quick-reference */}

### Recovery Periods and Eligibility {/* #recovery-periods-and-eligibility */}

| Asset | Recovery period and method | Convention | Bonus | §179 |
|---|---|---|---|---|
| Computers, cars, light trucks | 5-year, 200% DB | HY or MQ | Yes | Yes |
| Office furniture; machinery in many industries (food processing, for example) | 7-year, 200% DB | HY or MQ | Yes | Yes |
| Land improvements (paving, fences, sidewalks) | 15-year, 150% DB | HY or MQ | Yes | No |
| Qualified improvement property (QIP) | 15-year, straight-line | HY or MQ | Yes | Yes |
| Nonresidential building | 39-year, straight-line | Mid-month | No | No |
| Roof, HVAC, fire protection, alarm, or security system on a nonresidential building | 39-year, straight-line | Mid-month | No | Yes |
| Land | Not depreciable | None | No | No |

**QIP** is an improvement to the interior of a nonresidential building made after the building was first placed in service (by anyone), other than an enlargement, an elevator or escalator, or the internal structural framework. Bonus depreciation is **100%** for property acquired after January 19, 2025, new or used, as long as a used asset was not previously used by the taxpayer and was not bought from a related party. Property acquired earlier, including property bought under a written binding contract signed before January 20, 2025, stays on the old phase-down: **20%** if placed in service in 2026 and nothing after that. Listed property used 50% or less for business gets neither bonus depreciation nor Section 179.

The exercise below uses three indexed amounts for 2026, which an exam question would give you. The Section 179 dollar limit is \$2,560,000, reduced dollar for dollar by the cost of Section 179 property placed in service above \$4,090,000, and a sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense (Rev. Proc. 2025-32). A passenger automobile placed in service in 2026 may be depreciated by no more than \$20,300 in its first year if bonus depreciation applies, or \$12,300 if it does not (Rev. Proc. 2026-15), with each cap multiplied by the business-use percentage.

<MultipleChoice id="q-q2tnec">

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

<MultipleChoice id="q-4gcsnf">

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

#### Residential Rental Property {/* #residential-rental-property */}

The table covers business property, but many schedules also carry rental buildings, and a building with both apartments and commercial tenants has to be classified before it can be depreciated. A building is **residential rental property**, depreciated straight-line over 27.5 years, if 80% or more of its gross rental income for the year comes from dwelling units: houses or apartments used to provide living accommodations. A unit in a hotel, motel, or other establishment where more than half of the units are used on a transient basis is not a dwelling unit. If the owner lives in one of the units, its fair rental value counts as rent from a dwelling unit. A building that fails the 80% test is nonresidential real property, depreciated over 39 years. Either way, the building uses the mid-month convention and gets no bonus depreciation, because its recovery period is longer than 20 years, and the land under it is not depreciable.

> **Example:** Bear Co. owns two buildings, each with apartments above a ground-floor shop. In the first, the apartments bring in \$170,000 of the year's \$200,000 of rent, or 85%, so the building is residential rental property, depreciated over 27.5 years. In the second, they bring in \$150,000 of \$200,000, or 75%, so that building is nonresidential real property, depreciated over 39 years, even though most of its space is apartments.

<MultipleChoice id="q-2jg6w2">

In May 2026, Polar Co. buys a three-story building for \$1,058,000, of which \$200,000 is allocated to the land. The upper floors are apartments, and a pharmacy leases the ground floor. For 2026, Polar collects \$123,000 of rent from the apartments and \$27,000 from the pharmacy. Polar did not elect out of bonus depreciation for any class of property. Computing depreciation directly rather than from the IRS tables, what is Polar's 2026 depreciation deduction for the building?

- \$13,750
  > This uses 39 years. The apartments produce 82% of the rent, at least 80%, so the building is residential rental property, depreciated over 27.5 years.
- \$15,600
  > This applies the half-year convention. Residential rental buildings, like other buildings, use the mid-month convention.
- \$18,200
  > This counts June through December, 7 months, and leaves out May. Under the mid-month convention, the month the building is placed in service counts as half a month.
- [o] \$19,500
  > The building is residential rental property: \$858,000 ÷ 27.5 = \$31,200 a year, for 7.5 months (half of May plus June through December).

Rent from dwelling units is \$123,000 ÷ (\$123,000 + \$27,000) = 82% of the building's gross rental income, so it is residential rental property, depreciated straight-line over 27.5 years under the mid-month convention. The depreciable basis excludes the land: \$1,058,000 - \$200,000 = \$858,000. A full year is \$858,000 ÷ 27.5 = \$31,200, and May through December under the mid-month convention is 7.5 months: \$31,200 × 7.5/12 = \$19,500. No bonus depreciation applies, because the recovery period is longer than 20 years.

</MultipleChoice>

#### Section 179 Property Must Be Purchased {/* #section-179-property-must-be-purchased */}

The table's last column says which classes qualify for Section 179, but how an asset was acquired matters too. Section 179 covers only property acquired by **purchase**, and the Code defines purchase narrowly. Property does not qualify if it was acquired:

- from a related person whose losses on a sale to the taxpayer would be disallowed, with an individual's family limited for this purpose to a spouse, ancestors, and lineal descendants;
- by one member of a controlled group of corporations from another member;
- with a basis carried over from the transferor, as with a gift or a tax-free contribution to a corporation or partnership; or
- from a decedent, with a basis equal to fair market value at death.

Used property qualifies, as long as it was purchased. Brothers and sisters are not on the family list, so a sole proprietor may expense equipment bought from a sibling but not from a parent or a child. Used property must meet the same purchase test to qualify for bonus depreciation, which is why a used asset bought from a related party gets neither deduction.

> **Example:** Nora, a sole proprietor, buys a used truck from her son for \$30,000 and a used trailer from her sister for \$10,000. Her son is a lineal descendant, so the truck is not purchased property: it gets regular MACRS, with no Section 179 deduction and no bonus depreciation. Her sister is not on the family list, so Nora may expense the trailer.

<MultipleChoice id="q-7vm8zr">

Dana, a sole proprietor who runs a cabinet shop, acquired four pieces of used equipment in 2026 and placed each of them in service in her shop. Which of them qualifies for a Section 179 deduction?

- A drill press she bought from her father
  > Her father is an ancestor, and property acquired from an ancestor is not purchased for Section 179 purposes, whatever price she paid.
- A table saw she inherited from her aunt
  > Inherited property takes a basis equal to its fair market value at the decedent's death, and property with that basis is not purchased for Section 179, even though an aunt is not a related person.
- A sander she received as a gift from a friend
  > A gift takes its basis from the donor, and property whose basis carries over from the transferor is not purchased for Section 179.
- [o] A lathe she bought from her brother
  > A brother is not on the family list for this rule, which includes only a spouse, ancestors, and lineal descendants, so the lathe is purchased property and qualifies.

Section 179 applies only to property acquired by purchase. A purchase excludes property acquired from a related person (for an individual's family, only a spouse, ancestors, and lineal descendants count), property whose basis carries over from the transferor, such as a gift, and property inherited from a decedent. The drill press (from an ancestor), the sander (a gift), and the table saw (an inheritance) all fail. A sibling is outside the family list, so the lathe bought from her brother qualifies even though it is used. The same test decides whether used property qualifies for bonus depreciation.

</MultipleChoice>

#### The Business Income Limit for Individuals {/* #the-business-income-limit-for-individuals */}

The exercise below works the business income limit for a corporation. For an individual, the limit draws on a different set of income, and drafts often get it wrong. It is the taxable income from all the trades or businesses the individual actively conducts during the year, added together, so a loss from one active business reduces the income from another. Wages, salaries, and tips earned as an employee count too, because working as an employee is treated as a trade or business. Investment income does not: interest on personal savings, dividends, and gains from a brokerage account are left out. The total is figured before the Section 179 deduction itself, the deduction for one-half of self-employment tax, and any net operating loss carryover, and on a joint return both spouses' amounts are combined. As for a corporation, any amount elected above the limit carries forward.

> **Example:** Lena has \$20,000 of profit before Section 179 from her catering business, \$45,000 of wages from a part-time job, and \$3,000 of interest on her personal savings. She elects to expense \$80,000 of kitchen equipment. Her business income limit is \$20,000 + \$45,000 = \$65,000, so she deducts \$65,000 and carries \$15,000 forward. The interest is left out.

<MultipleChoice id="q-x24u6m">

Mateo, who files single, elects to expense \$90,000 of new equipment for his landscaping business in 2026. Before the Section 179 deduction, the landscaping business shows a \$35,000 profit. Mateo also actively runs a small snow-removal business, which had a \$10,000 loss, earned \$40,000 of wages as a part-time employee of a nursery, and received \$6,000 of dividends from his brokerage account. The Section 179 dollar limit does not bind. What is Mateo's 2026 Section 179 deduction?

- \$25,000
  > This nets the two businesses but leaves out the wages. Wages, salaries, and tips earned as an employee count toward the business income limit.
- \$35,000
  > This uses only the business that bought the equipment. The limit combines all of the taxpayer's active trades or businesses, including a loss from one of them, plus wages.
- [o] \$65,000
  > The limit is \$35,000 - \$10,000 + \$40,000 = \$65,000. The dividends are investment income and do not count, and the other \$25,000 carries forward.
- \$75,000
  > This leaves out the snow-removal loss. Income and losses from all active businesses are netted in figuring the limit.

For an individual, the business income limit is the net taxable income from all actively conducted trades or businesses plus wages earned as an employee, figured before the Section 179 deduction. Mateo's limit is \$35,000 - \$10,000 + \$40,000 = \$65,000; the \$6,000 of dividends is investment income and is left out. He deducts \$65,000 and carries the remaining \$25,000 to 2027, where it is deductible subject to that year's limits.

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

<MultipleChoice id="q-z3ptnv">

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

<MultipleChoice id="q-7hcr8v">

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

#### Computer Software {/* #computer-software */}

Purchased software is either depreciated over 36 months or amortized over 15 years, and drafts often do neither, treating it as 5-year property like the computer it runs on. Which treatment applies depends on how the software was acquired. **Off-the-shelf software**, meaning software that is readily available to the general public, licensed on a nonexclusive basis, and not substantially modified, is never a Section 197 intangible, even when it comes with the purchase of a business, and neither is other software bought on its own. It is depreciated straight-line over **36 months**, beginning with the month it is placed in service, and it qualifies for bonus depreciation; off-the-shelf software also qualifies for Section 179. Software acquired as part of buying a business, other than off-the-shelf software, is a Section 197 intangible, amortized over 180 months from the month acquired like the goodwill that comes with it.

> **Example:** In April 2026, Polar Co. buys off-the-shelf inventory software for \$18,000. It elects out of bonus depreciation for computer software, which is a class of its own for the election, and makes no Section 179 election. Polar deducts \$18,000 ÷ 36 = \$500 a month for April through December, or \$4,500. Treating the software as 5-year property would give \$3,600, and amortizing it as a Section 197 intangible would give only \$900.

<MultipleChoice id="q-czc928">

In May 2026, Bear Co., a calendar-year corporation, buys off-the-shelf accounting software for \$27,000 under a nonexclusive license and installs it without modification on new laptops it placed in service the same month. Bear elects out of bonus depreciation for computer software and makes no Section 179 election. What is Bear's 2026 deduction for the software?

- \$1,200
  > This amortizes the software over 180 months as a Section 197 intangible. Off-the-shelf software is never a Section 197 intangible.
- \$5,400
  > This treats the software as 5-year property, like the laptops, at the 20% first-year rate. Software is depreciated over 36 months, not under MACRS.
- [o] \$6,000
  > The software is depreciated straight-line over 36 months from May: \$27,000 ÷ 36 = \$750 a month for 8 months.
- \$9,000
  > This takes 12 months. Depreciation of software begins with the month it is placed in service, May.

Off-the-shelf software is excluded from Section 197 and is depreciated straight-line over 36 months, beginning with the month it is placed in service. With bonus depreciation elected out and no Section 179 election, Bear deducts \$27,000 ÷ 36 × 8 = \$6,000 for 2026. The laptops are 5-year MACRS property, but the software on them is not.

</MultipleChoice>

<MultipleChoice id="q-4qmvvm">

On July 1, 2026, Polar Co., a calendar-year corporation, buys all the assets of a competing distributor. The purchase price allocation includes \$90,000 for an order-management system the seller developed for its own use and \$36,000 for transferable licenses of off-the-shelf office software. Polar elects out of bonus depreciation for every class of property and makes no Section 179 election. What is Polar's 2026 deduction for the two kinds of software?

- \$4,200
  > This amortizes both over 180 months (\$126,000 ÷ 180 × 6). Off-the-shelf software is excluded from Section 197 even when it comes with a business.
- [o] \$9,000
  > The custom system is a Section 197 intangible (\$90,000 ÷ 180 × 6 = \$3,000), and the off-the-shelf software is depreciated over 36 months (\$36,000 ÷ 36 × 6 = \$6,000).
- \$16,200
  > This reverses the two treatments. Custom software acquired with a business is the Section 197 intangible; the off-the-shelf software is the one depreciated over 36 months.
- \$21,000
  > This depreciates both over 36 months (\$126,000 ÷ 36 × 6). Software acquired as part of a business, other than off-the-shelf software, is a Section 197 intangible.

Software acquired with a business is a Section 197 intangible unless it is off-the-shelf software. The \$90,000 order-management system was developed by the seller and came with the business, so it is amortized over 180 months from July: \$90,000 ÷ 180 × 6 = \$3,000. The \$36,000 of off-the-shelf software is depreciated over 36 months from July: \$36,000 ÷ 36 × 6 = \$6,000. The total is \$9,000.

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

<MultipleChoice id="q-v7cpat">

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

<MultipleChoice id="q-ta8mtp">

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

#### Assets Bought and Sold in the Same Year {/* #assets-bought-and-sold-in-the-same-year */}

The table assumes the asset was placed in service in an earlier year. An asset placed in service and disposed of in the **same** year gets no depreciation at all: no MACRS, and no bonus depreciation either. Its basis on the sale is its full cost, so any decline in value shows up as a loss on the sale rather than as depreciation. The asset is also left out of the 40% test for the mid-quarter convention, which can change the convention for every other addition. A draft that depreciates such an asset, or counts it in the test, needs correcting.

> **Example:** In February 2026, Bear Co. buys a \$60,000 delivery truck, and in November it sells the truck for \$55,000 after changing its delivery routes. The truck gets no 2026 depreciation, so its basis is still \$60,000 and Bear reports a \$5,000 loss on Form 4797. The truck is not counted in Bear's 2026 40% test.

<MultipleChoice id="q-35bkh3">

In 2026, Bear Co., a calendar-year corporation, places the following new property in service. It elects out of bonus depreciation for every class of property and makes no Section 179 election.

| Asset | Placed in service | Cost |
|---|---|---:|
| Machinery (7-year) | March | \$150,000 |
| Delivery truck (5-year), sold in October | February | 90,000 |
| Packaging equipment (7-year) | November | 120,000 |

First-year MACRS rates for 7-year property are 14.29% under the half-year convention and, under the mid-quarter convention, 25.00%, 17.85%, 10.71%, and 3.57% for property placed in service in the first, second, third, and fourth quarters. What is Bear's 2026 depreciation deduction for the machinery?

- \$5,355
  > This applies the fourth-quarter rate to the machinery. Under the mid-quarter convention, each asset uses the rate for the quarter it was placed in service, and March is in the first quarter.
- \$21,435
  > This counts the truck in the 40% test, which puts \$120,000 of \$360,000, a third, in the fourth quarter and leads to the half-year convention. An asset placed in service and sold in the same year is left out of the test.
- [o] \$37,500
  > Without the truck, the fourth quarter holds \$120,000 of \$270,000, about 44%, so the mid-quarter convention applies, and machinery placed in service in the first quarter gets 25.00%.
- \$42,857
  > This claims a full year of 200% declining balance depreciation, \$150,000 × 2/7, as if no convention applied. Every MACRS asset uses a convention in its first year.

The truck was placed in service and sold in 2026, so it gets no depreciation and is left out of the 40% test. The test then compares \$120,000 of fourth-quarter basis with \$270,000 of total basis: 44.4%, more than 40%, so the mid-quarter convention applies to the machinery and the packaging equipment. The machinery went into service in March, the first quarter: \$150,000 × 25.00% = \$37,500. The packaging equipment gets \$120,000 × 3.57% = \$4,284.

</MultipleChoice>

#### Idle and Abandoned Assets {/* #idle-and-abandoned-assets */}

Two kinds of assets sit on a schedule without being used, and they are treated in opposite ways. An asset that is **temporarily idle**, such as a machine shut down for a slow season or while the business waits for orders, is still in service, so its depreciation continues for the full year. Skipping that depreciation saves nothing, because basis is reduced by the depreciation allowable whether or not it is claimed. An asset that is **abandoned**, permanently retired by scrapping or junking it with nothing received in return, has been disposed of. It gets depreciation for the year of abandonment under its convention, like an asset that is sold, and its remaining adjusted basis is deducted as an ordinary loss, because an abandonment is not a sale or exchange. The reviewer needs evidence of which it is: an idle asset the business intends to use again stays on the schedule, and a scrapped one comes off.

> **Example:** Panda Industries' 7-year mixer, placed in service in 2023 under the half-year convention, sits idle all of 2026 while Panda waits for a new contract. Panda claims the full fourth-year depreciation for 2026. Had Panda scrapped the mixer in June instead, it would claim half of that year's depreciation and deduct the mixer's remaining basis as a loss.

<MultipleChoice id="q-6etpaa">

Polar Co.'s packaging line, 7-year property placed in service in 2024, was shut down for all of 2026 because orders fell. Polar kept the line maintained and expects to restart it when a new contract begins in 2027. The draft 2026 schedule shows no depreciation for the line. How should the reviewer correct the schedule?

- Leave it with no depreciation until the line runs again
  > An idle asset is still in service. Skipping its depreciation does not save it for later, because basis is reduced by the depreciation allowable either way.
- Claim half a year's depreciation, as in a year of disposal
  > A partial year applies when an asset is sold, scrapped, or abandoned. The line was not disposed of; Polar plans to use it again.
- Remove the line and deduct its remaining basis as a loss
  > A loss on abandonment requires a permanent retirement. Polar is keeping the line and expects to restart it.
- [o] Claim the full year's depreciation for 2026
  > A temporarily idle asset stays in service, so its depreciation continues for the full year.

Depreciation continues on property that is temporarily idle, because it remains in service: it is ready and available for its function, and Polar intends to use it again. The schedule should show the line's full 2026 depreciation. Leaving it out would not preserve the deduction, since basis is reduced by the depreciation allowable whether or not it is claimed. Only a permanent retirement, such as scrapping the line, would end depreciation and allow a loss on the remaining basis.

</MultipleChoice>

<MultipleChoice id="q-jbv539">

In 2023, Grizzly Inc. placed in service a \$50,000 machine (5-year property) under the half-year convention and elected out of bonus depreciation. In August 2026, the machine broke down beyond repair, and Grizzly junked it, receiving nothing. The MACRS rates for 5-year property under the half-year convention are 20.00%, 32.00%, 19.20%, and 11.52% for the first four years. What is Grizzly's 2026 loss on abandoning the machine?

- \$0
  > A loss is allowed on abandonment, not only on a sale. Grizzly deducts the basis left after the year's depreciation.
- \$8,640
  > This takes a full year of 2026 depreciation (\$5,760). In the year an asset under the half-year convention is disposed of, it gets half a year.
- [o] \$11,520
  > Basis at the start of 2026 is \$14,400. Half of the fourth-year depreciation, \$2,880, leaves \$11,520 to deduct as a loss.
- \$14,400
  > This claims no depreciation for 2026. An asset abandoned during the year still gets depreciation for that year under its convention, which reduces the loss.

Abandonment is a disposition. Through 2025, Grizzly deducted \$50,000 × (20.00% + 32.00% + 19.20%) = \$35,600, leaving a basis of \$14,400. For 2026, the fourth recovery year, a full year would be \$50,000 × 11.52% = \$5,760, and the half-year convention allows half: \$2,880. The remaining basis, \$14,400 - \$2,880 = \$11,520, is an ordinary loss, since an abandonment is not a sale or exchange.

</MultipleChoice>

---

## Exercise: Kodiak Coffee Inc. {/* #exercise-kodiak-coffee-inc */}

{/* #q-xrvacs */}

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

<MultipleChoice id="q-95tcba">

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

<MultipleChoice id="q-e2zbz7">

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

<MultipleChoice id="q-xnv9ue">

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

<MultipleChoice id="q-dke8um">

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

<MultipleChoice id="q-xt5muj">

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

<MultipleChoice id="q-b9vhkk">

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

<MultipleChoice id="q-2pm8pu">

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

<MultipleChoice id="q-mfemtw">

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

<MultipleChoice id="q-pqeakf">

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

<MultipleChoice id="q-d7t2b3">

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

<MultipleChoice id="q-kfej9k">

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

<MultipleChoice id="q-89bkhb">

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

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-p255xn">

Grizzly Inc., a calendar-year corporation, signs a contract on July 15, 2026, to buy an office building for its own use. The purchase closes on October 3, and Grizzly moves in the same week. The \$2,000,000 price is allocated \$400,000 to the land and \$1,600,000 to the building. The draft schedule shows the full \$2,000,000 as nonresidential real property placed in service in July. Under the IRS table for 39-year property, the first-year rate is 1.177% for property placed in service in July and 0.535% for October, and the rate for a full year is 2.564%. What is Grizzly's correct 2026 depreciation deduction for the building?

- [o] \$8,560
  > The building was placed in service in October, when the purchase closed and Grizzly moved in, and only the \$1,600,000 building is depreciable: \$1,600,000 × 0.535%.
- \$10,700
  > This uses the right month but depreciates the land too (\$2,000,000 × 0.535%). Land is never depreciable.
- \$18,832
  > This starts depreciation in July, when the contract was signed. A building is placed in service when it is ready and available for use, here after the October closing.
- \$41,024
  > This takes a full year at 2.564%. Under the mid-month convention, a building placed in service in October gets only half of October plus November and December.

Two inputs on the draft are wrong. The placed-in-service date comes from the closing and move-in, October, not from the contract, and the price must be split, with only the \$1,600,000 building depreciable. A building uses the mid-month convention, and the table's October rate gives \$1,600,000 × 0.535% = \$8,560. (Computed directly, \$1,600,000 ÷ 39 × 2.5/12 = \$8,547; the table's rounded rate gives slightly more.)

</MultipleChoice>

<MultipleChoice id="q-3ya6dy">

Chen, a sole proprietor, places the following new property in service in 2026. Chen elects out of bonus depreciation for every class of property and makes no Section 179 election.

| Asset | Placed in service | Cost |
|---|---|---:|
| Car (5-year), 60% business use per Chen's log | February | \$80,000 |
| Office equipment (5-year) | May | 30,000 |
| Machinery (7-year) | November | 60,000 |

First-year MACRS rates for 5-year property are 20% under the half-year convention and, under the mid-quarter convention, 35%, 25%, 15%, and 5% for property placed in service in the first, second, third, and fourth quarters. What is Chen's 2026 depreciation deduction for the office equipment?

- \$1,500
  > This applies the fourth-quarter rate to the office equipment. Under the mid-quarter convention, each asset uses the rate for its own quarter, and May is in the second.
- \$6,000
  > This applies the half-year convention, which follows from counting the car at its full \$80,000 cost (\$60,000 ÷ \$170,000 is about 35%). The test counts only the car's business-use basis.
- [o] \$7,500
  > Counting the car at its \$48,000 business-use basis, the fourth quarter holds \$60,000 of \$138,000, about 43%, so the mid-quarter convention applies: \$30,000 × 25%.
- \$12,000
  > This takes a full year of 200% declining balance depreciation (40%) with no convention. Every MACRS asset uses a convention in its first year.

The 40% test measures basis after any personal-use portion. The car counts at \$80,000 × 60% = \$48,000, so total basis is \$48,000 + \$30,000 + \$60,000 = \$138,000, and the November machinery is \$60,000 ÷ \$138,000 = 43.5% of it. That is more than 40%, so the mid-quarter convention applies to all three assets. The office equipment went into service in the second quarter: \$30,000 × 25% = \$7,500. The car's own deduction is also limited by the passenger automobile caps, but the caps do not change its basis for the test.

</MultipleChoice>

<MultipleChoice id="q-fmj4fp">

A reviewer is told that the tax software's validation checks and diagnostics raised no messages on Polar Co.'s 2026 depreciation schedule. Which of the following errors could still be on the schedule?

- A building depreciated under the half-year convention
  > Diagnostics flag a 39-year asset with a half-year convention, because buildings must use the mid-month convention.
- A Section 179 deduction above the dollar limit on line 5
  > A validation check compares the Section 179 deduction on line 12 with the dollar limit on line 5 and the business income limit on line 11.
- Form 4562 depreciation that differs from the return
  > A validation check ties Form 4562, line 22, to the depreciation deducted on the return.
- [o] A customer list amortized from the letter of intent
  > Only the purchase agreement shows when the list was acquired. The software cannot tell that amortization began before the purchase closed.

Validation checks test whether the return agrees with itself, and diagnostics flag inputs that look wrong, such as a building on the half-year convention. Neither can read a purchase agreement. A Section 197 intangible is amortized from the month it is acquired, which for a purchase is the closing, and a schedule that starts with the month of a letter of intent or deposit looks perfectly normal to the software. That is why the review goes back to the source documents rather than stopping when the messages are cleared.

</MultipleChoice>

<MultipleChoice id="q-fdt3mb">

Polar Co., a calendar-year corporation, bought a warehouse in 2024 and depreciated it as 15-year property on its 2024 and 2025 returns. The correct recovery period is 39 years, and the depreciation Polar claimed for the two years exceeded the allowable amount by \$80,000. With its 2026 return, Polar files Form 3115 to change to the correct method under the automatic consent procedures. How much of the §481(a) adjustment must Polar include in its 2026 income?

- \$0
  > The excess depreciation is not simply left in place when the method changes. The §481(a) adjustment brings the cumulative difference into income.
- [o] \$20,000
  > The adjustment increases income, so it is spread over four years: \$80,000 ÷ 4 = \$20,000 a year, beginning in 2026.
- \$40,000
  > This spreads the adjustment over the two years the error ran. An adjustment that increases income is generally spread over four years.
- \$80,000
  > This takes the whole adjustment in the year of change, which is the rule for an adjustment that reduces income. One that increases income is generally spread over four years.

Using the wrong recovery period on two consecutive returns adopted an impermissible method of accounting, so Polar cannot amend; it files Form 3115 with its 2026 return. The cumulative excess of \$80,000 is a positive §481(a) adjustment, because it increases income. A positive adjustment is generally taken into account ratably over four years, so Polar includes \$20,000 in each of 2026 through 2029. A negative adjustment, such as depreciation never claimed, would be deducted in full in 2026.

</MultipleChoice>

<MultipleChoice id="q-jn9d7h">

In June 2026, Polar Co. pays \$100,000 to pave, curb, and fence a new parking lot on land it already owns, its only addition for the year. Polar elects out of bonus depreciation for 15-year property. The draft schedule shows the full \$100,000 as a Section 179 deduction. Computing depreciation directly rather than from the IRS tables, what is Polar's correct 2026 deduction for the parking lot?

- \$3,333
  > This uses the straight-line method (\$100,000 ÷ 15 × ½). Land improvements use the 150% declining balance method.
- [o] \$5,000
  > Land improvements are 15-year property under the 150% declining balance method: a 10% annual rate (1.5 ÷ 15), halved for the first year under the half-year convention.
- \$6,667
  > This uses the 200% declining balance method (2 ÷ 15 × ½). That method is for 3- to 10-year property; 15-year property uses 150%.
- \$100,000
  > This keeps the draft's Section 179 deduction. Land improvements are not Section 179 property, and Polar elected out of bonus depreciation, so only MACRS applies.

Paving, curbs, and fencing are land improvements: 15-year property depreciated under the 150% declining balance method. They qualify for bonus depreciation but not for Section 179, and Polar elected out of bonus depreciation for the class. The lot is the year's only addition, so the half-year convention applies, and the first-year deduction is \$100,000 × 1.5/15 × ½ = \$5,000, the same 5.00% the IRS table gives.

</MultipleChoice>

<MultipleChoice id="q-b5rt9h">

In April 2026, Grizzly Inc. buys a new sport utility vehicle with a gross vehicle weight rating of 6,400 pounds for \$70,000, its only addition for the year, and uses it 100% for business. Grizzly elects out of bonus depreciation for 5-year property and elects the largest Section 179 deduction allowed for the vehicle. For 2026, the Section 179 limit for a sport utility vehicle over 6,000 pounds is \$32,000, and the first-year MACRS rate for 5-year property under the half-year convention is 20%. Neither the overall Section 179 dollar limit nor the business income limit binds. What is Grizzly's total 2026 deduction for the vehicle?

- [o] \$39,600
  > Section 179 takes \$32,000, and MACRS applies to the remaining \$38,000: \$38,000 × 20% = \$7,600.
- \$46,000
  > This applies MACRS to the full \$70,000 cost (\$14,000) on top of the \$32,000 Section 179 deduction. Section 179 reduces the basis that MACRS depreciates.
- \$47,200
  > This applies the full-year 200% declining balance rate of 40% to the remaining \$38,000. The half-year convention allows 20% in the first year.
- \$70,000
  > This expenses the whole cost under Section 179. A sport utility vehicle over 6,000 pounds is limited to \$32,000 of Section 179 expense.

The vehicle is rated over 6,000 pounds, so it is not a passenger automobile and the annual depreciation caps do not apply, but its Section 179 deduction is limited to \$32,000. The provisions apply in order: Section 179 first, leaving \$70,000 - \$32,000 = \$38,000; no bonus depreciation, because Grizzly elected out for 5-year property; then MACRS of \$38,000 × 20% = \$7,600. The total is \$32,000 + \$7,600 = \$39,600.

</MultipleChoice>

<MultipleChoice id="q-kznds2">

In 2026, Panda Industries, a calendar-year C corporation, pays \$500,000 for research conducted in the United States and \$300,000 for research conducted abroad. It makes no election to amortize its domestic research costs and claims no research credit. What is Panda's 2026 deduction for these research costs?

- \$60,000
  > This applies the rule for 2022 through 2024, which amortized domestic research costs over 5 years from the midpoint of the year (\$500,000 ÷ 5 × ½ = \$50,000). Domestic research costs paid in 2026 are deductible currently.
- [o] \$510,000
  > The domestic costs are deducted in full (\$500,000), and the foreign costs are amortized over 15 years from the midpoint of the year: \$300,000 ÷ 15 × ½ = \$10,000.
- \$520,000
  > This takes a full year of amortization on the foreign costs (\$20,000). Amortization begins at the midpoint of the year the costs are paid, so 2026 gets half a year.
- \$800,000
  > This deducts the foreign research costs too. Only domestic research costs may be deducted currently; foreign research costs are amortized over 15 years.

Domestic research costs paid in 2026 are deductible in full unless the taxpayer elects to amortize them over at least 60 months, and Panda makes no election, so it deducts \$500,000. Foreign research costs are amortized over 15 years beginning at the midpoint of the year they are paid: \$300,000 ÷ 15 × ½ = \$10,000. The total is \$510,000. The \$10,000 is amortization, so on the schedule it belongs with the intangibles, not with depreciation.

</MultipleChoice>

<MultipleChoice id="q-5wq7p2">

Sun Bear Foods Inc., a calendar-year corporation, was organized in 2026 and opened for business on October 1, 2026. Before opening, it incurred \$53,000 of start-up costs (market surveys, pre-opening advertising, and employee training) and \$4,000 of organizational costs (legal fees for drafting its charter and state incorporation fees). It does not elect to forgo either first-year deduction. What is Sun Bear's total 2026 deduction for its start-up and organizational costs?

- \$950
  > This applies one \$5,000 deduction and one \$50,000 threshold to the combined \$57,000, leaving no first-year deduction and amortization of \$57,000 ÷ 180 × 3. Start-up and organizational costs each have their own deduction and threshold.
- \$2,850
  > This treats the organizational costs as capital costs recovered only when the corporation dissolves. Organizational costs have their own first-year deduction of up to \$5,000, so the \$4,000 is deducted in full.
- [o] \$6,850
  > Start-up costs give a \$2,000 first-year deduction (\$5,000 reduced by the \$3,000 above \$50,000) plus \$51,000 ÷ 180 × 3 = \$850. The \$4,000 of organizational costs is deducted in full.
- \$9,800
  > This takes the full \$5,000 start-up deduction (plus \$48,000 ÷ 180 × 3 = \$800). The deduction is reduced dollar for dollar by start-up costs above \$50,000.

Start-up costs and organizational costs are figured separately, each with a first-year deduction of up to \$5,000, reduced dollar for dollar by costs above \$50,000, and the rest amortized over 180 months from the month the business begins. Start-up costs of \$53,000 exceed \$50,000 by \$3,000, so their deduction is \$2,000, and the remaining \$51,000 is amortized for October through December: \$51,000 ÷ 180 × 3 = \$850. The \$4,000 of organizational costs is under \$5,000 and deducted in full. The total is \$2,000 + \$850 + \$4,000 = \$6,850.

</MultipleChoice>

<MultipleChoice id="q-xy3mm7">

In November 2024, Kodiak Corp. placed in service \$200,000 of new 7-year equipment, its only addition for 2024, so the mid-quarter convention applied; Kodiak elected out of bonus depreciation for 7-year property that year. Under the MACRS table for 7-year property placed in service in the fourth quarter, the rates for the first three recovery years are 3.57%, 27.55%, and 19.68%. Kodiak sells the equipment on March 5, 2026, for \$150,000. What is Kodiak's gain on the sale?

- \$12,240
  > This claims no 2026 depreciation, leaving basis at \$137,760. The year of sale gets depreciation under the asset's convention, which lowers basis.
- [o] \$17,160
  > Depreciation for 2026 is \$200,000 × 19.68% × 1.5/12 = \$4,920 for a first-quarter sale, so adjusted basis is \$200,000 - \$7,140 - \$55,100 - \$4,920 = \$132,840.
- \$31,920
  > This takes half of the 2026 amount (\$19,680), as under the half-year convention. Equipment placed in service under the mid-quarter convention keeps it in the year of sale.
- \$51,600
  > This takes a full year of 2026 depreciation (\$39,360). An asset sold during the year gets depreciation only to the midpoint of the quarter of sale.

Equipment placed in service under the mid-quarter convention keeps it in the year of sale and is treated as sold at the midpoint of that quarter. March is in the first quarter, whose midpoint is 1.5 months into the year, so 2026 depreciation is \$200,000 × 19.68% × 1.5/12 = \$4,920. Adjusted basis is \$200,000 less \$7,140 for 2024, \$55,100 for 2025, and \$4,920 for 2026, or \$132,840, and the gain is \$150,000 - \$132,840 = \$17,160. A schedule that kept a full year's depreciation would overstate both the deduction and, through the lower basis, the gain.

</MultipleChoice>

<MultipleChoice id="q-smnvkv">

In March 2026, Polar Co., a calendar-year corporation, buys a new sedan for \$50,000 and assigns it to its sales manager, who owns no Polar stock and is not related to any owner. The manager's log shows 40% business use; the rest is commuting and personal driving, whose value Polar includes in the manager's wages, with income tax withheld. The sedan is Polar's only 2026 addition, and Polar did not elect out of bonus depreciation. For a passenger automobile placed in service in 2026, the first-year depreciation cap is \$20,300 with bonus depreciation and \$12,300 without it, and the first-year ADS rate for 5-year property is 10%. What is Polar's 2026 depreciation deduction for the sedan?

- \$2,000
  > This treats business use as 40%, so the car falls to ADS (\$50,000 × 40% × 10%). The manager's personal use counts as qualified business use for Polar, because its value is reported as wages and the manager is neither an owner nor a related person.
- \$8,120
  > This reduces the cap to 40% (\$20,300 × 40%). Polar's qualified business use is 100%, so the cap is not reduced.
- \$12,300
  > This applies the cap for a car without bonus depreciation. With more than 50% qualified business use and no election out, bonus depreciation applies, so the higher cap controls.
- [o] \$20,300
  > Personal use by an unrelated employee, reported as wages with withholding, is qualified business use for Polar. At 100%, bonus depreciation on \$50,000 is held to the full \$20,300 cap.

For an employer, an employee's personal use of a company car counts as qualified business use if its value is included in the employee's income, with withholding, and the employee is not a 5% owner or a related person. Polar's qualified business use is therefore 100%, the car qualifies for bonus depreciation, and the deduction is limited only by the first-year cap of \$20,300. Had the driver owned more than 5% of Polar, as Kodiak's president did in the exercise, only the 40% of business miles would count, and the car would be limited to ADS straight-line.

</MultipleChoice>

<MultipleChoice id="q-qstk5j">

In May 2026, Grizzly Inc., a calendar-year corporation, places in service a new \$250,000 machine, 7-year property and its only addition for the year. Grizzly elects out of bonus depreciation for 7-year property and elects to expense \$100,000 of the machine under Section 179. Its taxable income figured after every other deduction, including MACRS on the machine, but before the Section 179 deduction is \$60,000. The first-year MACRS rate for 7-year property under the half-year convention is 14.29%. What is Grizzly's total 2026 deduction for the machine?

- [o] \$81,435
  > Section 179 is limited to the \$60,000 of business income, and MACRS applies to the cost less the full \$100,000 elected: \$150,000 × 14.29% = \$21,435.
- \$87,151
  > This reduces basis only by the \$60,000 deducted (\$190,000 × 14.29% = \$27,151). The full amount elected reduces basis; the \$40,000 carryover will be deducted later, not depreciated.
- \$95,725
  > This applies MACRS to the full \$250,000 cost (\$35,725). The amount elected under Section 179 reduces the basis that MACRS depreciates.
- \$121,435
  > This deducts the full \$100,000 elected. Section 179 cannot exceed the taxable income from the business, \$60,000; the other \$40,000 carries forward.

The business income limit holds the Section 179 deduction to \$60,000, and the remaining \$40,000 goes on Form 4562, line 13, as a carryover to 2027. Basis for MACRS is reduced by the full \$100,000 elected, not just the amount deducted, so MACRS is (\$250,000 - \$100,000) × 14.29% = \$21,435. The total is \$60,000 + \$21,435 = \$81,435. The Kodiak exercise works the same way: the full \$300,000 elected reduced the roasting line's basis, though only \$264,182 was deducted.

</MultipleChoice>
