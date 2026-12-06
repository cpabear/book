---
uid: aud-auditing-payables-and-expenses
---

# Auditing Payables and Expenses

The expenditure cycle covers everything from a purchase request to the payment that settles it. For receivables, the auditor worries that management has recorded too much. For payables, the worry runs the other way: a company that wants to look healthier simply leaves bills unrecorded, which understates both liabilities and expenses. That is why the audit of payables centers on **completeness**. This chapter covers the controls in the cycle, the search for unrecorded liabilities, confirmations of payables, and the testing of expenses.

---

## Controls in the Expenditure Cycle {/* #controls-in-the-expenditure-cycle */}

The basic control design separates the people who authorize purchases, receive the goods, record the liability, and pay the bill.

| Function | Responsibility |
|---|---|
| **Requisitioning department** | Requests goods or services, with approval |
| **Purchasing** | Selects the vendor and issues a prenumbered **purchase order** |
| **Receiving** | Counts and inspects goods on arrival and prepares a **receiving report** |
| **Accounts payable** | Matches documents, records the liability, and prepares the payment voucher |
| **Treasurer** | Reviews the approved voucher package, signs or releases the payment, and cancels the supporting documents so they cannot be paid twice |

The central control is the **three-way match**. Before an invoice is approved for payment, accounts payable compares the **purchase order** (what was authorized, at what price), the **receiving report** (what actually arrived), and the **vendor invoice** (what the vendor is billing). All three must agree on items, quantities, and prices, and any difference is resolved before payment.

**Example.** Bear Co. orders 500 units at \$10 each. The receiving report shows 480 units, but the vendor bills for 500. The accounts payable clerk catches the 20-unit difference, contacts the vendor, and approves payment of \$4,800 for the units actually received.

<MultipleChoice>

Bear Co.'s auditor is evaluating controls in the expenditure cycle. Several of Bear's vendors send a second copy of an invoice when payment is slow, and the auditor is concerned that Bear could pay the same invoice twice. Which control would most likely prevent a duplicate payment?

- Accounting for the sequence of prenumbered purchase orders
  > Accounting for prenumbered purchase orders shows that every order issued was recorded. It says nothing about whether an invoice has already been paid.
- Matching each invoice to a purchase order and a receiving report
  > The three-way match confirms that the goods were ordered and received at the billed price. A second copy of an invoice that was already paid would match the same purchase order and receiving report again.
- Approving all additions to the vendor master file
  > Approving new vendors guards against payments to fictitious vendors. A duplicate invoice comes from a real vendor that is already approved.
- [o] Canceling the supporting documents when the payment is signed
  > Once the treasurer marks the invoice, purchase order, and receiving report as paid, the same documents cannot support a second payment, so a second copy of the invoice has nothing valid to match.

The risk here is a second payment of a valid invoice. The control that addresses it is the treasurer's cancellation of the voucher package (stamping or perforating the invoice and its supporting documents "paid") when the payment is signed or released, so the documents cannot be presented again. The three-way match is the central control over paying only for goods that were ordered and received, but on its own it does not stop a duplicate copy of an invoice that matches the same documents. As a detective backup, the auditor can use data analytics to scan the year's disbursements for payments with the same vendor, amount, and invoice number.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s production department requisitioned 1,200 units of a part, and purchasing issued a purchase order for 1,000 units at \$8.00 each. The receiving report shows that 950 units arrived in good condition. The vendor's invoice bills 1,000 units at \$8.20 each, and purchasing confirms that \$8.00 is the agreed price. If the accounts payable clerk performs the three-way match properly, what amount should be approved for payment?

- [o] \$7,600
  > The 950 units actually received, at the \$8.00 price the purchase order authorized: 950 × \$8.00 = \$7,600.
- \$7,790
  > This pays for the units received but at the invoice price of \$8.20. The invoice price disagrees with the purchase order, and purchasing confirmed that \$8.00 is the agreed price.
- \$8,000
  > This pays for the 1,000 units ordered. Only 950 units arrived, so the receiving report limits the payment.
- \$8,200
  > This pays the invoice as billed, skipping the match. The invoice overstates both the quantity received and the agreed price.

The three-way match compares the purchase order (what was authorized, at what price), the receiving report (what actually arrived), and the vendor invoice (what the vendor is billing). All three must agree on items, quantities, and prices, and any difference is resolved before payment. Bear should pay for the 950 units received at the agreed \$8.00, or \$7,600. The 1,200-unit requisition is the internal request that led to the order; it does not change what Bear owes.

</MultipleChoice>

---

## The Search for Unrecorded Liabilities {/* #the-search-for-unrecorded-liabilities */}

The most important substantive procedure in the cycle is the **search for unrecorded liabilities**. Its logic is simple: an unrecorded liability is not in the accounting records, so the auditor cannot find it by sampling the records. Instead, the auditor starts with evidence **outside** the payables ledger and works back to see whether the liability was recorded at year-end.

The auditor:

1. **Examines cash disbursements made after year-end** and the related invoices, looking for payments that relate to goods or services received before year-end.
2. **Reviews unmatched receiving reports** from before year-end that have no recorded invoice or payable.
3. **Examines unpaid invoices and vendor statements** received after year-end.
4. **Inquires** of management and the purchasing department about obligations that might not have been recorded.

The search usually runs from year-end up to near the report date, and the larger the payments, the more of them the auditor examines.

**Example.** Reviewing Kodiak Partners' January disbursements, the auditor finds a \$150,000 payment to Sloth Security for consulting work performed in December. Kodiak had not accrued the liability, so the auditor proposes an adjusting entry:

```journal
December 31
Dr. Consulting Expense[x] 150,000
Cr. Accounts Payable[l] 150,000
```

<MultipleChoice>

Bear Co.'s December 31, Year 1, accounts payable listing agrees with the general ledger. In its search for unrecorded liabilities, Bear's auditor examines payments made in January, Year 2, together with the related invoices and receiving reports. Except where noted, none of the related invoices appears on the year-end listing. Which payment points to a liability that Bear should have recorded at December 31, Year 1?

- [o] Payment for machine repairs completed on December 28
  > The repairs were performed before year-end, so Bear owed for them at December 31 even though the invoice came later. The invoice is not on the listing, so the liability was left out.
- Payment for raw materials shipped FOB shipping point on January 3
  > Under FOB shipping point, Bear obtained the materials when they were shipped on January 3. The purchase and the liability belong to Year 2.
- Payment of a December supplies invoice that is on the listing
  > This liability was recorded at year-end. The January payment supports it but reveals nothing that was left out.
- Payment of a deposit on equipment to be delivered in March
  > Bear had received nothing by December 31, so it owed nothing then. The deposit is a prepayment made in Year 2, and the order is at most a purchase commitment.

The search for unrecorded liabilities starts outside the payables records and asks, for each item, when the goods or services were received. A January payment for goods or services received in December is a December 31 liability whatever the invoice date, so if it is not on the year-end listing, it was left out. Payments for goods received in January or for items not yet delivered belong to Year 2, and paying an invoice that is already on the listing confirms a recorded liability rather than revealing a missing one.

</MultipleChoice>

---

## Confirming Accounts Payable {/* #confirming-accounts-payable */}

Confirming payables is not required, and auditors use it less often than receivable confirmations, because the auditor can usually get reliable external evidence from vendor invoices and statements. When the auditor does confirm payables, the design is the mirror image of a receivables confirmation.

| | Accounts receivable confirmations | Accounts payable confirmations |
|---|---|---|
| **Main risk** | Overstatement | Understatement |
| **Assertion** | Existence | Completeness |
| **Whom to ask** | Customers with large recorded balances | Major vendors, including those with **small or zero recorded balances** |
| **Form** | Often states the balance | Usually asks the vendor to fill in the amount owed (a blank form) |

A vendor the client buys from every month that shows a zero balance at year-end is exactly where an unrecorded invoice would hide, so the auditor selects vendors from a list of every vendor the client used during the year, such as the vendor master file or the cash disbursement records, not from the year-end payables listing, which leaves out every vendor with no recorded balance. Payables confirmations are most useful when controls are weak, when vendor statements are not available, or when the auditor suspects the client is holding back invoices.

**Example.** Polar Inc. buys raw materials from the same five suppliers every month, but two of them show no balance at December 31. The auditor sends blank confirmation requests to all five. One of the two replies that Polar owes \$62,000 for December shipments, which Polar has not recorded.

<MultipleChoice>

The auditor of Bear Co. suspects that Bear held back vendor invoices at December 31, Year 1, to make its results look better, and plans to confirm accounts payable. Which vendors should the auditor select for confirmation?

- Vendors with the largest recorded balances at year-end
  > Selecting the largest recorded balances is the approach for receivables, where the risk is overstatement. Here the risk is understatement, and a held-back invoice can leave a large supplier with a small or zero balance.
- [o] Regular vendors, including those with small or zero balances
  > The concern is completeness, so the auditor selects the vendors Bear buys from regularly, whatever their recorded balance. A regular vendor with a zero balance is where an unrecorded invoice would hide.
- Vendors whose year-end balances were paid in full in January
  > These balances were recorded, and the January payments already support them. Confirming them adds little evidence about liabilities that were never recorded.
- Vendors chosen at random from the year-end payables listing
  > The listing includes only vendors with a recorded balance, so a vendor whose invoices were all held back is not on it. A sample from the recorded population cannot test completeness.

For payables, the main risk is understatement, so confirmations address completeness. The auditor selects from a list of all vendors the client used during the year, such as the vendor master file or the cash disbursement records, and focuses on major and regular suppliers, including those with small or zero year-end balances. The requests usually leave the amount blank and ask the vendor to state what Bear owes. The size of a recorded balance is the selection criterion for receivables, not for payables.

</MultipleChoice>

---

## Other Procedures for Payables and Expenses {/* #other-procedures-for-payables-and-expenses */}

| Procedure | Assertion addressed |
|---|---|
| Search for unrecorded liabilities; confirm vendors with small or zero balances | Completeness |
| Vouch recorded payables to purchase orders, receiving reports, and invoices | Existence |
| Test purchases cutoff using receiving reports near year-end | Cutoff |
| Recalculate accruals such as wages, interest, and utilities | Accuracy, valuation, and allocation |
| Review expense accounts for items that belong elsewhere (for example, capital expenditures charged to repairs) | Classification |
| Review notes for purchase commitments and other obligations | Presentation |

Purchases cutoff works exactly as described in [Auditing Inventory and Cost of Sales](./auditing-inventory-and-cost-of-sales.md): goods received before year-end should be recorded as purchases and payables, and goods received after year-end should not.

<MultipleChoice>

While reviewing Grizzly Inc.'s repairs and maintenance expense for Year 1, the auditor finds a \$90,000 charge for a new roof on Grizzly's warehouse that extends the building's useful life by ten years. The charge agrees with the contractor's invoice, which Grizzly recorded in November, when the work was completed, and paid in December. Which assertion does this review of the expense account primarily address?

- Occurrence
  > Occurrence asks whether a recorded transaction really happened. The roof was installed and billed, so the charge is real; the question is which account it belongs in.
- Completeness
  > Completeness asks whether all transactions were recorded. The roof was recorded, and reviewing recorded expenses cannot find an omitted one.
- [o] Classification
  > Reviewing expense accounts for items that belong elsewhere, such as capital expenditures charged to repairs, tests whether transactions are recorded in the proper accounts.
- Accuracy, valuation, and allocation
  > This assertion concerns whether amounts are recorded correctly, tested by recalculating accruals and vouching amounts. The \$90,000 agrees with the invoice; the problem is the account, not the amount.

The auditor reviews expense accounts for items that belong elsewhere, a test of classification. A cost that extends an asset's useful life should be capitalized, so the \$90,000 roof belongs in property, plant, and equipment rather than in repairs and maintenance. The charge is real, agrees with the invoice, and was recorded in the period the work was done, so occurrence, accuracy, and cutoff are not the issue.

</MultipleChoice>

### Testing Expenses {/* #testing-expenses */}

Most expense accounts are tested with a mix of **analytical procedures** and **tests of details**. The auditor compares each expense by month and against the prior year and the budget, and investigates fluctuations that the auditor's understanding of the business does not explain. Expenses that can be predicted, such as rent under a lease or depreciation, are often tested by recalculation. The auditor also examines large or unusual entries, vouching them to invoices and approvals, and tests **prepaid expenses** and **accrued liabilities** together with the expense accounts they affect.

Data analytics makes some expenditure tests far more powerful. The auditor can scan every disbursement for the year to find **duplicate payments** (same vendor, amount, and invoice number) or compare the vendor master file with the employee master file to find vendors that share an address or bank account with an employee, a common sign of fictitious vendor fraud.

:::warning[Common Exam Trap]

For accounts payable, the primary concern is **completeness** (understatement); for accounts receivable, it is **existence** (overstatement). Vouching recorded payables tests existence and will never find an unrecorded liability. To test completeness, the auditor must start outside the payables records.

:::

<MultipleChoice>

The auditor of Panda Industries is concerned that an employee in accounts payable has set up a fictitious vendor and is paying it for services Panda never received. The auditor has electronic access to Panda's master files and to all of its disbursement records for the year. Which data analytic test would most likely detect this scheme?

- Scanning disbursements for matching vendor, amount, and invoice number
  > This test finds duplicate payments of the same invoice. A fictitious vendor's invoices are each new, so they would not repeat.
- Comparing each month's expenses with the prior year and the budget
  > A monthly comparison can flag an unexplained fluctuation, but steady payments to a fictitious vendor can blend in with normal spending, and the test does not point to a vendor.
- Recalculating rent expense from the terms of Panda's leases
  > Recalculation suits predictable expenses such as rent. It does not test payments to other vendors.
- [o] Matching vendor addresses and bank accounts to employee records
  > An employee who creates a fictitious vendor often uses his or her own address or bank account, so comparing the vendor master file with the employee master file can flag the vendor.

Data analytics lets the auditor test every disbursement and every vendor rather than a sample. To find fictitious vendors, the auditor compares the vendor master file with the employee master file, looking for vendors that share an address or bank account with an employee. Scanning for the same vendor, amount, and invoice number finds duplicate payments, a different problem, and analytical comparisons and recalculations are not aimed at a particular vendor.

</MultipleChoice>
