---
uid: far-governmental-accounting
---

# Governmental Accounting

State and local governments, such as cities, counties, school districts, and special-purpose districts like water authorities, follow standards set by the **Governmental Accounting Standards Board (GASB)**, not the Financial Accounting Standards Board (FASB). Government-owned hospitals and public universities follow GASB too. Governments report for a different reason than businesses do. Instead of measuring profit, governmental reporting demonstrates **accountability**: it shows that public money was raised and spent in line with laws, budgets, and donor or grantor restrictions. FAR tests two foundational ideas, the **measurement focus and basis of accounting** used in each kind of statement and the choice of the right **fund** for an activity, and this chapter covers both. Budgetary accounting, encumbrances, fund balance classifications, and the full reporting model are tested in BAR.

The FAR references for this topic are the GASB Codification, the GASB Statements, and, starting with the 2027 blueprint, the Statements and Interpretations of the National Council on Governmental Accounting (NCGA). The NCGA was GASB's predecessor, and its pronouncements remain in effect unless GASB has superseded them. NCGA Statement 1, for example, set out the basic principles of fund accounting, and NCGA Interpretation 3 is the source of the 60-day rule for property tax revenue discussed below.

## Fund Accounting {/* #fund-accounting */}

A government runs many activities with money that comes with strings attached: a gas tax that may be spent only on roads, a bond issue that must pay for a new school, a trust held for retired employees. To show that each pool of money was used as required, governments use **fund accounting**. A **fund** is a fiscal and accounting entity with a **self-balancing set of accounts** that tracks the resources dedicated to a particular activity or objective. Fund accounting serves three purposes:

1. **Monitoring compliance** with legal and contractual requirements
2. **Tracking spending** by purpose
3. **Budgetary control** over appropriations

---

## Measurement Focus and Basis of Accounting {/* #measurement-focus-and-basis-of-accounting */}

Two terms describe how any set of governmental statements is prepared. The **measurement focus** is *what* is being measured: which resources the statement reports. The **basis of accounting** is *when* transactions are recognized. Governments use two combinations:

| Feature | Current Financial Resources Focus, Modified Accrual Basis | Economic Resources Focus, Accrual Basis |
|---|---|---|
| Used by | **Governmental funds** | **Proprietary funds**, **fiduciary funds**, and the **government-wide** statements |
| What is reported | Current financial assets and the liabilities they will be used to pay | All assets and liabilities, including capital assets and long-term debt |
| Revenue recognition | When **measurable and available** | When earned (exchange transactions) or when GASB's criteria for taxes and grants are met, with no availability test |
| Outflows | **Expenditures**, recognized when the fund liability is incurred | **Expenses**, recognized when incurred |
| Capital assets | Expenditure when acquired; not reported in the fund; no depreciation | Capitalized and depreciated |
| Long-term debt | Proceeds are an other financing source; the debt is not reported in the fund | Reported as a liability |
| Interest on long-term debt | Generally recognized when due | Accrued |

The current financial resources focus answers a narrow question: what resources does the fund have available to spend in the near term, and what near-term claims are there against them? That is why a governmental fund reports no buildings and no bonds payable. The economic resources focus answers the business-style question: what does the government own and owe, and what did its services cost this year?

<MultipleChoice>

Grizzly County's motor pool rents vehicles to the county's police, public works, and parks departments and charges each department enough to recover the pool's costs. The county reports the motor pool in an internal service fund. What measurement focus and basis of accounting should Grizzly County use for the motor pool in its fund financial statements, respectively?

- [o] Economic resources; accrual
  > An internal service fund is a proprietary fund, and proprietary funds use the economic resources measurement focus and the accrual basis, as a business does.
- Current financial resources; modified accrual
  > This treats the motor pool as a governmental fund because its customers are governmental departments. Who the customers are does not change the fund's category: it is a proprietary fund.
- Economic resources; modified accrual
  > Modified accrual goes with the current financial resources focus of governmental funds. A fund that measures all economic resources recognizes them on the accrual basis.
- Current financial resources; accrual
  > The current financial resources focus is paired with the modified accrual basis in governmental funds. Proprietary funds measure all economic resources, including capital assets and long-term debt.

Proprietary funds, internal service funds as well as enterprise funds, report on the economic resources measurement focus and the accrual basis, so the motor pool capitalizes and depreciates its vehicles. Serving governmental departments matters only in the government-wide statements, where internal service fund activity is generally folded into governmental activities, which use the same focus and basis.

</MultipleChoice>

---

## Modified Accrual in Practice {/* #modified-accrual-in-practice */}

Under the modified accrual basis, **revenues** are recognized when they are **measurable and available**. *Available* means collectible within the current period or soon enough afterward to pay liabilities of the current period. For property taxes, "soon enough" means no more than **60 days** after year-end. For other revenues, each government sets and discloses its own availability period.

**Expenditures** are recognized when the related fund liability is incurred. The main exception is principal and interest on general long-term debt, which are generally recognized when **due**.

Bear City levies \$5,000,000 of property taxes for the current year. It expects \$4,800,000 to be collected during the year or within 60 days after year-end, \$150,000 to be collected 61 to 120 days after year-end, and \$50,000 to be uncollectible. In the General Fund:

```journal
Dr. Property taxes receivable[a]    5,000,000
    Cr. Allowance for uncollectible taxes[ca]   50,000
    Cr. Property tax revenue[r]              4,800,000
    Cr. Deferred inflows of resources[di]      150,000
```

The \$150,000 is not available at year-end, so it is reported as a **deferred inflow of resources**, not revenue. In the following year, when the taxes are collected and become available, Bear City recognizes them as revenue of that year:

```journal
Dr. Cash[a]                           150,000
    Cr. Property taxes receivable[a]           150,000
```

```journal
Dr. Deferred inflows of resources[di]  150,000
    Cr. Property tax revenue[r]                150,000
```

The government-wide statements use accrual accounting, which has no availability test. There, Bear City reports all \$4,950,000 of collectible taxes levied for the year (\$5,000,000 - \$50,000) as revenue of the current year.

<MultipleChoice>

Grizzly County levied \$8,000,000 of property taxes for its fiscal year ended December 31, Year 1. By year-end it had collected \$7,300,000. It expects to collect \$300,000 within the first 60 days of Year 2 and \$250,000 between March and June, Year 2, and it does not expect to collect the remaining \$150,000. What amount should Grizzly County report as property tax revenue in its General Fund for Year 1?

- \$7,300,000
  > This counts only the taxes collected by year-end, as the cash basis would. Under modified accrual, taxes collected within 60 days after year-end are also available.
- [o] \$7,600,000
  > The taxes collected during the year (\$7,300,000) and those expected within 60 days after year-end (\$300,000) are measurable and available.
- \$7,850,000
  > This is all the collectible taxes, the revenue the government-wide statements report on the accrual basis. In the General Fund, the \$250,000 collected after 60 days is not available and is a deferred inflow of resources.
- \$8,000,000
  > This is the gross levy. The \$150,000 the county does not expect to collect goes to an allowance for uncollectible taxes and is never revenue.

Under modified accrual, property tax revenue is recognized in the year for which the taxes are levied, to the extent it is measurable and available, which for property taxes means collected within the year or no more than 60 days after it: \$7,300,000 + \$300,000 = \$7,600,000. The \$250,000 expected later in Year 2 is a deferred inflow until it becomes available.

```journal
Dr. Property taxes receivable[a] 8,000,000
    Cr. Allowance for uncollectible taxes[ca] 150,000
    Cr. Property tax revenue[r] 7,600,000
    Cr. Deferred inflows of resources[di] 250,000
```

</MultipleChoice>

<MultipleChoice>

Bear City pays the principal and interest on its general obligation bonds from its General Fund, and its fiscal year ends December 31. On January 1, Year 1, \$4,000,000 of the bonds were outstanding. They bear interest at 6%, payable each April 1 and October 1, and \$200,000 of principal is due each October 1. The city paid every amount due in Year 1 on time. What amount should Bear City report in its General Fund as expenditures for the bonds for Year 1?

- \$237,000
  > This is the interest expense the government-wide statements report on the accrual basis, nine months on \$4,000,000 and three months on \$3,800,000. The General Fund uses modified accrual, which reports interest when due and repayments of principal as expenditures.
- \$240,000
  > This leaves out the \$200,000 of principal. The bonds are not a liability of the General Fund, so repaying their principal is an expenditure of the fund.
- [o] \$440,000
  > The two interest payments of \$120,000 each (\$4,000,000 × 6% × 6/12) and the \$200,000 of principal, all due and paid in Year 1.
- \$497,000
  > This also accrues \$57,000 of interest for October through December (\$3,800,000 × 6% × 3/12). Interest on general long-term debt is generally recognized when due, and that interest is not due until April 1, Year 2.

Under modified accrual, principal and interest on general long-term debt are generally recognized as expenditures when they are due. In Year 1, interest of \$120,000 was due on April 1 and again on October 1, and \$200,000 of principal was due on October 1: \$120,000 + \$120,000 + \$200,000 = \$440,000. The interest that accrued after October 1 is not due until April 1, Year 2, so the General Fund does not report it for Year 1; the government-wide statements, on the accrual basis, do.

</MultipleChoice>

---

## Accrual Accounting in Proprietary and Fiduciary Funds {/* #accrual-accounting-in-proprietary-and-fiduciary-funds */}

Proprietary funds operate like businesses within the government, and fiduciary funds hold resources for others. Both use the **economic resources** measurement focus and the **accrual** basis, so their accounting looks much like a company's.

Polar Valley Water Utility, an enterprise fund of Grizzly County, bills customers \$3,000,000 for water services and buys a new water treatment facility for \$8,000,000:

```journal
Dr. Accounts receivable[a]          3,000,000
    Cr. Charges for services (operating revenue)[r]   3,000,000
```

```journal
Dr. Capital assets (water treatment facility)[a]  8,000,000
    Cr. Cash[a]                                  8,000,000
```

At year-end, the utility records depreciation of \$400,000:

```journal
Dr. Depreciation expense[x]            400,000
    Cr. Accumulated depreciation[ca]               400,000
```

Compare a governmental fund. If Grizzly County built a new courthouse through a capital projects fund, the fund would report the \$8,000,000 as an **expenditure**, report no capital asset, and record no depreciation. The courthouse would appear, and be depreciated, only in the government-wide statements.

<MultipleChoice>

Polar Valley Water Utility, an enterprise fund of Grizzly County, had the following transactions in Year 1:

| Transaction | Amount |
|---|---:|
| Water bills sent to customers | \$3,000,000 |
| Salaries, power, and chemicals, incurred and paid | 1,200,000 |
| Equipment bought for cash on January 2 (six-year life, no salvage value, straight-line) | 600,000 |
| Revenue bonds issued at par on July 1, 5% interest payable each January 1 and July 1 | 2,000,000 |
| Repayment of an interest-free advance from the county's General Fund | 300,000 |

What amount should the utility report as total expenses for Year 1 in its statement of revenues, expenses, and changes in fund net position?

- \$1,300,000
  > This leaves out the \$50,000 of interest accrued from July 1 to December 31. Recognizing interest on long-term debt when it is due is a governmental fund rule; an enterprise fund accrues it.
- [o] \$1,350,000
  > Operating costs of \$1,200,000, depreciation of \$100,000 (\$600,000 ÷ 6), and accrued interest of \$50,000 (\$2,000,000 × 5% × 6/12).
- \$1,650,000
  > This treats repaying the General Fund's advance as an expense. Repaying a liability reduces cash and the liability; it is not an expense.
- \$1,850,000
  > This expenses the \$600,000 cost of the equipment, much as a governmental fund reports a capital outlay expenditure. An enterprise fund capitalizes the equipment and depreciates it.

An enterprise fund uses the economic resources measurement focus and the accrual basis, like a business. It capitalizes the equipment and records \$100,000 of depreciation, accrues six months of interest on the bonds, and treats the bond proceeds and the repayment of the advance as changes in liabilities, not as revenues or expenses: \$1,200,000 + \$100,000 + \$50,000 = \$1,350,000. The \$3,000,000 of water bills is operating revenue.

</MultipleChoice>

---

## The Three Fund Categories {/* #the-three-fund-categories */}

Governments group their funds into three categories, each with its own fund types:

```mermaid
graph TD
    A[Government Funds] --> B[Governmental Funds]
    A --> C[Proprietary Funds]
    A --> D[Fiduciary Funds]
    B --> B1["GRaSPP<br/>General<br/>Special Revenue<br/>Debt Service<br/>Capital Projects<br/>Permanent"]
    C --> C1["SE<br/>Internal Service<br/>Enterprise"]
    D --> D1["CIPPOE<br/>Custodial<br/>Investment Trust<br/>Private Purpose Trust<br/>Pension Trust<br/>Other Employee Benefits Trust"]
```

The mnemonics **GRaSPP** (governmental), **SE** (proprietary), and **CIPPOE** (fiduciary) are a quick way to remember the fund types. GASB treats pension and other employee benefit trust funds as a single fund type, so its official count is eleven: five governmental, two proprietary, and four fiduciary.

### Governmental Funds (GRaSPP) {/* #governmental-funds-graspp */}

Governmental funds account for the government's general activities, which are financed mainly by taxes and grants.

| Fund | Purpose |
|---|---|
| **General Fund** | All resources not required to be reported in another fund; every government has exactly one |
| **Special Revenue Fund** | Proceeds of specific revenue sources that are restricted or committed to a specified purpose other than debt service or capital projects (for example, a gas tax for road maintenance) |
| **Debt Service Fund** | Resources restricted, committed, or assigned to pay principal and interest on general long-term debt |
| **Capital Projects Fund** | Resources restricted, committed, or assigned to capital outlays, such as acquiring or constructing capital facilities and other capital assets (other than those of proprietary or trust funds) |
| **Permanent Fund** | Resources legally restricted so that only earnings, not principal, may be used to support the government's own programs (for example, a cemetery perpetual-care endowment) |

<MultipleChoice>

The state awards Bear City a \$2,000,000 grant that may be spent only to build a new branch library for the city. In which fund should Bear City report the grant?

- [o] Capital projects fund
  > Resources restricted to acquiring or constructing a capital facility, such as a library branch, are reported in a capital projects fund.
- General fund
  > The general fund reports resources that are not required to be reported in another fund. This grant is restricted to a capital project.
- Private-purpose trust fund
  > A private-purpose trust fund holds resources in trust for individuals, private organizations, or other governments. The library will be the city's own facility, so the grant belongs in a governmental fund.
- Special revenue fund
  > A special revenue fund reports revenue restricted to purposes other than debt service or capital projects. Building a library is a capital project.

Each governmental fund type is defined by what its resources may be used for. Resources restricted, committed, or assigned to acquiring or constructing capital facilities belong in a capital projects fund. A special revenue fund holds specific revenue sources restricted to other purposes, such as running the library once it is built, and a restriction imposed by the grantor does not turn the grant into a trust for others.

</MultipleChoice>

### Proprietary Funds (SE) {/* #proprietary-funds-se */}

Proprietary funds account for business-type activities financed mainly by user charges.

| Fund | Purpose |
|---|---|
| **Internal Service Fund** | Provides goods or services to **other departments** of the government, on a cost-reimbursement basis (for example, a motor pool, central IT, or printing) |
| **Enterprise Fund** | Provides goods or services to the **general public** for a fee (for example, water, sewer, and electric utilities, airports, and toll roads) |

An activity **must** be reported as an enterprise fund if any one of three criteria is met: it is financed with debt secured solely by a pledge of the net revenues from its fees and charges; laws or regulations require its costs, including capital costs, to be recovered through fees; or its pricing policies set fees to recover its costs, including capital costs.

<MultipleChoice>

Bear City charges fees for four activities. Which activity must Bear City report in an enterprise fund?

- A golf course whose fees are set to cover only its operating costs
  > Fees set to recover operating costs alone do not trigger the requirement; the pricing policy must aim to recover capital costs too. Bear City may still choose an enterprise fund, because the golf course charges the public.
- A print shop that charges city departments for the cost of its work
  > A print shop that serves other departments on a cost-reimbursement basis is reported in an internal service fund, not an enterprise fund.
- [o] A parking garage financed by bonds secured only by its fees
  > Debt secured solely by a pledge of the net revenues from an activity's fees and charges is one of the three criteria that require an enterprise fund.
- A swimming pool whose admission fees cover half of its costs
  > A pool that relies on taxes for half its costs meets none of the three criteria. Bear City may report it in the General Fund or, because it charges the public, choose an enterprise fund.

An activity that charges external users for goods or services may be reported in an enterprise fund, and it must be if any one of three criteria is met: it is financed with debt secured solely by a pledge of the net revenues from its fees and charges; laws or regulations require its costs, including capital costs, to be recovered through fees; or its pricing policies set fees to recover its costs, including capital costs. Only the parking garage meets a criterion. The print shop sells to other departments, so it belongs in an internal service fund.

</MultipleChoice>

### Fiduciary Funds (CIPPOE) {/* #fiduciary-funds-cippoe */}

Fiduciary funds account for resources the government holds **in a trust or custodial capacity** for others. Because the resources belong to others, fiduciary funds are **excluded** from the government-wide statements.

| Fund | Purpose |
|---|---|
| **Custodial Fund** | Resources held for other parties that are not held in a qualifying trust (for example, taxes collected on behalf of other governments) |
| **Investment Trust Fund** | The external portion of investment pools the government manages for other governments |
| **Private-Purpose Trust Fund** | Trust arrangements whose principal and income benefit individuals, private organizations, or other governments |
| **Pension Trust Fund** | Resources held in trust for employee pension plans |
| **Other Employee Benefit Trust Fund** | Resources held in trust for other postemployment benefit (OPEB) plans and similar plans |

<MultipleChoice>

Grizzly County administers a pension plan for its employees. The plan's assets are held in a qualifying trust, and the county reports them in a pension trust fund. Where should Grizzly County report the net position of the pension trust fund in its basic financial statements?

- In governmental activities in the government-wide statements
  > Fiduciary funds are excluded from the government-wide statements. The plan's assets are held in trust for the employees and cannot be used to support the county's programs.
- [o] In the fiduciary fund statements only
  > Fiduciary funds hold resources for others, so they appear only in the fiduciary fund statements and are left out of the government-wide statements.
- In business-type activities in the government-wide statements
  > Business-type activities are mainly the county's enterprise funds, which charge the public for services. A pension trust fund is a fiduciary fund, excluded from the government-wide statements.
- In the governmental fund statements, beside the General Fund
  > Governmental funds account for the county's own general activities, financed mainly by taxes and grants. A pension trust fund is a fiduciary fund, reported with the other fiduciary funds.

Because fiduciary resources belong to others, here the employees in the pension plan, a government reports its fiduciary funds only in the fiduciary fund statements. The government-wide statements, which show the governmental and business-type activities of the government itself, exclude them.

</MultipleChoice>

---

## Choosing the Right Fund {/* #choosing-the-right-fund */}

A government should use the **General Fund** unless a law, contract, GASB standard, or sound financial administration calls for a separate fund. NCGA Statement 1 adds that it should establish only the minimum number of funds consistent with its legal and operating requirements. The exam often describes an activity and asks which fund records it:

| Activity | Fund |
|---|---|
| Police and fire department salaries | General Fund |
| A state gas tax that must be spent on road maintenance | Special Revenue Fund |
| Resources set aside to pay principal and interest on general obligation bonds | Debt Service Fund |
| Constructing a new city hall with bond proceeds | Capital Projects Fund |
| An endowment whose earnings maintain a public cemetery | Permanent Fund |
| A municipal water utility that charges residents for service | Enterprise Fund |
| A central motor pool that charges other departments for vehicle use | Internal Service Fund |
| Property taxes the county collects for the school district | Custodial Fund |
| A trust for city employees' retirement benefits | Pension Trust Fund |
| A trust whose income pays scholarships to local students | Private-Purpose Trust Fund |

Two contrasts trip up candidates. A **permanent fund** benefits the government's own programs, while a **private-purpose trust fund** benefits outsiders. An **internal service fund** sells to other departments, while an **enterprise fund** sells to the public.

<MultipleChoice>

A resident gives Bear City \$1,500,000 of investments. The gift agreement requires the city to keep the principal intact and to spend the investment earnings only on books for the city's public library. In which fund should Bear City report the gift?

- General fund
  > The general fund reports resources that are not required to be reported in another fund. Resources legally restricted so that only their earnings may be spent belong in a permanent fund.
- Private-purpose trust fund
  > A private-purpose trust fund holds trust resources that benefit individuals, private organizations, or other governments. The library is the city's own program, so the gift is not held for others.
- Special revenue fund
  > A special revenue fund holds restricted resources that will be spent for the specified purpose. Here the principal may never be spent; only its earnings may.
- [o] Permanent fund
  > The principal must be kept intact, and only the earnings may be spent, on a program of the city itself. That is what a permanent fund reports.

Two questions sort out the fund: may the principal be spent, and who benefits? When only the earnings may be spent, the resources go in a permanent fund if they support the government's own programs, such as its library, or in a private-purpose trust fund if they benefit outsiders, such as scholarships for individual students.

</MultipleChoice>

<MultipleChoice>

Grizzly County collects property taxes for the Grizzly School District, a separate government, along with its own taxes. It holds the school district's share until it remits it each month, and no trust agreement covers the money. In which fund should Grizzly County report the taxes it collects for the school district?

- General fund
  > The general fund reports the county's own resources that are not required to be reported elsewhere. These taxes belong to the school district; the county only holds them.
- Private-purpose trust fund
  > A private-purpose trust fund can benefit another government, but only under a trust arrangement. Resources held for others outside a qualifying trust go in a custodial fund.
- Special revenue fund
  > A special revenue fund reports the government's own revenue restricted to a purpose. The school district's taxes are not Grizzly County's revenue at all.
- [o] Custodial fund
  > The county holds the taxes for another government, outside a qualifying trust, until it passes them on. That is what a custodial fund reports.

A government that holds resources for others reports them in a fiduciary fund. When the resources are not held in a qualifying trust, as with taxes a county collects for a school district and remits each month, the fund is a custodial fund. The taxes are not the county's revenue, so they do not belong in any of its governmental funds.

</MultipleChoice>

---

## Government-Wide and Fund Financial Statements {/* #government-wide-and-fund-financial-statements */}

A government's basic financial statements present two views of the same government.

The **government-wide statements** (the statement of net position and the statement of activities) report the government as a whole using the **economic resources** focus and **accrual** basis. They separate **governmental activities** from **business-type activities** and exclude fiduciary funds. Internal service funds, although they are proprietary funds, are generally folded into governmental activities, because they mainly serve governmental departments.

The **fund financial statements** report each fund category using its own measurement focus: governmental funds on the current financial resources focus and modified accrual basis, and proprietary and fiduciary funds on the economic resources focus and accrual basis.

Because governmental funds and governmental activities are measured differently, the government must **reconcile** them. The reconciling items come straight from the measurement focus table above: capital assets (expenditures in the funds, depreciated assets government-wide), long-term debt (an other financing source in the funds, a liability government-wide), accrued interest, and revenues deferred in the funds because they were not available.

<MultipleChoice>

In Year 1, Bear City's General Fund paid police salaries of \$2,000,000. On January 2, Year 1, it also paid \$600,000 for new police vehicles with a five-year useful life and no salvage value, which the city depreciates on the straight-line basis. What amounts should Bear City report for these items as expenditures in its General Fund and as expenses of governmental activities in its government-wide statement of activities, respectively?

- \$2,000,000; \$2,120,000
  > This leaves the vehicles out of the General Fund. A governmental fund reports a capital asset as an expenditure when it is bought; it never capitalizes or depreciates it.
- \$2,120,000; \$2,120,000
  > This puts the General Fund on the accrual basis too. Governmental funds use modified accrual, so the fund reports the vehicles' full cost as an expenditure rather than depreciation.
- \$2,120,000; \$2,600,000
  > This reverses the two statements. The General Fund reports the full cost of the vehicles, and the government-wide statements, on the accrual basis, report only depreciation.
- [o] \$2,600,000; \$2,120,000
  > The General Fund reports the salaries and the \$600,000 vehicle purchase as expenditures. Government-wide, the vehicles are capitalized, and only \$120,000 of depreciation joins the salaries as expense.

A governmental fund uses the current financial resources focus and the modified accrual basis. Buying a capital asset uses current financial resources, so the \$600,000 is a capital outlay expenditure, and expenditures are \$2,000,000 + \$600,000 = \$2,600,000. The government-wide statements use the economic resources focus and the accrual basis: the vehicles are capital assets depreciated at \$600,000 ÷ 5 = \$120,000 a year, and expenses are \$2,000,000 + \$120,000 = \$2,120,000. The \$480,000 difference is one of the items that reconcile the two statements.

</MultipleChoice>

---

## Looking Ahead to BAR {/* #looking-ahead-to-bar */}

The BAR section builds on this foundation with budgetary accounting and encumbrances, fund balance classifications (nonspendable, restricted, committed, assigned, and unassigned), interfund activity, and the full financial reporting model, including the changes made by GASB Statement No. 103. Start with [Budgetary Accounting and Encumbrances](../../bar/governmental-transactions-and-items/budgetary-accounting-and-encumbrances.md) and [Deriving Government-Wide Financial Statements](../../bar/governmental-transactions-and-items/deriving-government-wide-financial-statements.md).
