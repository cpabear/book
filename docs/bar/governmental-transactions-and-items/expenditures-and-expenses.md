---
uid: bar-expenditures-and-expenses
---

# Expenditures and Expenses

Governments report two different measures of what they spend. Governmental funds report **expenditures**: decreases in current financial resources, recognized on the modified accrual basis. The government-wide statements and proprietary funds report **expenses**: the cost of economic resources used up, recognized on the accrual basis. Buying a \$500,000 fire truck with a 10-year life and no salvage value is a \$500,000 expenditure this year but only \$50,000 of expense per year over its life.

The BAR blueprint asks you to calculate both, with journal entries: expenditures paid from available fund resources under modified accrual, and expenses under accrual. This chapter explains the recognition rule for each, works through the items that differ most (supplies, debt service, and employee-related liabilities), and ends with a conversion from fund expenditures to government-wide expenses.

---

## The Two Measures Side by Side {/* #the-two-measures-side-by-side */}

| | Expenditures | Expenses |
|---|---|---|
| **Used in** | Governmental funds | Government-wide statements and proprietary funds |
| **Measurement focus and basis** | Current financial resources, modified accrual | Economic resources, accrual |
| **General recognition** | When the fund liability is incurred, if it will be paid from current resources | When the resources are consumed |
| **Capital assets** | Full cost when acquired (capital outlay) | Depreciation or amortization over the useful life |
| **Long-term debt principal** | Expenditure when due | Not an expense; it reduces the liability |
| **Long-term obligations to employees** | Only the portion that has matured | The full cost as it is incurred |

If a question says "General Fund" or "governmental fund," think expenditures. If it says "government-wide," "statement of activities," or "enterprise fund," think expenses.

---

## Expenditures Under Modified Accrual {/* #expenditures-under-modified-accrual */}

The general rule is that an expenditure is recognized when the related **fund liability is incurred**: when the goods are received or the services are performed. Most expenditures (salaries, utilities, supplies under the purchase method) follow this rule, just as they would under accrual.

The exceptions are liabilities that are **not normally paid with expendable available financial resources**. For these, the fund recognizes an expenditure only when the amount **matures**, that is, when it becomes due and payable:

- Principal and interest on general long-term debt
- Compensated absences
- Pensions and OPEB
- Claims and judgments, and landfill closure and postclosure care

The unmatured portion of each of these is a general long-term liability, reported only in the government-wide statements.

Governmental fund expenditures are classified by **character** and by **function**. Character tells the reader what kind of spending it was: **current** (salaries, supplies, services), **intergovernmental** (payments to other governments), **capital outlay** (acquiring capital assets), and **debt service** (principal and interest). Function tells the reader what it was for: general government, public safety, public works, health and welfare, culture and recreation, and so on.

<MultipleChoice>

Bear City's General Fund reports the following expenditures for Year 2:

| Item | Amount |
|---|--:|
| Salaries of police officers | \$900,000 |
| Supplies for the parks department | 60,000 |
| Purchase of a street sweeper | 250,000 |
| Principal paid on a general obligation note | 100,000 |
| Interest paid on the note | 20,000 |
| Grant to Grizzly County to support the county library | 80,000 |

What amount should Bear City report as current expenditures in its classification of General Fund expenditures by character?

- [o] \$960,000
  > Salaries of \$900,000 and supplies of \$60,000. The street sweeper is capital outlay, the note payments are debt service, and the grant is intergovernmental.
- \$980,000
  > This counts the \$20,000 of interest as current. Interest on long-term debt is debt service, along with the principal.
- \$1,040,000
  > This counts the grant to Grizzly County as current. Payments to other governments are a separate character, intergovernmental.
- \$1,210,000
  > This counts the street sweeper as current. Spending to acquire capital assets is capital outlay.

Character tells the reader what kind of spending it was: current (salaries, supplies, services), intergovernmental (payments to other governments), capital outlay (acquiring capital assets), and debt service (principal and interest). Current expenditures are the police salaries and the parks supplies, \$900,000 + \$60,000 = \$960,000. The \$250,000 sweeper is capital outlay, the \$120,000 of note payments is debt service, and the \$80,000 grant is intergovernmental. Function, the other classification, would place the salaries in public safety and the supplies in culture and recreation.

</MultipleChoice>

### Supplies and Prepaid Items: Purchase vs. Consumption Method {/* #supplies-and-prepaid-items-purchase-vs-consumption-method */}

A government may account for supplies inventory and prepaid items under either of two methods.

| Method | At purchase | When used | Year-end balance sheet |
|---|---|---|---|
| **Purchase method** | Debit Expenditures | No entry | Significant inventory is reported as an asset, offset by nonspendable fund balance |
| **Consumption method** | Debit Inventory | Debit Expenditures, credit Inventory | Inventory is an asset; an equal amount of fund balance is nonspendable |

Bear City starts the year with no supplies on hand, buys \$60,000 of supplies during the year, and has \$8,000 on hand at year-end.

Under the **purchase method**, the whole \$60,000 is an expenditure when bought:

```journal
Dr. Expenditures[xp] 60,000
Cr. Cash[a] 60,000
```

At year-end, the inventory on hand is recorded, with an equal amount of nonspendable fund balance:

```journal
Dr. Inventory of Supplies[a] 8,000
Cr. Fund Balance (Nonspendable)[e] 8,000
```

Under the **consumption method**, the purchase is recorded as inventory:

```journal
Dr. Inventory of Supplies[a] 60,000
Cr. Cash[a] 60,000
```

At year-end, the \$52,000 used is recorded as an expenditure:

```journal
Dr. Expenditures[xp] 52,000
Cr. Inventory of Supplies[a] 52,000
```

The balance sheet looks the same under both methods. The difference is **when** the expenditure appears: \$60,000 this year under the purchase method, \$52,000 under the consumption method. The government-wide statements always use consumption, so the expense is \$52,000.

<MultipleChoice>

Polar County's General Fund uses the purchase method for supplies and reports its significant supplies inventory in its balance sheet. Supplies on hand were \$12,000 on January 1, Year 2. During Year 2, the fund bought \$90,000 of supplies, and \$20,000 was on hand at December 31, Year 2. What amounts should Polar report as supplies expenditures for Year 2 and as nonspendable fund balance for supplies at December 31, Year 2, respectively?

- \$82,000; \$20,000
  > The expenditure amount is the \$82,000 of supplies used, as the consumption method would report. Under the purchase method, the expenditure is everything bought.
- \$90,000; \$0
  > This leaves the inventory off the balance sheet. Under the purchase method, significant inventory is reported as an asset, offset by nonspendable fund balance.
- \$90,000; \$8,000
  > This reports only the year's \$8,000 increase in inventory. Nonspendable fund balance equals the full \$20,000 of inventory on hand at year-end.
- [o] \$90,000; \$20,000
  > The purchase method charges all \$90,000 bought to expenditures, and the \$20,000 on hand is reported as an asset with an equal amount of nonspendable fund balance.

Under the purchase method, supplies are expenditures when bought, so Year 2 expenditures are \$90,000 however much was used. At year-end, the inventory on hand is reported as an asset with an equal nonspendable fund balance of \$20,000; the \$8,000 increase (\$20,000 - \$12,000) is recorded in inventory and fund balance, not in expenditures. The consumption method would report \$82,000 of expenditures (\$12,000 + \$90,000 - \$20,000) with the same balance sheet.

</MultipleChoice>

### Debt Service {/* #debt-service */}

Principal and interest on general long-term debt are expenditures, usually of the **debt service fund**, when they are **due**. Interest is not accrued between payment dates.

Bear City's debt service fund pays a \$500,000 principal installment and \$75,000 of interest on their due date:

```journal
Dr. Expenditures (Debt Service, Principal)[xp] 500,000
Dr. Expenditures (Debt Service, Interest)[xp] 75,000
Cr. Cash[a] 575,000
```

There is one optional exception. If the government has already provided resources to the debt service fund for principal and interest that fall due **early in the next year** (no more than one month after year-end), it may accrue the expenditure and the liability at year-end.

<MultipleChoice>

On July 1, Year 2, Bear City issued \$4,000,000 of 6% general obligation bonds at par and deposited the proceeds in a capital projects fund. Interest is payable each January 1 and July 1, beginning January 1, Year 3, and the first \$400,000 principal installment is due July 1, Year 3. At December 31, Year 2, the city had not transferred any resources to its debt service fund for the January 1 payment. What amount should Bear report as debt service expenditures in its debt service fund for Year 2?

- [o] \$0
  > No principal or interest came due in Year 2, and no resources had been provided for the January 1 payment, so the fund records no expenditure.
- \$120,000
  > This accrues six months of interest (\$4,000,000 × 6% × 6/12), as the government-wide statements do. A governmental fund records interest when it is due, not as it accrues.
- \$240,000
  > This charges a full year of interest. Only six months of interest had accrued by December 31, and none of it was due during Year 2.
- \$400,000
  > This treats the installment due in Year 3 like the current portion of a business's debt. Principal is an expenditure when it comes due, on July 1, Year 3.

Under modified accrual, principal and interest on general long-term debt are expenditures when they are due, and interest is not accrued between payment dates. The first interest payment is due January 1, Year 3, and the first principal installment July 1, Year 3. The optional exception, which lets a government accrue debt service due no more than one month after year-end, applies only if it has already provided the resources to the debt service fund, and Bear had not. The fund reports no Year 2 expenditures, while the government-wide statements accrue \$120,000 of interest expense.

</MultipleChoice>

### Compensated Absences {/* #compensated-absences */}

Under **GASB 101** (testable since January 1, 2024), a governmental fund recognizes compensated absences expenditures for the amount that would normally be **liquidated with expendable available financial resources**. In practice, that is leave that has matured: for example, accumulated vacation owed to employees who resigned or retired before year-end but have not yet been paid, plus leave that has been used but not yet paid. The rest of the compensated absences liability is reported only in the government-wide statements. The recognition rules for that full liability are covered in [General and Proprietary Long-Term Liabilities](general-and-proprietary-long-term-liabilities.md).

<MultipleChoice>

At December 31, Year 2, Polar County's compensated absences liability for its General Fund employees, measured under GASB 101, is \$900,000. It includes \$30,000 of accumulated vacation owed to employees who retired in December and have not been paid, and \$18,000 of leave that employees used in late December, which will be paid with the first January payroll. The rest is leave expected to be used in future years. During Year 2, employees used and were paid for \$400,000 of leave. What amount should Polar report as the compensated absences liability in its General Fund balance sheet at December 31, Year 2?

- \$0
  > This reports the whole liability only in the government-wide statements. The fund reports the matured portion, which will be paid with expendable available financial resources.
- \$30,000
  > This counts only the vacation owed to retirees. Leave that has been used but not yet paid has also matured.
- [o] \$48,000
  > The \$30,000 owed to retirees plus the \$18,000 of leave used but not yet paid.
- \$900,000
  > This reports the full liability in the fund. Leave expected to be used in future years is a general long-term liability, reported only in the government-wide statements.

Under GASB 101, a governmental fund recognizes compensated absences for the amount normally liquidated with expendable available financial resources, which in practice is leave that has matured. That is the vacation owed to employees who have left but have not been paid (\$30,000) plus leave used but not yet paid (\$18,000), or \$48,000. The other \$852,000 is reported only in the government-wide statements. The \$400,000 paid during the year was a Year 2 expenditure but is no longer owed.

</MultipleChoice>

### Pensions, OPEB, and Claims {/* #pensions-opeb-and-claims */}

The same pattern applies to other long-term obligations. A governmental fund's pension or OPEB expenditure equals the amounts paid plus the change in amounts that have matured and remain unpaid (for example, contributions due to the plan at year-end). Claims and judgments are expenditures to the extent the settlement is due and payable at year-end.

<MultipleChoice>

Bear City's general fund uses the consumption method for supplies. For Year 2:

| Item | Amount |
|---|--:|
| Salaries earned and paid | \$1,840,000 |
| Supplies purchased | 120,000 |
| Supplies on hand, January 1 | 10,000 |
| Supplies on hand, December 31 | 25,000 |
| Increase in the compensated absences liability, including \$12,000 owed to employees who retired in December and had not been paid at year-end | 70,000 |
| Police vehicles purchased | 300,000 |
| Depreciation on capital assets used by general fund departments | 90,000 |

What amount should Bear City report as expenditures in its general fund for Year 2?

- \$2,047,000
  > This substitutes depreciation for the police vehicles. A governmental fund reports the full \$300,000 cost as a capital outlay expenditure and never records depreciation.
- [o] \$2,257,000
  > Salaries \$1,840,000 + supplies used \$105,000 + matured compensated absences \$12,000 + capital outlay \$300,000.
- \$2,272,000
  > This uses the purchase method, charging all \$120,000 of supplies bought. Under the consumption method, the expenditure is the \$105,000 used, because \$15,000 went into inventory.
- \$2,315,000
  > This charges the whole \$70,000 increase in compensated absences. A governmental fund recognizes only the matured portion, the \$12,000 owed to employees who have retired.

Under modified accrual, an expenditure is recognized when the fund liability is incurred, except that long-term obligations such as compensated absences are expenditures only as they mature. Supplies used are \$120,000 + \$10,000 - \$25,000 = \$105,000, and total expenditures are \$1,840,000 + \$105,000 + \$12,000 + \$300,000 = \$2,257,000. Depreciation is an expense in the government-wide statements, not a fund expenditure.

</MultipleChoice>

<MultipleChoice>

During Year 2, Bear City's General Fund paid \$700,000 of pension contributions, including \$50,000 that was due to the plan at December 31, Year 1. At December 31, Year 2, \$80,000 of required contributions was due to the plan and unpaid. In December, Year 2, the city also settled a lawsuit for \$300,000, payable \$100,000 on December 31, Year 2, which it paid, and \$200,000 on March 1, Year 3. Pension expense measured under GASB 68 is \$950,000. What total amount should Bear report as General Fund expenditures for the pension contributions and the settlement for Year 2?

- \$730,000
  > This leaves out the \$100,000 installment. The part of a settlement that is due and payable at year-end is a fund expenditure; only the \$200,000 due in Year 3 is a long-term liability.
- \$800,000
  > This uses only the contributions paid. The expenditure also reflects the \$30,000 increase in contributions due and unpaid (\$80,000 at the end of Year 2 less \$50,000 at the end of Year 1).
- [o] \$830,000
  > Pension expenditure of \$700,000 + \$80,000 - \$50,000 = \$730,000, plus the \$100,000 of the settlement that was due in Year 2.
- \$1,030,000
  > This charges the whole \$300,000 settlement. The \$200,000 due in March, Year 3, was not due and payable at year-end, so it is reported only in the government-wide statements.

A governmental fund's pension expenditure is the amount paid plus the change in matured, unpaid amounts: \$700,000 + (\$80,000 - \$50,000) = \$730,000. A settlement is an expenditure to the extent it is due and payable at year-end, here the \$100,000 installment due December 31. Total expenditures are \$730,000 + \$100,000 = \$830,000. The \$950,000 of pension expense under GASB 68 is the government-wide measure.

</MultipleChoice>

---

## Expenses Under Accrual {/* #expenses-under-accrual */}

Under the accrual basis, an expense is recognized when the resources are used up, whenever the cash is paid. The contrast with modified accrual is sharpest for these items:

| Transaction | Expenditure (modified accrual) | Expense (accrual) |
|---|---|---|
| Buy a \$500,000 asset with a 10-year life | \$500,000 in the year of purchase | \$50,000 per year of depreciation |
| Pay \$200,000 of bond principal | \$200,000 when due | None; the liability decreases |
| Buy \$80,000 of supplies, use \$65,000 | \$80,000 (purchase method) or \$65,000 (consumption method) | \$65,000 |
| Employees earn \$120,000 of leave, of which \$90,000 matures and is paid | \$90,000 | \$120,000 |
| Interest accrues for 3 months but is not due until next year | None | The accrued amount |

Government-wide entries look like business entries. Depreciation on equipment:

```journal
Dr. Depreciation Expense[x] 50,000
Cr. Accumulated Depreciation[ca] 50,000
```

The full cost of leave earned during the year:

```journal
Dr. Compensated Absences Expense[x] 120,000
Cr. Compensated Absences Payable[l] 120,000
```

Proprietary funds record the same kinds of entries in the fund itself. For example, an enterprise fund that owes its employees \$150,000 of wages at year-end accrues them as an operating expense:

```journal
Dr. Operating Expenses (Wages)[x] 150,000
Cr. Accrued Wages Payable[l] 150,000
```

<MultipleChoice>

Bear City's general fund uses the purchase method for supplies. For Year 2:

| Item | Amount |
|---|--:|
| Supplies purchased | \$80,000 |
| Supplies used | 65,000 |
| Vacation leave earned by employees, all of it expected to be used | 120,000 |
| Vacation leave used and paid during the year | 90,000 |
| Required pension contribution, paid in full | 800,000 |
| Pension expense measured under GASB 68 | 1,050,000 |

What total amounts should Bear City report for these items as general fund expenditures and as governmental activities expenses, respectively?

- \$955,000; \$1,235,000
  > The expenditure amount charges only the \$65,000 of supplies used, as the consumption method would. Under the purchase method, the whole \$80,000 bought is an expenditure.
- \$970,000; \$985,000
  > The expense amount uses the \$800,000 contribution as the pension cost. Government-wide, pension expense is measured under GASB 68, here \$1,050,000.
- \$970,000; \$1,205,000
  > The expense amount uses only the \$90,000 of leave paid. Under accrual, the expense is the full \$120,000 of leave employees earned during the year.
- [o] \$970,000; \$1,235,000
  > Expenditures: supplies bought \$80,000 + leave paid \$90,000 + contribution \$800,000. Expenses: supplies used \$65,000 + leave earned \$120,000 + pension expense \$1,050,000.

The general fund recognizes expenditures on the modified accrual basis: supplies when bought (purchase method), leave only as it matures and is paid, and pension cost equal to the contribution paid or due for the year. That is \$80,000 + \$90,000 + \$800,000 = \$970,000. The government-wide statements use accrual: supplies as used, leave as earned, and pension expense as measured under GASB 68, or \$65,000 + \$120,000 + \$1,050,000 = \$1,235,000.

</MultipleChoice>

---

## Converting Fund Expenditures to Government-Wide Expenses {/* #converting-fund-expenditures-to-government-wide-expenses */}

When the government-wide statements are prepared, governmental fund expenditures are converted to expenses. The full set of conversion adjustments is covered in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md); here is the expenditure side for one fund.

Bear City's General Fund reports these expenditures:

| Item | Expenditure |
|---|--:|
| Salaries | \$2,000,000 |
| Supplies (purchase method) | 300,000 |
| Capital outlay (equipment) | 400,000 |
| Debt service: principal | 250,000 |
| Debt service: interest | 100,000 |
| **Total expenditures** | **\$3,050,000** |

Additional information:

- Supplies on hand rose from \$30,000 to \$45,000 during the year.
- Depreciation on all capital assets for the year, including the new equipment, is \$180,000.
- Accrued interest payable rose by \$15,000.
- The compensated absences liability rose by \$60,000, none of which has matured.

| Adjustment | Amount |
|---|--:|
| Total fund expenditures | \$3,050,000 |
| Remove capital outlay | (400,000) |
| Add depreciation | 180,000 |
| Remove debt principal | (250,000) |
| Remove the increase in supplies inventory (\$45,000 - \$30,000) | (15,000) |
| Add the increase in accrued interest | 15,000 |
| Add the increase in compensated absences | 60,000 |
| **Government-wide expenses** | **\$2,640,000** |

The supplies adjustment works because the purchase method expensed everything bought (\$300,000), while accrual expenses only what was used. Purchases of \$300,000 less the \$15,000 that went into inventory is \$285,000 used. If inventory had decreased instead, the city would have used more than it bought, and the decrease would be added.

A lease paid from a governmental fund needs two more adjustments. At commencement the fund records a capital outlay expenditure and an equal other financing source for the initial lease liability, and each later payment is a debt service expenditure for principal and interest. Government-wide, the capital outlay becomes a lease asset that is amortized, and the principal payments reduce the lease liability, so only the amortization and the interest are expenses.

<MultipleChoice>

Bear City's general fund reports the following expenditures for Year 2:

| Item | Expenditure |
|---|--:|
| Salaries | \$2,500,000 |
| Supplies (purchase method) | 300,000 |
| Capital outlay: five-year lease of office equipment, recorded at commencement on January 1 | 240,000 |
| Debt service: lease principal | 40,000 |
| Debt service: lease interest | 12,000 |

Supplies on hand decreased from \$45,000 to \$30,000 during the year. The lease asset is amortized straight-line over the five-year lease term, and each annual lease payment is due and paid on December 31. What amount should Bear City report as expenses for these items in its Year 2 government-wide statement of activities?

- \$2,845,000
  > This subtracts the \$15,000 decrease in supplies. A decrease means the city used more than it bought (\$300,000 + \$15,000 = \$315,000), so the adjustment is added.
- [o] \$2,875,000
  > Salaries \$2,500,000 + supplies used \$315,000 + lease amortization \$48,000 + lease interest \$12,000.
- \$2,915,000
  > This leaves the \$40,000 of lease principal in expenses. Government-wide, principal payments reduce the lease liability; only the interest is an expense.
- \$3,067,000
  > This keeps the \$240,000 capital outlay as an expense and records no amortization. Government-wide, the lease is a capital asset, amortized at \$240,000 ÷ 5 = \$48,000 a year.

Start from the fund's expenditures of \$3,092,000. Remove the \$240,000 capital outlay and the \$40,000 of principal, which are an asset and a reduction of the liability government-wide. Add amortization of \$48,000 (\$240,000 ÷ 5) and the \$15,000 decrease in supplies inventory, because the city used \$315,000 of supplies while buying \$300,000. \$3,092,000 - \$240,000 - \$40,000 + \$48,000 + \$15,000 = \$2,875,000. The interest is an expense on both bases because it was due and paid at year-end.

</MultipleChoice>

---

## Summary {/* #summary */}

| Transaction | Governmental fund (modified accrual) | Government-wide (accrual) |
|---|---|---|
| Buy equipment | Capital outlay expenditure for the full cost | Capitalize the asset; depreciate it |
| Pay bond principal | Expenditure when due | Reduce bonds payable |
| Pay bond interest | Expenditure when due | Expense as it accrues |
| Employees earn leave | Expenditure only for the matured portion | Expense for the full liability increase |
| Buy supplies and use some | Expenditure at purchase or at use, depending on method | Expense when used |
| Pension and OPEB cost | Amounts paid plus matured unpaid amounts | Pension or OPEB expense under GASB 68 or 75 |
