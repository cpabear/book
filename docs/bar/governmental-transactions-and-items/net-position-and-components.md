---
uid: bar-net-position-and-components
---

# Net Position and Components

**Net position** is what is left when a government's obligations are subtracted from its resources, measured on the economic resources measurement focus and accrual basis. It is the bottom line of the government-wide statement of net position and of each proprietary fund. Like fund balance, a single total says little on its own, so GASB requires it to be split into three components: **net investment in capital assets**, **restricted**, and **unrestricted**.

The BAR blueprint asks you to calculate all three and to prepare the related journal entries. This chapter defines each component, works through the calculation of net investment in capital assets (where most exam errors occur), explains why unrestricted net position is often negative, and ends with a full calculation. It also covers how GASB 100 reports restatements of beginning net position.

---

## Net Position vs. Fund Balance {/* #net-position-vs-fund-balance */}

| | Net position | Fund balance |
|---|---|---|
| **Appears in** | Government-wide statement of net position; proprietary and fiduciary fund statements | Governmental fund balance sheets |
| **Measurement focus and basis** | Economic resources, accrual | Current financial resources, modified accrual |
| **Includes capital assets and long-term debt?** | Yes | No |
| **Components** | Net investment in capital assets, restricted, unrestricted | Nonspendable, restricted, committed, assigned, unassigned |

The equation is:

$$
\text{Net Position} = \text{Assets} + \text{Deferred Outflows of Resources} - \text{Liabilities} - \text{Deferred Inflows of Resources}
$$

Deferred outflows of resources (a consumption of resources that applies to a future period) increase net position. Deferred inflows of resources (an acquisition of resources that applies to a future period) decrease it. Neither is an asset or a liability.

<MultipleChoice>

Polar County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Total assets | \$90,000,000 |
| Deferred outflows of resources related to pensions | 4,000,000 |
| Total liabilities | 60,000,000 |
| Deferred inflows of resources: property taxes levied for Year 3 | 2,000,000 |
| Deferred inflows of resources related to pensions | 1,500,000 |
| Total fund balances of the governmental funds | 15,000,000 |

What amount should Polar report as total net position of governmental activities in its December 31, Year 2, statement of net position?

- \$22,500,000
  > This subtracts the deferred outflows. A deferred outflow is a consumption of resources that applies to a future period, and it increases net position.
- \$26,500,000
  > This leaves out the deferred outflows because they are not assets. They are not, but they still increase net position.
- [o] \$30,500,000
  > \$90,000,000 + \$4,000,000 - \$60,000,000 - \$2,000,000 - \$1,500,000.
- \$34,000,000
  > This leaves out the deferred inflows because they are not liabilities. They are not, but they still decrease net position.

Net position equals assets plus deferred outflows of resources less liabilities and deferred inflows of resources: \$90,000,000 + \$4,000,000 - \$60,000,000 - (\$2,000,000 + \$1,500,000) = \$30,500,000. The governmental funds' \$15,000,000 of fund balances is measured on a different basis and does not enter the calculation.

</MultipleChoice>

---

## Net Investment in Capital Assets {/* #net-investment-in-capital-assets */}

### The Idea {/* #the-idea */}

This component shows how much of net position is tied up in capital assets after taking away what the government still owes on them. A city with \$40 million of roads and buildings (net of depreciation) and \$25 million of debt that paid for them has \$15 million invested in capital assets, net of the related debt.

### The Rule {/* #the-rule */}

Net investment in capital assets is:

- Capital assets, net of accumulated depreciation and amortization,
- **less** the outstanding balances of bonds, notes, leases, and other borrowings **attributable to acquiring, constructing, or improving those assets** (including unamortized premiums and discounts), and
- **plus or minus** deferred outflows and inflows of resources attributable to those assets or that debt, such as a deferred loss or gain on refunding capital-related debt.

The tricky part is **unspent debt proceeds**. If a government borrows \$5 million to build a courthouse and has spent only \$4.2 million by year-end, the \$800,000 still in the bank is not a capital asset. The portion of the debt attributable to those unspent proceeds is therefore **left out** of net investment in capital assets. Instead, that portion of the debt is placed in the **same component as the unspent cash**, usually restricted (because bond covenants restrict the proceeds to construction). There, the cash and the debt offset.

In formula form:

$$
\text{NICA} = \text{Capital Assets, net} - (\text{Capital-Related Debt} - \text{Debt Attributable to Unspent Proceeds}) \pm \text{Related Deferrals}
$$

| Counts as capital-related debt | Does not count |
|---|---|
| Bonds and notes issued to build or buy capital assets | Debt issued for operations or to cover a deficit |
| Lease and subscription liabilities | Pension obligation bonds |
| Unamortized premiums and discounts on that debt | Debt issued for capital assets the government does not own (for example, county debt that built schools owned by a separate school district) |
| | The portion attributable to unspent proceeds |

<MultipleChoice>

Grizzly County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation, including right-to-use lease assets | \$45,000,000 |
| General obligation bonds issued to build county roads; all proceeds spent | 20,000,000 |
| Lease liabilities for office space | 3,000,000 |
| General obligation bonds issued to build schools owned by Grizzly School District, a separate government | 8,000,000 |
| Notes issued to cover an operating deficit | 1,000,000 |
| Deferred inflow of resources: gain on refunding of the road bonds | 200,000 |

What amount should Grizzly report as net investment in capital assets in its December 31, Year 2, statement of net position?

- [o] \$21,800,000
  > \$45,000,000 less the road bonds (\$20,000,000), the lease liabilities (\$3,000,000), and the deferred gain on refunding the road bonds (\$200,000).
- \$22,000,000
  > This leaves out the deferred gain on refunding. Deferred inflows attributable to capital-related debt are part of net investment in capital assets, and a deferred inflow reduces it.
- \$22,200,000
  > This adds the deferred gain on refunding. A deferred inflow of resources reduces net position, so it is subtracted, the opposite of a deferred loss on refunding.
- \$24,800,000
  > This leaves out the lease liabilities. Lease liabilities finance the right-to-use assets included in capital assets, so they are capital-related debt.

Net investment in capital assets is capital assets, net, less capital-related debt, plus or minus related deferrals: \$45,000,000 - \$20,000,000 - \$3,000,000 - \$200,000 = \$21,800,000. The school bonds financed assets the county does not own, and the deficit notes financed operations, so neither is capital-related; both reduce unrestricted net position.

</MultipleChoice>

### Example: Calculating NICA {/* #example-calculating-nica */}

Bear City reports:

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$50,000,000 |
| Accumulated depreciation | 18,000,000 |
| Bonds payable, all issued for capital projects | 22,000,000 |
| Unamortized premium on those bonds | 400,000 |
| Unspent bond proceeds (restricted for construction) | 3,500,000 |
| Deferred outflow: loss on refunding of capital-related bonds | 600,000 |

$$
\text{Capital Assets, net} = \$50{,}000{,}000 - \$18{,}000{,}000 = \$32{,}000{,}000
$$

$$
\text{Debt in NICA} = \$22{,}000{,}000 + \$400{,}000 - \$3{,}500{,}000 = \$18{,}900{,}000
$$

$$
\text{NICA} = \$32{,}000{,}000 - \$18{,}900{,}000 + \$600{,}000 = \$13{,}700{,}000
$$

The \$3,500,000 of debt that was left out goes to restricted net position, where it offsets the \$3,500,000 of restricted cash. The net effect of the unspent proceeds on restricted net position is zero.

<MultipleChoice>

Grizzly County reports the following for its governmental activities at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$60,000,000 |
| Bonds payable, issued to build capital assets | 30,000,000 |
| Unamortized premium on those bonds | 1,000,000 |
| Unspent proceeds of those bonds, restricted for construction | 4,000,000 |
| Pension obligation bonds payable | 5,000,000 |
| Deferred outflow of resources: loss on refunding of capital-related bonds | 500,000 |

What amount should Grizzly report as net investment in capital assets in its December 31, Year 2, statement of net position?

- \$28,500,000
  > This also subtracts the pension obligation bonds. That debt paid for pension contributions, not capital assets, so it reduces unrestricted net position instead.
- \$29,500,000
  > This subtracts all of the capital bonds, including the \$4,000,000 attributable to unspent proceeds. That part of the debt goes with the unspent cash, usually into restricted net position.
- \$33,000,000
  > This leaves out the deferred loss on refunding. Deferred outflows and inflows attributable to capital-related debt are part of net investment in capital assets.
- [o] \$33,500,000
  > \$60,000,000 - (\$30,000,000 + \$1,000,000 - \$4,000,000) + \$500,000 = \$33,500,000.

Net investment in capital assets is capital assets net of accumulated depreciation, less the capital-related debt (with its unamortized premium) attributable to those assets, plus or minus the related deferred outflows and inflows. Because \$4,000,000 of the bond proceeds has not yet been spent on capital assets, the debt attributable to capital assets is \$30,000,000 + \$1,000,000 - \$4,000,000 = \$27,000,000. So net investment in capital assets is \$60,000,000 - \$27,000,000 + \$500,000 = \$33,500,000. The pension obligation bonds are not capital-related debt.

</MultipleChoice>

---

## Restricted Net Position {/* #restricted-net-position */}

Net position is **restricted** when its use is constrained by:

1. **External parties**: creditors (through debt covenants), grantors, contributors, or the laws and regulations of other governments, or
2. **Law through constitutional provisions or enabling legislation**: a law the government itself passes that creates a revenue and legally requires it to be used for a specific purpose.

| Source | Example |
|---|---|
| Creditors | Debt service reserve required by a bond covenant |
| Grantors | Unspent federal highway grant restricted to road construction |
| Other governments' laws | State law requiring motor fuel tax to be spent on transportation |
| Enabling legislation | A city ordinance that levies a hotel tax and legally dedicates it to tourism promotion |
| Constitutional provision | A state constitution requiring lottery proceeds to fund education |

Restricted net position is the restricted assets **less** the liabilities that will be paid from them. When a permanent endowment or permanent fund is involved, restricted net position is shown in two parts: **expendable** and **nonexpendable**.

:::warning[Key Distinction]

Restricted net position is narrower than the combination of restricted, committed, and assigned fund balance. Constraints that the government's own governing body imposes and can remove (committed and assigned fund balance) are **not** restrictions of net position. Those amounts are part of unrestricted net position. Board designations are never shown as restricted.

:::

When both restricted and unrestricted resources are available for the same expense, which is used first is a **policy choice**, and the policy is disclosed in the notes. The same is true for fund balance: GASB 54 sets a default order only among committed, assigned, and unassigned amounts, not between restricted and unrestricted ones.

<MultipleChoice>

Bear City's governmental activities report the following at December 31, Year 2:

| Item | Amount |
|---|--:|
| Unspent federal grant, restricted by the grantor to road repairs | \$800,000 |
| Unspent motor fuel tax collections that state law requires be spent on transportation | 500,000 |
| Hotel tax collections that the ordinance levying the tax legally requires be spent on tourism | 300,000 |
| Cash the city council committed by ordinance to a future park | 600,000 |
| Unspent proceeds of capital-related bonds, restricted to construction | 2,000,000 |
| Accounts payable to be paid from the federal grant | 150,000 |

The bonds whose proceeds are unspent remain outstanding, and no liabilities other than the accounts payable will be paid from these resources. What amount should Bear City report as restricted net position in its December 31, Year 2, statement of net position?

- [o] \$1,450,000
  > The grant (\$800,000 less the \$150,000 payable from it), the motor fuel tax (\$500,000), and the hotel tax (\$300,000). The unspent bond proceeds are offset by the debt attributable to them.
- \$1,600,000
  > This does not subtract the \$150,000 of accounts payable. Restricted net position is restricted assets less the liabilities that will be paid from them.
- \$2,050,000
  > This adds the \$600,000 the council committed to the park. A constraint the government's own governing body can remove is not a restriction, so that amount is unrestricted net position.
- \$3,450,000
  > This counts the \$2,000,000 of unspent bond proceeds without the related debt. The debt attributable to unspent proceeds moves into restricted net position with the cash, and the two offset.

Net position is restricted when external parties (grantors, creditors, or other governments through their laws) or constitutional provisions or enabling legislation constrain its use. The motor fuel tax is restricted by state law, and the hotel tax qualifies because the ordinance that levies it legally requires it to be spent on tourism. Restricted net position is (\$800,000 - \$150,000) + \$500,000 + \$300,000 + (\$2,000,000 - \$2,000,000) = \$1,450,000. The council's park commitment is a self-imposed constraint, so it is part of unrestricted net position, even though the same amount is committed fund balance in the general fund.

</MultipleChoice>

<MultipleChoice>

Bear City's governmental activities include a cemetery permanent fund. Under the donor's gift, the city must keep the \$2,000,000 principal intact and spend the earnings on cemetery maintenance; \$150,000 of earnings is unspent at December 31, Year 2. The city council has also designated \$500,000 of general resources as an endowment for the library, a designation it can reverse by resolution. What amounts should Bear report as expendable and as nonexpendable restricted net position, respectively, at December 31, Year 2?

- \$0; \$2,000,000
  > This leaves out the unspent earnings. The donor restricted them to cemetery maintenance, so they are restricted net position, expendable for that purpose.
- \$0; \$2,150,000
  > This treats the unspent earnings as nonexpendable because they sit in a permanent fund. Only the principal that must be kept intact is nonexpendable; the earnings can be spent on maintenance.
- [o] \$150,000; \$2,000,000
  > The principal the donor requires to be kept intact is nonexpendable, and the earnings restricted to maintenance are expendable.
- \$650,000; \$2,000,000
  > This adds the council's library endowment. A designation the governing body can reverse is not a restriction, so that amount is unrestricted net position.

When a permanent fund is involved, restricted net position is split in two. The \$2,000,000 principal, which the donor requires the city to keep intact, is nonexpendable. The \$150,000 of unspent earnings, which the donor restricted to cemetery maintenance, is expendable. The library endowment is a board designation, and board designations are never shown as restricted, so the \$500,000 is unrestricted net position.

</MultipleChoice>

---

## Unrestricted Net Position {/* #unrestricted-net-position */}

Unrestricted net position is the **residual**: total net position less net investment in capital assets and restricted net position.

$$
\text{Unrestricted Net Position} = \text{Total Net Position} - \text{NICA} - \text{Restricted Net Position}
$$

It can be positive or negative. Many governments report a **negative** unrestricted balance, and that does not by itself mean the government is in trouble. The usual causes are long-term liabilities that have no related capital asset:

| Cause | Why it reduces unrestricted net position |
|---|---|
| Net pension and OPEB liabilities | Large obligations recognized under GASB 68 and 75 with no offsetting asset |
| Debt for assets the government does not own | The debt is not capital-related, so it falls into unrestricted |
| Compensated absences, claims, and landfill obligations | Liabilities funded from future revenues |

A government can have a negative unrestricted net position and still have healthy fund balances in its governmental funds, because the funds do not report these long-term liabilities. Governments also have taxing power and ongoing revenues to meet obligations over time.

<MultipleChoice>

Bear City's water utility, an enterprise fund, reports the following at December 31, Year 2:

| Item | Amount |
|---|--:|
| Capital assets, net of accumulated depreciation | \$40,000,000 |
| Cash that the revenue bond covenant restricts to debt service | 1,500,000 |
| Other current assets | 6,000,000 |
| Deferred outflows of resources related to pensions | 800,000 |
| Revenue bonds payable, issued to build the utility's plant; all proceeds spent | 25,000,000 |
| Current liabilities, none payable from the restricted cash | 2,000,000 |
| Net pension liability | 3,000,000 |
| Deferred inflows of resources related to pensions | 300,000 |

What amount should the water utility report as unrestricted net position in its December 31, Year 2, statement of net position?

- (\$100,000)
  > This subtracts the deferred outflows instead of adding them. Deferred outflows of resources increase net position, as assets do.
- [o] \$1,500,000
  > Total net position of \$18,000,000, less net investment in capital assets of \$15,000,000 and restricted net position of \$1,500,000.
- \$1,800,000
  > This leaves out the deferred inflows. Deferred inflows of resources reduce net position, as liabilities do.
- \$3,000,000
  > This includes the cash restricted by the bond covenant. A constraint imposed by creditors makes that amount restricted net position.

Total net position is \$40,000,000 + \$1,500,000 + \$6,000,000 + \$800,000 - \$25,000,000 - \$2,000,000 - \$3,000,000 - \$300,000 = \$18,000,000. Net investment in capital assets is \$40,000,000 - \$25,000,000 = \$15,000,000, and the restricted cash, with no liabilities payable from it, is \$1,500,000 of restricted net position. Unrestricted net position is the residual: \$18,000,000 - \$15,000,000 - \$1,500,000 = \$1,500,000. The net pension liability, which has no related asset, is what keeps it small.

</MultipleChoice>

---

## Journal Entries and Their Effect on the Components {/* #journal-entries-and-their-effect-on-the-components */}

### Borrowing and Building {/* #borrowing-and-building */}

Kodiak County issues \$5,000,000 of bonds to build a courthouse and spends \$4,200,000 by year-end. The bond covenant restricts the unspent proceeds to construction.

```journal
Dr. Cash[a] 5,000,000
Cr. Bonds Payable[l] 5,000,000
```

```journal
Dr. Construction in Progress[a] 4,200,000
Cr. Cash[a] 4,200,000
```

**Effect on the components:**

- Net investment in capital assets: \$4,200,000 of CIP less the \$4,200,000 of debt attributable to it (\$5,000,000 less the \$800,000 attributable to unspent proceeds) = **\$0**.
- Restricted: \$800,000 of restricted cash less the \$800,000 of debt attributable to it = **\$0**.
- Unrestricted: **no change**.

That is the right answer, because borrowing and spending the money on an asset does not change total net position at all.

### A Restricted Grant {/* #a-restricted-grant */}

Grizzly County receives a \$1,200,000 state grant restricted to bridge repairs, with all eligibility requirements met.

```journal
Dr. Cash[a] 1,200,000
Cr. Grant Revenue[r] 1,200,000
```

Restricted net position rises by \$1,200,000. When the county spends the grant on bridge improvements that are capitalized:

```journal
Dr. Infrastructure (Bridges)[a] 1,200,000
Cr. Cash[a] 1,200,000
```

The \$1,200,000 moves from restricted net position to net investment in capital assets. Total net position does not change.

<MultipleChoice>

In Year 2, Polar County received a \$1,500,000 state grant restricted to bridge repairs, with all eligibility requirements met. By December 31, Year 2, it had spent \$900,000 of the grant on bridge improvements that it capitalized as infrastructure, and the rest of the cash was unspent. No liabilities are payable from the grant, and no depreciation has yet been recorded on the improvements. As a result of these transactions, what amounts should Polar report in restricted net position and in net investment in capital assets, respectively, at December 31, Year 2?

- \$0; \$900,000
  > This treats the unspent grant as unrestricted because the revenue has been recognized. The grantor's restriction keeps the \$600,000 still on hand in restricted net position.
- [o] \$600,000; \$900,000
  > The unspent \$600,000 is still restricted, and the \$900,000 spent on capitalized improvements, with no related debt, is net investment in capital assets.
- \$1,500,000; \$0
  > This leaves the bridge improvements in restricted net position. Once restricted resources are spent on capital assets, the amount moves to net investment in capital assets.
- \$1,500,000; \$900,000
  > This counts the \$900,000 twice. Total net position rose only by the \$1,500,000 grant, so the amount spent leaves restricted net position as it enters net investment in capital assets.

Receiving the grant raises restricted net position by \$1,500,000. Spending \$900,000 of it on capitalized bridge improvements moves that amount into net investment in capital assets, since no debt is related to the improvements, and leaves \$600,000 restricted. The two components together equal the \$1,500,000 increase in total net position.

</MultipleChoice>

### Depreciation {/* #depreciation */}

Bear City records \$2,500,000 of depreciation on governmental capital assets.

```journal
Dr. Depreciation Expense[x] 2,500,000
Cr. Accumulated Depreciation[ca] 2,500,000
```

Net investment in capital assets and total net position both fall by \$2,500,000.

### Paying Down Capital Debt {/* #paying-down-capital-debt */}

Kodiak County pays \$500,000 of principal on the courthouse bonds from unrestricted cash.

```journal
Dr. Bonds Payable[l] 500,000
Cr. Cash[a] 500,000
```

Net investment in capital assets **rises** by \$500,000 (less debt against the assets) and unrestricted net position **falls** by \$500,000 (less cash). Total net position does not change.

<MultipleChoice>

During Year 2, Grizzly County's governmental activities had the following transactions, among others:

| Transaction | Amount |
|---|--:|
| Paid principal on bonds issued to build the county jail, from unrestricted cash | \$400,000 |
| Bought equipment with unrestricted cash | 250,000 |
| Paid principal on pension obligation bonds, from unrestricted cash | 300,000 |
| Recorded depreciation on capital assets | 600,000 |

By what net amount do these transactions increase (decrease) Grizzly's net investment in capital assets?

- (\$600,000)
  > This counts only depreciation, as if paying cash for an asset or for capital debt left the components unchanged. Each of those moves an amount from unrestricted net position into net investment in capital assets.
- (\$350,000)
  > This leaves out the jail bond payment. Paying down capital-related debt reduces the debt against the assets, so net investment in capital assets rises by \$400,000.
- (\$200,000)
  > This leaves out the equipment purchase. Buying a capital asset with unrestricted cash adds \$250,000 of capital assets with no related debt.
- [o] \$50,000
  > The jail bond payment (\$400,000) and the equipment purchase (\$250,000) increase it, and depreciation (\$600,000) decreases it. The pension obligation bonds are not capital-related.

Paying capital-related debt and buying capital assets with unrestricted cash each move resources from unrestricted net position into net investment in capital assets without changing total net position. Depreciation reduces both net investment in capital assets and total net position. The net effect is \$400,000 + \$250,000 - \$600,000 = \$50,000. Paying the pension obligation bonds reduces cash and a liability that both belong to unrestricted net position, so it changes no component.

</MultipleChoice>

---

## Restating Beginning Net Position (GASB 100) {/* #restating-beginning-net-position-gasb-100 */}

Sometimes a government must restate the net position it reported last year. Under **GASB 100** (testable since July 1, 2023), **changes in accounting principle** and **error corrections** are reported **retroactively**: beginning net position (or fund balance) is restated for the cumulative effect. A **change to or within the financial reporting entity** (for example, adding a component unit) adjusts beginning balances of the current period. A **change in accounting estimate** is reported **prospectively**, in the current and future periods, with no restatement.

The restatement appears as an adjustment to beginning net position, displayed for each reporting unit affected (for example, governmental activities, business-type activities, and each major fund). The notes include a **tabular reconciliation** of each beginning balance as previously reported, the adjustments, and the balance as restated.

<MultipleChoice>

Bear City's governmental activities reported net position of \$10,000,000 at December 31, Year 1. In Year 2, the city discovered that its Year 1 depreciation had been understated by \$300,000. It also adopted a new GASB standard whose cumulative effect on prior periods decreases net position by \$500,000. Finally, it lengthened the estimated useful lives of its buildings; had the new lives always been used, prior depreciation would have been \$400,000 lower. Bear City presents financial statements for Year 2 only. What amount should Bear City report as beginning net position of governmental activities for Year 2, as restated?

- [o] \$9,200,000
  > The error correction (\$300,000) and the change in accounting principle (\$500,000) are both reported retroactively, so both reduce beginning net position.
- \$9,500,000
  > This corrects the depreciation error prospectively, through Year 2 expense. Under GASB 100, error corrections are reported retroactively by restating beginning net position.
- \$9,600,000
  > This also applies the change in useful lives retroactively. A change in accounting estimate is reported prospectively, in the current and future periods.
- \$9,700,000
  > This applies the new standard prospectively. GASB 100 reports changes in accounting principle retroactively, so the \$500,000 cumulative effect restates beginning net position.

GASB 100 reports changes in accounting principle and error corrections retroactively, and changes in accounting estimate prospectively. Beginning net position is restated to \$10,000,000 - \$300,000 - \$500,000 = \$9,200,000, and the notes reconcile the \$10,000,000 previously reported to the restated amount. The longer useful lives simply lower depreciation in Year 2 and later years.

</MultipleChoice>

---

## Complete Worked Example {/* #complete-worked-example */}

**Bear City governmental activities, December 31, 20X4.**

| Item | Amount |
|---|--:|
| Capital assets, at cost | \$85,000,000 |
| Accumulated depreciation | 32,000,000 |
| Other assets (cash, investments, receivables) | 14,500,000 |
| Deferred outflows related to pensions | 3,200,000 |
| Deferred outflow: loss on refunding of capital-related bonds | 750,000 |
| General obligation bonds payable, all issued for capital assets | 38,000,000 |
| Unamortized premium on those bonds | 1,100,000 |
| Net pension liability | 21,000,000 |
| Other liabilities | 4,600,000 |
| Deferred inflows related to pensions | 2,800,000 |

Other assets include \$5,000,000 of unspent bond proceeds restricted for construction, \$2,100,000 of resources restricted by grantors, and \$900,000 restricted by enabling legislation. No liabilities are payable from the grant or enabling legislation resources.

### Step 1: Total Net Position {/* #step-1-total-net-position */}

| | Amount |
|---|--:|
| Capital assets, net (\$85,000,000 - \$32,000,000) | \$53,000,000 |
| Other assets | 14,500,000 |
| **Total assets** | **67,500,000** |
| Deferred outflows (\$3,200,000 + \$750,000) | 3,950,000 |
| Liabilities (\$38,000,000 + \$1,100,000 + \$21,000,000 + \$4,600,000) | (64,700,000) |
| Deferred inflows | (2,800,000) |
| **Total net position** | **\$3,950,000** |

### Step 2: Net Investment in Capital Assets {/* #step-2-net-investment-in-capital-assets */}

The debt attributable to capital assets excludes the \$5,000,000 attributable to unspent proceeds:

$$
\text{Debt in NICA} = \$38{,}000{,}000 + \$1{,}100{,}000 - \$5{,}000{,}000 = \$34{,}100{,}000
$$

$$
\text{NICA} = \$53{,}000{,}000 - \$34{,}100{,}000 + \$750{,}000 = \$19{,}650{,}000
$$

### Step 3: Restricted Net Position {/* #step-3-restricted-net-position */}

The \$5,000,000 of unspent proceeds is restricted cash, but it is offset by the \$5,000,000 of debt excluded from NICA, so it adds nothing. The other restrictions have no related liabilities:

$$
\text{Restricted} = (\$5{,}000{,}000 - \$5{,}000{,}000) + \$2{,}100{,}000 + \$900{,}000 = \$3{,}000{,}000
$$

:::tip[Exam Tip]

Do not count unspent bond proceeds as both a reduction of the debt in NICA and as restricted net position. The debt you remove from NICA travels with the cash into restricted, and the two cancel.

:::

### Step 4: Unrestricted Net Position {/* #step-4-unrestricted-net-position */}

$$
\text{Unrestricted} = \$3{,}950{,}000 - \$19{,}650{,}000 - \$3{,}000{,}000 = -\$18{,}700{,}000
$$

| Component | Amount |
|---|--:|
| Net investment in capital assets | \$19,650,000 |
| Restricted | 3,000,000 |
| Unrestricted | (18,700,000) |
| **Total net position** | **\$3,950,000** |

The deficit in unrestricted net position comes mainly from the \$21,000,000 net pension liability, a common result under GASB 68. Compute the components in this order (total, then NICA, then restricted, then unrestricted as the residual) and they will always sum to the total.

---

## Summary {/* #summary */}

| Rule | Detail |
|---|---|
| Components | Net investment in capital assets, restricted, unrestricted |
| NICA | Net capital assets less capital-related debt, plus or minus related deferrals; debt attributable to unspent proceeds is excluded |
| Unspent proceeds | The excluded debt goes with the unspent cash (usually restricted), and they offset |
| Restricted | External constraints or constitutional provisions and enabling legislation; committed and assigned amounts are unrestricted |
| Permanent endowments | Restricted net position split into expendable and nonexpendable |
| Restricted vs. unrestricted spending | A disclosed policy choice |
| Unrestricted | The residual; often negative because of pension and OPEB liabilities |
| Restatements (GASB 100) | Principle changes and error corrections retroactive; estimate changes prospective; tabular reconciliation in the notes |
