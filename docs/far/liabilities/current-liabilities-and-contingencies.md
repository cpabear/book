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

<MultipleChoice>

Which of the following should Polar Co. report as a liability in its December 31, Year 1, balance sheet?

- A plan, approved by the board in December, to close a plant in Year 2
  > A plan is only an intention. Until Polar incurs the costs, for example by communicating benefits to employees or terminating contracts, no past event has created an obligation.
- Overhaul costs Polar expects to incur on its delivery trucks in Year 2
  > Polar could avoid the overhauls by selling or idling the trucks, so nothing obligates it at year-end. The costs are recognized when the work is done.
- A manager's Year 2 salary under a two-year employment contract signed in Year 1
  > The salary is owed only as the manager works. At year-end Polar has received no services for Year 2, so the contract creates no liability yet.
- [o] Cash received in December for scooters to be delivered in January
  > Polar has been paid and must now deliver the scooters or refund the cash. That present obligation, created by the December sale, is a liability: unearned revenue.

A liability is a present obligation to transfer an economic benefit, created by a past event, that the entity has little or no discretion to avoid. Collecting cash in advance creates such an obligation, because Polar owes the customer scooters. A plan, expected future costs, and a contract under which neither party has yet performed involve no past event that obligates Polar at year-end.

</MultipleChoice>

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

<MultipleChoice>

During Year 1, Bear Co. bought merchandise with a total invoice price of \$300,000 on terms 2/10, n/30. It paid invoices totaling \$200,000 within the discount period and the other \$100,000 after the discount period had ended. Bear uses the net method. What amounts should Bear record as the cost of the merchandise and as purchase discounts lost, respectively?

- [o] \$294,000; \$2,000
  > The net method records all purchases at 98% of invoice price. The \$2,000 discount missed on the \$100,000 of late payments is a separate financing expense.
- \$294,000; \$4,000
  > This computes discounts lost on the \$200,000 of invoices paid on time. Those discounts were taken; only the \$100,000 paid late lost its discount.
- \$296,000; \$0
  > This is the gross method's result: invoice price less the \$4,000 of discounts taken. Under the net method, the missed discount is not part of inventory cost.
- \$300,000; \$0
  > This ignores the discount terms and records the merchandise at invoice price. Under the net method, the purchase is recorded at its cash price.

Under the net method, purchases and payables are recorded net of the discount, \$300,000 × 98% = \$294,000, whatever Bear later pays. Paying \$100,000 of invoices late costs an extra \$2,000, which is debited to purchase discounts lost, a financing cost, rather than to inventory. The net method shows the missed discounts as what they are, a cost of paying late; the gross method buries them in the cost of the goods.

</MultipleChoice>

<MultipleChoice>

Bear Co. pays many of its suppliers through a supplier finance program. A bank pays each invoice Bear confirms early, at a discount the supplier bears, and Bear pays the bank the full invoice amount on the original due date, 60 days after purchase. Confirmed invoices of \$400,000 are unpaid at December 31, Year 1. Which of the following does ASC 405-50 require of Bear for this program?

- [o] Disclosing the program's key terms and the \$400,000 outstanding at year-end
  > ASC 405-50 is a disclosure standard. The buyer discloses the program's key terms, the amount outstanding and where it is presented, and an annual rollforward of that amount.
- Reclassifying the \$400,000 from accounts payable to short-term bank borrowings
  > ASC 405-50 does not change how the buyer presents the obligation. It adds disclosures, including the balance sheet line where the amount appears.
- Recording the \$400,000 at the discounted amount the bank paid the suppliers
  > The discount is a cost the suppliers bear in exchange for early payment. Bear's obligation is the full invoice amount it will pay the bank.
- Removing the \$400,000 from accounts payable, since the bank has already paid the suppliers
  > Bear still owes the full \$400,000, now to the bank, on the original due dates. The bank's payment does not settle Bear's obligation.

A supplier finance program, sometimes called reverse factoring, changes whom Bear pays but not how much or when. ASC 405-50 leaves the recognition and presentation of the obligation alone. It requires disclosure of the program's key terms, the \$400,000 outstanding at year-end and the balance sheet line where it appears, and a rollforward of the amount during the year.

</MultipleChoice>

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

Agreement between the two records does not prove that payables are complete, because an invoice that has not arrived is in neither one. At year-end, look for **unrecorded liabilities**: goods received before year-end (shown on receiving reports) with no recorded invoice, and services received but not yet billed. Both are accrued. Accrued liability accounts are checked the same way, against supporting schedules such as a list of unused vacation by employee. Two more year-end items work in opposite directions. A check written and recorded before year-end but held and not mailed until after it has not paid anyone, so it is added back to both cash and accounts payable. A purchase order for goods not yet shipped or received is only a commitment, so it is not a liability.

[Exercise 5 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-5-grizzly-inc-payables-and-accrued-liabilities) works a vendor statement reconciliation and a subledger-to-ledger reconciliation for Grizzly Inc., including an unrecorded liability found in the search and a goods-received-not-invoiced accrual.

<MultipleChoice>

At December 31, Year 1, Grizzly Inc.'s accounts payable control account shows \$530,000, and its accounts payable subledger totals \$545,000. The controller finds the following:

| Item | Amount |
|---|---:|
| Vendor invoice posted to the subledger but not to the control account | \$15,000 |
| Goods received on December 29, Year 1, whose invoice had not arrived; recorded in neither record | 22,000 |
| Checks to vendors written and recorded on December 30, Year 1, but held and mailed on January 8, Year 2 | 9,000 |
| Purchase order issued December 20, Year 1, for goods to be shipped in January, Year 2 | 18,000 |

What amount should Grizzly report as accounts payable in its December 31, Year 1, balance sheet?

- \$545,000
  > This takes the subledger as correct. The subledger has the \$15,000 invoice, but it still lacks the unbilled goods and the held checks.
- \$554,000
  > This leaves out the \$22,000 of goods received before year-end. Grizzly owes for goods it has received, whether or not the invoice has arrived.
- \$567,000
  > This leaves the held checks as payments. Checks not mailed until January paid no one in Year 1, so the \$9,000 is added back to payables (and to cash).
- [o] \$576,000
  > The control account of \$530,000, plus the \$15,000 invoice it missed, the \$22,000 of unbilled goods received, and the \$9,000 of held checks.

Starting from either record gives the same answer once each is corrected: \$530,000 + \$15,000 + \$22,000 + \$9,000 = \$576,000, or \$545,000 + \$22,000 + \$9,000 = \$576,000. The purchase order is a commitment for goods not yet received, so it is not a liability.

</MultipleChoice>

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

Some notes state no interest at all. The lender instead advances less than the face amount, and the difference, the **discount**, is the interest. The borrower records the note at its face amount with a contra-liability, discount on notes payable, and amortizes the discount to interest expense over the term, so the carrying amount grows to the face amount by maturity. On July 1, Kodiak Partners signs a \$60,000, one-year note that states no interest. The bank discounts it at 10% and advances \$54,000:

```journal
July 1
Dr. Cash[a] 54,000
Dr. Discount on notes payable[cl] 6,000
    Cr. Notes payable[l] 60,000
```

At December 31, half the term has passed, so Kodiak amortizes half the discount. (Straight-line amortization is acceptable when, as for a short note like this, the result is close to the interest method.)

```journal
Dec 31
Dr. Interest expense[x] 3,000
    Cr. Discount on notes payable[cl] 3,000
```

Kodiak reports the note at \$57,000: the \$60,000 face amount less the \$3,000 of unamortized discount. The loan costs more than 10%, because Kodiak pays \$6,000 for the use of only \$54,000, an effective rate of about 11.1%.

<MultipleChoice>

On October 1, Year 1, Grizzly Inc. borrowed from its bank by signing a \$100,000, six-month note that states no interest. The bank discounted the note at 12% and gave Grizzly \$94,000. Grizzly amortizes the discount on a straight-line basis. What amount should Grizzly report as the carrying amount of the note in its December 31, Year 1, balance sheet?

- \$94,000
  > This is the cash Grizzly received, with no amortization. Three months of the \$6,000 discount, \$3,000, became interest expense by December 31.
- [o] \$97,000
  > The \$94,000 received plus \$3,000 of amortized discount (\$6,000 × 3/6), or the \$100,000 face amount less the \$3,000 of discount still unamortized.
- \$100,000
  > This is the face amount, ignoring the discount. Half of the \$6,000 discount is still unamortized and is deducted from the note.
- \$103,000
  > This treats the note as if it bore 12% interest on its face amount, adding three months of interest to \$100,000. The interest here is the discount, already inside the face amount.

The note is recorded at \$100,000 with a \$6,000 discount, so its carrying amount starts at \$94,000. By December 31, three of the six months have passed, and Grizzly has amortized \$3,000 of the discount to interest expense. The carrying amount is \$100,000 - \$3,000 = \$97,000, and it will reach \$100,000 at maturity on April 1, Year 2, when Grizzly repays the face amount.

</MultipleChoice>

<MultipleChoice>

On September 1, Year 1, Kodiak Corp. signed a \$120,000, nine-month note payable to its bank at 10% interest. Principal and all interest are due at maturity on June 1, Year 2. Kodiak's fiscal year ends December 31. What amounts should Kodiak report as interest payable at December 31, Year 1, and as interest expense for Year 2, respectively?

- \$0; \$9,000
  > This waits to record interest until it is paid. Interest accrues with time, so the four months that passed in Year 1 are an expense and a liability of Year 1.
- \$3,000; \$6,000
  > This counts three months of interest in Year 1, as if the note had been signed October 1. September through December is four months.
- [o] \$4,000; \$5,000
  > Four months of interest (September through December) accrue in Year 1, and the other five months (January through May) are Year 2 expense.
- \$4,000; \$9,000
  > This accrues the Year 1 interest but then expenses all nine months when the note is paid. The \$4,000 accrued in Year 1 is debited to interest payable at maturity, not to expense again.

Total interest on the note is \$120,000 × 10% × 9/12 = \$9,000. At December 31, Year 1, Kodiak accrues four months, \$120,000 × 10% × 4/12 = \$4,000, as interest expense and interest payable. At maturity, Kodiak pays \$129,000, and only the five months of Year 2 are new expense:

```journal
Jun 1, Year 2
Dr. Notes payable[l] 120,000
Dr. Interest payable[l] 4,000
Dr. Interest expense[x] 5,000
    Cr. Cash[a] 129,000
```

</MultipleChoice>

---

### Current Portion of Long-Term Debt {/* #current-portion-of-long-term-debt */}

The part of a long-term obligation that is due within the next 12 months is classified as a **current liability**. Grizzly Inc. has a \$300,000 term loan requiring annual principal payments of \$60,000. At year-end, it reports:

| Line Item | Amount |
|---|--:|
| Current portion of long-term debt | \$60,000 |
| Long-term debt (net of current portion) | \$240,000 |

<MultipleChoice>

At December 31, Year 1, Bear Co.'s long-term debt consisted of the following:

| Debt | Amount |
|---|---:|
| Term loan, repayable in five annual installments of \$100,000 each June 30, beginning June 30, Year 2 | \$500,000 |
| Note payable, due in full on April 1, Year 3 | 250,000 |

Interest on the term loan, at 8%, is paid with each installment, and \$20,000 of interest has accrued since the loan was made on July 1, Year 1. What amount should Bear report as the current portion of long-term debt in its December 31, Year 1, balance sheet?

- [o] \$100,000
  > Only the installment due June 30, Year 2, falls within 12 months of the balance sheet date. The other \$400,000 of the term loan and the note are noncurrent.
- \$120,000
  > This adds the \$20,000 of accrued interest. Accrued interest is a current liability too, but it is reported as interest payable, not as part of the debt's principal.
- \$350,000
  > This adds the \$250,000 note. The note is due April 1, Year 3, 15 months after the balance sheet date, so it stays noncurrent until the Year 2 balance sheet.
- \$500,000
  > This reports the whole term loan as current because its first installment is due within the year. Only the installment due within 12 months is current.

The current portion of long-term debt is the principal due within one year (or the operating cycle, if longer) of the balance sheet date: the \$100,000 installment due June 30, Year 2. Bear reports \$650,000 as long-term debt, net of current portion: the remaining \$400,000 of the term loan and the \$250,000 note. The \$20,000 of accrued interest is a separate current liability, interest payable.

</MultipleChoice>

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

Some plans also deduct income taxes. Because the bonus is deductible, the tax depends on the bonus, so two equations are solved together: B = rate × (Income - B - T) and T = tax rate × (Income - B). Substituting the second into the first leaves one equation in B.

<MultipleChoice>

Polar Co. pays its president a bonus equal to 10% of net income after deducting both the bonus and income taxes. Polar's income before the bonus and income taxes is \$473,000. The bonus is deductible for income tax purposes, and the income tax rate is 25%. What amount should Polar accrue as the president's bonus for the year?

- \$32,250
  > This computes tax on the full \$473,000, as if the bonus were not deductible. Because it is deductible, tax is 25% of income after the bonus.
- [o] \$33,000
  > Solving B = 10% × 75% × (\$473,000 - B) gives B = \$33,000. Check: tax is 25% of \$440,000, or \$110,000, and 10% of the \$330,000 left is \$33,000.
- \$43,000
  > This deducts the bonus but not income taxes, solving B = 10% × (\$473,000 - B). The formula deducts taxes too.
- \$47,300
  > This takes 10% of income before both the bonus and taxes. The formula bases the bonus on income after deducting both.

With T = 25% × (\$473,000 - B), net income after the bonus and taxes is 75% × (\$473,000 - B). The bonus is 10% of that: B = 0.075 × (\$473,000 - B), so 1.075B = \$35,475 and B = \$33,000. Always check the answer against the formula: income after the bonus is \$440,000, tax is \$110,000, net income is \$330,000, and 10% of it is \$33,000.

</MultipleChoice>

<MultipleChoice>

Polar Co.'s fiscal year ends on Wednesday, September 30, Year 2. Polar pays its employees every other Friday for the ten working days ending that day. The payroll paid on Friday, September 25, Year 2, was \$146,000. The next payroll, \$150,000, covers Monday, September 28, through Friday, October 9, and is paid on October 9. What amount should Polar report as accrued wages in its September 30, Year 2, balance sheet?

- \$0
  > This waits for payday. Employees worked three days of the pay period before year-end, and those wages are an expense and a liability of the fiscal year just ended.
- [o] \$45,000
  > Three of the ten working days in the pay period, September 28 through 30, fall in the fiscal year just ended: \$150,000 × 3/10.
- \$105,000
  > This accrues the seven working days in October. Those days fall in the new fiscal year; the accrual covers the days worked before year-end.
- \$150,000
  > This accrues the whole payroll. Only the part of the pay period that falls before year-end is a liability at September 30.

Accrued wages are the wages employees have earned but not yet been paid. The September 25 payroll paid everyone through that date, so at September 30 Polar owes for Monday through Wednesday of the new pay period: \$150,000 × 3/10 = \$45,000. The other \$105,000 is wages expense of the new fiscal year, recorded when the payroll is paid on October 9.

</MultipleChoice>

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

The fiscal year that counts is the **taxing authority's**: the tax is expensed month by month over the period for which it is levied, whenever the bill is paid. A payment made before those months pass is a prepaid asset, and months that pass before payment are accrued. When a company's own fiscal year differs from the tax year, its expense for the year combines parts of two tax bills.

<MultipleChoice>

Panda Industries' fiscal year ends June 30. Grizzly County levies property taxes for each calendar year and bills them in a single installment due March 1 of that year. Panda's property taxes were \$30,000 for calendar Year 1 and \$36,000 for calendar Year 2, and Panda paid each bill on its due date. What amount should Panda report as property tax expense for its fiscal year ended June 30, Year 2?

- \$18,000
  > This counts only January through June, Year 2. Panda's fiscal year also includes July through December, Year 1, which carry half of the Year 1 taxes.
- \$30,000
  > This is the Year 1 tax bill. Property taxes are expensed over the months the levy covers, and Panda's fiscal year covers six months of each calendar year.
- [o] \$33,000
  > Half of the Year 1 taxes for July through December (\$15,000) plus half of the Year 2 taxes for January through June (\$18,000).
- \$36,000
  > This is the cash paid during the fiscal year, on March 1, Year 2. Half of that payment covers July through December, Year 2, so \$18,000 is prepaid at June 30.

Property taxes are recognized ratably over the taxing authority's fiscal year, here the calendar year. Panda's fiscal year runs from July 1, Year 1, to June 30, Year 2, so it bears 6/12 of the Year 1 taxes (\$15,000) and 6/12 of the Year 2 taxes (\$18,000), \$33,000 in all. At June 30, Year 2, Panda reports prepaid property taxes of \$18,000 for the rest of calendar Year 2.

</MultipleChoice>

#### Sales Taxes {/* #sales-taxes */}

Sales taxes collected from customers are held **in trust** for the government. They are never revenue to the seller; they are a liability from the moment of collection. Cub Entertainment collects \$5,300 from a customer on a \$5,000 sale with 6% sales tax:

```journal
Dr. Cash[a] 5,300
    Cr. Sales revenue[r] 5,000
    Cr. Sales taxes payable[l] 300
```

<MultipleChoice>

Cub Entertainment collects a 6% state sales tax on its ticket sales and remits it to the state on the 15th of the following month. On December 15, Year 1, it remitted the \$9,000 of tax collected in November. Cub's cash receipts from ticket sales in December, Year 1, totaled \$212,000, including the sales tax. What amount should Cub report as sales taxes payable in its December 31, Year 1, balance sheet?

- \$0
  > This treats the tax as part of Cub's revenue. Cub collects the tax for the state, so it is a liability from the moment it is collected until Cub remits it.
- [o] \$12,000
  > The \$212,000 of receipts is 106% of sales, so sales are \$200,000 and the tax collected in December is \$12,000, all still owed to the state.
- \$12,720
  > This takes 6% of the total receipts. The receipts already include the tax, so the tax is 6/106 of them, not 6%.
- \$21,000
  > This adds November's \$9,000. Cub remitted that tax on December 15, so it is no longer owed.

When receipts include sales tax, divide by one plus the rate to find sales: \$212,000 ÷ 1.06 = \$200,000. The tax collected is \$212,000 - \$200,000 = \$12,000, which Cub owes until it remits it on January 15, Year 2. If Cub had credited all \$212,000 to sales revenue, it would correct the records by debiting sales revenue and crediting sales taxes payable for \$12,000.

</MultipleChoice>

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

Most payroll taxes stop for the year once an employee's wages pass a **wage base**. FUTA applies only to the first \$7,000 of each employee's annual wages, and each state sets its own SUTA base, so by late in the year most employers owe little or no unemployment tax. Social Security has a much higher base that is adjusted each year, and Medicare has none.

<MultipleChoice>

Kodiak Corp.'s gross payroll for December, Year 1, was \$200,000. Kodiak withheld \$28,000 of federal income tax and employee FICA at 7.65%, and it owes matching employer FICA at 7.65%. Every employee had already earned more than the FUTA and SUTA wage bases for Year 1, but no employee had reached the Social Security wage base. The FUTA rate is 0.6%, and the SUTA rate is 2.0%. Kodiak paid the net wages on December 31 and will remit all taxes and withholdings in January, Year 2. What total amount should Kodiak report as payroll-related liabilities for December in its December 31, Year 1, balance sheet?

- \$30,600
  > This counts only the employee and employer FICA. The \$28,000 of income tax withheld is also owed to the government until Kodiak remits it.
- \$43,300
  > This leaves out the employee FICA withheld. Kodiak collected \$15,300 from employees and owes it to the government along with its own matching \$15,300.
- [o] \$58,600
  > Federal income tax withheld (\$28,000), employee FICA withheld (\$15,300), and employer FICA (\$15,300).
- \$63,800
  > This adds FUTA and SUTA at 2.6% of the payroll. Every employee had passed those wage bases, so no unemployment tax is owed on December wages.

Withholdings are liabilities even though they are not Kodiak's expense: Kodiak holds them for the government. The employer's own taxes are both an expense and a liability. With no unemployment tax owed, the liabilities are \$28,000 + \$15,300 + \$15,300 = \$58,600, of which only the employer's \$15,300 of FICA is payroll tax expense.

</MultipleChoice>

<MultipleChoice>

Sloth Security's gross payroll for January, Year 2, was \$300,000. Sloth withheld \$45,000 of federal income tax and the employees' share of FICA: Social Security tax at 6.2% and Medicare tax at 1.45%. Sloth matches both FICA taxes, and it owes federal unemployment tax (FUTA) at 0.6% and state unemployment tax (SUTA) at 2.0%. No employee has reached any wage base. What amount should Sloth report as payroll tax expense for January, Year 2?

- \$7,800
  > This counts only the unemployment taxes, as if FICA were only withheld from employees. Sloth's matching FICA, \$22,950, is its own tax and part of payroll tax expense.
- \$22,950
  > This counts only the employer's FICA. FUTA and SUTA are paid by the employer alone, so they are payroll tax expense as well.
- \$26,400
  > This leaves out the employer's Medicare tax. The employer matches the employees' Medicare tax as well as their Social Security tax, so its FICA is 7.65% of wages.
- [o] \$30,750
  > The employer's FICA (\$300,000 × 7.65% = \$22,950), FUTA (\$1,800), and SUTA (\$6,000).

Payroll tax expense is the employer's own taxes: matching FICA of \$22,950, FUTA of \$1,800, and SUTA of \$6,000, a total of \$30,750. The \$45,000 of income tax and \$22,950 of employee FICA withheld are part of the \$300,000 of wages expense. Sloth owes them to the government until it remits them, but they add no expense.

</MultipleChoice>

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

<MultipleChoice>

Which of the following must Kodiak Corp. accrue as a liability for compensated absences at December 31, Year 1? Payment of any amount owed is probable and can be reasonably estimated.

- [o] Sick days earned this year that are paid in cash when an employee leaves
  > These sick days vest: Kodiak must pay for them even if the employee leaves. Vested rights for services already rendered meet all four conditions, so they must be accrued.
- Sick days earned this year that carry forward but are lost when an employee leaves
  > These sick days accumulate but do not vest. ASC 710 permits accruing such sick pay but does not require it.
- Vacation days employees will earn for their services in Year 2
  > The first condition is that the obligation relates to services already rendered. Days earned by work in Year 2 relate to future services, so nothing is owed at December 31, Year 1.
- Unused vacation days that lapse on December 31 if employees have not taken them
  > Days that lapse at year-end neither vest nor accumulate. Once they lapse, Kodiak owes nothing for them.

ASC 710 requires accrual of compensated absences when the obligation relates to services already rendered, the rights vest or accumulate, payment is probable, and the amount is reasonably estimable. Sick pay has one exception: sick pay that accumulates but does not vest need not be accrued. Sick pay that vests, like the days Kodiak pays in cash when employees leave, falls outside the exception and must be accrued.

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

<MultipleChoice>

Sloth Security self-insures its workers' compensation. At December 31, Year 1, employees have filed \$60,000 of claims for Year 1 injuries that Sloth has not yet paid. Based on its experience, Sloth estimates that another \$25,000 of claims will be filed for injuries that occurred in Year 1, and that injuries in Year 2 will cost about \$90,000. Commercial insurance for Year 1 would have cost \$70,000. What amount should Sloth report as a self-insurance liability in its December 31, Year 1, balance sheet?

- \$60,000
  > This includes only the claims already filed. Claims for Year 1 injuries that have not yet been reported (IBNR) are also accrued when they are probable and can be estimated.
- \$70,000
  > This accrues the premium Sloth chose not to pay. A self-insurer's liability is based on its own loss events, not on the cost of insurance it did not buy.
- [o] \$85,000
  > The \$60,000 of filed claims plus the \$25,000 estimate of claims incurred but not reported, all for injuries that occurred before year-end.
- \$175,000
  > This adds the \$90,000 expected for Year 2 injuries. Those injuries have not happened, so no past event has created an obligation.

A self-insurer accrues claims for loss events that occurred before the balance sheet date, whether reported or not, when the loss is probable and reasonably estimable: \$60,000 + \$25,000 = \$85,000. Expected future losses are not liabilities, however predictable, and the cost of insurance Sloth did not buy is irrelevant.

</MultipleChoice>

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

<MultipleChoice>

On November 1, Year 1, Bear Co. communicated to employees a plan to close a plant on April 30, Year 2. Employees who stay until the plant closes will receive one-time termination benefits totaling \$600,000; the minimum retention period is 60 days. On December 20, Year 1, Bear gave written notice terminating a supply contract for the plant, agreeing to pay a \$40,000 cancellation penalty on January 15, Year 2. Bear expects to spend \$50,000 in May, Year 2, to relocate the plant's equipment. The effect of discounting is immaterial. What amount should Bear report as a liability for these exit costs at December 31, Year 1?

- \$200,000
  > This leaves out the cancellation penalty. A contract termination cost is recognized when the entity terminates the contract under its terms, which Bear did in December.
- [o] \$240,000
  > Two of the six months of required service have passed, so \$200,000 of the termination benefits is accrued, plus the \$40,000 penalty for the contract Bear has terminated.
- \$290,000
  > This adds the \$50,000 of relocation costs. Other exit costs are recognized when incurred, and the relocation will not happen until May, Year 2.
- \$640,000
  > This accrues all \$600,000 of termination benefits when the plan is communicated. Employees must work beyond the 60-day minimum retention period, so the cost is spread over their service.

Because employees must stay six months, longer than the minimum retention period, Bear measures the termination benefits at the communication date and recognizes them ratably from November 1 to April 30: \$600,000 × 2/6 = \$200,000 by December 31. The contract was terminated in December, so the \$40,000 penalty is a liability now, while relocation costs wait until they are incurred. The total is \$240,000.

</MultipleChoice>

<MultipleChoice>

For many years, Grizzly Inc. has paid employees who lose their jobs in a plant closing two weeks' pay for each year of service, an established practice its employees know of. On November 1, Year 1, management decided to close a plant on March 31, Year 2. Under the practice, severance for the plant's employees will total \$180,000; payment is probable and the amount can be reasonably estimated, but the employees have not yet been told. Grizzly also plans a one-time bonus of \$90,000 for employees who stay until the plant closes, which it will communicate to them in January, Year 2. What amount should Grizzly report as a liability for termination benefits at December 31, Year 1?

- \$0
  > This waits until employees are notified. That rule applies to one-time benefits under ASC 420; severance under an established practice is accrued when it is probable and reasonably estimable.
- \$72,000
  > This spreads the severance over the five months to the closing date, as ASC 420 does for one-time benefits that require service beyond the minimum retention period. Severance under an established practice is accrued in full once it is probable and estimable.
- \$90,000
  > This accrues the one-time bonus instead of the severance, applying each rule to the wrong benefit. The bonus is not a liability until it is communicated, while the severance is accrued now.
- [o] \$180,000
  > Severance paid under an established practice falls under ASC 712, so it is accrued when payment is probable and the amount is reasonably estimable, as both are at year-end.

Termination benefits follow one of two standards. Benefits under an ongoing plan or an established practice fall under ASC 712 and are accrued when payment is probable and the amount is reasonably estimable, even before specific employees are notified: \$180,000 here. One-time benefits fall under ASC 420 and are recognized only once they are communicated to employees, so Grizzly begins recognizing the \$90,000 bonus in Year 2, once it communicates it.

</MultipleChoice>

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

<MultipleChoice>

On January 1, Year 1, Panda Industries recognized an asset retirement obligation for a storage facility with a 10-year life, discounting the estimated removal cost at its credit-adjusted risk-free rate of 6%. At the beginning of Year 5, new technology leads Panda to lower its estimate of the removal cost, due at the end of Year 10, by \$200,000. Panda's credit-adjusted risk-free rate is now 8%.

| Present value of \$1 for 6 periods | Factor |
|---|---:|
| At 6% | 0.704961 |
| At 8% | 0.630170 |

By what amount should Panda reduce its asset retirement obligation at the beginning of Year 5?

- \$0
  > This leaves the obligation unchanged until the facility is removed. A revised estimate of the cash flows adjusts the liability, and the asset retirement cost, when the estimate changes.
- \$126,034
  > This discounts the decrease at the current 8% rate. The current rate is used for increases, which add a new layer to the obligation; a decrease is discounted at the original rate.
- [o] \$140,992
  > A decrease in the estimated cash flows is discounted at the rate used when the obligation was first recognized: \$200,000 × 0.704961.
- \$200,000
  > This reduces the obligation by the undiscounted change. The obligation is carried at present value, so the change in it is a present value too.

Six years remain, Years 5 through 10, so the decrease is discounted for 6 periods at the original 6% rate: \$200,000 × 0.704961 = \$140,992. The liability and the asset retirement cost decrease together:

```journal
Jan 1, Year 5
Dr. Asset retirement obligation[l] 140,992
    Cr. Storage facility (asset retirement cost)[a] 140,992
```

From Year 5 on, accretion is computed on the reduced liability, and depreciation on the reduced asset retirement cost.

</MultipleChoice>

---

## Contingencies and Commitments {/* #contingencies-and-commitments */}

Some obligations are uncertain. A lawsuit may or may not be lost, a guaranteed loan may or may not go unpaid, and products already sold will need some repairs under warranty. These **contingencies** are accrued only when a loss is probable and can be reasonably estimated, and otherwise are disclosed or ignored depending on how likely the loss is, while **commitments** such as noncancelable purchase contracts are generally disclosed but not recorded. The rules, warranties and premium offers, and a review exercise based on year-end supporting documents are in [Contingencies and Commitments](./contingencies-and-commitments.md).
