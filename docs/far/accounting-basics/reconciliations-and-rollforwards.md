---
uid: far-reconciliations-and-rollforwards
---

# Reconciliations and Rollforwards

Most balance sheet accounts are kept in two places. The general ledger carries one number for cash, receivables, inventory, fixed assets, or payables, and behind it sits a second record with the detail: the bank statement, the customer subledger, the perpetual inventory records and the physical count, the fixed asset register, the vendor subledger and vendor statements. A **reconciliation** compares the ledger balance with one of those records at a single date and explains every difference. A **rollforward** explains how a balance moved over a period, from the beginning balance through each addition and reduction to the ending balance. Done well, the two catch the errors that slip through day-to-day bookkeeping before they reach the financial statements. Done badly, with a plug to make the numbers agree, they hide them.

The FAR blueprint tests this work in Area II with nine tasks, all at the **Analysis** skill level:

- **Cash:** "Reconcile the cash balance per the bank statement to the general ledger" and "Investigate unreconciled cash balances to determine whether an adjustment to the general ledger is necessary."
- **Rollforwards:** "Prepare a rollforward of the trade receivables account balance using various sources of data and information," with the same task for inventory and for property, plant and equipment.
- **Subledgers:** "Reconcile and investigate differences between the subledger and general ledger for trade receivables to determine whether an adjustment is necessary," with the same task for inventory, for property, plant and equipment, and for accounts payable and accrued liabilities.

A task-based simulation typically hands you exhibits (a bank statement, journal totals, a count summary, a vendor statement) and a draft schedule, and asks which items need an adjusting entry and for how much.

This chapter starts with the method all of these share: the rollforward identity, where each line comes from, the reconciliation format, and how to classify a difference so you know whether it calls for an entry. Then come five exercises from the 2026 close, one per account: Bear Co.'s bank reconciliation, Polar Co.'s receivables, Kodiak Partners' inventory, and Grizzly Inc.'s property, plant, and equipment and its payables. Each gives the source data, a draft prepared by a staff accountant with errors planted in it, the review findings, the corrected schedules, and the adjusting entries. A review checklist, common traps, a summary, and practice questions close the chapter. The accounting rules are taught in [Cash and Receivables](../assets/cash-and-receivables.md), [Inventory](../assets/inventory.md), [Property, Plant, and Equipment](../assets/property-plant-and-equipment.md), and [Current Liabilities and Contingencies](../liabilities/current-liabilities-and-contingencies.md); this chapter applies them.

---

## How Reconciliations and Rollforwards Work {/* #how-reconciliations-and-rollforwards-work */}

### The Rollforward Identity {/* #the-rollforward-identity */}

A rollforward tells an account's story for the period in four parts: where it started, what added to it, what took away from it, and where it ended.

$$
\text{Beginning balance} + \text{Increases} - \text{Decreases} = \text{Ending balance}
$$

What makes a rollforward evidence rather than arithmetic is where each part comes from. The beginning balance is last period's closing balance, agreed to the prior year's financial statements or last month's closed ledger. Each activity line is built from its own journal or source documents, not from the ledger account being tested. The computed ending balance is then compared with the general ledger. If they agree, the activity and the balance support each other; if they do not, the difference is where the investigation starts.

| Account | Increases (source) | Decreases (source) |
|---|---|---|
| Trade receivables | Credit sales (sales journal); recoveries reinstated (collection records) | Collections on account (cash receipts journal); credit memos (credit memo register); write-offs (approved write-off list) |
| Inventory | Purchases (purchases journal, receiving reports) | Cost of goods sold (perpetual records); returns to vendors (debit memos); shrinkage (physical count) |
| PP&E cost | Additions (invoices); transfers from construction in progress (project ledger) | Sales and retirements (bills of sale, retirement forms) |
| Accumulated depreciation | Depreciation (depreciation schedule); impairment, if recorded here | Sales and retirements |
| Accounts payable | Purchases on account (vendor invoices) | Payments (cash disbursements journal); returns and vendor credits |

Two cautions. First, a journal total is not always a rollforward line. The cash receipts journal includes cash sales, loan proceeds, and proceeds from selling assets along with collections from customers, and only the collections reduce receivables. Second, solving for a missing amount, such as cash collected as the figure that makes the column foot, is a way to answer an exam question when a fact is withheld. It is not a review procedure. A rollforward that solves for one of its lines agrees with the ledger by construction, so it proves nothing about that line.

<MultipleChoice>

Grizzly Inc.'s accounts payable were \$60,000 at January 1, Year 2. For Year 2, the purchases journal shows \$400,000 of purchases on account, and the debit memo register shows \$5,000 of goods returned to vendors. The cash disbursements journal totals \$450,000: \$380,000 paid to vendors on account, \$50,000 of payroll, and \$20,000 paid to a dealer for equipment bought for cash. What balance of accounts payable at December 31, Year 2, do these sources support?

- \$5,000
  > This subtracts the whole cash disbursements journal. Payroll and the cash purchase of equipment never passed through accounts payable, so only the \$380,000 paid on account reduces it.
- \$55,000
  > This takes payroll out of the disbursements but still subtracts the \$20,000 equipment payment. The equipment was bought for cash, with no payable, so its payment is not a rollforward line.
- [o] \$75,000
  > \$60,000 + \$400,000 of purchases on account - \$380,000 of payments on account - \$5,000 of returns.
- \$80,000
  > This leaves out the returns. A debit memo for goods sent back reduces what Grizzly owes its vendors.

Each rollforward line comes from its own source, and a journal total is split into the parts that touch the account: \$60,000 + \$400,000 - \$380,000 - \$5,000 = \$75,000. Grizzly then compares the \$75,000 with the ledger. If the two differ, the difference is where the investigation starts, not a figure to plug.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners buys all of its inventory on account. Its records for Year 2 show:

| Item | January 1 | December 31 |
|---|---:|---:|
| Inventory | \$84,000 | \$96,000 |
| Accounts payable to suppliers | 40,000 | 46,000 |

Cost of goods sold per the perpetual records was \$600,000, and sales were \$850,000. Kodiak wrote off no inventory and returned no goods to suppliers. What amount did Kodiak pay its suppliers during Year 2?

- \$582,000
  > This subtracts the \$12,000 increase in inventory from cost of goods sold. Inventory grew, so Kodiak bought more than it sold: purchases are \$612,000.
- \$594,000
  > This treats cost of goods sold as purchases, skipping the inventory rollforward. The \$12,000 increase in inventory means purchases were \$612,000.
- [o] \$606,000
  > The inventory rollforward gives purchases of \$612,000 (\$600,000 + \$96,000 - \$84,000), and the payables rollforward gives payments of \$606,000 (\$40,000 + \$612,000 - \$46,000).
- \$618,000
  > This adds the \$6,000 increase in payables to purchases. Payables grew because Kodiak paid less than it bought, so payments are \$6,000 less than purchases.

Two rollforwards share a line. The inventory rollforward solves for purchases: \$84,000 + purchases - \$600,000 = \$96,000, so purchases are \$612,000. Purchases are the increase line in the payables rollforward: \$40,000 + \$612,000 - payments = \$46,000, so payments are \$606,000. Sales are not needed.

</MultipleChoice>

### Reconciling a Subledger to the General Ledger {/* #reconciling-a-subledger-to-the-general-ledger */}

A **subledger** holds the detail behind a **control account** in the general ledger: one balance per customer, inventory item, asset, or vendor. In an integrated system the same transaction posts to both, so differences come from a short list of places: a manual journal entry posted directly to the control account, a transaction in the subledger that never reached the ledger (a void, a failed interface batch), a posting to the wrong ledger account, or two reports run as of different dates.

Prepare the reconciliation in two halves, the way a bank reconciliation is prepared. Start each half with its own balance, correct each for the errors on its side, and show that both arrive at the same corrected balance. Items that are not errors on either side are listed as reconciling items until they clear.

Cub Co.'s receivables subledger totals \$50,000, and its general ledger shows \$51,000. A \$1,500 credit memo was entered in the subledger but never posted to the ledger, and a \$500 invoice was keyed into the subledger twice. The corrected ledger is \$49,500 (\$51,000 - \$1,500), and so is the corrected subledger (\$50,000 - \$500). Only the credit memo needs a journal entry; the duplicate invoice is deleted from the subledger.

Agreement is not proof. If a transaction is missing from both records, or both put it in the wrong period, the two agree and are both wrong. That is why each reconciliation is paired with evidence from outside the books: the bank statement, the physical count, vendor statements, shipping and receiving records around year-end, and, for payables, a search for unrecorded liabilities.

<MultipleChoice>

At December 31, Year 2, Panda Industries' receivables control account shows \$87,600, and its customer subledger totals \$84,900. A review traces the difference to three items:

| Item | Amount |
|---|---:|
| Customer payment applied in the subledger but credited to sales revenue in the ledger | \$2,100 |
| Approved credit memo entered in the subledger; its posting to the ledger failed | 1,500 |
| Invoice entered twice in the subledger and once in the ledger | 900 |

What amount should Panda report as accounts receivable, before the allowance for credit losses, in its December 31, Year 2, balance sheet?

- \$83,100
  > This also takes the duplicate invoice out of the ledger. The ledger recorded that invoice once, correctly, so the duplicate is deleted from the subledger, with no ledger entry.
- [o] \$84,000
  > The ledger falls by the misposted payment and the unposted credit memo (\$87,600 - \$2,100 - \$1,500), and the subledger by the duplicate invoice (\$84,900 - \$900). Both reach \$84,000.
- \$84,900
  > This accepts the subledger as it stands. It still counts the duplicated invoice, an error on the subledger's side.
- \$85,500
  > This reverses the credit memo in the subledger to make the records agree, instead of posting it to the ledger. Both records would then show \$85,500, and both would be wrong, because the customer is entitled to the credit.

Correct each half for its own errors. The ledger is wrong on the payment and the credit memo, so it needs entries: debit sales revenue \$2,100 and sales returns and allowances \$1,500, and credit accounts receivable \$3,600, which brings it to \$84,000. The subledger is wrong on the duplicate, which is deleted there, bringing it to \$84,000 too.

</MultipleChoice>

<MultipleChoice>

Cub Co. reconciles its receivables subledger to the general ledger control account each month. Which of the following errors would leave the two records in agreement?

- A credit memo entered in the subledger that failed to post to the ledger
  > The credit memo reduced the subledger but not the ledger, so the ledger would exceed the subledger by its amount.
- A manual entry to the control account for a customer price adjustment
  > A manual entry posted directly to the control account never reaches the subledger, so the two would differ by its amount.
- A customer payment applied in the subledger but credited to revenue in the ledger
  > The subledger shows the customer's balance reduced, but the ledger's receivables were not reduced, so the two would differ.
- [o] An invoice for goods shipped in January, recorded in both records in December
  > The same transaction is in both records, in the same wrong period, so they agree. Only a cutoff test against shipping records would show that the sale belongs in January.

A reconciliation finds differences between the two records it compares. An error made the same way in both, such as a transaction recorded in the wrong period or left out of both, leaves them in agreement. That is why agreement is not proof, and why each reconciliation is paired with evidence from outside the books.

</MultipleChoice>

### Classifying a Difference {/* #classifying-a-difference */}

Once a reconciling item is traced to its source, it falls into one of four kinds, and the kind decides the response. Timing differences split in two, depending on whether the ledger's cutoff is right.

| What the trace shows | Kind of difference | Response | Ledger entry? |
|---|---|---|---|
| The ledger is wrong: a missing, duplicated, or misclassified posting | Error in the general ledger | Correct the ledger | Yes |
| The ledger is right; the subledger, bank, or vendor is wrong | Error in the subledger or an outside record | Correct the subledger, or ask the bank or vendor to correct its record | No |
| Both records are right but caught up at different times | Timing difference, cutoff right | List it and confirm it clears next period | No |
| The ledger has the item in the wrong period | Timing difference, cutoff wrong | Record the item in the right period | Yes |
| No explanation yet | Unexplained difference | Investigate until it fits another row; weigh materiality and what it says about controls | Not until explained |

One refinement matters for fixed assets and other accounts where the ledger takes amounts from the subledger. If depreciation is computed in the fixed asset register and posted to the ledger, an error in the register's cost flows into the ledger's depreciation. Correct the subledger first, then check what the ledger took from it.

<MultipleChoice>

During its December 31, Year 2, reconciliations, Polar Co. traces four differences to their sources. Which of them requires an entry in Polar's general ledger?

- A deposit made December 31 that the bank credited January 2
  > This is a deposit in transit. Polar's books and the bank are both right, caught up at different times, so Polar lists it and confirms that it clears, with no entry.
- An invoice keyed twice in the subledger but once in the ledger
  > This is a subledger error. The ledger is right, so Polar deletes the duplicate from the subledger, with no ledger entry.
- A customer's confirmation omitting Polar's December 30 credit memo
  > The customer has not yet recorded a valid credit memo that Polar recorded correctly. The difference is in an outside record and clears when the customer catches up; Polar's books need nothing.
- [o] A December 31 sale, FOB shipping point, recorded in January
  > Control passed to the customer when the goods shipped on December 31, so the sale and the receivable belong in Year 2. The ledger has them in the wrong period, so Polar records them at December 31, with the cost of goods sold.

Classify each difference before deciding on a response. Errors in the general ledger, and timing differences where the ledger's cutoff is wrong, need ledger entries. Errors in the subledger or in an outside record, and timing differences where both records are right, do not.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s fixed asset register computes depreciation each month, and the total is posted to the general ledger. A machine placed in service on July 1, Year 2, cost \$120,000, including \$30,000 of installation. The ledger recorded the full \$120,000, but the register recorded only the \$90,000 invoice price. Grizzly uses straight-line depreciation over 10 years with no salvage value, starting in the month an asset is placed in service, and its materiality for the financial statements is \$40,000. When Grizzly corrects the register at December 31, Year 2, what amount, if any, should it add to Year 2 depreciation expense in its general ledger?

- \$0
  > This treats the error as the register's alone because the ledger's cost is right. The ledger took its depreciation from the register, so the register's error flowed into the ledger's depreciation expense.
- [o] \$1,500
  > The register depreciated \$90,000 instead of \$120,000. Six months of depreciation on the missing \$30,000 is \$30,000 ÷ 10 × 6/12 = \$1,500.
- \$3,000
  > This takes a full year of depreciation on the \$30,000. The machine was placed in service on July 1, so Year 2 has six months.
- \$6,000
  > This is six months of depreciation on the whole \$120,000. The ledger already holds the \$4,500 the register computed on \$90,000, so only the missing \$1,500 is added.

The register is corrected first, by adding the \$30,000 of installation cost. Then Grizzly checks what the ledger took from it: the register computed \$4,500 of depreciation (\$90,000 ÷ 10 × 6/12) against the correct \$6,000 (\$120,000 ÷ 10 × 6/12), so the ledger needs \$1,500 more.

```journal
Dec 31, Year 2
Dr. Depreciation expense[x] 1,500
    Cr. Accumulated depreciation[ca] 1,500
```

</MultipleChoice>

### Investigating an Unexplained Difference {/* #investigating-an-unexplained-difference */}

An unexplained difference is not an answer; it is work not yet done. A few clues narrow the search. A difference equal to a single transaction suggests a posting made in one record and not the other. A difference equal to twice an item suggests that the item was added when it should have been subtracted. A difference evenly divisible by 9 suggests a transposition, such as \$2,930 recorded as \$2,390 (a \$540 difference, which is 9 × \$60). Comparing this period's reconciliation with earlier ones shows when the difference first appeared, and the control account's manual entries for that period are the first place to look, because they bypass the subledger. Check the reports themselves, too: two reports run on different days, or with different parameters, will not agree.

Never book a plug. Charging the residual to miscellaneous expense makes this month agree and buries the cause, and a small net difference can hide larger errors that offset each other. Many companies allow a truly small residual to be written off after investigation, with a supervisor's approval and under a set threshold. Judge it on more than size, though. An unexplained difference in cash may be a theft. One that recurs or grows means a process is failing every period. Either one signals a control deficiency to report, not just an amount to clear.

<MultipleChoice>

Bear Co.'s December 31, Year 2, bank reconciliation leaves the adjusted balance per books \$360 higher than the adjusted balance per bank. Which of the following errors, if it were the only one, would explain the difference?

- [o] A \$4,840 check that cleared the bank, recorded in the books as \$4,480
  > Bear's books understate the disbursement by \$360, so the book balance is \$360 too high. The difference is divisible by 9, the mark of a transposition.
- A \$4,480 check that cleared the bank, recorded in the books as \$4,840
  > This error overstates the disbursement, so the book balance would be \$360 too low, the opposite of the difference found.
- A \$360 deposit in transit subtracted from the balance per bank
  > Subtracting an item that should be added misstates the bank side by twice the item, \$720, not \$360.
- A \$360 outstanding check left off the list of outstanding checks
  > Omitting an outstanding check leaves the adjusted bank balance \$360 too high, so the bank side would exceed the book side.

Work out what each error does to each side. Only the transposed check makes the book side \$360 too high: \$4,840 - \$4,480 = \$360, which is 9 × \$40. The reversed transposition and the omitted check run in the opposite direction, and the sign error on the deposit in transit produces a difference of twice the item.

</MultipleChoice>

<MultipleChoice>

After investigation, Polar Co. still cannot explain the following differences in its year-end reconciliations. Polar's policy lets a supervisor approve writing off an unexplained difference of less than \$500. Which difference is the best candidate for a write-off under the policy?

- A \$450 shortage in the operating cash account that appeared this month
  > An unexplained shortage of cash may be a theft. It calls for further investigation and a report on the controls over cash, whatever its size.
- A \$300 receivables difference that has grown every month this year
  > A difference that recurs and grows means a process is failing every period. It is a control deficiency to find and fix, not an amount to clear.
- [o] A \$120 payables difference that arose once and has not recurred
  > A small, one-time residual in an account with no sign of theft or of a failing process is what such a policy is for, once it has been investigated and a supervisor approves.
- A \$90 net inventory difference that offsets large item-level differences
  > A small net figure can hide large errors running in both directions. Each item-level difference needs to be explained, not netted and written off.

Size is not the only test. Before writing off a residual, Polar considers whether it involves cash, whether it recurs or grows, and whether it hides larger offsetting errors. Only the payables difference passes all three tests, so it is the one a supervisor could approve writing off.

</MultipleChoice>

### Proof of Cash {/* #proof-of-cash */}

A bank reconciliation compares two balances on one date. When it will not balance, or when the concern is that receipts or disbursements were misstated during the month, a **proof of cash** reconciles the month's activity as well. It has four columns, each reconciled from bank to books: the beginning balance, receipts, disbursements, and the ending balance. Each column must reconcile on its own, so a difference shows up in the column, and the month, where it arose.

The reconciling items move between the columns in a predictable way. A deposit in transit at the start of the month was in the books' receipts last month and reaches the bank's receipts this month; one at the end of the month is in the books' receipts this month and reaches the bank's next month. Outstanding checks do the same for disbursements. So each list of reconciling items rolls forward like an account:

| Deposits in transit | Outstanding checks |
|---|---|
| Beginning deposits in transit | Beginning outstanding checks |
| Add: receipts per books | Add: checks written per books |
| Less: the company's own deposits credited by the bank | Less: the company's own checks paid by the bank |
| Ending deposits in transit | Ending outstanding checks |

"The company's own" leaves out items that start at the bank, such as a note the bank collected, interest, service charges, and returned NSF checks, and any bank error.

Polar Co.'s November 30 reconciliation listed deposits in transit of \$4,000. Its December cash receipts journal totals \$75,000. The December bank statement shows deposits of \$73,500, which include the \$4,000 from November and a \$2,500 note that the bank collected for Polar and Polar has not yet recorded. Polar's own deposits credited in December are \$71,000 (\$73,500 - \$2,500), so deposits in transit at December 31 are \$8,000 (\$4,000 + \$75,000 - \$71,000). That \$8,000 should appear among the first deposits on the January statement. A deposit in transit that does not, or one carried from month to month, is a warning sign: an inflated deposit in transit is a common way to hide a cash shortage.

<MultipleChoice>

Panda Industries' November 30, Year 2, bank reconciliation listed deposits in transit of \$5,000. Panda's December cash receipts journal totals \$90,000. The December bank statement shows total deposits of \$88,000, which include the \$5,000 in transit at November 30 and a \$1,200 deposit of another bank customer that the bank credited to Panda's account in error. The statement also shows a \$40 service charge and a \$700 customer check returned for insufficient funds. What amount should Panda list as deposits in transit at December 31, Year 2?

- \$2,000
  > This compares the two receipts totals directly. The bank's deposits include November's deposits in transit and the bank's error, neither of which is a December receipt of Panda's.
- \$3,200
  > This leaves out the \$5,000 in transit at November 30. Those deposits are in the bank's December deposits but were in Panda's November receipts, so they are added back.
- \$7,000
  > This counts the bank's \$1,200 error as one of Panda's deposits. It belongs to another customer; it is a bank-side reconciling item that the bank will reverse.
- [o] \$8,200
  > Panda's own deposits credited in December are \$86,800 (\$88,000 - \$1,200), so deposits in transit are \$5,000 + \$90,000 - \$86,800.

Roll the list forward: beginning deposits in transit, plus receipts per books, less Panda's own deposits credited by the bank, \$5,000 + \$90,000 - \$86,800 = \$8,200. The service charge and the NSF check are charges to the account, not deposits, so they belong in the disbursements column.

</MultipleChoice>

<MultipleChoice>

Polar Co. prepares a proof of cash for December, Year 2. Its November 30 reconciliation listed \$4,000 of deposits in transit and \$6,200 of outstanding checks. In the proof of cash, the beginning balance and receipts columns reconcile, but the disbursements and ending balance columns each show a \$450 difference between the bank and the books. Which of the following errors, if it were the only one, would explain this pattern?

- [o] A December check recorded in the books at the wrong amount
  > An error in a December disbursement misstates the books' disbursements for the month and carries into the ending book balance. The beginning balance and receipts are untouched.
- A November check left off the November 30 list of outstanding checks
  > This would throw off the beginning balance column. The check clears in December, so the disbursements column would be off too, but the ending balance column would reconcile.
- A November receipt recorded in the books at the wrong amount
  > A November error sits in the beginning book balance, so the beginning balance and ending balance columns would be off. December's receipts and disbursements columns would reconcile.
- A December receipt recorded in the books at the wrong amount
  > This would throw off the receipts column and the ending balance column. The disbursements column would reconcile.

Each column of a proof of cash reconciles on its own, so the columns that fail show where the error arose. An error in December's disbursements misstates the disbursements column and, because the ending balance is the beginning balance plus receipts less disbursements, the ending balance column by the same \$450. The beginning balance and receipts columns are unaffected.

</MultipleChoice>

---

## Exercise 1: Bear Co. (Bank Reconciliation) {/* #exercise-1-bear-co-bank-reconciliation */}

Bear Co. reconciles its operating account at the end of every month. Which side each reconciling item belongs on, and why only book-side items are recorded, is taught in [Bank Reconciliations](../assets/cash-and-receivables.md#bank-reconciliations); this exercise applies those rules to a draft that does not balance.

### Source Data {/* #source-data */}

The November 2026 bank statement and Bear's records show:

| Item | Amount |
|---|---:|
| Balance per bank statement, November 30 | \$52,500 |
| Balance per general ledger, November 30 | 52,375 |
| Deposit recorded November 30, credited by the bank December 1 | 6,400 |
| Bank service charge, November 30 | 45 |
| Interest credited by the bank, November 30 | 60 |
| Panda Industries check returned NSF, November 25 | 1,850 |
| Check drawn by Bear Creek Landscaping LLC, charged to Bear's account November 24 | 700 |

Bear Creek Landscaping is another customer of the bank, not a party Bear deals with. October's reconciliation listed two outstanding checks, number 2188 for \$1,200 and number 2196 for \$2,500, and both cleared the bank in November. Four checks written in November need attention:

| Check | Per cash disbursements journal | Per bank statement |
|---|---:|---:|
| 2207 | \$3,150 | Not cleared |
| 2209 | 2,390 | \$2,930 |
| 2211 | 1,840 | Not cleared |
| 2214 | 4,610 | Not cleared |

Check 2209 paid an invoice from Sloth Security for \$2,930; the invoice and the image of the canceled check both show \$2,930.

### Staff Draft {/* #staff-draft */}

| Balance per bank | | Balance per books | |
|---|---:|---|---:|
| Balance, Nov 30 | \$52,500 | Balance, Nov 30 | \$52,375 |
| Add: deposit in transit | 6,400 | Add: interest | 60 |
| Less: outstanding checks 2188, 2207, 2211, 2214 | (10,800) | Add: error on check 2209 | 540 |
| | | Less: NSF check | (1,850) |
| | | Less: service charge | (45) |
| **Adjusted balance** | **\$48,100** | **Adjusted balance** | **\$51,080** |

The staff accountant noted an unreconciled difference of \$2,980 and proposed recording the book-side items plus a credit to cash and a debit to miscellaneous expense for \$2,980, "so the books agree with the bank."

Before reading on, decide what the \$2,980 is made of.

### Review Findings {/* #review-findings */}

**The plug.** The proposed \$2,980 entry has no source document behind it. It would make the books agree with a bank-side total that is itself wrong, and it would hide the three errors below, which explain the whole difference.

**Check 2188 is not outstanding.** It was carried over from October's list, but it cleared in November. Every check on the list must be compared with the checks paid on the current statement. Outstanding checks are \$9,600 (\$3,150 + \$1,840 + \$4,610), not \$10,800. This explains \$1,200.

**The bank error is missing.** The \$700 Bear Creek Landscaping check is the bank's mistake. It is added back to the balance per bank, and Bear asks the bank to reverse it. Bear's books are right, so no entry is recorded. This explains \$700.

**The check error has the wrong sign.** The check cleared at \$2,930, its correct amount, but Bear recorded \$2,390. Bear's books understate the disbursement, so the book balance is \$540 too high and the \$540 is subtracted. The draft added it, which leaves a \$1,080 error, twice the item. Two clues point to it: the original \$540 error is divisible by 9, the mark of a transposition, and a difference of twice an item suggests a sign error. This explains the remaining \$1,080 (\$1,200 + \$700 + \$1,080 = \$2,980).

**What the draft got right.** The \$6,400 deposit is a deposit in transit; the December statement shows it credited on December 1, so it is a timing difference with no entry. The service charge, the interest, and the NSF check are book-side items that Bear learned about from the statement, and all three need entries.

<MultipleChoice>

Bear Co.'s November 30, Year 2, bank reconciliation listed outstanding checks of \$9,600, but that list included a \$1,200 check that had cleared the bank in November. Bear's checks written in December total \$64,000. The December bank statement shows total charges of \$63,395: checks paid of \$61,500, a \$45 service charge, and a \$1,850 customer check returned for insufficient funds. The checks paid include every check that was in fact outstanding at November 30, and a \$700 check of another bank customer that the bank charged to Bear's account in error. What amount should Bear list as outstanding checks at December 31, Year 2?

- \$9,705
  > This subtracts the \$45 service charge and the \$1,850 NSF check along with Bear's own checks paid (\$63,395 - \$700 = \$62,695). Neither is a check Bear wrote; both are book-side items that Bear records.
- \$10,900
  > This treats the \$700 check charged in error as one of Bear's. It is a bank error, added back to the balance per bank, and not one of Bear's checks paid.
- [o] \$11,600
  > The corrected November list is \$8,400. Bear's own checks paid in December are \$60,800 (\$61,500 - \$700), so outstanding checks are \$8,400 + \$64,000 - \$60,800.
- \$12,800
  > This carries the \$1,200 check that cleared in November. A check stays on the list only until it clears, so November's list should have been \$8,400.

Roll the list forward: outstanding checks at the start of the month, plus checks written, less Bear's own checks paid by the bank. Correcting November's list to \$8,400 and removing the bank's error gives \$8,400 + \$64,000 - \$60,800 = \$11,600. Each check on the list is compared with the checks paid on the statements; otherwise a check that cleared long ago stays on the list and hides a difference.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s check 3112 paid a \$1,870 invoice from Sloth Security that Bear had recorded in accounts payable. The check cleared the bank at \$1,870, its correct amount, but Bear recorded it in its cash disbursements journal as \$1,780. Bear's November 30, Year 2, bank reconciliation also lists \$9,600 of outstanding checks. Which entry corrects Bear's books?

- Debit cash \$90; credit accounts payable \$90
  > This runs the correction the wrong way. Bear recorded \$90 too little paid, so its cash is \$90 too high, and the invoice it paid still shows \$90 owed.
- [o] Debit accounts payable \$90; credit cash \$90
  > Bear's books understate the payment by \$90, so cash is \$90 too high and the invoice still carries a \$90 balance in payables. The entry completes the payment on the books.
- Debit miscellaneous expense \$90; credit cash \$90
  > The \$90 is part of an invoice already recorded, not a new expense. Charging it to expense would leave \$90 in accounts payable for an invoice that has been paid in full.
- Debit accounts payable \$1,870; credit cash \$1,870
  > This records the whole check again. Bear already recorded \$1,780 of it, so only the \$90 difference is missing.

The check cleared at its correct amount, so the bank is right and the error is in the books. On the reconciliation, the \$90 is subtracted from the balance per books; in the books, the correction finishes paying the invoice. The \$90 is divisible by 9, the mark of a transposition.

```journal
Nov 30, Year 2
Dr. Accounts payable[l] 90
    Cr. Cash[a] 90
```

</MultipleChoice>

### Corrected Reconciliation and Entry {/* #corrected-reconciliation-and-entry */}

| Balance per bank | | Balance per books | |
|---|---:|---|---:|
| Balance, Nov 30 | \$52,500 | Balance, Nov 30 | \$52,375 |
| Add: deposit in transit | 6,400 | Add: interest | 60 |
| Add: bank error | 700 | Less: error on check 2209 | (540) |
| Less: outstanding checks | (9,600) | Less: NSF check | (1,850) |
| | | Less: service charge | (45) |
| **Adjusted balance** | **\$50,000** | **Adjusted balance** | **\$50,000** |

Bear records only the book-side items, in one entry. The NSF check goes back to Panda Industries' receivable, because Panda still owes the money, and the check error is corrected against Sloth Security's payable:

```journal
Nov 30
Dr. Accounts receivable[a] 1,850
Dr. Bank service charge expense[x] 45
Dr. Accounts payable[l] 540
    Cr. Interest income[r] 60
    Cr. Cash[a] 2,375
```

The ledger now shows \$50,000, the adjusted cash balance. The debit to receivables must post to Panda's account in the subledger too, or next month's receivables reconciliation will be off by \$1,850. Had the staff entry been booked instead, cash would have been understated by \$1,900, the stale check and the bank error, and December's reconciliation would not have balanced when the bank reversed the \$700.

<MultipleChoice>

Panda Industries' bank statement shows a balance of \$41,200 at December 31, Year 1, and its general ledger shows \$38,950. Panda has recorded none of the bank's charges or collections. The reconciliation turns up the following:

| Item | Amount |
|---|---:|
| Deposit recorded December 31, credited by the bank January 2 | \$3,600 |
| Checks written in December that have not cleared | 5,300 |
| Check 501, carried on November's outstanding check list, which cleared in December | 1,100 |
| Another bank customer's check charged to Panda's account in error | 400 |
| Note receivable collected by the bank for Panda | 2,000 |
| Customer's check returned for insufficient funds | 1,015 |
| Bank service charge | 35 |

What amount should Panda report as cash in its December 31, Year 1, balance sheet?

- \$38,800
  > This subtracts check 501 as if it were still outstanding. It cleared in December, so the bank balance already reflects it, and subtracting it again counts it twice.
- \$39,500
  > This ignores the bank's error. The \$400 charge belongs to another customer, so it is added back to the balance per bank, and Panda asks the bank to reverse it.
- [o] \$39,900
  > Bank side: \$41,200 + \$3,600 - \$5,300 + \$400 = \$39,900. Book side: \$38,950 + \$2,000 - \$1,015 - \$35 = \$39,900.
- \$40,915
  > This leaves out the returned check. The customer's payment was never collected, so the \$1,015 comes out of cash and goes back to accounts receivable.

Both sides reach \$39,900. Only the book-side items are recorded; the deposit in transit, the outstanding checks, and the bank error are fixed on the bank side or clear on their own.

```journal
Dec 31, Year 1
Dr. Cash[a] 950
Dr. Accounts receivable[a] 1,015
Dr. Bank service charge expense[x] 35
    Cr. Note receivable[a] 2,000
```

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s December 31, Year 2, bank reconciliation identifies the following items. Grizzly has recorded none of the bank's charges or credits.

| Item | Amount |
|---|---:|
| Deposits in transit | \$4,200 |
| Outstanding checks | 6,900 |
| Note receivable collected by the bank for Grizzly, \$3,000 plus \$90 of interest | 3,090 |
| Interest credited by the bank on the account | 150 |
| Bank service charge | 60 |
| Customer's check returned for insufficient funds | 2,300 |
| Another customer's deposit credited to Grizzly's account by the bank in error | 800 |

Grizzly also recorded a \$530 customer remittance in its cash receipts journal as \$350. By what net amount should Grizzly's adjusting entry increase cash in its general ledger?

- \$700
  > This corrects the remittance error in the wrong direction. Grizzly recorded \$180 too little cash, so the correction adds \$180.
- \$970
  > This leaves out the \$90 of interest the bank collected with the note. Grizzly earned that interest, and the bank has deposited it, so it is a book-side addition.
- [o] \$1,060
  > The book-side items: \$3,090 + \$150 + \$180 - \$60 - \$2,300. The deposits in transit, the outstanding checks, and the bank's error adjust the balance per bank.
- \$1,860
  > This adds the \$800 the bank credited in error as if it were a collection for Grizzly. The deposit belongs to another customer, so it is subtracted from the balance per bank, and Grizzly records nothing.

Only book-side items are recorded: the bank's credits that Grizzly has not recorded (the note, its interest, and the interest on the account), the bank's charges (the service charge and the NSF check), and Grizzly's own error.

```journal
Dec 31, Year 2
Dr. Cash[a] 1,060
Dr. Accounts receivable[a] 2,300
Dr. Bank service charge expense[x] 60
    Cr. Note receivable[a] 3,000
    Cr. Interest income[r] 240
    Cr. Accounts receivable[a] 180
```

</MultipleChoice>

---

## Exercise 2: Polar Co. (Trade Receivables) {/* #exercise-2-polar-co-trade-receivables */}

Polar Co. sells outdoor equipment to retailers on 30-day terms. It began 2026 with the year-end balances from the [allowance example in Cash and Receivables](../assets/cash-and-receivables.md#recording-the-allowance-write-offs-and-recoveries): gross receivables of \$200,000 and an allowance for credit losses of \$6,000, both agreed to the audited 2025 financial statements. The allowance is measured under the [CECL model](../assets/cash-and-receivables.md#the-allowance-for-credit-losses-cecl) with an aging schedule.

### Source Data {/* #source-data-1 */}

1. **Sales journal.** Credit sales for 2026 were \$960,000.
2. **Cash receipts journal.** Receipts for 2026 total \$950,000: collections on account of \$914,000, cash sales of \$30,000, and \$6,000 from the sale of a delivery van. The collections include \$1,000 from Sun Bear Outfitters, whose account was written off in 2025. Polar reinstated the account (debit receivables, credit the allowance) before recording the collection.
3. **Credit memo register.** Credit memos for 2026 total \$22,000. They include memo CM-418, dated December 20, for \$4,000: an allowance granted to Panda Sports for damaged goods it agreed to keep.
4. **Write-offs.** The credit manager approved write-offs of \$8,000.
5. **General ledger.** The receivables control account shows \$221,600 at December 31. Credit memos posted to it during the year total \$18,000. The allowance has a \$1,000 debit balance before the year-end adjustment.
6. **Subledger.** The aged trial balance totals \$210,500. The staff accountant ran it on Monday, January 4, 2027, without entering an as-of date, so it includes \$9,000 of customer payments received and applied that day, all against invoices 1-30 days past due. It also lists invoice 7731 to Moon Bear Gear (\$2,500, dated October 20) twice.
7. **Shipping log.** A \$10,000 order for Black Bear Sports (cost \$6,000) shipped FOB shipping point on December 31 and was invoiced and recorded on January 4. Polar relieves inventory when it records an invoice.
8. **Loss rates.** Polar's aging uses expected loss rates of 1% for current balances, 5% for 1-30 days past due, 10% for 31-90 days, and 30% over 90 days.

### Staff Draft {/* #staff-draft-1 */}

The rollforward:

| Trade receivables, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$200,000 |
| Add: credit sales | 960,000 |
| Less: credit memos | (22,000) |
| Less: write-offs | (8,000) |
| Less: collections (balancing figure) | (908,400) |
| **Balance, December 31, per general ledger** | **\$221,600** |

The subledger reconciliation:

| Item | Amount |
|---|---:|
| Balance per general ledger | \$221,600 |
| Balance per subledger | 210,500 |
| **Difference** | **\$11,100** |
| CM-418, in subledger only; reverse it in the subledger | \$4,000 |
| Invoice 7731 entered twice in subledger; delete the duplicate | (2,500) |
| Unreconciled; write off to credit loss expense (under 5% of receivables) | 9,600 |
| **Total** | **\$11,100** |

For the allowance, the staff applied Polar's loss rates to the aged trial balance as run:

| Age | Balance | Rate | Required |
|---|---:|---:|---:|
| Current | \$150,000 | 1% | \$1,500 |
| 1-30 days past due | 31,000 | 5% | 1,550 |
| 31-90 days past due | 20,500 | 10% | 2,050 |
| Over 90 days past due | 9,000 | 30% | 2,700 |
| **Total** | **\$210,500** | | **\$7,800** |

The staff proposed credit loss expense of \$8,800, enough to turn the \$1,000 debit balance into a \$7,800 credit balance.

<MultipleChoice>

Polar Co.'s receivables control account shows \$318,000 at December 31, Year 2, and its aged trial balance totals \$311,000. The staff ran the aged trial balance on January 4, Year 3, without entering an as-of date, so it reflects \$7,000 of customer payments received and applied that day. No other differences exist, and Polar computes its allowance for credit losses from the aging. Which response is appropriate?

- Write the \$7,000 off to credit loss expense as unreconciled
  > The difference is explained: the report was run four days late. Writing it off would charge credit loss expense for balances that customers paid days after year-end.
- Record the payments as collections in December, Year 2
  > The customers paid in January. Recording the payments in Year 2 would understate receivables and overstate cash at December 31, a cutoff error.
- Reverse the payments in the subledger to agree with the ledger
  > The payments are real and were applied correctly. Reversing them would make the customers' accounts wrong; the report, not the subledger, needs to change.
- [o] Make no entry, and rerun the aging as of December 31
  > Both records are right as of their own dates, so neither needs an entry. The aging is rerun as of December 31 to complete the reconciliation and because the allowance is computed on it.

This is a report-date difference: the ledger is as of December 31, and the aging as of January 4. Rerun as of December 31, the aging should total \$318,000 and agree with the ledger, and the \$7,000 of balances that were open at year-end return to their aging buckets, where the allowance for credit losses is computed on them.

</MultipleChoice>

<MultipleChoice>

During its year-end receivables reconciliation, Polar Co. finds a \$600 manual entry in the receivables control account, posted by the sales manager, that debits accounts receivable and credits sales revenue. It is labeled "pricing correction" for a customer. No invoice was issued, the customer's subledger account shows no such charge, and the credit department confirms that the customer was billed at the contract price. Polar's materiality for the financial statements is \$40,000. Which response is appropriate?

- Enter a matching charge in the customer's subledger account
  > This makes the two records agree by making both wrong. The customer owes nothing more, so the subledger is right.
- Leave the entry, since it is far below materiality
  > Size is not the only test. The entry is unsupported revenue, and it shows that someone outside accounting can post to a control account and to revenue.
- [o] Reverse it against revenue and report it to the controller
  > The entry has no support, so the receivable and the revenue are reversed. Because someone outside accounting could post it, it is also a control finding to report.
- Reverse it to credit loss expense, as an uncollectible balance
  > The \$600 was never owed, so it is not a credit loss. Charging it to expense would leave \$600 of unsupported revenue in place.

The entry has no invoice behind it and no match in the subledger, and the customer was billed correctly, so the \$600 of receivables and revenue are unsupported. Polar reverses it:

```journal
Dec 31, Year 2
Dr. Sales revenue[r] 600
    Cr. Accounts receivable[a] 600
```

The amount is small, but the entry shows that someone outside accounting could post directly to a control account and to revenue. That is a control finding to report, not only an error to correct.

</MultipleChoice>

### Review Findings {/* #review-findings-1 */}

**The rollforward solves for collections.** Every line was available from a source, and collections on account are in the cash receipts journal: \$914,000, not \$908,400. Rebuilt from sources, the rollforward also needs a line the staff left out, the \$1,000 recovery reinstated, because reinstatement debits receivables before the collection credits them. The rebuilt rollforward ends at \$217,000 (\$200,000 + \$960,000 + \$1,000 - \$914,000 - \$22,000 - \$8,000), so the ledger holds \$4,600 that the source documents do not support. The staff's balancing figure absorbed that \$4,600 and the \$1,000 recovery, which is why it was \$5,600 short. Subtracting the cash receipts journal's \$950,000 total would have been wrong in the other direction, because cash sales and the van proceeds never touched receivables.

**CM-418 is a ledger error, not a subledger error.** The memo was approved, it is in the register, and the customer is entitled to it. Credit memos posted to the ledger total only \$18,000, so the \$4,000 memo never reached the ledger. Reversing it in the subledger, as the staff proposed, would make the two records agree and both be wrong. The ledger needs the entry.

**The duplicate invoice is a subledger error.** The staff handled it correctly: delete it from the subledger, with no ledger entry. It also inflated the 31-90 day bucket, which matters for the allowance.

**The "unreconciled" \$9,600 is two different things.** First, the aged trial balance includes the \$9,000 of January 4 receipts. That is a report-date difference: both records are right as of their own dates, so no entry is needed, but the aging must be rerun as of December 31. Writing it off would have charged \$9,000 of credit loss expense on balances that were collected four days later. Second, scanning the control account for postings that did not come from the subledger turns up one: an October 15 manual entry by the sales manager, debiting receivables and crediting sales for \$600, described as a "pricing correction" for Cub Outfitters. No invoice was issued, Cub's subledger account shows no such charge, and the credit department confirms Cub was billed at the contract price. The entry is unsupported and must be reversed. It is also a control finding: someone outside accounting could post directly to a control account and to revenue, and that should be reported to the controller, not only corrected.

**A shipment is missing from both records.** The shipping log shows the December 31 shipment to Black Bear Sports. Under FOB shipping point terms, control passed to the customer at shipment, so the sale and receivable [belong in 2026](../special-topics-and-transactions/revenue-recognition.md#satisfaction-at-a-point-in-time). Because it is missing from both the ledger and the subledger, no reconciliation could find it; only the shipping log does. This is a cutoff error, so it needs an entry, for both the revenue and the cost.

**The allowance used the wrong population.** The required allowance must be computed on the corrected aging as of December 31: the January 4 receipts restored to the 1-30 day bucket, the duplicate invoice removed from the 31-90 day bucket, and the Black Bear Sports invoice added to current balances.

<MultipleChoice>

Polar Co.'s allowance for credit losses had a credit balance of \$14,000 at January 1, Year 2, and \$18,000 at December 31, Year 2, after the year-end adjustment. Polar's Year 2 income statement reports credit loss expense of \$21,000. During Year 2, Polar reinstated and collected \$1,500 of accounts it had written off in Year 1. Gross receivables rose from \$300,000 to \$350,000 during the year. What amount of accounts did Polar write off during Year 2?

- \$17,000
  > This leaves out the recovery. Reinstating a written-off account credits the allowance, so the allowance had \$1,500 more to absorb write-offs.
- [o] \$18,500
  > \$14,000 + \$21,000 of expense + \$1,500 reinstated - \$18,000 ending balance.
- \$21,000
  > This assumes that write-offs equal credit loss expense, as under the direct write-off method. Under the allowance method, the expense sets the allowance's balance, and write-offs reduce it.
- \$26,500
  > This reverses the beginning and ending balances. The rollforward starts with the January 1 balance and ends with the December 31 balance.

The allowance rolls forward like any account: beginning balance + credit loss expense + recoveries reinstated - write-offs = ending balance. \$14,000 + \$21,000 + \$1,500 - write-offs = \$18,000, so write-offs are \$18,500. The change in gross receivables is not needed.

</MultipleChoice>

<MultipleChoice>

On December 31, Year 2, Polar Co. shipped goods to a customer FOB shipping point. The invoice price was \$10,000, and the goods cost \$6,000. Polar uses a perpetual inventory system and relieves inventory when it records an invoice. It invoiced the customer and recorded the sale on January 4, Year 3, and made no other entry for the shipment. If the error is not corrected, what is its effect on Polar's Year 2 gross profit and on its December 31, Year 2, inventory, respectively?

- No effect; overstated
  > This sees that the goods are still in the inventory records but misses the sale. Control passed at shipment, so Year 2 is missing \$10,000 of revenue and \$6,000 of cost of goods sold.
- Overstated; understated
  > This runs in the opposite direction, as if Polar had recorded a January sale in December. Here a December sale was left out.
- Understated; no effect
  > This misses that Polar relieves inventory only when it records the invoice. Until then, the \$6,000 of goods it no longer owns stays in its inventory records.
- [o] Understated; overstated
  > Gross profit is understated by \$4,000 (\$10,000 of revenue less \$6,000 of cost), and inventory is overstated by the \$6,000 of goods that belonged to the customer at year-end.

Under FOB shipping point terms, control passes when the goods ship, so the sale belongs in Year 2. Leaving it out understates revenue by \$10,000, cost of goods sold by \$6,000, and gross profit by \$4,000. Because Polar relieves inventory only when it records the invoice, its December 31 inventory still includes \$6,000 of goods it no longer owns, and receivables are understated by \$10,000.

</MultipleChoice>

### Corrected Schedules and Entries {/* #corrected-schedules-and-entries */}

| Trade receivables, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$200,000 |
| Add: credit sales per sales journal | 960,000 |
| Add: December 31 shipment invoiced in January | 10,000 |
| Add: recoveries reinstated | 1,000 |
| Less: collections on account | (914,000) |
| Less: credit memos | (22,000) |
| Less: write-offs | (8,000) |
| **Balance, December 31** | **\$227,000** |

| Balance per ledger | | Balance per subledger | |
|---|---:|---|---:|
| Balance | \$221,600 | Balance as run | \$210,500 |
| Less: CM-418 not posted | (4,000) | Add: January 4 receipts | 9,000 |
| Less: unsupported entry | (600) | Less: duplicate invoice 7731 | (2,500) |
| Add: December 31 shipment | 10,000 | Add: December 31 shipment | 10,000 |
| **Corrected** | **\$227,000** | **Corrected** | **\$227,000** |

| Age | Balance | Rate | Required |
|---|---:|---:|---:|
| Current | \$160,000 | 1% | \$1,600 |
| 1-30 days past due | 40,000 | 5% | 2,000 |
| 31-90 days past due | 18,000 | 10% | 1,800 |
| Over 90 days past due | 9,000 | 30% | 2,700 |
| **Total** | **\$227,000** | | **\$8,100** |

The allowance rolls forward from \$6,000, less \$8,000 of write-offs, plus the \$1,000 recovery, to a \$1,000 debit balance before adjustment. Bringing it to the required \$8,100 credit takes \$9,100 of credit loss expense, \$300 more than the staff proposed. Polar records:

```journal
Dec 31
Dr. Sales returns and allowances[cr] 4,000
    Cr. Accounts receivable[a] 4,000
```

```journal
Dec 31
Dr. Sales revenue[r] 600
    Cr. Accounts receivable[a] 600
```

```journal
Dec 31
Dr. Accounts receivable[a] 10,000
Dr. Cost of goods sold[x] 6,000
    Cr. Sales revenue[r] 10,000
    Cr. Inventory[a] 6,000
```

```journal
Dec 31
Dr. Credit loss expense[x] 9,100
    Cr. Allowance for credit losses[ca] 9,100
```

Polar reports receivables of \$227,000 less an allowance of \$8,100, or \$218,900 net. The staff's proposals would have charged \$18,400 to credit loss expense (\$8,800 plus the \$9,600 write-off), left the \$600 unsupported revenue in place, and missed the December 31 sale.

<MultipleChoice>

Polar Co.'s allowance for credit losses had a credit balance of \$9,000 at January 1, Year 2. During Year 2, Polar wrote off \$12,000 of accounts, and it reinstated and collected a \$2,000 account that it had written off in Year 1. At December 31, Year 2, the staff's aging, as run, calls for an allowance of \$12,500. A review finds that the aging lists a \$5,000 invoice more than 90 days past due twice; Polar's expected loss rate for that bucket is 30%. What amount should Polar report as credit loss expense for Year 2?

- [o] \$12,000
  > The corrected aging requires \$11,000 (\$12,500 - 30% of \$5,000). Before adjustment, the allowance has a \$1,000 debit balance (\$9,000 - \$12,000 + \$2,000), so the expense is \$12,000.
- \$13,500
  > This uses the aging as run. The duplicate invoice adds \$1,500 (30% of \$5,000) to the required allowance, so the allowance must be computed on the corrected aging.
- \$14,000
  > This leaves out the recovery. Reinstating the account credits the allowance by \$2,000, which reduces the expense needed to reach the required balance.
- \$16,000
  > This subtracts the recovery as if it were another write-off. Reinstating a written-off account debits receivables and credits the allowance, so it increases the allowance.

Roll the allowance forward first: \$9,000 - \$12,000 of write-offs + \$2,000 reinstated = a \$1,000 debit balance before adjustment. The required balance comes from the corrected aging, \$12,500 - \$1,500 = \$11,000. Reaching an \$11,000 credit from a \$1,000 debit takes \$12,000 of expense.

```journal
Dec 31, Year 2
Dr. Credit loss expense[x] 12,000
    Cr. Allowance for credit losses[ca] 12,000
```

</MultipleChoice>

<MultipleChoice>

Before its year-end adjustments, Panda Industries' receivables control account shows \$412,000 at December 31, Year 2, and its allowance for credit losses has a credit balance of \$3,000. The receivables reconciliation and the cutoff review find three errors:

| Item | Amount |
|---|---:|
| Approved credit memo entered in the subledger; its posting to the ledger failed | \$5,000 |
| Manual entry debiting receivables and crediting sales, with no invoice or other support | 8,000 |
| Sale shipped FOB shipping point December 30, invoiced and recorded January 3, Year 3 | 21,000 |

Panda's expected credit loss rate is 2% of gross receivables. What amount should Panda report as net accounts receivable in its December 31, Year 2, balance sheet?

- \$403,760
  > This applies the 2% rate to the ledger as it stands. The ledger must first be corrected for the credit memo, the unsupported entry, and the missing sale.
- [o] \$411,600
  > Corrected receivables are \$420,000 (\$412,000 - \$5,000 - \$8,000 + \$21,000), and the allowance is 2% of that, \$8,400.
- \$417,000
  > This corrects receivables but leaves the allowance at its unadjusted \$3,000. The allowance must be raised to its required balance, 2% of the corrected receivables.
- \$419,440
  > This leaves the unsupported \$8,000 entry in receivables. An entry with no invoice behind it is reversed; it is not a receivable.

Correct the gross balance first, then compute the allowance on it. Receivables fall by the unposted credit memo and the unsupported entry and rise by the December 30 sale: \$412,000 - \$5,000 - \$8,000 + \$21,000 = \$420,000. The required allowance is \$8,400, so net receivables are \$411,600.

</MultipleChoice>

---

## Exercise 3: Kodiak Partners (Inventory) {/* #exercise-3-kodiak-partners-inventory */}

Kodiak Partners distributes camping gear and keeps perpetual inventory records at FIFO cost. On December 31, 2026, its staff counted everything in the warehouse, and the count was priced at the unit costs in the perpetual records. Who owns goods in transit and on consignment is covered in [Ownership of Goods](../assets/inventory.md#ownership-of-goods), and the inventory identity in [Rollforwards and Count Reconciliations](../assets/inventory.md#rollforwards-and-count-reconciliations).

### Source Data {/* #source-data-2 */}

| Balance at December 31 | Amount |
|---|---:|
| General ledger | \$261,300 |
| Perpetual records | 259,300 |
| Physical count, as tagged | 245,000 |

The ledger's activity for the year: beginning inventory of \$230,000 (agreed to the 2025 financial statements), purchases of \$1,460,000, returns to vendors of \$10,000, and cost of goods sold of \$1,418,700. The perpetual records agreed with the ledger at January 1. Receiving, shipping, and count records show:

1. Sleeping bags from Sloth Bear Textiles, cost \$8,000, shipped FOB shipping point on December 29 and arrived January 4. Kodiak recorded the invoice on December 30.
2. Lanterns from Cub Gear Co., cost \$5,000, shipped FOB destination on December 30 and arrived January 5. Kodiak recorded the invoice on December 31.
3. Backpacks from Moon Bear Supply, \$3,500 at the purchase order price, arrived December 30 (receiving report RR-6620) and were counted. No invoice had arrived by year-end, and nothing was recorded.
4. Camp stoves costing \$2,000 were returned to Panda Industries as defective on December 18 under debit memo DM-118. The warehouse removed them from the perpetual records, but the debit memo was never recorded in the ledger.
5. Kayaks that Kodiak holds on consignment for Sun Bear Boats, \$6,000 at Sun Bear's cost, were in the warehouse and were counted.
6. Goods costing \$9,000 that Kodiak has placed on consignment with Bear Valley Outfitters were not counted.

The count itself was well controlled: every tag was accounted for, and recounts of high-value items agreed.

### Staff Draft {/* #staff-draft-2 */}

The staff compared the count with the ledger and proposed writing the ledger down to the count:

```journal
Dec 31
Dr. Cost of goods sold[x] 16,300
    Cr. Inventory[a] 16,300
```

with this rollforward:

| Inventory, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$230,000 |
| Add: purchases | 1,460,000 |
| Less: returns to vendors | (10,000) |
| Less: cost of goods sold | (1,418,700) |
| Less: shrinkage | (16,300) |
| **Balance, December 31, per count** | **\$245,000** |

### Review Findings {/* #review-findings-2 */}

**Shrinkage is what is left over, not the whole difference.** Writing \$16,300 off as shrinkage, 6.7% of the count, treats every difference as goods lost or stolen. Before any amount is called shrinkage, the count must be adjusted to the goods Kodiak owns, and the records must be corrected for their own errors. Work the three comparisons in order.

**Perpetual records to ledger: \$2,000.** The ledger exceeds the perpetual records by exactly the debit memo. The stoves are gone and Panda Industries owes Kodiak a credit, so the perpetual records are right and the ledger is wrong. The ledger needs an entry, and the debit memo must also post to Panda's account in the payables subledger.

**Count to owned goods.** The count captured what was in the building, which is not the same as what Kodiak owns. The Sloth Bear sleeping bags (\$8,000) were Kodiak's from the moment they shipped FOB shipping point, and the goods at Bear Valley Outfitters (\$9,000) remain Kodiak's until Bear Valley sells them; both are added. The Sun Bear Boats kayaks (\$6,000) belong to the consignor and come out. Owned inventory is \$256,000. None of these needs an entry: the records already treat each item correctly.

**Records to owned goods.** Two items are wrong in both the perpetual records and the ledger. The Cub Gear lanterns shipped FOB destination and were still in transit at year-end, so Kodiak did not own them yet; recording the invoice on December 31 was a cutoff error that overstates both inventory and payables by \$5,000. The Moon Bear backpacks were received and owned at year-end but recorded nowhere; Kodiak accrues them at the purchase order price as goods received not invoiced. With both fixed, the perpetual records show \$257,800.

**The residual is shrinkage.** The corrected records (\$257,800) exceed the owned goods counted (\$256,000) by \$1,800, 0.7% of inventory. That is the shrinkage, and it should be traced to the item-level count differences before it is written off.

<MultipleChoice>

Kodiak Partners compares its December 31, Year 2, physical count with its perpetual records, which agree with its general ledger. Which of the following items requires an entry in Kodiak's general ledger?

- [o] Goods bought FOB destination and in transit, invoice recorded December 31
  > Kodiak did not own the goods until they arrived in January, so recording the purchase in December was a cutoff error. Inventory and payables are both overstated, and the ledger needs an entry to reverse them.
- Goods bought FOB shipping point and in transit, invoice recorded December 30
  > Kodiak owned these goods from the moment they shipped, so the records are right. The goods are added to the count, with no entry.
- Goods held on consignment for a supplier, which were counted
  > The goods belong to the supplier and are not in Kodiak's records. They are taken out of the count, with no entry.
- Goods Kodiak placed on consignment with a retailer, which were not counted
  > Kodiak still owns the goods, and its records include them. They are added to the count, with no entry.

Adjusting the count to the goods Kodiak owns and correcting the records are separate steps. Goods in transit to Kodiak under FOB shipping point terms and goods out on consignment are added to the count, and goods held for others are taken out of it; the records already treat all three correctly. A purchase recorded before Kodiak owned the goods is an error in the records, so the ledger needs an entry.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners' general ledger shows inventory of \$148,500 at December 31, Year 2, and its perpetual records show \$146,000. The difference is a \$2,500 shipment of defective stoves returned to Panda Industries on December 18 under Kodiak's debit memo. The warehouse removed the stoves from the perpetual records, but the debit memo was recorded in neither the general ledger nor the payables subledger. Panda has not yet issued a credit memo. Which of the following should Kodiak do?

- Add the stoves back to the perpetual records to agree with the ledger
  > This fixes the wrong record. The stoves are gone, so the perpetual records are right, and changing them would make both records wrong.
- Write the \$2,500 off to cost of goods sold as inventory shrinkage
  > Shrinkage is goods lost or stolen. These goods were returned, and Panda owes Kodiak a credit for them, so the amount reduces payables, not income.
- Wait for Panda's credit memo before recording the return
  > Kodiak's debit memo is the source document for a return that has happened. Panda's delay is a timing difference on the vendor's side, not a reason to leave Kodiak's books wrong.
- [o] Record the debit memo in the ledger and in Panda's payables account
  > The ledger is wrong, so it needs the entry, and the debit memo must also post to Panda's account in the payables subledger, or the payables reconciliation will be off by \$2,500.

When the perpetual records and the ledger disagree, the record that matches the source document is right. The debit memo shows the stoves went back to Panda, so the ledger is corrected, and the payables subledger with it:

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 2,500
    Cr. Inventory[a] 2,500
```

</MultipleChoice>

### Corrected Reconciliation, Rollforward, and Entries {/* #corrected-reconciliation-rollforward-and-entries */}

| Perpetual records | | Physical count | |
|---|---:|---|---:|
| Balance | \$259,300 | As tagged | \$245,000 |
| Less: Cub Gear lanterns | (5,000) | Add: Sloth Bear goods in transit | 8,000 |
| Add: Moon Bear backpacks | 3,500 | Add: goods at Bear Valley Outfitters | 9,000 |
| Less: shrinkage (the residual) | (1,800) | Less: Sun Bear Boats kayaks | (6,000) |
| **Corrected** | **\$256,000** | **Owned inventory** | **\$256,000** |

| Inventory, 2026 | Amount |
|---|---:|
| Balance, January 1 | \$230,000 |
| Add: purchases (\$1,460,000 - \$5,000 + \$3,500) | 1,458,500 |
| Less: returns to vendors (\$10,000 + \$2,000) | (12,000) |
| Less: cost of goods sold | (1,418,700) |
| Less: shrinkage | (1,800) |
| **Balance, December 31** | **\$256,000** |

The ledger moves from \$261,300 to \$256,000 through four entries in place of the staff's one:

```journal
Dec 31
Dr. Accounts payable[l] 2,000
    Cr. Inventory[a] 2,000
```

```journal
Dec 31
Dr. Accounts payable[l] 5,000
    Cr. Inventory[a] 5,000
```

```journal
Dec 31
Dr. Inventory[a] 3,500
    Cr. Goods received not invoiced[l] 3,500
```

```journal
Dec 31
Dr. Cost of goods sold[x] 1,800
    Cr. Inventory[a] 1,800
```

Total cost of goods sold is \$1,420,500. The staff's entry would have overstated it by \$14,500, understated inventory by \$11,000, and left liabilities overstated by a net \$3,500: \$7,000 too much in payables for the return and the lanterns, and \$3,500 too little for the backpacks.

<MultipleChoice>

Kodiak Partners counted its warehouse on December 31, Year 2, and priced the count, as tagged, at \$180,000. The count included \$6,000 of goods Kodiak holds on consignment for a supplier. It did not include \$9,000 of Kodiak's goods out on consignment at a retailer or \$4,000 of goods Kodiak bought FOB shipping point that were in transit at year-end. Kodiak's perpetual records, which agree with the ledger and include the goods in transit, show \$191,300. They are correct except that a \$2,500 return of defective goods to a vendor on December 20 was never recorded. What amount should Kodiak record as inventory shrinkage for Year 2?

- [o] \$1,800
  > Owned goods are \$187,000 (\$180,000 - \$6,000 + \$9,000 + \$4,000), and the corrected records are \$188,800 (\$191,300 - \$2,500). The \$1,800 left over is shrinkage.
- \$4,300
  > This adjusts the count but not the records. The unrecorded return is a recording error with its own entry against the vendor's payable, not goods that went missing.
- \$5,800
  > This leaves out the goods in transit. Kodiak bought them FOB shipping point, so it owned them from the moment they shipped.
- \$10,800
  > This leaves out the goods at the retailer. A consignor keeps ownership of consigned goods until the consignee sells them.

First adjust the count to the goods Kodiak owns: remove the supplier's consigned goods and add Kodiak's goods at the retailer and in transit, for \$187,000. Then correct the records for their own error, the unrecorded return, for \$188,800. Only the residual, \$1,800, is shrinkage.

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 2,500
    Cr. Inventory[a] 2,500
```

```journal
Dec 31, Year 2
Dr. Cost of goods sold[x] 1,800
    Cr. Inventory[a] 1,800
```

</MultipleChoice>

<MultipleChoice>

Panda Industries uses a periodic inventory system. For Year 2, its records show correct beginning inventory of \$140,000, purchases of \$860,000, and ending inventory of \$170,000 from a physical count of the goods in its warehouse on December 31, Year 2. A cutoff review finds:

| Item | Cost |
|---|---:|
| Goods shipped FOB destination December 30, received January 4, Year 3; invoice recorded as a Year 2 purchase | \$12,000 |
| Goods received and counted December 29; invoice recorded as a Year 3 purchase | 7,000 |
| Goods shipped FOB shipping point December 30, received January 3, Year 3; invoice recorded as a Year 2 purchase | 4,000 |

What amount should Panda report as cost of goods sold for Year 2?

- [o] \$821,000
  > Purchases are \$855,000 (\$860,000 - \$12,000 + \$7,000), and ending inventory is \$174,000 (\$170,000 + \$4,000 in transit): \$140,000 + \$855,000 - \$174,000.
- \$825,000
  > This corrects purchases but leaves ending inventory at the count. Panda owned the goods shipped FOB shipping point while they were in transit, so they are added to the count.
- \$830,000
  > This uses the records as they stand. Two of the three items are cutoff errors in purchases, and the third is owned inventory missing from the count.
- \$833,000
  > This leaves the FOB destination goods in purchases. Panda did not own them until they arrived in January, so they are a Year 3 purchase.

In a periodic system, cost of goods sold is beginning inventory plus purchases less ending inventory, so a cutoff error in either purchases or the count flows straight into it. Corrected purchases are \$855,000, corrected ending inventory is \$174,000, and cost of goods sold is \$140,000 + \$855,000 - \$174,000 = \$821,000.

</MultipleChoice>

---

## Exercise 4: Grizzly Inc. (Property, Plant, and Equipment) {/* #exercise-4-grizzly-inc-property-plant-and-equipment */}

Grizzly Inc. makes granola and trail mix. Its fixed asset register is the subledger for property, plant, and equipment: it computes depreciation each month, and the total is posted to the general ledger. Grizzly uses straight-line depreciation with no salvage value, from the month an asset is placed in service through the month it is sold or retired, and it records impairment losses in accumulated depreciation, as in the [impairment example in Property, Plant, and Equipment](../assets/property-plant-and-equipment.md#impairment-of-assets-held-for-use). The same chapter's [rollforward](../assets/property-plant-and-equipment.md#rollforwards-and-subledger-reconciliations) ends with the balances Grizzly carries into 2026.

### Source Data {/* #source-data-3 */}

| January 1, 2026 | Cost | Accumulated depreciation |
|---|---:|---:|
| Land | \$100,000 | |
| Buildings (40-year life) | 500,000 | \$150,000 |
| Equipment (10-year lives) | 350,000 | 185,000 |
| Construction in progress | 40,000 | |
| **Total** | **\$990,000** | **\$335,000** |

Equipment includes a packaging machine (cost \$150,000, accumulated depreciation \$60,000), a forklift (\$25,000, fully depreciated), and a mixer (\$40,000, accumulated depreciation \$28,000). The rest cost \$135,000, with accumulated depreciation of \$72,000 and annual depreciation of \$13,500. The year's events:

1. **Trucks.** On March 1, Grizzly bought two delivery trucks for \$120,000 (5-year life).
2. **Warehouse addition.** Construction in progress held \$40,000 of 2025 costs for a warehouse addition. Grizzly paid \$160,000 more in 2026, and the addition was placed in service on October 1 (40-year life).
3. **Mixer.** Sold on June 30 for \$7,000 cash.
4. **Forklift.** Scrapped in November with no proceeds; the plant manager sent a retirement form to the fixed asset clerk.
5. **Packaging machine.** At December 31, after the year's depreciation, its carrying amount is \$75,000. Its undiscounted future cash flows are \$60,000 and its fair value is \$45,000, so Grizzly recorded a \$30,000 impairment loss in the ledger.

At December 31, the ledger and the register show:

| Class | Ledger cost | Register cost | Ledger accum. depr. | Register accum. depr. |
|---|---:|---:|---:|---:|
| Land | \$100,000 | \$100,000 | | |
| Buildings | 700,000 | 660,000 | \$163,500 | \$163,500 |
| Equipment | 430,000 | 405,000 | 237,500 | 180,500 |
| **Total** | **\$1,230,000** | **\$1,165,000** | **\$401,000** | **\$344,000** |

The ledger shows depreciation expense of \$64,000 (posted from the register), the \$30,000 impairment loss, and a \$5,000 loss on the sale of the mixer.

### Staff Draft {/* #staff-draft-3 */}

The staff built the rollforward from the ledger's activity:

| | Cost | Accumulated depreciation | Net |
|---|---:|---:|---:|
| Beginning balance | \$990,000 | \$(335,000) | \$655,000 |
| Additions | 280,000 | | 280,000 |
| Depreciation | | (64,000) | (64,000) |
| Impairment | | (30,000) | (30,000) |
| Disposals | (40,000) | 28,000 | (12,000) |
| **Ending balance per ledger** | **\$1,230,000** | **\$(401,000)** | **\$829,000** |

and compared net book value with the register: "Ledger \$829,000, register \$821,000. The \$8,000 difference is under 1% of net PP&E and is immaterial. Update the register to agree with the ledger next year."

<MultipleChoice>

Grizzly Inc.'s fixed asset register is the subledger for its equipment, and Grizzly records impairment losses in accumulated depreciation. At December 31, Year 2, the register and the general ledger show the same net book value for equipment, \$412,000, but the ledger's cost and accumulated depreciation are each \$18,000 higher than the register's. Which of the following errors, if it were the only one, would explain the differences?

- A new machine costing \$18,000 recorded only in the ledger
  > This would raise the ledger's cost but not its accumulated depreciation, so the ledger's net book value would be \$18,000 higher than the register's.
- An \$18,000 impairment loss recorded only in the ledger
  > Recorded in accumulated depreciation, an impairment raises it without changing cost, so the ledger's net book value would be \$18,000 lower.
- [o] A fully depreciated truck removed only from the register
  > Retiring a fully depreciated asset removes equal amounts of cost and accumulated depreciation. Recorded only in the register, it leaves the ledger's cost and accumulated depreciation each \$18,000 higher, with the same net book value.
- Depreciation of \$18,000 posted twice to the ledger
  > This raises the ledger's accumulated depreciation without changing cost, so the ledger's net book value would be \$18,000 lower.

Reconcile cost and accumulated depreciation separately, because a net comparison misses any error that moves both by the same amount. Of these errors, only the retirement of a fully depreciated asset does that. If the truck was in fact scrapped, the ledger is wrong and needs the entry:

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 18,000
    Cr. Equipment[a] 18,000
```

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s fixed asset register is the subledger for its property, plant, and equipment, and it computes the depreciation that Grizzly posts to its general ledger. At December 31, Year 2, the register's net book value is \$8,000 less than the ledger's, under 1% of net property, plant, and equipment. Grizzly's materiality for the financial statements is \$60,000. What should Grizzly do about the difference?

- [o] Trace it to individual assets and correct the record that is wrong
  > A subledger is corrected item by item from source documents. Tracing the difference shows which record is wrong for each asset, and whether a register error has flowed into the ledger's depreciation.
- Make no change, because the difference is below materiality
  > A small net difference can be built from large differences in cost and accumulated depreciation running in both directions. It must be explained before its size means anything.
- Adjust the register's totals so that they agree with the ledger
  > Forcing the register to a total copies any ledger errors into it, such as a retired asset the ledger still carries, and spreads the rest over assets without knowing which ones they belong to.
- Adjust the ledger to agree with the register, which holds the detail
  > The register is not automatically right. Some differences may be ledger errors and others register errors; only tracing each one shows which record to fix.

Never force one record to the other's total. Reconcile cost and accumulated depreciation separately, by class and by asset, trace each difference to its source documents, and correct the record that is wrong. Because the ledger takes its depreciation from the register, a register error found this way may also need a ledger entry for depreciation.

</MultipleChoice>

### Review Findings {/* #review-findings-3 */}

**A rollforward built from the ledger's own postings proves nothing.** It agrees with the ledger by construction. Rebuild each line from its source: the truck invoice, the construction project ledger, the bill of sale, the retirement form, the depreciation schedule, and the impairment analysis.

**Net agreement hides gross differences.** The \$8,000 net difference is made of a \$65,000 difference in cost and a \$57,000 difference in accumulated depreciation. Reconcile each column, and each asset class, separately. The four items below explain both columns, and each is a specific error with a specific fix.

**The forklift is still in the ledger.** The register removed it, but no journal entry was posted. Cost and accumulated depreciation are each overstated by \$25,000. Net book value is unaffected, which is exactly why a net comparison missed it. This is a ledger error.

**The mixer's disposal entry used the wrong accumulated depreciation.** The register charged \$2,000 of depreciation for January through June (\$4,000 × 6/12), and that amount was posted to the ledger. But the disposal entry removed only the \$28,000 balance from January 1. At the sale date accumulated depreciation was \$30,000, the book value was \$10,000, and the loss on a \$7,000 sale is \$3,000, not \$5,000. This is a ledger error: accumulated depreciation and the loss are each overstated by \$2,000.

**The register is missing \$40,000 of the warehouse addition.** The ledger correctly transferred all \$200,000 from construction in progress to buildings on October 1, but the register recorded only the \$160,000 paid in 2026. The register is wrong and is corrected directly. Because the ledger takes its depreciation from the register, the error flowed through: the register charged \$1,000 on the addition for October through December (\$160,000 ÷ 40 × 3/12), against \$1,250 on the full \$200,000. The ledger needs a \$250 entry.

**The impairment is missing from the register.** The ledger recorded it correctly, so this is a register error with no ledger entry. It still matters: left alone, the register would depreciate the packaging machine at \$15,000 in 2027 instead of \$9,000 (its \$45,000 new carrying amount over the remaining 5 years), and the 2027 ledger would be wrong.

**The rest agrees with its sources.** The trucks cost \$120,000 and were depreciated for 10 months, \$20,000 (\$120,000 ÷ 5 × 10/12). Depreciation for the year should be \$64,250: \$13,750 on buildings (\$12,500 plus \$1,250 on the addition) and \$50,500 on equipment (\$15,000, \$2,000, \$13,500, and \$20,000).

<MultipleChoice>

In November, Year 2, Grizzly Inc. scrapped a conveyor and received nothing for it. The conveyor cost \$40,000, and its accumulated depreciation was \$34,000, including depreciation through November that was posted from the fixed asset register. The fixed asset clerk removed the conveyor from the register, but no journal entry was posted to the general ledger. Ignore income taxes. If the error is not corrected, what is its effect on net property, plant, and equipment in Grizzly's December 31, Year 2, ledger and on its Year 2 net income, respectively?

- No effect; no effect
  > This would be right for a fully depreciated asset, like the forklift in this exercise, whose cost and accumulated depreciation offset. The conveyor still had a \$6,000 book value when it was scrapped.
- Overstated; no effect
  > This sees the leftover book value but not the missing loss. Writing off the conveyor's \$6,000 book value is a loss in Year 2.
- Overstated; understated
  > This sees the leftover book value but runs the income effect the wrong way. The missing entry is a loss, and leaving out a loss makes net income higher than it should be, not lower.
- [o] Overstated; overstated
  > The ledger still carries the conveyor's \$6,000 book value (\$40,000 - \$34,000), and the \$6,000 loss on scrapping it was never recorded.

Scrapping an asset removes its cost and accumulated depreciation, and when nothing is received, its book value becomes a loss. Without the entry, net property, plant, and equipment and Year 2 net income are both overstated by \$6,000.

```journal
Nov 30, Year 2
Dr. Accumulated depreciation[ca] 34,000
Dr. Loss on disposal of equipment[lo] 6,000
    Cr. Equipment[a] 40,000
```

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s fixed asset register computes depreciation, which Grizzly posts to its general ledger. At December 31, Year 2, after recording Year 2 depreciation, a machine had a cost of \$128,000, accumulated depreciation of \$64,000, and 4 years of remaining useful life with no salvage value. Its undiscounted future cash flows were \$50,000 and its fair value was \$40,000, so Grizzly recorded an impairment loss in the ledger. The register was not updated. What amount should Grizzly report as depreciation on the machine for Year 3?

- \$5,000
  > This spreads the new carrying amount over the machine's original 8-year life. After an impairment, the written-down amount is depreciated over the remaining useful life of 4 years.
- [o] \$10,000
  > The impairment writes the machine down to its \$40,000 fair value, which becomes its new cost basis, depreciated over the 4 remaining years.
- \$12,500
  > This depreciates the \$50,000 of undiscounted cash flows. Those cash flows only decide whether the asset is impaired; the loss and the new basis use fair value.
- \$16,000
  > This is what the uncorrected register would compute from the \$64,000 carrying amount before the impairment. Unless the register is updated, it will overstate the ledger's depreciation by \$6,000 a year.

The \$64,000 carrying amount exceeds the \$50,000 of undiscounted cash flows, so the machine is impaired, and the loss is \$24,000 (\$64,000 - \$40,000). The \$40,000 is the new basis, depreciated over the remaining 4 years at \$10,000 a year. Because Grizzly posts depreciation from the register, the register must record the impairment too, or the ledger will take \$16,000 a year from it.

</MultipleChoice>

### Corrected Rollforward and Entries {/* #corrected-rollforward-and-entries */}

The cost rollforward by class shows the transfer, which moves cost between classes without changing the total:

| Cost | Land | Buildings | Equipment | CIP | Total |
|---|---:|---:|---:|---:|---:|
| Beginning | \$100,000 | \$500,000 | \$350,000 | \$40,000 | \$990,000 |
| Additions | | | 120,000 | 160,000 | 280,000 |
| Transfers | | 200,000 | | (200,000) | 0 |
| Disposals | | | (65,000) | | (65,000) |
| **Ending** | **\$100,000** | **\$700,000** | **\$405,000** | **\$0** | **\$1,205,000** |

| Accumulated depreciation | Buildings | Equipment | Total |
|---|---:|---:|---:|
| Beginning | \$150,000 | \$185,000 | \$335,000 |
| Depreciation | 13,750 | 50,500 | 64,250 |
| Impairment | | 30,000 | 30,000 |
| Disposals | | (55,000) | (55,000) |
| **Ending** | **\$163,750** | **\$210,500** | **\$374,250** |

Net property, plant, and equipment is \$830,750 (\$1,205,000 - \$374,250). Both records reach those balances:

| | Cost | Accumulated depreciation |
|---|---:|---:|
| Per ledger | \$1,230,000 | \$401,000 |
| Forklift retired | (25,000) | (25,000) |
| Mixer disposal | | (2,000) |
| Depreciation on addition | | 250 |
| **Corrected ledger** | **\$1,205,000** | **\$374,250** |
| Per register | \$1,165,000 | \$344,000 |
| 2025 addition costs | 40,000 | |
| Depreciation on addition | | 250 |
| Impairment | | 30,000 |
| **Corrected register** | **\$1,205,000** | **\$374,250** |

Grizzly records three entries:

```journal
Dec 31
Dr. Accumulated depreciation[ca] 25,000
    Cr. Equipment[a] 25,000
```

```journal
Dec 31
Dr. Accumulated depreciation[ca] 2,000
    Cr. Loss on sale of equipment[lo] 2,000
```

```journal
Dec 31
Dr. Depreciation expense[x] 250
    Cr. Accumulated depreciation[ca] 250
```

The staff's plan to update the register to agree with the ledger would have put the scrapped forklift back into the register and forced the other differences onto assets without knowing which ones they belong to. A subledger is corrected item by item from source documents, never forced to a total.

<MultipleChoice>

On April 30, Year 2, Grizzly Inc. sold a machine for \$9,000 cash. The machine cost \$48,000, and its accumulated depreciation was \$36,000 at January 1, Year 2. Grizzly depreciates it straight-line at \$6,000 a year, from the month an asset is placed in service through the month it is sold, and depreciation for January through April was posted to the ledger. The disposal entry removed \$36,000 of accumulated depreciation and recorded a \$3,000 loss. What amount, if any, should Grizzly report as a loss on the sale in its Year 2 income statement?

- \$0
  > This takes a half year of depreciation (\$3,000), as a half-year convention would. Grizzly depreciates through the month of sale, so the machine gets four months, or \$2,000.
- [o] \$1,000
  > Accumulated depreciation at the sale date is \$38,000 (\$36,000 + \$6,000 × 4/12), so the book value is \$10,000, and selling for \$9,000 produces a \$1,000 loss.
- \$1,500
  > This stops depreciation at the end of March. Grizzly's policy includes the month of sale, so April's \$500 belongs in accumulated depreciation too.
- \$3,000
  > This is the loss the ledger recorded. The disposal entry removed only the January 1 balance of accumulated depreciation, though \$2,000 more had been posted for January through April.

At the sale date the machine's accumulated depreciation is \$38,000 and its book value \$10,000, so the loss is \$1,000. The ledger's disposal entry left \$2,000 in accumulated depreciation for a machine Grizzly no longer owns and overstated the loss by the same amount. One entry fixes both:

```journal
Dec 31, Year 2
Dr. Accumulated depreciation[ca] 2,000
    Cr. Loss on sale of equipment[lo] 2,000
```

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s equipment records for Year 2 show:

| | Cost | Accumulated depreciation |
|---|---:|---:|
| Balance, January 1 | \$480,000 | \$210,000 |
| Balance, December 31 | 530,000 | 236,000 |

During Year 2, Grizzly bought equipment for \$90,000, transferred a \$30,000 completed project from construction in progress to equipment, and recorded depreciation of \$48,000. Its only disposal was the sale of a machine for \$41,000 cash. What amount, if any, should Grizzly report as a loss on the sale?

- \$0
  > This leaves the \$30,000 transfer out of the cost rollforward, which puts the machine's cost at \$40,000 and shows a gain. The transfer added to equipment, so the machine removed must have cost \$70,000.
- \$3,000
  > This uses the \$26,000 increase in accumulated depreciation as the amount removed for the machine. Depreciation added \$48,000, so the machine took \$22,000 out with it.
- [o] \$7,000
  > The machine cost \$70,000 (\$480,000 + \$90,000 + \$30,000 - \$530,000) and carried \$22,000 of accumulated depreciation (\$210,000 + \$48,000 - \$236,000), so its \$48,000 book value exceeds the proceeds by \$7,000.
- \$29,000
  > This compares the proceeds with the machine's cost and ignores its accumulated depreciation. A gain or loss is measured against book value.

Solve each rollforward for its disposal line. Cost: \$480,000 + \$90,000 + \$30,000 - disposals = \$530,000, so the machine cost \$70,000. Accumulated depreciation: \$210,000 + \$48,000 - disposals = \$236,000, so \$22,000 was removed. The book value is \$48,000, and the sale for \$41,000 produces a \$7,000 loss.

</MultipleChoice>

---

## Exercise 5: Grizzly Inc. (Payables and Accrued Liabilities) {/* #exercise-5-grizzly-inc-payables-and-accrued-liabilities */}

The same close covers Grizzly's payables. Its accounts payable subledger lists each vendor's open invoices, and its accrued liabilities account is supported by a schedule. At year-end Grizzly also accrues goods received but not yet invoiced (GRNI) from its unmatched receiving reports. Reconciling the vendor subledger to the ledger is taught in [Reconciling Payables to the General Ledger](../liabilities/current-liabilities-and-contingencies.md#reconciling-payables-to-the-general-ledger), and the auditor's version of the completeness search in [The Search for Unrecorded Liabilities](../../aud/auditing-specific-accounts-and-transactions/auditing-payables-and-expenses.md#the-search-for-unrecorded-liabilities).

### Source Data {/* #source-data-4 */}

1. **Vendor statement.** Sun Bear Packaging, which supplies cartons and film, reports a balance of \$57,600 at December 31. Grizzly's subledger shows \$31,200 for Sun Bear Packaging.
2. **Check 8812.** Grizzly recorded and mailed a \$12,000 check to Sun Bear Packaging on December 30. It cleared the bank on January 6.
3. **Invoice SB-5521.** Dated December 29, \$7,800, for film shipped FOB shipping point that day. The film arrived January 4, and the invoice arrived January 6. Grizzly had not recorded it at year-end.
4. **Debit memo DM-77.** Grizzly returned \$2,400 of damaged cartons to Sun Bear Packaging on December 22 and recorded the debit memo.
5. **Invoice SB-5480.** A \$4,200 Sun Bear Packaging invoice that Grizzly's payables clerk posted on December 10 to the account of Sun Bear Plastics, a different vendor.
6. **Ledger and subledger.** The payables subledger totals \$486,500; the ledger control account shows \$475,000. The accrued liabilities account shows \$48,000; the supporting schedule lists accrued wages of \$38,000 and accrued interest of \$6,000.
7. **Payables system records.** The void register shows check 8790 to Panda Industries for \$5,500, lost in the mail, stopped and voided on December 15, and replaced by check 8801, which cleared December 28. A \$4,000 invoice from Bruin Freight was entered in the payables system with ledger account 2100, Accrued liabilities. A December 28 manual entry in the ledger debits payables and credits inventory for \$2,000, a credit memo from Black Bear Farms for spoiled oats.
8. **Receiving reports.** Reports for goods received through December 30 with no invoice matched: RR-4410, Black Bear Farms, \$6,000; RR-4415, Honey Bear Apiaries, \$3,200; RR-4419, Cub Nut Co., \$4,500. The payables system shows Honey Bear's invoice for RR-4415 entered on December 31.
9. **Unpaid invoices on hand in January.** Ursa Legal LLP, dated January 14, \$9,500, "services rendered December 2026"; and Cub Nut Co., dated January 5, \$5,000, for almonds shipped FOB shipping point January 5.

### Staff Draft {/* #staff-draft-4 */}

The vendor statement reconciliation:

| Sun Bear Packaging | Amount |
|---|---:|
| Balance per vendor statement | \$57,600 |
| Less: check 8812 in transit | (12,000) |
| Less: invoices SB-5521 and SB-5480, not recorded by Grizzly | (12,000) |
| Less: DM-77, not recorded by vendor | (2,400) |
| **Balance per Grizzly** | **\$31,200** |

The staff proposed recording both invoices (\$12,000 to inventory and payables) and reversing DM-77 "to agree with the vendor."

The subledger reconciliation:

| Item | Amount |
|---|---:|
| Balance per subledger | \$486,500 |
| Balance per ledger | 475,000 |
| **Difference** | **\$11,500** |
| Void of check 8790; a replacement was issued, so reverse the void in the subledger | \$5,500 |
| Bruin Freight invoice coded to accrued liabilities; still a current liability, no entry | 4,000 |
| Black Bear Farms credit memo, ledger only; enter it in the subledger | 2,000 |
| **Total** | **\$11,500** |

The staff accrued GRNI of \$13,700 from the receiving report list and reported that a search of January payments over \$5,000 found no unrecorded liabilities.

<MultipleChoice>

Grizzly Inc. enters vendor invoices in its payables system, which posts each one to the vendor's account in the subledger and to the ledger account the clerk codes. At December 31, Year 2, the payables subledger exceeds the accounts payable control account by \$3,000, and the accrued liabilities account shows \$52,000 against a supporting schedule of accrued wages and interest totaling \$49,000. Both differences come from one \$3,000 invoice from Bruin Freight that the clerk coded to accrued liabilities. Which of the following should Grizzly do?

- Make no entry, since both accounts are current liabilities
  > Total current liabilities are right, but accounts payable and accrued liabilities are separate lines on the balance sheet, and each account must agree with its own support.
- [o] Reclassify the invoice to accounts payable
  > The invoice is an amount owed to a vendor, correctly in the subledger. The ledger is wrong, so one reclassification entry clears both differences.
- Add the invoice to the accrued liabilities schedule
  > This makes the schedule agree with the ledger by making both wrong. An invoiced amount owed to a vendor is a payable, not an accrual.
- Delete the invoice from the payables subledger
  > The subledger is right: Grizzly owes Bruin Freight \$3,000. Deleting the invoice would make the payables records agree by making both wrong.

The same \$3,000 explains both reconciliations, and in each one the ledger is the record that is wrong. Reclassifying the invoice brings accounts payable into agreement with the subledger and accrued liabilities into agreement with the schedule:

```journal
Dec 31, Year 2
Dr. Accrued liabilities[l] 3,000
    Cr. Accounts payable[l] 3,000
```

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s staff searched for unrecorded liabilities at December 31, Year 2, by reviewing payments over \$5,000 made in January, Year 3, and found none. A reviewer later found an unpaid \$9,500 invoice from Ursa Legal LLP, dated January 14, Year 3, for services rendered in December, Year 2, that had not been accrued. Which of the following procedures would most likely have found it?

- Reviewing all January payments, not only those over \$5,000
  > The invoice was still unpaid, so no review of payments, however broad, would have reached it.
- Reconciling the payables subledger to the general ledger
  > The invoice was in neither record, so the two agree. A reconciliation finds only differences between the records it compares.
- Recomputing the accrued wages and interest on the schedule
  > Recomputing the items on the schedule tests their amounts, not whether the schedule is complete. The legal fees are not on it.
- [o] Reviewing unpaid invoices received after year-end
  > Invoices received after year-end, paid or not, show obligations for goods and services received by December 31. The Ursa Legal invoice is dated in January but is for December services.

A search for unrecorded liabilities looks at both payments after year-end and unpaid invoices received after year-end, without a threshold that skips small items. The legal services were rendered in December, so the fees are a Year 2 expense:

```journal
Dec 31, Year 2
Dr. Legal fees expense[x] 9,500
    Cr. Accrued liabilities[l] 9,500
```

</MultipleChoice>

### Review Findings {/* #review-findings-4 */}

**Check 8812 is a timing difference.** Grizzly paid on December 30; Sun Bear Packaging will record the payment when it arrives. The January 6 clearing confirms it. No entry.

**SB-5521 is an unrecorded liability.** The film shipped FOB shipping point on December 29, so Grizzly owned it, and owed for it, at year-end, even though it arrived in January. The staff was right to record it. The film also belongs in Grizzly's year-end inventory as goods in transit.

**SB-5480 is already recorded.** It sits in Sun Bear Plastics' account. Recording it again would double count \$4,200 and invite a duplicate payment. This is a subledger error: move the invoice to Sun Bear Packaging's account, with no ledger entry. Before calling any invoice unrecorded, search the whole subledger and the GRNI listing for it.

**DM-77 is the vendor's timing, not Grizzly's error.** Grizzly returned the cartons and recorded the debit memo; Sun Bear Packaging has not yet issued its credit. Reversing the memo would put \$2,400 back into payables and inventory for cartons Grizzly no longer has. The response is to ask the vendor for its credit memo.

**The void is right; the ledger missed it.** The original check was stopped and never cleared, and the replacement cleared once, so Grizzly paid the invoice once. The subledger shows that. The ledger recorded both checks but not the void, so both cash and payables are understated by \$5,500. This is a ledger error, and it should also surface on the December bank reconciliation, where check 8790 either leaves a \$5,500 difference or sits on the outstanding check list although payment on it was stopped.

**The Bruin Freight invoice is in the wrong ledger account.** Payables and accrued liabilities are separate lines on the balance sheet, and the accrued liabilities account must agree with its schedule. It does not: \$48,000 against \$44,000, the same \$4,000. This is a ledger error that needs a reclassification.

**The Black Bear Farms credit memo belongs in the subledger.** The staff was right: the ledger is correct, and the subledger is corrected with no ledger entry.

**The GRNI list double counts RR-4415.** It was run on December 30, and Honey Bear's invoice was entered in payables on December 31. Goods received not invoiced are \$10,500 (\$6,000 + \$4,500). A GRNI list must be run at the same cutoff as the payables balance.

**The search for unrecorded liabilities was too narrow.** Searching only January payments over \$5,000 misses invoices that are still unpaid and smaller items. The unpaid invoices on hand include Ursa Legal's \$9,500 bill for December services, an expense of 2026 that must be accrued. The Cub Nut Co. invoice is for almonds shipped January 5, a 2027 purchase, and is correctly left out. With SB-5521, which the vendor statement turned up, unrecorded liabilities total \$17,300.

<MultipleChoice>

Grizzly Inc. accrues goods received but not invoiced (GRNI) at year-end from a list of receiving reports with no matched invoice. The list was run on December 30, Year 2, and totals \$13,700. It includes \$3,200 of goods whose invoice was entered in accounts payable on December 31. Goods costing \$2,100 were received on December 31, after the list was run, with no invoice. None of the goods has been paid for. What amount should Grizzly accrue as GRNI at December 31, Year 2?

- \$10,500
  > This removes the goods invoiced on December 31 but misses the goods received that day. A list run a day early is wrong in both directions.
- [o] \$12,600
  > The December 30 list of \$13,700, less the \$3,200 now in accounts payable, plus the \$2,100 received after the list was run.
- \$13,700
  > This accrues the list as run on December 30. By December 31, \$3,200 of it was already in accounts payable, and \$2,100 more had been received.
- \$15,800
  > This adds the December 31 receipt but keeps the goods invoiced that day, which would count \$3,200 in both GRNI and accounts payable.

A GRNI list must be run at the same cutoff as the payables balance it supplements. As of December 31, goods received and not invoiced are \$13,700 - \$3,200 + \$2,100 = \$12,600.

</MultipleChoice>

<MultipleChoice>

In December, Year 2, Grizzly Inc. stopped payment on a \$5,500 check to a supplier that was lost in the mail, voided it in its payables system, and issued a replacement check, which cleared the bank on December 28. The payables subledger shows the void, but the general ledger recorded both checks and not the void. Grizzly's current assets exceed its current liabilities. What is the effect of the error on Grizzly's December 31, Year 2, working capital and accounts payable, respectively?

- Understated; no effect
  > This sees the extra credit to cash but not the extra debit to payables. Each check recorded reduced both cash and accounts payable.
- Understated; understated
  > This sees that cash and payables are both understated but counts only the cash in working capital. Equal understatements of a current asset and a current liability offset.
- No effect; overstated
  > This runs the payables effect the wrong way. A void reinstates the payable the check paid; without it, the ledger shows the invoice paid twice, so payables are too low.
- [o] No effect; understated
  > Recording both checks without the void reduced cash and accounts payable by \$5,500 twice. Both are understated by \$5,500, so working capital is unchanged.

Voiding a check reverses its entry. Without the void, the ledger shows two payments for one invoice, so cash and accounts payable are each understated by \$5,500. Current assets and current liabilities are understated by the same amount, so working capital is unaffected, though the current ratio is not.

```journal
Dec 31, Year 2
Dr. Cash[a] 5,500
    Cr. Accounts payable[l] 5,500
```

</MultipleChoice>

### Corrected Reconciliations and Entries {/* #corrected-reconciliations-and-entries */}

| Grizzly's subledger | | Vendor statement | |
|---|---:|---|---:|
| Sun Bear Packaging | \$31,200 | Balance | \$57,600 |
| Add: SB-5521 | 7,800 | Less: check 8812 in transit | (12,000) |
| Add: SB-5480, moved from Sun Bear Plastics | 4,200 | Less: DM-77 not yet credited | (2,400) |
| **Corrected** | **\$43,200** | **Corrected** | **\$43,200** |

| Balance per ledger | | Balance per subledger | |
|---|---:|---|---:|
| Balance | \$475,000 | Balance | \$486,500 |
| Add: void of check 8790 | 5,500 | Less: Black Bear Farms credit memo | (2,000) |
| Add: Bruin Freight reclassified | 4,000 | | |
| Add: SB-5521 | 7,800 | Add: SB-5521 | 7,800 |
| **Corrected** | **\$492,300** | **Corrected** | **\$492,300** |

Accrued liabilities fall by the \$4,000 reclassification and rise by \$10,500 of GRNI and the \$9,500 legal accrual, from \$48,000 to \$64,000, which agrees with the completed schedule (\$38,000 + \$6,000 + \$10,500 + \$9,500). Grizzly records:

```journal
Dec 31
Dr. Cash[a] 5,500
    Cr. Accounts payable[l] 5,500
```

```journal
Dec 31
Dr. Accrued liabilities[l] 4,000
    Cr. Accounts payable[l] 4,000
```

```journal
Dec 31
Dr. Inventory[a] 7,800
    Cr. Accounts payable[l] 7,800
```

```journal
Dec 31
Dr. Inventory[a] 10,500
    Cr. Accrued liabilities[l] 10,500
```

```journal
Dec 31
Dr. Legal fees expense[x] 9,500
    Cr. Accrued liabilities[l] 9,500
```

The staff's version would have left total liabilities understated by only \$5,200 (\$551,100 against \$556,300), a small net figure built from errors of \$2,400 to \$9,500 running in both directions. As with fixed assets, the net is not the test; each item is.

<MultipleChoice>

Bear Co.'s search for unrecorded liabilities at December 31, Year 1, turns up the following items. None was recorded in Year 1 unless its description says so.

| Item | Amount |
|---|---:|
| Goods shipped FOB destination December 29 and received January 3 | \$7,000 |
| Electricity used in December, billed January 8 | 1,800 |
| Supplies received December 30; the invoice was posted in December to another vendor's account | 4,200 |
| Inventory received December 31, with no invoice yet | 5,500 |
| Consulting services performed January 2 to 9, billed January 10 | 3,000 |

What total amount should Bear add to its liabilities at December 31, Year 1?

- [o] \$7,300
  > The December electricity (\$1,800) and the inventory received on December 31 (\$5,500) are Year 1 obligations that are missing from the books.
- \$10,300
  > This adds the January consulting. The services were performed in Year 2, so they are a Year 2 expense, even though the bill arrived while the search was under way.
- \$11,500
  > This adds the \$4,200 supplies invoice, which is already recorded, though in the wrong vendor's account. That is a subledger error, fixed by moving the invoice; recording it again would count it twice.
- \$14,300
  > This adds the goods shipped FOB destination. Title passed when they arrived on January 3, so they are a Year 2 purchase.

A liability belongs in Year 1 when Bear received the goods or services, or took title to them, by December 31, whenever the invoice arrives. That covers the electricity and the inventory received on December 31, a goods-received-not-invoiced accrual: \$1,800 + \$5,500 = \$7,300.

```journal
Dec 31, Year 1
Dr. Utilities expense[x] 1,800
Dr. Inventory[a] 5,500
    Cr. Accrued liabilities[l] 7,300
```

</MultipleChoice>

<MultipleChoice>

At December 31, Year 2, Grizzly Inc.'s payables subledger shows \$20,500 owed to Panda Industries, and Panda's statement shows \$34,800. A review explains the difference:

| Item | Amount |
|---|---:|
| Grizzly's check mailed December 30, not yet received by Panda | \$6,000 |
| Panda invoice for goods shipped FOB shipping point December 28 and received January 3; not recorded by Grizzly | 4,500 |
| Panda invoice for goods shipped FOB destination December 31 and received January 4; not recorded by Grizzly | 2,700 |
| Grizzly's debit memo for goods returned December 27, not yet credited by Panda | 1,100 |

What amount should Grizzly's corrected subledger show as owed to Panda at December 31, Year 2?

- \$20,500
  > This accepts the subledger as it stands. The goods shipped FOB shipping point on December 28 were Grizzly's at year-end, so it owed for them.
- [o] \$25,000
  > The subledger's \$20,500 plus the \$4,500 invoice for goods Grizzly owned at year-end. The other items are Panda's to record or belong to Year 3.
- \$26,100
  > This reverses the debit memo to agree with Panda. Grizzly returned the goods and recorded the memo correctly; Panda has not yet issued its credit.
- \$27,700
  > This also records the invoice for goods shipped FOB destination. Grizzly did not own those goods, or owe for them, until they arrived in January.

Correct only the record that is wrong. The check in the mail and the debit memo are timing differences on Panda's side, and the FOB destination invoice is a Year 3 purchase. Only the FOB shipping point invoice is a liability Grizzly has not recorded: \$20,500 + \$4,500 = \$25,000. Panda's side reaches the same figure: \$34,800 - \$6,000 - \$2,700 - \$1,100 = \$25,000.

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Same date, right balances.** Each balance agrees to its report (trial balance, bank statement, aged trial balance, register, count, vendor statement), all as of the same date and cutoff, and the rollforward's beginning balance agrees to last period's closing balance.
- **Every line from a source.** Each rollforward line traces to a journal or document; journal totals are split into the parts that affect the account; nothing is a balancing figure.
- **Every item traced and classified.** Each reconciling item is supported and labeled as a ledger error, a subledger or outside-record error, a timing difference, a cutoff error, or unexplained.
- **Gross, not net.** Cost and accumulated depreciation, each aging bucket, and each vendor are reconciled separately; a net agreement is not a conclusion.
- **Outside the books.** Shipping and receiving records around year-end, count adjustments for ownership, vendor statements, and the search for unrecorded liabilities cover what both records may have missed.
- **Entries only where the ledger is wrong.** Subledger and outside-record errors are fixed where they occurred; timing differences get no entry.
- **Downstream effects.** The allowance is recomputed on the corrected aging, depreciation after register corrections, and the inventory count for purchases found in payables.
- **Follow-through.** Timing items clear next period; stale items (old outstanding checks, unapplied cash) are investigated; control findings are reported.

<MultipleChoice>

Polar Co. shipped goods to a customer FOB shipping point on December 31, Year 2, but recorded the sale in neither its receivables subledger nor its general ledger until it issued the invoice on January 5, Year 3. Which of the following procedures would most likely detect the error?

- [o] Comparing late-December shipping log entries with sales invoices
  > The shipping log is a record outside the books. Tracing shipments near year-end to invoices shows a December shipment that was invoiced in January.
- Reconciling the subledger total to the receivables control account
  > The sale is missing from both records, so they still agree. A reconciliation finds only differences between the records it compares.
- Footing the aged trial balance and tracing its total to the ledger
  > Footing confirms that the listed balances add up and agree with the ledger. It cannot show a sale that was never listed.
- Recomputing the allowance for credit losses on the corrected aging
  > The allowance is computed on the receivables that were recorded. Recomputing it does not test whether every sale was recorded.

A reconciliation cannot find what is in neither record. Cutoff errors like this one are found by comparing records from outside the books, such as shipping logs, with the sales recorded around year-end.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. uses a perpetual inventory system and counted its warehouse on December 31, Year 2. During its year-end payables review, it finds an unrecorded \$7,800 invoice for packaging film that was shipped FOB shipping point on December 29 and arrived January 4, Year 3. Grizzly records the invoice at December 31, debiting inventory and crediting accounts payable. Which other step does the correction require?

- Accrue the film as goods received but not invoiced
  > The invoice is now in accounts payable. Accruing the film as well would count the same \$7,800 liability twice, and the film was not received by year-end.
- Record the invoice again when the film arrives in January
  > The purchase is recorded once, when Grizzly took title on December 29. Recording it again on arrival would count it twice.
- Disclose the purchase in the notes as a subsequent event
  > The purchase is a Year 2 transaction, recognized in the Year 2 financial statements. It is not an event after the balance sheet date.
- [o] Add the film to the year-end count as goods in transit
  > The film was Grizzly's at year-end but was not in the warehouse to be counted. Unless it is added, comparing the count with the corrected records would show \$7,800 of false shrinkage.

A correction found in one reconciliation can change another. Under FOB shipping point terms, Grizzly owned the film from December 29, so the liability and the inventory both belong in Year 2. The inventory records now include the film, so the count must include it too, as goods in transit, before the two are compared.

</MultipleChoice>

## Common Traps {/* #common-traps */}

The most common trap is the plug, in either form: a residual booked to miscellaneous expense, or a rollforward line solved for instead of sourced. Both make the schedule agree and destroy its value as evidence. Close behind is accepting a small net difference: in Exercises 4 and 5, net differences of \$8,000 and \$5,200 were built from errors of up to \$40,000, and the forklift had no net effect at all.

The second trap is fixing the wrong record. The record that matches the source document is right, whichever it is. Reversing a valid credit memo, a valid void, or a debit memo the vendor has not yet processed makes the records agree by making both wrong. The mirror-image error is booking entries for timing items such as deposits in transit, outstanding checks, and payments in the mail.

The third trap is forgetting that a reconciliation cannot find what is in neither record. A December shipment invoiced in January, goods received with no invoice, and services billed weeks later turn up only in shipping logs, receiving reports, and post-year-end invoices. On the exam, a fact pattern that mentions shipping terms, receiving dates, or January invoices is pointing at cutoff.

Cutoff applies to payments, too. A check recorded as written on December 31 but held in the office until January has paid nothing: the company still has the cash and still owes the vendor. Holding checks this way flatters the current ratio of a company whose ratio is above 1, because it shrinks current assets and current liabilities by the same amount. At year-end, the held checks are added back to both cash and accounts payable.

<MultipleChoice>

Grizzly Inc.'s draft December 31, Year 2, balance sheet reports current assets of \$360,000 and current liabilities of \$240,000. A review finds that checks totaling \$60,000, payable to suppliers on account, were recorded on December 31 but held in the office and not mailed until January 8, Year 3. What is Grizzly's current ratio at December 31, Year 2, after correcting the error?

- [o] 1.40
  > Adding the \$60,000 back to cash and to accounts payable gives \$420,000 of current assets and \$300,000 of current liabilities.
- 1.50
  > This is the ratio as drafted. The checks had not been mailed, so Grizzly had not paid its suppliers at year-end.
- 1.67
  > This subtracts the \$60,000 from both totals again, as if the payment were recorded a second time. The correction reverses the payment, adding the amount back to both.
- 1.75
  > This adds the \$60,000 back to cash but not to accounts payable. Until the checks are mailed, Grizzly still owes its suppliers.

A check is a payment only when it leaves the company's control. Reversing the entry for the held checks adds \$60,000 to both current assets and current liabilities: \$420,000 ÷ \$300,000 = 1.40. Recording the checks early raised the ratio from 1.40 to 1.50, because equal reductions to both sides raise a ratio that is above 1.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. mailed a \$12,000 check to a supplier, in payment of an invoice on account, on December 30, Year 2, but recorded it in its cash disbursements journal on January 4, Year 3. The check cleared the bank on January 6. What is the effect of the error on Grizzly's December 31, Year 2, cash and accounts payable, respectively?

- Overstated; no effect
  > This sees that the payment is missing from cash but not that it also never reduced the payable. A payment on account reduces both.
- No effect; overstated
  > This takes cash as the bank's balance, which still included the \$12,000 at year-end. The balance sheet reports cash per the books, which should have recorded the check when it was mailed; at the bank, it is an outstanding check.
- [o] Overstated; overstated
  > The check left Grizzly's control on December 30, so it paid the supplier in Year 2. Recording it in January keeps \$12,000 in both cash and accounts payable at year-end.
- Understated; understated
  > This is the effect of the opposite error, a check recorded in December but held in the office until January. This check was mailed in December and recorded late.

A check is a payment when it leaves the company's control, here when it was mailed on December 30. Grizzly's books should show it in Year 2, and on the December bank reconciliation it is an outstanding check, because it cleared in January.

```journal
Dec 31, Year 2
Dr. Accounts payable[l] 12,000
    Cr. Cash[a] 12,000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| Rollforward | Beginning + increases - decreases = ending; every line from a source, none solved for |
| Subledger reconciliation | Two halves, each corrected for its own errors, ending at the same balance |
| Ledger error | Correct the general ledger |
| Subledger or outside-record error | Correct that record; no ledger entry |
| Timing difference | No entry if the cutoff is right; record in the right period if it is not |
| Unexplained difference | Investigate until explained; never plug; consider materiality and controls |
| Cash | Entries only for book-side items: bank charges, NSF checks, interest, bank collections, book errors |
| Receivables | Use collections on account, not total receipts; include recoveries; compute the allowance on the corrected aging |
| Inventory | Adjust the count to owned goods, correct the records, then shrinkage is the residual |
| PP&E | Reconcile cost and accumulated depreciation separately; register errors can flow into depreciation |
| Payables and accruals | Agreement does not prove completeness; accrue GRNI and search unpaid invoices for unrecorded liabilities |

<MultipleChoice>

Polar Co.'s staff prepared a rollforward of trade receivables for Year 2. The beginning balance agrees with the audited Year 1 financial statements, and credit sales, credit memos, and write-offs come from the sales journal, the credit memo register, and the approved write-off list. The staff entered collections on account as the amount that made the rollforward end at the general ledger balance of \$227,000. The cash receipts journal totals \$950,000. What does the rollforward's agreement with the ledger show about the ledger balance and the collections figure?

- [o] Nothing, since the solved line makes them agree by construction
  > A rollforward that solves for one of its lines agrees with the ledger by construction. Any error in the ledger is absorbed into the solved figure, so the agreement is evidence of nothing.
- That the ledger balance is right, since every other line is sourced
  > The sourced lines are only part of the test. The solved collections figure absorbs whatever difference exists, so the rollforward would agree whether the ledger is right or not.
- That collections are right, since the rollforward ties to the ledger
  > The collections figure was chosen to make the rollforward agree, so the agreement cannot confirm it. Collections on account come from the cash receipts journal.
- That both are right, if collections are less than total cash receipts
  > Total cash receipts include cash sales and other receipts that never touched receivables, so being smaller than the total does not show that a solved figure is right.

Each rollforward line comes from its own source. Polar should take collections on account from the cash receipts journal, separated from cash sales and other receipts, and include any recoveries reinstated. The rollforward then produces an ending balance that can be compared with the ledger, and a difference is where the investigation starts.

</MultipleChoice>

---

## Practice Questions {/* #practice-questions */}

1. Sloth Security's June 30 bank statement shows \$30,000. Deposits in transit are \$4,000 and outstanding checks \$6,500. The statement also shows a \$2,000 note receivable collected by the bank for Sloth, a \$30 service charge, and a \$900 customer check returned NSF, none of which Sloth has recorded. What is the adjusted cash balance, and what was the balance per books before adjustment?

2. Bruin Co.'s draft bank reconciliation shows an adjusted book balance \$1,260 higher than the adjusted bank balance. The draft subtracts a \$630 deposit in transit from the balance per bank. What is the likely cause of the difference, and what is wrong with recording the \$1,260 as miscellaneous expense?

3. Panda Industries begins the year with receivables of \$80,000. During the year, credit sales are \$500,000, credit memos \$6,000, and write-offs \$3,000. The cash receipts journal totals \$540,000, including cash sales and \$470,000 of collections on account. The collections include \$500 from a customer whose account was written off last year and reinstated. What ending balance does the rollforward support? The ledger shows \$104,000; what should the reviewer do?

4. Sun Bear Co.'s payables subledger totals \$150,000 and its ledger control account \$151,000. A review finds: (a) a \$2,000 invoice posted to the ledger twice, once by the interface and once by a manual entry; (b) a valid \$1,000 vendor credit memo posted to the ledger by journal entry but never entered in the subledger; and (c) a \$4,000 invoice for goods shipped FOB destination and received January 3, entered in both records with a December 31 date. Which items need a ledger entry, and what is the corrected payables balance?

5. Black Bear Supply's year-end count, as tagged, is \$100,000. It includes \$3,000 of goods held on consignment for another company. It excludes \$5,000 of goods bought FOB shipping point and in transit at year-end, \$4,000 of goods out on consignment at a retailer, and \$2,000 of goods sold FOB destination and in transit to the customer. What is the correct inventory? If the perpetual records, after correcting every recording error, show \$110,500, how much is shrinkage?

6. Accumulated depreciation begins the year at \$400,000. Depreciation is \$60,000, and an impairment loss of \$15,000 is recorded in accumulated depreciation. An asset with a cost of \$50,000 and a book value of \$10,000 at the date of sale (after its current-year depreciation) is sold. What is the ending balance of accumulated depreciation?

7. Polar Co.'s search for unrecorded liabilities at December 31 finds: (a) \$8,000 paid January 10 for inventory received December 28, not recorded at year-end; (b) \$6,000 paid January 12 for goods shipped FOB shipping point on January 3; (c) a \$2,500 invoice received January 15 for repairs performed in December; and (d) \$4,000 paid January 8 on an invoice recorded in payables in December. How much should Polar accrue?

8. Grizzly Inc.'s receivables reconciliation has shown an unexplained difference every month this year, growing from \$200 in January to \$4,800 in June, always with the ledger higher than the subledger. Materiality for the financial statements is \$50,000. The staff suggests writing the \$4,800 off. What should the controller do?

:::tip[Answers]

1. **Adjusted balance \$27,500; book balance \$26,430.** The bank side is \$30,000 + \$4,000 - \$6,500 = \$27,500. The book side reaches the same figure by adding the \$2,000 note and subtracting the \$30 charge and the \$900 NSF check, so the book balance before adjustment was \$27,500 - \$2,000 + \$30 + \$900 = \$26,430. All three book-side items need an entry.

2. **A sign error.** The difference is twice the \$630 deposit in transit, which should be added to the balance per bank, not subtracted. Correcting the sign raises the adjusted bank balance by \$1,260 and clears the difference. Booking \$1,260 of miscellaneous expense would reduce cash below its true balance by \$1,260 to cover an error in the reconciliation itself, not in the books.

3. **\$101,500.** \$80,000 + \$500,000 + \$500 reinstated - \$470,000 - \$6,000 - \$3,000 = \$101,500. The cash receipts journal's \$540,000 is the wrong figure, because cash sales never passed through receivables. The ledger is \$2,500 higher than the rollforward. The reviewer investigates before adjusting: compare the ledger's postings with each source total (credit memos and write-offs posted, recoveries), and look for manual entries to the control account. Only a ledger error found that way is adjusted.

4. **Items (a) and (c); corrected balance \$145,000.** Item (a) is a ledger error: reverse the duplicate (debit payables \$2,000). Item (b) is a subledger error: enter the credit memo in the subledger, with no ledger entry. After those two, both records show \$149,000. Item (c) is in both records, so the reconciliation cannot show it, but it is a cutoff error: the goods were not Sun Bear's until January 3, so the \$4,000 is reversed out of both records (debit payables, credit inventory). Corrected payables are \$145,000.

5. **\$108,000; shrinkage \$2,500.** \$100,000 - \$3,000 + \$5,000 + \$4,000 + \$2,000 = \$108,000. Goods sold FOB destination still belong to the seller while in transit. Shrinkage is the residual after ownership and recording corrections: \$110,500 - \$108,000 = \$2,500.

6. **\$435,000.** The asset sold carried \$40,000 of accumulated depreciation (\$50,000 cost - \$10,000 book value), so \$400,000 + \$60,000 + \$15,000 - \$40,000 = \$435,000.

7. **\$10,500.** Accrue (a), \$8,000, for goods owned and received in December, and (c), \$2,500, for December repairs. Item (b) is a January purchase, because title passed at shipment on January 3. Item (d) was already recorded.

8. **Investigate, not write off.** A difference that grows every month in the same direction means something fails systematically, such as a batch of transactions that reaches the ledger but not the subledger, or manual entries to the control account. It could also be a sign of lapping or another misappropriation. Its size relative to materiality does not settle the matter. The controller should find when and how it arises (the January differences are the place to start), correct the record that is wrong, and treat the failure as a control deficiency to fix and report.

:::
