---
uid: bar-interfund-activity-and-transfers
---

# Interfund Activity and Transfers

A government with dozens of funds moves resources among them constantly. The General Fund lends cash to a utility, the motor pool bills the police department, and the council sends money to the debt service fund to pay bondholders. Each fund records its side of these **interfund activities** as if it were dealing with an outsider. When the funds are combined into the government-wide statements, though, many of these internal flows would double-count if left in place.

The BAR blueprint asks you to prepare the journal entries for interfund activity and the eliminations made in the government-wide statements. This chapter defines the four kinds of interfund activity under GASB 34, shows the fund entries for each, and then explains which ones are eliminated, which are reclassified, and which survive.

---

## Four Kinds of Interfund Activity {/* #four-kinds-of-interfund-activity */}

GASB 34 sorts interfund activity into two groups. **Reciprocal** activity is the internal equivalent of an exchange: loans and sales of services. **Nonreciprocal** activity is the internal equivalent of a nonexchange: transfers and reimbursements.

| Kind | What it is | Fund reporting |
|----------|-------------|---------------------|
| **Interfund loans** | Amounts provided with a requirement for repayment | Due from / due to other funds (advances if long-term); not revenue or expenditure |
| **Interfund services provided and used** | Sales of goods or services between funds at prices equivalent to external exchange values | Revenue in the seller; expenditure or expense in the buyer |
| **Interfund transfers** | Flows of assets without an equivalent flow in return and without a requirement for repayment | Transfers in and out: other financing sources and uses in governmental funds |
| **Interfund reimbursements** | Repayments to the fund that paid for an expenditure or expense that belongs to another fund | Not reported as interfund activity: the paying fund reduces its expenditure, and the responsible fund records it |

Two classifications trip candidates up. A loan that will not be repaid within a reasonable time is not really a loan: the part not expected to be repaid is reported as a **transfer**. And a **reimbursement** is about correcting which fund bears a cost that one fund paid on another's behalf, while a **transfer** is a deliberate shift of resources, usually authorized in the budget, such as the General Fund's annual subsidy to a transit system or its payment to the debt service fund.

<MultipleChoice>

During Year 2, Bear City's water utility, an enterprise fund, had the following inflows:

| Item | Amount |
|---|--:|
| Water sold to residents and businesses | \$3,000,000 |
| Water billed to the general fund for city buildings, at standard rates | 70,000 |
| Annual operating subsidy from the general fund | 250,000 |
| Repayment from the general fund for a repair at city hall, a general fund building, that the utility had paid for | 15,000 |

What amount should the water utility fund report as charges for services in its Year 2 statement of revenues, expenses, and changes in fund net position?

- \$3,000,000
  > This leaves out the water billed to the general fund. An interfund service at external prices is revenue to the seller, just as a sale to an outside customer is.
- [o] \$3,070,000
  > Water sold to outside customers (\$3,000,000) plus water sold to the general fund at standard rates (\$70,000).
- \$3,085,000
  > This adds the repayment for the city hall repair. A reimbursement is not revenue: the utility reduces the expense it recorded for a cost that belonged to the general fund.
- \$3,320,000
  > This adds the operating subsidy. A flow from the general fund with nothing given in return and no repayment required is a transfer, reported outside operating revenues.

The water billed to the general fund is an interfund service provided and used, so the utility reports it as revenue at the same rates other customers pay: \$3,000,000 + \$70,000 = \$3,070,000. The subsidy is an interfund transfer, and the repayment is an interfund reimbursement that reduces the utility's repair expense.

</MultipleChoice>

---

## Fund-Level Journal Entries {/* #fund-level-journal-entries */}

### Interfund Loans {/* #interfund-loans */}

The General Fund lends \$200,000 to the Water Utility Fund, to be repaid next year.

General Fund:

```journal
Dr. Due from Water Utility Fund[a] 200,000
Cr. Cash[a] 200,000
```

Water Utility Fund:

```journal
Dr. Cash[a] 200,000
Cr. Due to General Fund[l] 200,000
```

When the loan is repaid, both entries reverse. A long-term interfund loan is called an **advance** (advance to or from other funds). In the lending governmental fund, the advance is a long-term receivable, so an equal amount of fund balance is nonspendable unless the repayments are already restricted, committed, or assigned.

<MultipleChoice>

At December 31, Year 2, Bear City's general fund reports the following receivables from other funds:

| Receivable | Amount |
|---|--:|
| Due from the water utility fund, for a loan repayable in March, Year 3 | \$150,000 |
| Advance to the transit fund, repayable in Year 6 | 400,000 |
| Advance to the parking fund, repayable in Year 5; a council ordinance commits the repayments to a parks program | 200,000 |

What amount of nonspendable fund balance should the general fund report for these receivables?

- [o] \$400,000
  > The advance to the transit fund is a long-term receivable whose repayments are not otherwise constrained, so an equal amount of fund balance is nonspendable.
- \$550,000
  > This adds the short-term loan to the water utility. It will be collected in March, so it is spendable; only long-term interfund receivables give rise to nonspendable fund balance.
- \$600,000
  > This adds the parking fund advance. When the repayments of a long-term receivable are already committed, the amount is reported as committed fund balance instead of nonspendable.
- \$750,000
  > This treats every interfund receivable as nonspendable. Short-term amounts due from other funds are spendable, and an advance whose repayments are committed is classified as committed.

An interfund advance is a long-term receivable, so the lending governmental fund reports an equal amount of fund balance as nonspendable, unless the repayments are already restricted, committed, or assigned. The transit fund advance qualifies, so \$400,000 is nonspendable. The parking fund advance adds \$200,000 to committed fund balance, and the short-term loan to the water utility is spendable.

</MultipleChoice>

### Interfund Services Provided and Used {/* #interfund-services-provided-and-used */}

The Water Utility Fund bills the General Fund \$50,000 for water used in city buildings, at the same rates other customers pay.

Water Utility Fund:

```journal
Dr. Due from General Fund[a] 50,000
Cr. Charges for Services[r] 50,000
```

General Fund:

```journal
Dr. Expenditures[xp] 50,000
Cr. Due to Water Utility Fund[l] 50,000
```

<MultipleChoice>

During Year 2, Bear City's General Fund had the following transactions with other funds:

| Transaction | Amount |
|---|--:|
| Vehicle charges billed by the motor pool, an internal service fund, for police cars, at rates set to recover the motor pool's costs | \$120,000 |
| Water billed by the water utility fund for city buildings, at standard rates | 50,000 |
| Payment to the motor pool to buy new vehicles, with no repayment required | 200,000 |

The motor pool also billed the water utility \$30,000 for its trucks. What amount should the General Fund report as expenditures for these items in Year 2?

- \$50,000
  > This leaves out the motor pool's charges. Billings by an internal service fund are interfund services, which the fund that buys them reports as expenditures.
- [o] \$170,000
  > The motor pool's vehicle charges (\$120,000) and the water bill (\$50,000), both interfund services provided and used.
- \$200,000
  > This adds the motor pool's billing to the water utility. That service was bought by the utility, which reports it as its own expense.
- \$370,000
  > This adds the payment for new vehicles. A flow with nothing received in return and no repayment required is a transfer out, an other financing use, not an expenditure.

Interfund services provided and used, including an internal service fund's billings to the departments it serves, are reported as revenue by the seller and as an expenditure by a governmental fund that buys them (or an expense, if the buyer is a proprietary fund). The General Fund's expenditures for these items are \$120,000 + \$50,000 = \$170,000. The \$200,000 is a transfer out, and the \$30,000 is the water utility's expense.

</MultipleChoice>

### Interfund Transfers {/* #interfund-transfers */}

The General Fund transfers \$500,000 to a capital projects fund to help pay for a new station.

General Fund:

```journal
Dr. Transfer Out to Capital Projects Fund[ofu] 500,000
Cr. Cash[a] 500,000
```

Capital Projects Fund:

```journal
Dr. Cash[a] 500,000
Cr. Transfer In from General Fund[ofs] 500,000
```

In governmental funds, transfers in are **other financing sources** and transfers out are **other financing uses**, reported after revenues and expenditures. In a proprietary fund, under **GASB 103**, transfers are **noncapital subsidies** (or, if restricted for capital assets, other nonoperating revenues), as explained in [Proprietary Funds Financial Statements](../governmental-financial-statements/proprietary-funds-financial-statements.md).

<MultipleChoice>

During Year 2, Bear City's transit system, an enterprise fund, collected \$2,000,000 of fares from riders and \$40,000 from the General Fund for employee bus passes at standard fares. It also received two transfers from the General Fund: a \$300,000 operating subsidy and \$500,000 restricted to buying new buses. Under GASB 103, what amounts should the transit fund report as noncapital subsidies and as other nonoperating revenues, respectively, in its Year 2 statement of revenues, expenses, and changes in fund net position?

- \$0; \$0
  > This puts both transfers on a separate transfers line after the nonoperating items, the superseded GASB 34 format. Under GASB 103, transfers are subsidies or other nonoperating items.
- \$0; \$800,000
  > This reports both transfers with the other nonoperating revenues. Only a transfer restricted for capital assets goes there; the operating subsidy is a noncapital subsidy.
- [o] \$300,000; \$500,000
  > The operating subsidy is a noncapital subsidy, and the transfer restricted for buses is reported with the other nonoperating revenues.
- \$800,000; \$0
  > This reports the transfer for buses as a noncapital subsidy. A transfer restricted for capital assets is reported with the other nonoperating revenues.

In a proprietary fund under GASB 103, transfers in are noncapital subsidies, unless they are restricted for capital assets, in which case they are reported with the other nonoperating revenues. The \$300,000 operating subsidy is a noncapital subsidy, and the \$500,000 for buses is an other nonoperating revenue. The \$40,000 for bus passes is an interfund service at standard fares, so it is operating revenue, like the riders' fares.

</MultipleChoice>

### Interfund Reimbursements {/* #interfund-reimbursements */}

The General Fund paid \$30,000 for supplies that belong to a special revenue fund. The special revenue fund now repays it.

General Fund (the expenditure was never really its own, so it reverses it):

```journal
Dr. Cash[a] 30,000
Cr. Expenditures[xp] 30,000
```

Special Revenue Fund:

```journal
Dr. Expenditures[xp] 30,000
Cr. Cash[a] 30,000
```

No transfer accounts are used. After the reimbursement, the expenditure appears only in the fund that should bear it.

<MultipleChoice>

During Year 2, Bear City's general fund had the following transactions with other funds:

| Transaction | Amount |
|---|--:|
| Annual operating subsidy paid to the transit enterprise fund | \$400,000 |
| Cash sent to the debt service fund for this year's principal and interest | 650,000 |
| Loan to the transit fund, of which the council has determined \$200,000 will not be repaid | 300,000 |
| Payment to the water utility fund for water used by city departments, at standard rates | 80,000 |
| Repayment received from a special revenue fund for supplies the general fund bought on its behalf | 30,000 |

What amount should the general fund report as transfers out in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$600,000
  > This treats the cash sent to the debt service fund as a debt service expenditure. The debt service fund pays the bondholders and records the expenditure; the general fund's payment to it, with no repayment required, is a transfer.
- \$850,000
  > This treats the transit subsidy as an expenditure. A subsidy sent to another fund, with nothing received in return and no repayment required, is a transfer.
- \$1,050,000
  > This reports the whole \$300,000 as a loan. The \$200,000 that will not be repaid is not really a loan, so it is reported as a transfer.
- [o] \$1,250,000
  > The transit subsidy (\$400,000), the transfer to the debt service fund (\$650,000), and the part of the loan that will not be repaid (\$200,000).

Transfers are flows of assets between funds with no equivalent flow in return and no requirement for repayment: \$400,000 + \$650,000 + \$200,000 = \$1,250,000 of transfers out, reported as other financing uses. The other \$100,000 of the loan remains a receivable from the transit fund. The water bill is an interfund service at external prices, so it is an expenditure of the general fund, and the special revenue fund's repayment is a reimbursement that reduces the general fund's expenditures.

</MultipleChoice>

---

## Where It Appears in the Fund Statements {/* #where-it-appears-in-the-fund-statements */}

On the **governmental funds balance sheet**, "due from other funds" and "due to other funds" are current assets and liabilities, and "advances to (from) other funds" are long-term.

On the **governmental funds statement of revenues, expenditures, and changes in fund balances**, transfers appear in the other financing sources and uses section:

```
  Revenues                                    X,XXX
- Expenditures                               (X,XXX)
= Excess (deficiency) of revenues
    over expenditures                         X,XXX
  Other financing sources (uses):
    Transfers in                              X,XXX
    Transfers out                            (X,XXX)
  Unusual or infrequent items (if any)        X,XXX
= Net change in fund balances                 X,XXX
```

<MultipleChoice>

Bear City's General Fund reports the following for Year 2:

| Item | Amount |
|---|--:|
| Revenues | \$10,000,000 |
| Expenditures | 9,200,000 |
| Transfer out to the debt service fund | 450,000 |
| Transfer in from the water utility fund | 150,000 |
| Loan to the transit fund, repayable in Year 3 | 100,000 |

What amount should the General Fund report as the excess of revenues over expenditures in its Year 2 statement of revenues, expenditures, and changes in fund balances?

- \$350,000
  > This treats the transfer out as an expenditure. Transfers are other financing uses, reported after the excess of revenues over expenditures.
- \$500,000
  > This is the net change in fund balances, which also includes both transfers. The transfers come after the excess of revenues over expenditures, in the other financing sources and uses section.
- \$700,000
  > This treats the loan as an expenditure. A loan to another fund is a receivable, due from the transit fund, and does not affect the operating statement.
- [o] \$800,000
  > Revenues of \$10,000,000 less expenditures of \$9,200,000. Transfers are reported below this line, and the loan is a receivable.

The excess (deficiency) of revenues over expenditures compares revenues with expenditures only: \$10,000,000 - \$9,200,000 = \$800,000. Transfers in and out follow in the other financing sources (uses) section, giving a net change in fund balances of \$800,000 - \$450,000 + \$150,000 = \$500,000. The loan to the transit fund is reported as a due from other funds on the balance sheet.

</MultipleChoice>

---

## Eliminations in the Government-Wide Statements {/* #eliminations-in-the-government-wide-statements */}

The government-wide statements have two columns for the primary government: **governmental activities** and **business-type activities**. The question for each interfund item is whether both sides land in the same column.

| Kind of activity | Both sides in the same column | Sides in different columns |
|------------------------|--------------------------|----------------------|
| Interfund loans (due to/from) | Eliminated | Reported as **internal balances**, which offset in the total column |
| Interfund transfers | Eliminated | Reported on the **transfers** line, which offsets in the total column |
| Interfund services provided and used | Not eliminated between functions (see internal service funds below) | Not eliminated; reported as revenue and expense |
| Interfund reimbursements | Already removed at the fund level | Already removed at the fund level |

**Interfund services between functions are not eliminated** because they reflect real costs of the buying function at real prices. When a water utility bills the police department at its standard rates, public safety really does incur a water expense, and the utility really does earn charges for services.

**Internal service funds** are the exception. Most of their customers are governmental departments, and their assets and liabilities are folded into governmental activities. If their billings to those departments stayed in, governmental activities would show the motor pool's costs twice: once as the motor pool's own salaries and depreciation, and again as the departments' charges. So the billings are eliminated, and any profit or loss the internal service fund made is allocated back to the functions it billed. The details are in [Deriving Government-Wide Financial Statements](deriving-government-wide-financial-statements.md).

:::tip[Exam Tip]

Ask two questions. First: is it an interfund service at external prices between functions? If yes, it stays (unless it is an internal service fund billing). Second: does it cross between governmental and business-type activities? If yes, loans become internal balances and transfers stay on the transfers line. If it is neither, eliminate it.

:::

<MultipleChoice>

At December 31, Year 2, Bear City's fund balance sheets show the following interfund amounts. The water utility is an enterprise fund, and the internal service fund serves mainly governmental departments.

| Fund | Interfund receivable | Amount |
|---|---|--:|
| General fund | Due from the water utility fund, for a short-term loan | \$150,000 |
| Water utility fund | Due from the general fund, for water billed at standard rates | 60,000 |
| General fund | Due from a special revenue fund | 40,000 |
| Internal service fund | Due from the general fund | 25,000 |

What amount should Bear City report as internal balances for governmental activities in its December 31, Year 2, government-wide statement of net position?

- [o] \$90,000
  > Governmental activities are owed \$150,000 by the water utility and owe it \$60,000, a net internal receivable of \$90,000. The other two balances are both inside governmental activities and are eliminated.
- \$130,000
  > This adds the \$40,000 due from the special revenue fund. Both funds are governmental, so the receivable and the payable cancel within the governmental activities column.
- \$150,000
  > This counts only the loan. The \$60,000 the general fund owes for water is also a balance between governmental and business-type activities, so it is netted into internal balances.
- \$210,000
  > This adds the \$60,000 the general fund owes instead of subtracting it. A payable to business-type activities reduces governmental activities' net internal balance.

Interfund receivables and payables between funds in the same column are eliminated, and those between governmental and business-type activities become internal balances, which offset in the total column. The general fund's \$150,000 receivable from the water utility and its \$60,000 payable to it net to an internal balance of \$90,000 for governmental activities (and a negative \$90,000 for business-type activities). The special revenue fund and the internal service fund are both part of governmental activities, so their balances with the general fund are eliminated.

</MultipleChoice>

<MultipleChoice>

Bear City's water utility is an enterprise fund, and its motor pool is an internal service fund that serves mainly governmental departments. Which of the following interfund activities is reported as both a revenue and an expense in the city's government-wide statement of activities?

- [o] The water utility's bill to the police department for water
  > This is an interfund service between functions in different columns. Public safety really incurs the water cost, and the utility really earns the charges, so neither side is eliminated.
- The motor pool's bill to the police department for vehicle use
  > Internal service fund billings to governmental departments are eliminated, and any profit or loss is allocated back to the functions billed, so the motor pool's costs are not counted twice.
- The General Fund's transfer to the debt service fund for bond payments
  > Both funds are governmental, so the transfer in and the transfer out are eliminated within the governmental activities column.
- The General Fund's operating subsidy to the water utility
  > A transfer between governmental and business-type activities is reported on the transfers line, not as revenue and expense, and it offsets in the total column.

Interfund services provided and used between functions are not eliminated, because they reflect real costs of the buying function at real prices: the police department reports a water expense, and the utility reports charges for services. Internal service fund billings are the exception and are eliminated. Transfers within governmental activities are eliminated, and transfers between governmental and business-type activities go on the transfers line.

</MultipleChoice>

---

## Comprehensive Example: Bear City {/* #comprehensive-example-bear-city */}

Bear City has these interfund transactions during the year. The water utility and the transit system are enterprise funds (business-type activities). The General Fund, debt service fund, and special revenue fund are governmental.

| # | Transaction | Amount |
|---|-------------|-------:|
| 1 | General Fund lends cash to the Water Utility Fund, repayable next year | \$100,000 |
| 2 | Water Utility Fund bills the General Fund for water at standard rates | \$75,000 |
| 3 | General Fund transfers an operating subsidy to the Transit Fund | \$300,000 |
| 4 | General Fund transfers cash to the Debt Service Fund | \$400,000 |
| 5 | Special Revenue Fund reimburses the General Fund for supplies | \$20,000 |

### Step 1: Fund Entries {/* #step-1-fund-entries */}

**Transaction 1, loan.** General Fund, then Water Utility Fund:

```journal
Dr. Due from Water Utility Fund[a] 100,000
Cr. Cash[a] 100,000
```

```journal
Dr. Cash[a] 100,000
Cr. Due to General Fund[l] 100,000
```

**Transaction 2, interfund service.** Water Utility Fund, then General Fund (unpaid at year-end):

```journal
Dr. Due from General Fund[a] 75,000
Cr. Charges for Services[r] 75,000
```

```journal
Dr. Expenditures[xp] 75,000
Cr. Due to Water Utility Fund[l] 75,000
```

**Transaction 3, transfer.** General Fund, then Transit Fund:

```journal
Dr. Transfer Out to Transit Fund[ofu] 300,000
Cr. Cash[a] 300,000
```

```journal
Dr. Cash[a] 300,000
Cr. Transfer In from General Fund[tr] 300,000
```

**Transaction 4, transfer.** General Fund, then Debt Service Fund:

```journal
Dr. Transfer Out to Debt Service Fund[ofu] 400,000
Cr. Cash[a] 400,000
```

```journal
Dr. Cash[a] 400,000
Cr. Transfer In from General Fund[ofs] 400,000
```

**Transaction 5, reimbursement.** General Fund, then Special Revenue Fund:

```journal
Dr. Cash[a] 20,000
Cr. Expenditures[xp] 20,000
```

```journal
Dr. Expenditures[xp] 20,000
Cr. Cash[a] 20,000
```

### Step 2: Government-Wide Treatment {/* #step-2-government-wide-treatment */}

| # | Columns involved | Treatment |
|---|------------------------|----------------------|
| 1 | Governmental and business-type | Reclassify to **internal balances** |
| 2 | Governmental and business-type | Not eliminated. Business-type activities report \$75,000 of charges for services; governmental activities report \$75,000 of expense in the functions that used the water. The unpaid \$75,000 is an internal balance. |
| 3 | Governmental and business-type | Reported on the **transfers** line: (\$300,000) governmental, \$300,000 business-type |
| 4 | Governmental only | **Eliminated** |
| 5 | Governmental only | Nothing to do; already netted in the funds |

The elimination of transaction 4 within governmental activities:

```journal
Dr. Transfer In from General Fund[ofs] 400,000
Cr. Transfer Out to Debt Service Fund[ofu] 400,000
```

### Step 3: The Result {/* #step-3-the-result */}

The due to and due from amounts from transactions 1 and 2 become internal balances. Governmental activities have a net internal receivable of \$25,000 (\$100,000 lent less \$75,000 owed for water), and business-type activities have the matching \$25,000 payable.

| Line | Governmental activities | Business-type activities | Total |
|------|------------------------:|------------------------:|---------------:|
| Internal balances (statement of net position) | \$25,000 | (\$25,000) | \$0 |
| Transfers (statement of activities) | (\$300,000) | \$300,000 | \$0 |
| Transfer between General Fund and Debt Service Fund | Eliminated | | |

Both internal balances and transfers net to zero in the total column, so neither changes the net position of the primary government as a whole. They only move resources between the two columns.

<MultipleChoice>

During Year 2, Bear City recorded the following interfund transfers. The water utility and the transit system are enterprise funds, and the motor pool is an internal service fund that serves mainly governmental departments.

| Transfer | Amount |
|---|--:|
| General fund to the debt service fund | \$500,000 |
| General fund to the transit fund, an operating subsidy | 250,000 |
| General fund to a capital projects fund | 300,000 |
| General fund to the motor pool fund, to buy vehicles | 80,000 |
| Water utility fund to the general fund | 100,000 |

What amount should Bear City report on the transfers line for governmental activities in its Year 2 government-wide statement of activities?

- (\$1,030,000)
  > This nets every transfer the general fund made and received. Transfers between funds in the same column, here the debt service, capital projects, and motor pool funds, are eliminated.
- (\$230,000)
  > This treats the transfer to the motor pool as a transfer to business-type activities. An internal service fund that serves mainly governmental departments is part of governmental activities, so that transfer is eliminated.
- [o] (\$150,000)
  > The \$250,000 subsidy to the transit fund less the \$100,000 received from the water utility, the only transfers between governmental and business-type activities.
- \$0
  > This eliminates every transfer. Only transfers within a column are eliminated; those between governmental and business-type activities stay on the transfers line and offset in the total column.

Only transfers that cross between governmental and business-type activities appear on the transfers line. The general fund's subsidy to the transit fund (\$250,000 out) and the water utility's transfer to the general fund (\$100,000 in) both cross, for net transfers of (\$150,000) for governmental activities and \$150,000 for business-type activities. The debt service, capital projects, and motor pool funds are all part of governmental activities, so the general fund's transfers to them are eliminated.

</MultipleChoice>

---

## Summary {/* #summary */}

| Kind | Fund reporting | Government-wide |
|-------|----------|----------|
| Interfund loans | Due from / due to (advances if long-term) | Eliminated within a column; internal balances between columns |
| Interfund services provided and used | Revenue and expenditure or expense | Not eliminated (except internal service fund billings, which are eliminated and allocated back) |
| Interfund transfers | Other financing sources and uses (governmental funds); noncapital subsidies or other nonoperating items (proprietary funds) | Eliminated within a column; transfers line between columns |
| Interfund reimbursements | Reduce the paying fund's expenditure | Already removed |
