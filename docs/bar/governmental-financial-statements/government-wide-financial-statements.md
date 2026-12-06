---
uid: bar-government-wide-financial-statements
---

# Government-Wide Financial Statements

Fund statements tell readers whether a government lived within this year's resources. They do not show whether the government as a whole is better or worse off: they leave out its roads and buildings, its long-term debt, and its pension liability. The **government-wide financial statements**, required by GASB Statement No. 34, fill that gap. They report the whole government, other than its fiduciary activities, on the **economic resources measurement focus** and the **full accrual basis of accounting**, much as a business would.

The BAR section tests the concepts behind these statements and asks you to prepare both of them from trial balances. This chapter explains what the statements include, how they are measured, the format of the statement of net position and the statement of activities, and then works through a preparation example.

---

## Overview and Purpose {/* #overview-and-purpose */}

| Feature | Government-Wide Statements | Governmental Fund Statements |
|---|---|---|
| Measurement focus | Economic resources | Current financial resources |
| Basis of accounting | Full accrual | Modified accrual |
| Capital assets | Reported and depreciated | Not reported |
| Long-term liabilities | Reported | Not reported |
| Scope | All activities except fiduciary | Individual funds |

There are two government-wide statements:

| Statement | Purpose |
|---|---|
| **Statement of Net Position** | Reports assets, deferred outflows of resources, liabilities, deferred inflows of resources, and net position at the end of the year |
| **Statement of Activities** | Reports expenses and program revenues by function, to show the net cost of each, and then the general revenues that cover those costs |

```mermaid
flowchart TD
    A["Government-wide<br/>financial statements"] --> B["Statement of<br/>Net Position"]
    A --> C["Statement of<br/>Activities"]
    B --> D["Assets + Deferred outflows<br/>- Liabilities - Deferred inflows<br/>= Net position"]
    C --> E["Expenses - Program revenues<br/>= Net (expense) revenue<br/>+ General revenues and other items<br/>= Change in net position"]
```

---

## Activities Reported {/* #activities-reported */}

The government-wide statements are organized in **columns** by type of activity:

| Column | Description | Included |
|---|---|---|
| **Governmental activities** | Financed mainly by taxes, intergovernmental revenues, and other nonexchange revenues | General, special revenue, debt service, capital projects, and permanent funds, plus most internal service funds |
| **Business-type activities** | Financed mainly by fees charged to external users | Enterprise funds |
| **Total primary government** | Governmental plus business-type activities | Required |
| **Discretely presented component units** | Legally separate entities reported apart from the primary government | Each major component unit in its own column, or a total column supported by combining statements (GASB 103) |

A total column for the entire reporting entity (primary government plus component units) may be added but is not required.

**Internal service funds** are usually reported with **governmental activities**, because they mainly serve governmental funds. Their assets and liabilities are folded into the governmental activities column when the fund statements are converted to the government-wide statements. An internal service fund that mainly serves enterprise funds is reported with business-type activities instead.

**Fiduciary activities** (pension trust, investment trust, private-purpose trust, and custodial funds, plus any fiduciary component units) are **never** included. Those resources belong to others and cannot be used for the government's own programs.

<MultipleChoice>

Bear City's fleet maintenance fund, an internal service fund, bills the city's water and sewer enterprise funds for about 80% of its services and general fund departments for the rest. How should Bear City report the fleet fund's assets and liabilities in its government-wide statement of net position?

- [o] In the business-type activities column
  > An internal service fund goes with the activities it mainly serves. Enterprise funds are the predominant participants here, so the fund's assets and liabilities are reported with business-type activities.
- In the governmental activities column
  > Most internal service funds are reported with governmental activities because they mainly serve governmental departments. This one mainly serves enterprise funds.
- Split between the two columns in proportion to billings
  > The fund's assets and liabilities go in one column, the one for the activities it predominantly serves. Billings matter for allocating its profit or loss back to the functions it charged, not for splitting its balances.
- In neither column, because internal service funds are eliminated
  > Only the internal billings are eliminated. The fund's own assets and liabilities, such as its vehicles and garage, are resources and obligations of the primary government and are reported.

Internal service funds are proprietary funds, but in the government-wide statements they are folded into the activities they mainly serve. When governmental departments are the main customers, which is the usual case, the fund's assets and liabilities go to governmental activities. When enterprise funds are the predominant participants, as here, they go to business-type activities. Fiduciary funds, not internal service funds, are the ones left out of the government-wide statements.

</MultipleChoice>

<MultipleChoice>

Grizzly County has three discretely presented component units, two of which are major: a library district and a housing authority. Under GASB 103, how may Grizzly County present its major component units in its government-wide statements?

- Combined with the governmental activities column
  > Discretely presented component units are legally separate entities reported apart from the primary government. Combining them with governmental activities would treat them as part of it.
- Added into the total primary government column
  > The total primary government column adds only governmental and business-type activities. Component units go in their own columns, and a total column for the whole reporting entity is optional.
- In condensed financial statements in the notes
  > GASB 103 removed the option to present major component unit information in the notes.
- [o] In one column backed by combining statements
  > GASB 103 allows each major component unit in its own column or, if that would make the statements hard to read, one component units column supported by combining statements.

Discretely presented component units are reported to the right of the total primary government column. Under GASB 103, each major component unit gets its own column, or the statements show a single column for the component units and combining statements present each major one after the fund financial statements. The old option of presenting condensed statements in the notes is gone.

</MultipleChoice>

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

FAR's [Governmental Accounting](../../far/specialized-reporting/governmental-accounting.md) chapter introduces the two measurement focuses and bases of accounting; this section shows what they mean for the government-wide statements. Under the economic resources measurement focus, the statements report all assets and liabilities, current and long-term. Under the full accrual basis, revenues are recognized when earned (or, for nonexchange revenues, when the recognition requirements are met) and expenses when incurred, regardless of when cash changes hands. The differences from the governmental funds are easiest to see transaction by transaction:

| Item | Government-Wide Treatment | Governmental Fund Treatment |
|---|---|---|
| Capital asset purchase | Capitalize and depreciate | Expenditure |
| Bond issuance | Liability | Other financing source |
| Bond principal payment | Reduces the liability | Expenditure |
| Accrued interest on long-term debt | Liability and expense | Generally not recorded until due |
| Net pension liability | Long-term liability | Not reported, except any amount currently due to the plan |

:::warning[Key Distinction]

The most common exam trap is mixing up modified accrual (fund level) and full accrual (government-wide). When a question asks about the **government-wide** statements, think like a business: capitalize assets, record depreciation, report all long-term debt, and recognize revenue without regard to whether it is available to pay this year's bills.

:::

<MultipleChoice>

In Year 2, Bear City's capital projects fund issued \$6,000,000 of general obligation bonds at par to build a fire station, and it spent \$2,000,000 of the proceeds by year-end. How should Bear City report the bond issuance in its governmental fund statements and in its government-wide statements, respectively?

- [o] Other financing source; liability
  > The capital projects fund reports the proceeds as an other financing source, because governmental funds do not report long-term debt. The government-wide statements report the \$6,000,000 of bonds as a liability.
- Liability; liability
  > Governmental funds use the current financial resources focus and do not report long-term debt, so the fund reports the proceeds as an other financing source, not a liability.
- Revenue; liability
  > Bond proceeds are borrowed money, not revenue. In a governmental fund they are an other financing source, which changes fund balance without being a revenue.
- Other financing source; other financing source
  > The government-wide statements use the economic resources focus and full accrual basis, like a business. They have no other financing sources: borrowing creates a liability.

Governmental funds report only current financial resources, so a bond issue brings cash into the fund as an other financing source and the debt itself is left out. The government-wide statements report all long-term debt, so the same \$6,000,000 is a liability of governmental activities. The \$2,000,000 spent by year-end does not change either answer; it affects only how much of the debt reduces net investment in capital assets.

</MultipleChoice>

---

## Statement of Net Position {/* #statement-of-net-position */}

### Format {/* #format */}

GASB encourages the **net position format**:

$$
\text{Assets} + \text{Deferred Outflows of Resources} - \text{Liabilities} - \text{Deferred Inflows of Resources} = \text{Net Position}
$$

A balance sheet format (assets plus deferred outflows equal liabilities plus deferred inflows plus net position) is also allowed. Assets and liabilities may be listed in order of liquidity or classified as current and noncurrent. Long-term liabilities show separately the amounts due within one year and the amounts due later.

<MultipleChoice>

Grizzly County is preparing its government-wide statement of net position for Year 2. Which of the following presentations does GASB permit?

- Long-term liabilities reported as one total, not split by due date
  > Long-term liabilities must show separately the amounts due within one year and the amounts due in more than one year.
- Net position reported as one total, without its components
  > Net position is reported in three components: net investment in capital assets, restricted, and unrestricted.
- Fiduciary fund assets reported in a separate column
  > Fiduciary activities are never included in the government-wide statements, because those resources belong to others and cannot support the government's own programs.
- [o] Assets and liabilities listed in order of their liquidity
  > GASB allows assets and liabilities to be listed in order of liquidity or classified as current and noncurrent.

GASB encourages the net position format (assets plus deferred outflows, less liabilities and deferred inflows, equals net position) but also allows a balance sheet format. In either, assets and liabilities may be listed in order of liquidity or classified as current and noncurrent, as long as long-term liabilities show the amounts due within one year separately from those due later. Net position is always split into its three components, and fiduciary activities are left out entirely.

</MultipleChoice>

### Components of Net Position {/* #components-of-net-position */}

| Component | Definition | Example |
|---|---|---|
| **Net investment in capital assets** | Capital assets net of accumulated depreciation, less the outstanding debt used to acquire, build, or improve them (excluding debt whose proceeds are still unspent), adjusted for any deferred outflows and inflows related to those assets or that debt | Buildings and infrastructure, less the bonds that financed them |
| **Restricted** | Subject to constraints imposed externally (by creditors, grantors, contributors, or other governments' laws) or by the government's constitution or enabling legislation | Debt service reserves, unspent restricted grants |
| **Unrestricted** | Everything else; internal designations do not make it restricted | Available for any lawful purpose |

$$
\text{Net Investment in Capital Assets} = \text{Capital Assets (net)} - \text{Capital-Related Debt} + \text{Unspent Debt Proceeds}
$$

If bond proceeds have not yet been spent on capital assets, the debt related to them does not reduce net investment in capital assets. Only debt whose proceeds have been spent on capital assets does.

<MultipleChoice>

At December 31, Year 2, the governmental activities of Grizzly County report capital assets of \$50,000,000, with accumulated depreciation of \$18,000,000. General obligation bonds of \$20,000,000 were issued to build capital assets, and \$4,000,000 of their proceeds is still unspent. Governmental activities also report compensated absences of \$1,500,000 and a net pension liability of \$9,000,000. What amount should Grizzly County report as net investment in capital assets for governmental activities?

- \$12,000,000
  > This subtracts all \$20,000,000 of bonds. Debt whose proceeds are still unspent has not yet been invested in capital assets, so it is left out of this component.
- [o] \$16,000,000
  > Net capital assets of \$32,000,000 less the \$16,000,000 of bonds whose proceeds have been spent on capital assets.
- \$20,000,000
  > This subtracts only the \$16,000,000 of debt whose proceeds were spent and then also adds the \$4,000,000 of unspent proceeds, counting the unspent amount twice.
- \$34,000,000
  > This starts from capital assets at cost and ignores accumulated depreciation. The component uses capital assets net of depreciation.

Net investment in capital assets is capital assets net of accumulated depreciation, less the outstanding debt used to acquire or build them. Debt whose proceeds are unspent is left out, because those proceeds are not yet in capital assets: \$50,000,000 - \$18,000,000 - (\$20,000,000 - \$4,000,000) = \$16,000,000. Compensated absences and the net pension liability are not capital-related debt, so they reduce unrestricted net position instead.

</MultipleChoice>

<MultipleChoice>

At December 31, Year 2, Grizzly County's governmental activities hold the following resources, with no related liabilities:

| Resource | Amount |
|---|---:|
| Unspent federal grant that the grantor restricted to housing programs | \$1,200,000 |
| Debt service reserve that the bond indenture requires the county to keep | 900,000 |
| Vehicle fees levied under enabling legislation that requires their use for road maintenance | 600,000 |
| Amount the county board committed by ordinance to a new park | 400,000 |

What amount should Grizzly County report as restricted net position for governmental activities?

- \$1,200,000
  > This counts only the grant. Constraints imposed by creditors, such as the bond indenture's reserve requirement, and by enabling legislation also make net position restricted.
- \$2,100,000
  > This leaves out the vehicle fees. A legally enforceable requirement in the enabling legislation that created a revenue makes the resulting net position restricted, even though the government itself passed it.
- [o] \$2,700,000
  > The grant (\$1,200,000), the debt service reserve (\$900,000), and the vehicle fees (\$600,000) are constrained by a grantor, creditors, and enabling legislation.
- \$3,100,000
  > This includes the park amount. A constraint the board places on its own resources, even by ordinance, can be removed by the board, so that amount is part of unrestricted net position.

Restricted net position is subject to constraints imposed externally, by creditors, grantors, contributors, or other governments' laws, or imposed by the government's constitution or enabling legislation. The housing grant, the bond indenture's reserve, and the vehicle fees meet that test: \$1,200,000 + \$900,000 + \$600,000 = \$2,700,000. The board's commitment to the park is internal, so the \$400,000 stays in unrestricted net position, even though the general fund would report it as committed fund balance.

</MultipleChoice>

### Example: Bear City Statement of Net Position {/* #example-bear-city-statement-of-net-position */}

| | Governmental Activities | Business-Type Activities | Total |
|---|---:|---:|---:|
| **Assets** | | | |
| Cash and investments | \$12,500,000 | \$4,200,000 | \$16,700,000 |
| Receivables (net) | 3,800,000 | 1,600,000 | 5,400,000 |
| Internal balances | 500,000 | (500,000) | 0 |
| Capital assets (net of depreciation) | 85,000,000 | 32,000,000 | 117,000,000 |
| **Total assets** | **101,800,000** | **37,300,000** | **139,100,000** |
| **Deferred outflows of resources** | 2,200,000 | 400,000 | 2,600,000 |
| **Liabilities** | | | |
| Accounts payable | 2,100,000 | 900,000 | 3,000,000 |
| Accrued liabilities | 1,400,000 | 300,000 | 1,700,000 |
| Long-term liabilities: | | | |
| &emsp;Due within one year | 4,500,000 | 1,200,000 | 5,700,000 |
| &emsp;Due in more than one year | 38,000,000 | 14,000,000 | 52,000,000 |
| **Total liabilities** | **46,000,000** | **16,400,000** | **62,400,000** |
| **Deferred inflows of resources** | 3,000,000 | 200,000 | 3,200,000 |
| **Net position** | | | |
| Net investment in capital assets | 42,500,000 | 16,800,000 | 59,300,000 |
| Restricted | 5,500,000 | 1,200,000 | 6,700,000 |
| Unrestricted | 7,000,000 | 3,100,000 | 10,100,000 |
| **Total net position** | **\$55,000,000** | **\$21,100,000** | **\$76,100,000** |

Notice the **internal balances** line. Amounts owed between governmental and business-type activities appear as an asset in one column and a liability in the other, and they offset to zero in the total column. Only the net amount owed between the two activity types is reported, so amounts that business-type activities owe governmental activities are netted against amounts owed the other way. Balances between two funds of the same activity type (for example, two governmental funds) are eliminated entirely and do not appear at all.

<MultipleChoice>

At December 31, Year 2, Bear City's funds report the following interfund balances:

| Balance | Amount |
|---|---:|
| Owed by the general fund to the water utility, an enterprise fund, for water service | \$300,000 |
| Owed by the water utility to the general fund for a short-term loan | 80,000 |
| Owed by a special revenue fund to the general fund for a short-term loan | 200,000 |

What amount should Bear City report as internal balances for business-type activities in its December 31, Year 2, government-wide statement of net position?

- \$0
  > This eliminates every interfund balance. Only balances between funds of the same activity type are eliminated; the net amount owed between governmental and business-type activities is reported as internal balances.
- [o] \$220,000
  > The water utility is owed \$300,000 by the general fund and owes it \$80,000, so business-type activities report a net internal balance of \$220,000 as an asset.
- \$300,000
  > This reports the utility's receivable without netting the \$80,000 it owes the general fund. Internal balances are the net amount owed between the two activity types.
- \$380,000
  > This adds the \$80,000 the utility owes to the \$300,000 it is owed. A payable to governmental activities reduces the business-type activities' internal balance.

The government-wide statements eliminate interfund balances within each activity type and report only the net amount owed between governmental and business-type activities, as internal balances. The \$200,000 that the special revenue fund owes the general fund is inside governmental activities, so it is eliminated. Between the two activity types, the general fund owes the water utility \$300,000 and the utility owes the general fund \$80,000, a net \$220,000 owed to business-type activities. Business-type activities report internal balances of \$220,000, governmental activities report (\$220,000), and the total column shows zero.

</MultipleChoice>

---

## Statement of Activities {/* #statement-of-activities */}

### Net (Expense) Revenue Format {/* #net-expense-revenue-format */}

The statement of activities has a format found nowhere else in accounting. For each function or program, it subtracts the **program revenues** that the function generates from the function's **expenses**, giving its **net (expense) revenue**: the amount that must be covered by taxes and other general revenues. General revenues are then added at the bottom to reach the change in net position.

| Category | Definition | Examples |
|---|---|---|
| **Charges for services** (program) | Revenues from exchange transactions directly related to a function | Water fees, building permits, park admissions |
| **Operating grants and contributions** (program) | Restricted to the operating purposes of a function | Federal education grant, state highway maintenance grant |
| **Capital grants and contributions** (program) | Restricted to the capital purposes of a function | Federal grant for bridge construction |
| **General revenues** | Not tied to a specific function | Property taxes, sales taxes, unrestricted state aid, unrestricted investment earnings |

:::tip[Exam Tip]

**All taxes are general revenues**, even taxes dedicated to a specific program, such as a gasoline tax earmarked for roads. Program revenues come from the program's own charges or from grants and contributions restricted to it.

:::

Below the general revenues, the statement reports, in this order: contributions to term and permanent endowments and to permanent fund principal, **transfers** between governmental and business-type activities, and **unusual or infrequent items**. GASB 103 replaced the old categories of special items and extraordinary items with a single category: transactions and events that are **unusual in nature or infrequent in occurrence**. Each such item is shown separately, as the last flow before the change in net position, and its inflows and outflows are not netted. A flood that brings \$2,500,000 of state cleanup grants and \$10,000,000 of cleanup costs, for example, shows both amounts.

<MultipleChoice>

Bear City's public works function reports the following for Year 2:

| Item | Amount |
|---|---:|
| Expenses, including \$2,000,000 of depreciation | \$9,000,000 |
| Charges for permits and inspections | 600,000 |
| State grant restricted to road maintenance | 1,500,000 |
| Federal grant restricted to bridge construction | 2,000,000 |
| Gasoline tax that state law dedicates to road maintenance | 1,800,000 |

What amount should Bear City report as the net expense of the public works function in its Year 2 statement of activities?

- \$2,900,000
  > This leaves out the \$2,000,000 of depreciation. The statement of activities is on the full accrual basis, so depreciation is part of the function's expenses.
- \$3,100,000
  > This treats the gasoline tax as program revenue. All taxes are general revenues, even a tax dedicated to one program.
- [o] \$4,900,000
  > Expenses of \$9,000,000 less program revenues of \$4,100,000: charges for services (\$600,000), the operating grant (\$1,500,000), and the capital grant (\$2,000,000).
- \$6,900,000
  > This leaves out the federal bridge grant. A capital grant restricted to a function is program revenue of that function, reported in its own column.

The statement of activities subtracts each function's program revenues (charges for services, operating grants and contributions, and capital grants and contributions) from its expenses. Public works has expenses of \$9,000,000 and program revenues of \$600,000 + \$1,500,000 + \$2,000,000 = \$4,100,000, so its net expense is \$4,900,000. The gasoline tax is reported with the other taxes as a general revenue, below the net (expense) revenue of the functions.

</MultipleChoice>

### Example: Bear City Statement of Activities {/* #example-bear-city-statement-of-activities */}

| Functions/Programs | Expenses | Charges for Services | Operating Grants | Capital Grants | Net (Expense) Revenue |
|---|---:|---:|---:|---:|---:|
| **Governmental activities:** | | | | | |
| General government | \$4,200,000 | \$800,000 | \$100,000 | 0 | (\$3,300,000) |
| Public safety | 8,500,000 | 1,200,000 | 500,000 | 0 | (6,800,000) |
| Public works | 6,000,000 | 400,000 | 1,000,000 | \$2,500,000 | (2,100,000) |
| Culture and recreation | 2,800,000 | 600,000 | 200,000 | 0 | (2,000,000) |
| Interest on long-term debt | 1,500,000 | 0 | 0 | 0 | (1,500,000) |
| **Total governmental activities** | **23,000,000** | **3,000,000** | **1,800,000** | **2,500,000** | **(15,700,000)** |
| **Business-type activities:** | | | | | |
| Water utility | 3,800,000 | 4,500,000 | 0 | 1,000,000 | 1,700,000 |
| Parking facilities | 1,200,000 | 1,400,000 | 0 | 0 | 200,000 |
| **Total business-type activities** | **5,000,000** | **5,900,000** | **0** | **1,000,000** | **1,900,000** |
| **Total primary government** | **\$28,000,000** | **\$8,900,000** | **\$1,800,000** | **\$3,500,000** | **(\$13,800,000)** |

| | Governmental Activities | Business-Type Activities | Total |
|---|---:|---:|---:|
| **Net (expense) revenue** | (\$15,700,000) | \$1,900,000 | (\$13,800,000) |
| **General revenues:** | | | |
| Property taxes | 10,000,000 | 0 | 10,000,000 |
| Sales taxes | 4,500,000 | 0 | 4,500,000 |
| Unrestricted investment earnings | 800,000 | 200,000 | 1,000,000 |
| Transfers | (500,000) | 500,000 | 0 |
| **Total general revenues and transfers** | **14,800,000** | **700,000** | **15,500,000** |
| **Change in net position** | **(900,000)** | **2,600,000** | **1,700,000** |
| Net position, beginning | 55,900,000 | 18,500,000 | 74,400,000 |
| **Net position, ending** | **\$55,000,000** | **\$21,100,000** | **\$76,100,000** |

The ending net position ties to the statement of net position. Read the net (expense) revenue column as the burden each function places on general revenues. Negative amounts are functions supported by taxes, which is typical of governmental activities. Positive amounts are self-supporting, which is typical of business-type activities. Bear City had no unusual or infrequent items this year; if it had, they would appear after transfers.

<MultipleChoice>

In Year 2, a tornado, the first in Grizzly County's history, damaged several county buildings. The county incurred \$4,000,000 of cleanup costs and received a \$1,500,000 state disaster grant to help pay them. Under GASB 103, how should Grizzly County report these amounts in its Year 2 government-wide statement of activities?

- As an extraordinary item of \$2,500,000, net of the grant, after transfers
  > Extraordinary items no longer exist. GASB 103 replaced them, and special items, with unusual or infrequent items, and it does not allow the grant to be netted against the costs.
- As function expenses and an operating grant, within net (expense) revenue
  > An event that is unusual in nature or infrequent in occurrence is reported separately, as the last flow before the change in net position, not mixed into the functions' ordinary results.
- As an unusual or infrequent item of \$2,500,000, net of the grant, before transfers
  > This uses the right category but nets the grant against the costs and places the item too early. Each item's inflows and outflows are shown separately, after transfers.
- [o] As an unusual or infrequent item, costs and grant shown gross, after transfers
  > The first tornado in the county's history is infrequent in occurrence. The \$4,000,000 of costs and the \$1,500,000 grant appear on separate lines as the last flows before the change in net position.

GASB 103 replaced extraordinary items and special items with one category: transactions and events that are unusual in nature or infrequent in occurrence. A tornado that has never struck the county before is infrequent in occurrence. Each such item is reported separately as the last flow before the change in net position, after transfers, and its inflows and outflows are not netted. So Grizzly County shows the \$4,000,000 of cleanup costs and the \$1,500,000 state grant as two lines at the bottom of the statement of activities.

</MultipleChoice>

### Interfund Eliminations {/* #interfund-eliminations */}

| Transaction Type | Treatment in the Government-Wide Statements |
|---|---|
| Interfund receivables and payables within the same activity type | Eliminated |
| Interfund receivables and payables between activity types | Reported as internal balances |
| Transfers within the same activity type | Eliminated |
| Transfers between activity types | Reported on one line, "Transfers," netting to zero in the total column |
| Interfund services provided and used (for example, the general fund buying water from the utility) | Not eliminated; reported as revenue and expense |
| Internal service fund activity | Folded into the activity it mainly serves, usually governmental activities |

<MultipleChoice>

During Year 2, Bear City's general fund paid the city's water utility, an enterprise fund, \$150,000 for water used in city buildings, billed at the rates charged to other customers. The general fund also transferred \$400,000 to a capital projects fund to help pay for a new library. How should Bear City report the water purchase and the transfer, respectively, in its Year 2 government-wide statement of activities?

- Eliminated; eliminated
  > Interfund services provided and used are not eliminated. The water was a real service sold at regular rates, so it stays as an expense of governmental activities and revenue of business-type activities.
- Eliminated; reported as transfers
  > This reverses the two treatments. The water purchase is a service, so it is not eliminated, and the transfer between two governmental funds is eliminated because both funds are within governmental activities.
- [o] Expense and charges for services; eliminated
  > The water purchase is an interfund service provided and used: an expense of the function that used the water and charges for services of the water utility. The transfer is between two governmental funds, so it is eliminated.
- Expense and charges for services; reported as transfers
  > The transfers line reports only transfers between governmental and business-type activities. A transfer between two governmental funds stays inside governmental activities and is eliminated.

The government-wide statements eliminate activity inside each column but keep transactions that are real exchanges. Interfund services provided and used, such as a city department buying water from the city's utility at its regular rates, are not eliminated: the governmental function reports an expense and the water utility reports charges for services, just as if an outside customer had bought the water. Transfers are eliminated when both funds are in the same activity type, as the general fund and the capital projects fund are. Only transfers between governmental and business-type activities appear on the transfers line.

</MultipleChoice>

---

## Example: Preparing Government-Wide Statements from Trial Balances {/* #example-preparing-government-wide-statements-from-trial-balances */}

Bear County has the following year-end trial balance for its governmental funds (combined):

| Account | Debit | Credit |
|---|---:|---:|
| Cash | \$6,000,000 | |
| Taxes receivable (net) | 2,400,000 | |
| Expenditures: general government | 3,500,000 | |
| Expenditures: public safety | 5,000,000 | |
| Expenditures: capital outlay | 8,000,000 | |
| Expenditures: debt service principal | 2,000,000 | |
| Expenditures: debt service interest | 900,000 | |
| Revenues: property taxes | | \$14,000,000 |
| Revenues: charges for services (general government) | | 1,800,000 |
| Revenues: operating grants (public safety) | | 1,200,000 |
| Revenues: capital grants (public safety) | | 3,000,000 |
| Other financing sources: bond proceeds | | 5,000,000 |
| Fund balance, beginning | | 2,800,000 |
| **Totals** | **\$27,800,000** | **\$27,800,000** |

Additional information:

- Capital assets at the beginning of the year were \$40,000,000, net of accumulated depreciation. Depreciation for the year is \$3,200,000: \$1,200,000 for general government and \$2,000,000 for public safety.
- Bonds payable at the beginning of the year were \$20,000,000. All bonds financed capital assets, and all proceeds have been spent.
- Accrued interest payable at year-end is \$150,000 (none at the beginning of the year).
- Property tax revenue is the same on both bases.

### Step 1: Convert to Full Accrual {/* #step-1-convert-to-full-accrual */}

Each adjustment below is a worksheet entry, not an entry in the fund ledgers.

Capitalize the capital outlay:

```journal
Dr. Capital Assets[a] 8,000,000
    Cr. Expenditures: Capital Outlay[xp] 8,000,000
```

Record depreciation:

```journal
Dr. Depreciation Expense[x] 3,200,000
    Cr. Accumulated Depreciation[ca] 3,200,000
```

Reclassify the bond proceeds as a liability:

```journal
Dr. Other Financing Sources: Bond Proceeds[ofs] 5,000,000
    Cr. Bonds Payable[l] 5,000,000
```

Reclassify the principal payment as a reduction of the liability:

```journal
Dr. Bonds Payable[l] 2,000,000
    Cr. Expenditures: Debt Service Principal[xp] 2,000,000
```

Accrue interest:

```journal
Dr. Interest Expense[x] 150,000
    Cr. Accrued Interest Payable[l] 150,000
```

<MultipleChoice>

For Year 2, Grizzly County's governmental funds report the following:

| Item | Amount |
|---|---:|
| Expenditures: current (general government and public safety) | \$12,000,000 |
| Expenditures: capital outlay | 3,000,000 |
| Expenditures: debt service principal | 1,500,000 |
| Expenditures: debt service interest | 600,000 |
| Other financing sources: bond proceeds | 2,000,000 |

Depreciation on the capital assets of governmental activities is \$1,800,000, and interest accrued on the bonds rose from \$100,000 to \$140,000 during the year. There are no other differences between the fund amounts and the full accrual amounts. What amount should Grizzly County report as total expenses of governmental activities in its Year 2 statement of activities?

- \$12,640,000
  > This leaves out the \$1,800,000 of depreciation. On the full accrual basis, depreciation is an expense of the functions that use the assets.
- [o] \$14,440,000
  > Current expenditures (\$12,000,000), interest paid (\$600,000), the \$40,000 increase in accrued interest, and depreciation (\$1,800,000).
- \$15,640,000
  > This expenses the \$3,000,000 of capital outlay instead of recording depreciation. The outlay is capitalized, and only depreciation becomes an expense.
- \$15,940,000
  > This keeps the \$1,500,000 of principal as an expense. Government-wide, a principal payment reduces the bond liability.

Converting fund expenditures to full accrual expenses follows the same checklist as the example: capitalize the \$3,000,000 of capital outlay, remove the \$1,500,000 principal payment, add \$1,800,000 of depreciation, and accrue the \$40,000 increase in interest payable. \$12,000,000 + \$600,000 + \$40,000 + \$1,800,000 = \$14,440,000. The bond proceeds become a liability and never affect expenses.

</MultipleChoice>

### Step 2: Statement of Activities {/* #step-2-statement-of-activities */}

| Function | Fund Expenditures | Depreciation | Interest Accrual | Expense |
|---|---:|---:|---:|---:|
| General government | \$3,500,000 | \$1,200,000 | 0 | \$4,700,000 |
| Public safety | 5,000,000 | 2,000,000 | 0 | 7,000,000 |
| Interest on long-term debt | 900,000 | 0 | \$150,000 | 1,050,000 |
| **Total** | **\$9,400,000** | **\$3,200,000** | **\$150,000** | **\$12,750,000** |

The \$8,000,000 of capital outlay and the \$2,000,000 of principal are gone entirely: one became a capital asset and the other a reduction of debt.

| Function | Expenses | Charges for Services | Operating Grants | Capital Grants | Net (Expense) Revenue |
|---|---:|---:|---:|---:|---:|
| General government | \$4,700,000 | \$1,800,000 | 0 | 0 | (\$2,900,000) |
| Public safety | 7,000,000 | 0 | \$1,200,000 | \$3,000,000 | (2,800,000) |
| Interest on long-term debt | 1,050,000 | 0 | 0 | 0 | (1,050,000) |
| **Total governmental activities** | **\$12,750,000** | **\$1,800,000** | **\$1,200,000** | **\$3,000,000** | **(\$6,750,000)** |
| General revenues: property taxes | | | | | 14,000,000 |
| **Change in net position** | | | | | **7,250,000** |
| Net position, beginning | | | | | 22,800,000 |
| **Net position, ending** | | | | | **\$30,050,000** |

Beginning net position is the beginning fund balance plus the full accrual items the funds leave out: \$2,800,000 + \$40,000,000 of capital assets - \$20,000,000 of bonds = \$22,800,000.

### Step 3: Statement of Net Position {/* #step-3-statement-of-net-position */}

| Governmental Activities | Amount |
|---|---:|
| Cash | \$6,000,000 |
| Taxes receivable (net) | 2,400,000 |
| Capital assets, net (\$40,000,000 + \$8,000,000 - \$3,200,000) | 44,800,000 |
| **Total assets** | **\$53,200,000** |
| Accrued interest payable | \$150,000 |
| Bonds payable (\$20,000,000 + \$5,000,000 - \$2,000,000) | 23,000,000 |
| **Total liabilities** | **\$23,150,000** |
| Net investment in capital assets (\$44,800,000 - \$23,000,000) | \$21,800,000 |
| Unrestricted | 8,250,000 |
| **Total net position** | **\$30,050,000** |

The two statements tie at \$30,050,000.

:::tip[Exam Tip]

When converting governmental fund data to government-wide amounts, run through the same checklist every time: (1) capitalize capital outlay, (2) add depreciation by function, (3) remove debt principal payments, (4) accrue interest and other expenses, and (5) turn bond proceeds into a liability.

:::

<MultipleChoice>

At December 31, Year 2, the governmental activities of Bear County report the following. There are no deferred outflows or inflows of resources.

| Item | Amount |
|---|---:|
| Cash and investments, including \$1,000,000 that the bond indenture requires be held for debt service | \$9,000,000 |
| Taxes receivable (net) | 2,000,000 |
| Capital assets, net of accumulated depreciation | 50,000,000 |
| Accounts payable | 500,000 |
| General obligation bonds payable, issued for capital assets, with all proceeds spent | 30,000,000 |
| Compensated absences | 700,000 |
| Net pension liability | 6,000,000 |

No liabilities are payable from the debt service reserve. What amount should Bear County report as unrestricted net position?

- [o] \$2,800,000
  > Total net position of \$23,800,000 less net investment in capital assets of \$20,000,000 and restricted net position of \$1,000,000.
- \$3,800,000
  > This leaves the debt service reserve in unrestricted. A reserve the bond indenture requires is constrained by creditors, so it is restricted.
- \$8,800,000
  > This leaves out the net pension liability, as the governmental funds do. The government-wide statements report it as a long-term liability, and it reduces unrestricted net position.
- \$9,500,000
  > This subtracts the compensated absences and the net pension liability in computing net investment in capital assets. Only debt used to acquire capital assets belongs there; other liabilities reduce unrestricted net position.

Total assets are \$9,000,000 + \$2,000,000 + \$50,000,000 = \$61,000,000, and total liabilities are \$500,000 + \$30,000,000 + \$700,000 + \$6,000,000 = \$37,200,000, so total net position is \$23,800,000. Net investment in capital assets is \$50,000,000 - \$30,000,000 = \$20,000,000, and restricted net position is the \$1,000,000 debt service reserve. Unrestricted net position is the residual: \$23,800,000 - \$20,000,000 - \$1,000,000 = \$2,800,000.

</MultipleChoice>
