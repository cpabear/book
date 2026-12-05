---
uid: far-current-liabilities-and-contingencies
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Current Liabilities

At the end of every period a business owes someone something: suppliers, employees, tax authorities, lenders. This chapter is about recognizing and measuring those obligations. FAR tests it with classifications, calculations, and journal entries: you will classify obligations as current or non-current, record payables under the gross and net methods, reconcile the payables subledger to the general ledger, and accrue interest, wages, bonuses, taxes, payroll, vacation pay, and self-insured claims. The chapter ends with two larger accruals, exit or disposal costs and asset retirement obligations. The harder cases, where it is not yet clear whether an obligation exists at all, such as a lawsuit, a guarantee, or a warranty, are covered in [Contingencies and Commitments](./contingencies-and-commitments.md).

## Payables and Accrued Liabilities {/* #payables-and-accrued-liabilities */}

### Liabilities Defined {/* #liabilities-defined */}

A **liability** is a present obligation of an entity to transfer an economic benefit. This is the definition in Financial Accounting Standards Board (FASB) Concepts Statement No. 8, Chapter 4, issued in 2021. It has two parts:

1. A **present obligation** exists at the balance sheet date. It was created by a past transaction or event, and the entity has little or no discretion to avoid it.
2. Settling the obligation requires the entity to **transfer or provide an economic benefit** to others, such as cash, goods, or services.

Older materials use the Concepts Statement No. 6 definition, "probable future sacrifices of economic benefits." The current definition drops the word "probable": uncertainty about the outflow affects whether a liability is recognized and how it is measured, not whether one exists. In practice the test is the same under either definition. If there is no present obligation created by a past event, there is no liability. That one idea explains several rules later in this chapter, such as why self-insurance and an approved exit plan do not create liabilities by themselves.

---

### Current vs. Non-Current Classification {/* #current-vs-non-current-classification */}

A liability is **current** if the entity expects to settle it within **one year** of the balance sheet date or within the **operating cycle**, whichever is longer. Accounts payable, accrued wages, and the current portion of long-term debt are current. Bonds payable, long-term notes, and lease obligations are non-current, except for the portion due within the next year.

Two classification rules come up often. The first lets a short-term obligation be classified as non-current when it will be **refinanced**. The company must intend to refinance on a long-term basis and show the **ability** to do so before the statements are issued (or available to be issued), either by actually refinancing or by entering into a qualifying financing agreement. The second rule works in the other direction: a debt covenant violation that makes long-term debt callable moves the debt into current liabilities. That rule and its exceptions are covered with debt covenants in [Long-Term Liabilities and Bonds](./long-term-liabilities-and-bonds.md).

Two details of the refinancing rule are tested often. First, the amount excluded from current liabilities cannot exceed the amount actually refinanced: the proceeds of the new long-term debt or equity, or the amount available under the financing agreement. Any excess stays current. Second, the refinancing must replace the short-term obligation. If the company pays the obligation with current assets and only afterward borrows long-term to rebuild its cash, the obligation stays current, because it was settled with current assets.

Polar Co. owes a \$500,000 note due February 15, Year 3, and issues its Year 2 statements on March 10, Year 3. On February 1, Year 3, it issues \$400,000 of five-year notes to refinance the note and pays the remaining \$100,000 from its own cash. At December 31, Year 2, Polar reports \$400,000 of the note as noncurrent and \$100,000 as current. Had Polar instead paid the whole note from cash on February 15 and issued the five-year notes on February 20, all \$500,000 would be current.

<MultipleChoice>

Bear Co.'s liabilities at December 31, Year 2, included the following:

| Liability | Amount |
|---|---:|
| Accounts payable | \$120,000 |
| Note payable to a bank, due March 1, Year 3 | 300,000 |
| Commercial paper, due February 15, Year 3 | 100,000 |
| Term loan, payable in four annual installments of \$50,000 beginning June 30, Year 3 | 200,000 |

On January 20, Year 3, Bear issued \$250,000 of 10-year bonds to refinance the bank note, and it used the proceeds, with other cash, to repay the note at maturity. Bear repaid the commercial paper from its operating cash on February 15, Year 3, and on February 20, Year 3, it borrowed \$100,000 under a five-year loan to replenish its cash. Bear issued its Year 2 financial statements on February 28, Year 3. What amount should Bear report as total current liabilities in its December 31, Year 2, balance sheet?

- \$220,000
  > This also excludes the commercial paper. Bear repaid it with current assets before obtaining the five-year loan, so it was not refinanced on a long-term basis and stays current.
- \$270,000
  > This excludes the entire \$300,000 bank note. Only the \$250,000 refinanced with the bonds is excluded; the other \$50,000 is paid with current assets.
- [o] \$320,000
  > Accounts payable (\$120,000), the \$50,000 of the bank note not refinanced, the commercial paper (\$100,000), and the \$50,000 term loan installment due in Year 3.
- \$570,000
  > This makes no exclusion for the refinancing. Issuing long-term bonds after year-end but before the statements are issued demonstrates the ability to refinance, so the \$250,000 refinanced is noncurrent.

Current liabilities are \$120,000 + \$50,000 + \$100,000 + \$50,000 = \$320,000. The bank note is split: \$250,000 noncurrent (refinanced by the bonds) and \$50,000 current. The commercial paper is current because current assets paid it before any long-term borrowing, and only the next year's \$50,000 installment of the term loan is current.

</MultipleChoice>

---

### Trade Accounts Payable {/* #trade-accounts-payable */}

Trade accounts payable arise from buying goods or services on credit. When a vendor offers cash discount terms such as 2/10, n/30 (2% off if paid within 10 days; otherwise the full amount is due in 30 days), the buyer can record the payable using the **gross method** or the **net method**.

<Tabs>
<TabItem value="gross" label="Gross Method" default>

Under the gross method, the payable is initially recorded at the **full invoice price**. The discount is recognized only if payment is made within the discount period.

Bear Co. purchases inventory for \$50,000 with terms 2/10, n/30:

**At purchase:**

```journal
Dr. Inventory[a] 50,000
    Cr. Accounts payable[l] 50,000
```

**If paid within 10 days (discount taken):**

```journal
Dr. Accounts payable[l] 50,000
    Cr. Cash[a] 49,000
    Cr. Purchase discounts[ca] 1,000
```

**If paid after 10 days (discount lapsed):**

```journal
Dr. Accounts payable[l] 50,000
    Cr. Cash[a] 50,000
```

</TabItem>
<TabItem value="net" label="Net Method">

Under the net method, the payable is initially recorded at the **net amount** (invoice less discount). If the company misses the discount window, the extra cost is recorded as **purchase discounts lost**, a financing expense.

Bear Co. purchases inventory for \$50,000 with terms 2/10, n/30:

**At purchase (recorded net of 2% discount):**

```journal
Dr. Inventory[a] 49,000
    Cr. Accounts payable[l] 49,000
```

**If paid within 10 days:**

```journal
Dr. Accounts payable[l] 49,000
    Cr. Cash[a] 49,000
```

**If paid after 10 days (discount lost):**

```journal
Dr. Accounts payable[l] 49,000
Dr. Purchase discounts lost[x] 1,000
    Cr. Cash[a] 50,000
```

</TabItem>
</Tabs>

The net method is considered theoretically better because it records the purchase at its cash price and shows a missed discount for what it is, a cost of paying late. The gross method is more common in practice.

Some buyers pay their suppliers through a **supplier finance program** (sometimes called reverse factoring): a bank pays the supplier early, and the buyer pays the bank on the original due date. ASC 405-50 does not change how the buyer recognizes or presents the obligation. It requires disclosure of the program's key terms, the amount outstanding at period-end and where it appears on the balance sheet, and an annual rollforward of that amount.

---

### Reconciling Payables to the General Ledger {/* #reconciling-payables-to-the-general-ledger */}

The accounts payable subledger lists what the company owes each vendor, and its total should equal the accounts payable control account in the general ledger. When the two differ, trace each difference to its source and correct the record that is wrong. Common causes are invoices or vendor credit memos posted to one record but not the other, invoices posted twice, and payments recorded in the wrong period.

Grizzly Inc.'s subledger totals \$412,000, but the ledger shows \$420,000. Two items explain the \$8,000 difference: a \$5,000 credit memo for inventory returned to a vendor was entered in the subledger but never posted to the ledger, and a \$3,000 utility invoice was posted to the ledger twice. Both errors are in the ledger, so Grizzly corrects the ledger:

```journal
Dec 31
Dr. Accounts payable[l] 8,000
    Cr. Inventory[a] 5,000
    Cr. Utilities expense[x] 3,000
```

Had the subledger been wrong instead, Grizzly would correct the subledger and leave the ledger alone.

Agreement between the two records does not prove that payables are complete, because an invoice that has not arrived is in neither one. At year-end, look for **unrecorded liabilities**: goods received before year-end (shown on receiving reports) with no recorded invoice, and services received but not yet billed. Both are accrued. Accrued liability accounts are checked the same way, against supporting schedules such as a list of unused vacation by employee.

[Exercise 5 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-5-grizzly-inc-payables-and-accrued-liabilities) works a vendor statement reconciliation and a subledger-to-ledger reconciliation for Grizzly Inc., including an unrecorded liability found in the search and a goods-received-not-invoiced accrual.

---

### Notes Payable and Accrued Interest {/* #notes-payable-and-accrued-interest */}

A **trade note payable** is a formal written promise to pay a specified amount on a definite date. Unlike accounts payable, notes usually carry an explicit **stated interest rate** and a defined maturity. Interest accrues with time, so at each reporting date the borrower accrues interest from the last payment date through the balance sheet date, even if the note pays interest only at maturity:

$$
\text{Accrued Interest} = \text{Principal} \times \text{Annual Rate} \times \frac{\text{Months Outstanding}}{12}
$$

Polar Co. issues a 6-month, 9%, \$80,000 note payable to a supplier for inventory on October 1:

```journal
Oct 1
Dr. Inventory[a] 80,000
    Cr. Notes payable[l] 80,000
```

At December 31, Polar Co. accrues 3 months of interest:

$$
\text{Interest} = \$80{,}000 \times 9\% \times \frac{3}{12} = \$1{,}800
$$

```journal
Dec 31
Dr. Interest expense[x] 1,800
    Cr. Interest payable[l] 1,800
```

At maturity (April 1), Polar Co. pays the note plus 6 months of interest (\$3,600). Half was accrued at December 31; the other \$1,800 is interest expense of the new year:

```journal
Apr 1
Dr. Notes payable[l] 80,000
Dr. Interest payable[l] 1,800
Dr. Interest expense[x] 1,800
    Cr. Cash[a] 83,600
```

---

### Current Portion of Long-Term Debt {/* #current-portion-of-long-term-debt */}

The part of a long-term obligation that is due within the next 12 months is classified as a **current liability**. Grizzly Inc. has a \$300,000 term loan requiring annual principal payments of \$60,000. At year-end, it reports:

| Line Item | Amount |
|---|--:|
| Current portion of long-term debt | \$60,000 |
| Long-term debt (net of current portion) | \$240,000 |

---

### Dividends Payable {/* #dividends-payable */}

A cash dividend becomes a liability on the **declaration date**, when the board's vote obligates the company to pay. If Bear Co. declares a \$2 per share dividend on 50,000 shares on December 15, payable January 10, it reports \$100,000 of dividends payable at December 31. Two things that look similar are not liabilities: a declared **stock dividend**, which is settled in the company's own shares and stays in equity, and **dividends in arrears** on cumulative preferred stock, which are disclosed but not recorded until declared. The [Stockholders' Equity](../equity/stockholders-equity.md) chapter shows the entries.

<MultipleChoice>

Which of the following should Bear Co. report as a liability in its December 31, Year 2, balance sheet?

- A 10% stock dividend declared on December 15, Year 2, distributable on January 10, Year 3
  > A stock dividend is settled with Bear's own shares, not with assets, so the declaration creates no liability. Until distribution, the shares are shown in equity as stock dividend distributable.
- [o] A cash dividend declared on December 15, Year 2, payable on January 10, Year 3
  > The board's declaration creates a present obligation to pay cash to stockholders, so Bear reports dividends payable as a current liability at December 31.
- Dividends in arrears on cumulative preferred stock that the board has not declared
  > Dividends in arrears are not a liability until the board declares them, because nothing obligates Bear to pay them before then. They are disclosed in the notes.
- Expected losses from future storms at warehouses that Bear has chosen to self-insure
  > Choosing to bear a risk creates no present obligation. Until a storm actually occurs, no past event has created a liability, however likely future losses are.

A liability is a present obligation to transfer an economic benefit, created by a past event. Declaring a cash dividend is that event. A stock dividend transfers no assets, dividends in arrears await a declaration, and future storm losses await the storm.

</MultipleChoice>

---

### Accrued Liabilities {/* #accrued-liabilities */}

Accrued liabilities are expenses that have been **incurred** but not yet **paid**. Wages, bonuses, utilities, and rent are common examples. The work is always the same: find the portion of the cost that belongs to the period just ended.

Kodiak Partners has a biweekly payroll of \$140,000 covering ten working days. The pay period runs from Monday, December 23, through Friday, January 3, and the fiscal year ends on Tuesday, December 31. Seven of the ten working days fall in the old year:

$$
\text{Accrued wages} = \$140{,}000 \times \frac{7}{10} = \$98{,}000
$$

```journal
Dec 31
Dr. Wages expense[x] 98,000
    Cr. Wages payable[l] 98,000
```

When the payroll is paid on January 3, the remaining three days (\$42,000) are expense of the new year:

```journal
Jan 3
Dr. Wages payable[l] 98,000
Dr. Wages expense[x] 42,000
    Cr. Cash[a] 140,000
```

**Bonuses** are accrued in the year employees earn them. Polar Co. pays its managers a bonus of 5% of income before the bonus and income taxes. Income before both items is \$800,000, so Polar accrues a \$40,000 bonus at year-end (debit bonus expense, credit bonus payable). Read the bonus formula carefully. If the bonus were 5% of income **after** deducting the bonus, it would solve the equation B = 0.05 × (\$800,000 - B), which gives a bonus of \$38,095.

---

### Taxes Payable {/* #taxes-payable */}

Each category of tax is a current liability until it is remitted.

#### Property Taxes {/* #property-taxes */}

Property taxes are accrued **ratably over the fiscal year** to which they relate. Panda Industries receives a \$24,000 property tax assessment for the calendar year, so it accrues \$2,000 per month:

```journal
Jan 31
Dr. Property tax expense[x] 2,000
    Cr. Property taxes payable[l] 2,000
```

#### Sales Taxes {/* #sales-taxes */}

Sales taxes collected from customers are held **in trust** for the government. They are never revenue to the seller; they are a liability from the moment of collection. Cub Entertainment collects \$5,300 from a customer on a \$5,000 sale with 6% sales tax:

```journal
Dr. Cash[a] 5,300
    Cr. Sales revenue[r] 5,000
    Cr. Sales taxes payable[l] 300
```

#### Income Taxes {/* #income-taxes */}

Current income taxes payable are based on taxable income, which is pretax financial income adjusted for permanent and temporary differences. The [Accounting for Income Taxes](../special-topics-and-transactions/accounting-for-income-taxes.md) chapter covers the computation. If current tax for the year is \$75,000, the entry is:

```journal
Dec 31
Dr. Income tax expense[x] 75,000
    Cr. Income taxes payable[l] 75,000
```

---

### Payroll Taxes and Deductions {/* #payroll-taxes-and-deductions */}

Payroll creates two kinds of liabilities, and the exam expects you to keep them apart. **Employee withholdings** are part of the employee's gross pay; the employer collects them and remits them, acting as an agent. **Employer payroll taxes** are an additional cost to the employer. FICA is the Federal Insurance Contributions Act tax (Social Security and Medicare). FUTA and SUTA are the federal and state unemployment taxes.

| Category | Paid By | Examples |
|---|---|---|
| **Employee withholdings** | Deducted from employee pay | Federal and state income tax, employee FICA, health insurance premiums |
| **Employer taxes** | Additional cost to employer | Employer FICA match, FUTA, SUTA |

Sloth Security has monthly gross payroll of \$200,000. Assume all wages are subject to each tax (no employee has reached a wage-base limit):

| Item | Employee Portion | Employer Portion |
|---|---|---|
| FICA (Social Security 6.2% + Medicare 1.45%) | \$15,300 | \$15,300 |
| Federal income tax withheld | \$30,000 | N/A |
| State income tax withheld | \$8,000 | N/A |
| FUTA (0.6%) | N/A | \$1,200 |
| SUTA (2.0%) | N/A | \$4,000 |

**Record gross payroll and employee withholdings:**

```journal
Dr. Wages expense[x] 200,000
    Cr. FICA taxes payable[l] 15,300
    Cr. Federal income taxes withheld[l] 30,000
    Cr. State income taxes withheld[l] 8,000
    Cr. Cash[a] 146,700
```

**Record employer payroll taxes:**

```journal
Dr. Payroll tax expense[x] 20,500
    Cr. FICA taxes payable[l] 15,300
    Cr. FUTA taxes payable[l] 1,200
    Cr. SUTA taxes payable[l] 4,000
```

Notice that the withholdings create liabilities but no extra expense. They are part of the \$200,000 of wages already expensed. Only the employer's own taxes (its matching share of FICA, plus FUTA and SUTA) create payroll tax expense.

---

### Compensated Absences (Vacation and Sick Pay) {/* #compensated-absences-vacation-and-sick-pay */}

Employees who have earned paid time off have, in effect, been paid partly in future days off. Under Accounting Standards Codification (ASC) 710-10, the employer accrues a liability for **compensated absences** when all four conditions are met:

1. The obligation relates to services **already rendered**.
2. The rights **vest** or **accumulate**.
3. Payment is **probable**.
4. The amount is **reasonably estimable**.

Rights **vest** when the employer must pay for them even if the employee leaves. They **accumulate** when unused days carry forward to later periods. Vacation pay that meets the conditions must be accrued. Sick pay is the exception: sick pay that accumulates but does not vest need not be accrued (accrual is permitted but not required).

Bear Co. grants employees 10 vacation days per year that vest on December 31. At year-end, 50 employees each have 10 days earned but unused, at an average pay rate of \$240 per day:

$$
\text{Accrual} = 50 \text{ employees} \times 10 \text{ days} \times \$240 = \$120{,}000
$$

```journal
Dec 31
Dr. Vacation expense[x] 120,000
    Cr. Vacation liability[l] 120,000
```

<MultipleChoice>

Grizzly Inc. began operations on January 1, Year 2. Each of its 40 employees earns 12 vacation days and 6 sick days a year. Unused vacation days vest. Unused sick days accumulate but do not vest, and Grizzly's policy is not to accrue sick pay that does not vest. During Year 2, employees took 300 vacation days and 150 sick days. Each employee is paid \$250 a day. What amount should Grizzly report as a liability for compensated absences in its December 31, Year 2, balance sheet?

- [o] \$45,000
  > Employees earned 480 vacation days (40 × 12) and took 300, so 180 vested days remain: 180 × \$250.
- \$67,500
  > This also accrues the 90 unused sick days (240 earned less 150 taken). Sick pay that accumulates but does not vest need not be accrued, and Grizzly's policy is not to accrue it.
- \$75,000
  > This values the 300 vacation days employees took. Those days were paid with Year 2 wages; the liability is for days earned but not yet taken.
- \$120,000
  > This accrues all 480 vacation days earned in Year 2 without subtracting the 300 days already taken and paid.

Vacation pay meets all four conditions for accrual: it relates to services already rendered, the rights vest, payment is probable, and the amount can be estimated. The liability covers the 180 unused vacation days, 180 × \$250 = \$45,000. The 90 unused sick days accumulate but do not vest, so accruing them is permitted but not required, and Grizzly has chosen not to.

</MultipleChoice>

---

### Self-Insurance {/* #self-insurance */}

A company that **self-insures** has chosen to bear its own risk instead of buying insurance. Choosing to bear a risk is not an obligation. Before a loss event occurs, no past event has created a present obligation, so the company cannot accrue for future fires, accidents, or storms, however likely they seem.

Once a loss event has occurred, the ordinary [loss contingency](./contingencies-and-commitments.md#loss-contingencies) rules apply. Claims for events that happened before the balance sheet date are accrued when the loss is probable and reasonably estimable. That includes claims **incurred but not reported (IBNR)**, where the event has happened but no claim has been filed yet.

Sloth Security self-insures its employees' medical costs. At December 31, employees have submitted \$40,000 of claims that Sloth has not yet paid. Based on its claims history, Sloth estimates another \$15,000 of claims for medical care employees have already received but not yet submitted. Sloth reports a self-insurance liability of \$55,000:

```journal
Dec 31
Dr. Employee medical claims expense[x] 55,000
    Cr. Self-insurance liability[l] 55,000
```

:::caution[Exam trap]

Self-insurance creates **no** liability for losses that have not happened yet. A company that self-insures its warehouse against fire records nothing for future fires. It records a liability only for loss events that have already occurred, including IBNR claims.

:::

---

### Exit or Disposal Activities (ASC 420) {/* #exit-or-disposal-activities-asc-420 */}

When a company closes a plant or exits a business line, it is tempting to book all the expected costs on the day management approves the plan. ASC 420 does not allow that. A plan is only an intention, so the company recognizes a liability for each cost, at fair value, when the cost is **incurred**:

| Cost Type | Recognition Point |
|---|---|
| **One-time termination benefits** | When the plan is communicated to employees, if they are not required to work beyond the minimum retention period |
| **Contract termination costs** | When the contract is terminated, or at the cease-use date for costs that continue with no economic benefit |
| **Other associated costs** (relocation, consolidation) | When incurred |

The **minimum retention period** cannot exceed the legal notification period, or 60 days if there is no legal requirement. If employees must work beyond it to receive their termination benefits, the cost is measured at the communication date and recognized **ratably** over the future service period.

ASC 420 covers only **one-time** benefits. Severance paid under an ongoing benefit plan or an established practice of paying severance is accounted for under ASC 712 instead: it is accrued when the payment is probable and the amount can be reasonably estimated, even before specific employees are notified.

Grizzly Inc. announces a plant closure on November 15 and communicates a one-time termination package of \$500,000 to affected employees. They will be terminated on December 31, which is within the minimum retention period, so the full cost is recognized when the plan is communicated:

```journal
Nov 15
Dr. Restructuring expense[x] 500,000
    Cr. Restructuring liability[l] 500,000
```

Change one fact: suppose the employees must keep working until March 15 of the next year, four months after the announcement and beyond the 60-day minimum retention period, to receive the package. Grizzly then recognizes the \$500,000 ratably over those four months, \$125,000 a month, so its December 31 liability is \$187,500 for the month and a half of service already rendered.

Grizzly Inc. also has a non-cancelable maintenance contract for the plant with 24 months remaining at \$10,000 per month. After the plant closes on December 31 (the cease-use date), the contract provides no economic benefit. At that date Grizzly recognizes a liability at fair value (generally the present value of the remaining payments), reduced by any amounts it expects to recover:

$$
\text{Liability} = \text{Fair value of the remaining payments} - \text{Expected recoveries}
$$

Leases are handled differently. Under ASC 842, a lessee already reports a liability for an operating lease. When it stops using leased property, it tests the right-of-use asset for impairment instead of recording a separate ASC 420 liability.

---

### Asset Retirement Obligations (ASC 410-20) {/* #asset-retirement-obligations-asc-410-20 */}

An **asset retirement obligation (ARO)** is a legal obligation to dismantle, remove, or remediate a long-lived asset when it is retired. An offshore platform that must be removed and a landfill that must be capped are typical examples. The obligation is recognized at **fair value** when it is incurred, usually when the asset is placed in service. The same amount is added to the carrying amount of the related asset as the **asset retirement cost (ARC)**, so the cost of retirement is spread over the asset's life through depreciation.

Fair value is measured as the **present value** of the estimated future retirement cost, discounted at the entity's credit-adjusted risk-free rate:

$$
\text{ARO (initial)} = \frac{\text{Estimated Future Cost}}{(1 + r)^n}
$$

Panda Industries installs an offshore oil platform on January 1, Year 1. The estimated removal cost in 20 years is \$5,000,000, and the credit-adjusted risk-free rate is 6%:

$$
\text{ARO} = \frac{\$5{,}000{,}000}{(1.06)^{20}} = \$1{,}559{,}024
$$

```journal
Jan 1, Year 1
Dr. Oil platform (ARC)[a] 1,559,024
    Cr. Asset retirement obligation[l] 1,559,024
```

After initial recognition, two things happen each period. The liability grows through **accretion expense** (interest on the obligation), and the asset retirement cost is **depreciated** over the asset's useful life.

**Year 1 accretion expense:**

$$
\text{Accretion} = \$1{,}559{,}024 \times 6\% = \$93{,}541
$$

```journal
Dec 31, Year 1
Dr. Accretion expense[x] 93,541
    Cr. Asset retirement obligation[l] 93,541
```

**Year 1 depreciation of the ARC** (straight-line over 20 years):

$$
\text{Depreciation} = \frac{\$1{,}559{,}024}{20} = \$77{,}951
$$

```journal
Dec 31, Year 1
Dr. Depreciation expense[x] 77,951
    Cr. Accumulated depreciation (oil platform)[ca] 77,951
```

By the end of the asset's life, accretion has grown the liability to the full \$5,000,000 estimated removal cost, and the ARC is fully depreciated. When the platform is removed, any difference between the liability and the actual settlement cost is a **gain or loss on settlement**.

Two more rules are worth remembering. Accretion is classified as an **operating expense**, not interest expense, so it is never capitalized as interest. And when the estimate of the future cost changes, the liability and the asset retirement cost are adjusted together: an increase is discounted at the **current** credit-adjusted risk-free rate, and a decrease at the **original** rate used when the obligation was first recognized.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp. placed in service a facility that cost \$4,000,000. Kodiak is legally required to dismantle the facility at the end of its 10-year useful life and estimates that dismantling will then cost \$800,000. Kodiak's credit-adjusted risk-free rate is 8%, and the present value of \$1 at 8% for 10 periods is 0.463193. Kodiak uses straight-line depreciation with no salvage value. What total amount should Kodiak report for Year 1 as accretion expense and depreciation of the asset retirement cost?

- \$29,644
  > This is accretion alone (\$370,554 × 8%). The asset retirement cost added to the facility is also depreciated, \$37,055 a year.
- \$37,055
  > This is depreciation of the asset retirement cost alone (\$370,554 ÷ 10). The liability also grows each year through accretion expense.
- [o] \$66,699
  > The obligation and the asset retirement cost start at \$370,554 (\$800,000 × 0.463193). Year 1 accretion is \$29,644 (8% of the liability), and depreciation of the cost is \$37,055 (\$370,554 ÷ 10).
- \$80,000
  > This spreads the undiscounted \$800,000 evenly over 10 years. The obligation is recognized at present value, and the cost reaches expense through depreciation of the asset retirement cost and accretion of the liability.

Kodiak records the obligation at its present value and adds the same amount to the facility:

```journal
Jan 1, Year 1
Dr. Facility (asset retirement cost)[a]   370,554
    Cr. Asset retirement obligation[l]        370,554
```

In Year 1, accretion is \$370,554 × 8% = \$29,644 and depreciation of the asset retirement cost is \$370,554 ÷ 10 = \$37,055, a total of \$66,699. The \$400,000 of depreciation on the facility's own \$4,000,000 cost is separate. Over the 10 years, accretion (\$429,446) and depreciation of the asset retirement cost (\$370,554) add up to the \$800,000 dismantling cost.

</MultipleChoice>

---

## Contingencies and Commitments {/* #contingencies-and-commitments */}

Some obligations are uncertain. A lawsuit may or may not be lost, a guaranteed loan may or may not go unpaid, and products already sold will need some repairs under warranty. These **contingencies** are accrued only when a loss is probable and can be reasonably estimated, and otherwise are disclosed or ignored depending on how likely the loss is, while **commitments** such as noncancelable purchase contracts are generally disclosed but not recorded. The rules, warranties and premium offers, and a review exercise based on year-end supporting documents are in [Contingencies and Commitments](./contingencies-and-commitments.md).
