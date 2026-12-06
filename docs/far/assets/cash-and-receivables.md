---
uid: far-cash-and-receivables
---

# Cash and Receivables

Cash and receivables are the most liquid assets on the balance sheet, and they are where many FAR simulations begin. The questions combine classification (is this item cash, a cash equivalent, a receivable, or something else?), measurement (how much do we expect to collect?), and journal entries. This chapter starts with cash and the bank reconciliation, then turns to trade receivables: the allowance for credit losses, rollforwards, notes receivable, and transfers of receivables to banks and factors.

## Cash and Cash Equivalents {/* #cash-and-cash-equivalents */}

**Cash** includes currency, coins, and demand deposits that are available for immediate use and free from material restriction. **Cash equivalents** are short-term, highly liquid investments that are readily convertible to known amounts of cash and so close to maturity that the risk of changes in value from interest rates is insignificant. In practice, that means an **original maturity of three months or less**, measured from the date the entity buys the investment.

The "original maturity" test trips up many candidates. Bear Co. buys a Treasury bill on December 1 that matures on February 1. Because only two months remained when Bear bought it, the bill is a cash equivalent. Polar Co. buys a note on March 1 that matures on August 1. Five months remain at purchase, so the note is **not** a cash equivalent, even when only one month remains at a later balance sheet date.

| Item | Typical treatment |
| --- | --- |
| Currency, coins, and demand deposits | Cash |
| Treasury bills and commercial paper bought within three months of maturity | Cash equivalent |
| Money market funds | Usually a cash equivalent |
| Certificates of deposit with an original maturity over three months | Short-term investment, not cash |
| Post-dated checks and not-sufficient-funds (NSF) checks from customers | Receivable, not cash |
| Postage stamps | Prepaid expense |
| Compensating balances legally restricted under a loan agreement | Restricted cash |

At December 31, Bear Co. holds a \$40,000 checking balance, \$500 of petty cash, a \$10,000 Treasury bill bought with two months to maturity, a \$20,000 six-month certificate of deposit, a \$1,000 post-dated check from a customer, and \$200 of postage stamps. Bear reports cash and cash equivalents of \$50,500 (\$40,000 + \$500 + \$10,000). The certificate of deposit is a short-term investment, the check is a receivable, and the stamps are a prepaid expense.

<MultipleChoice>

At December 31, Year 2, Polar Co. held the following:

| Item | Amount |
|---|---:|
| Checking account, adjusted balance per bank reconciliation | \$62,000 |
| Petty cash | 400 |
| Commercial paper bought December 15, Year 2, maturing February 15, Year 3 (issued with a nine-month term) | 20,000 |
| Money market fund, which Polar's policy treats as a cash equivalent | 8,000 |
| Savings account held as a compensating balance, legally restricted under a loan agreement | 10,000 |
| Six-month certificate of deposit bought October 1, Year 2 | 25,000 |

What amount should Polar report as cash and cash equivalents in its December 31, Year 2, balance sheet?

- \$70,400
  > This leaves out the commercial paper because the issuer sold it with a nine-month term. Original maturity is measured from the date the holder buys the investment, and Polar bought it two months before maturity.
- [o] \$90,400
  > Checking (\$62,000), petty cash (\$400), the commercial paper (\$20,000), and the money market fund (\$8,000).
- \$100,400
  > This includes the compensating balance. Cash legally restricted under a loan agreement is not available for general use, so it is reported separately as restricted cash.
- \$115,400
  > This includes the certificate of deposit because only three months remain at year-end. The test uses the maturity when Polar bought it, six months, so the certificate is a short-term investment.

Cash equivalents are short-term, highly liquid investments with an original maturity to the holder of three months or less. The commercial paper qualifies because Polar bought it with two months left; the certificate of deposit does not, because Polar bought it with six months left. \$62,000 + \$400 + \$20,000 + \$8,000 = \$90,400.

</MultipleChoice>

### Restricted Cash and Overdrafts {/* #restricted-cash-and-overdrafts */}

**Restricted cash** is set aside for a stated purpose, such as debt service, collateral, or plant expansion. If the restriction is material, report it separately from unrestricted cash, as a current or noncurrent asset depending on when the cash will be used. In the statement of cash flows, however, restricted cash is included with cash and cash equivalents in the beginning and ending balances.

**Bank overdrafts** are generally reported as **current liabilities**. If an entity has more than one account at the same bank, a negative balance may be offset against a positive balance at that bank. An overdraft may not be netted against an account at a different bank.

<MultipleChoice>

At December 31, Year 2, Bear Co.'s cash accounts were as follows:

| Account | Balance |
|---|---:|
| Checking account, First Bank | \$38,000 |
| Savings account, First Bank | 12,000 |
| Checking account, Second Bank (overdrawn) | (5,000) |
| Petty cash | 500 |
| Cash held by a trustee in a sinking fund to retire bonds due in Year 7 | 40,000 |

Bear has no other accounts at Second Bank. What amount should Bear report as cash, cash equivalents, and restricted cash at the end of Year 2 in its statement of cash flows?

- \$45,500
  > This nets the Second Bank overdraft against the First Bank accounts and leaves out the sinking fund. An overdraft may be offset only against an account at the same bank, and the statement of cash flows includes restricted cash.
- \$50,500
  > This is the cash Bear reports in current assets. The statement of cash flows explains the change in cash, cash equivalents, and restricted cash together, so the \$40,000 in the sinking fund is part of its ending total.
- \$85,500
  > This includes the sinking fund but nets the Second Bank overdraft against the First Bank accounts. Bear has no positive balance at Second Bank to offset, so the overdraft is a current liability.
- [o] \$90,500
  > The First Bank accounts (\$50,000), petty cash (\$500), and the restricted cash in the sinking fund (\$40,000). The overdraft is reported as a liability.

On its balance sheet, Bear reports cash of \$50,500 in current assets, the \$40,000 sinking fund as restricted cash in noncurrent assets, and the \$5,000 overdraft as a current liability. The statement of cash flows includes restricted cash with cash and cash equivalents in its beginning and ending totals, so the ending total is \$50,500 + \$40,000 = \$90,500.

</MultipleChoice>

## Bank Reconciliations {/* #bank-reconciliations */}

The cash balance in the general ledger rarely agrees with the bank statement on the same date, because each side knows about items the other has not yet recorded. A **bank reconciliation** brings both balances to the same **true (adjusted) cash balance**, the amount reported on the balance sheet.

The trick is to sort each reconciling item by who does not yet know about it:

| Adjust the balance per bank for | Adjust the balance per books for |
| --- | --- |
| Deposits in transit (add) | Collections made by the bank, such as a note receivable, and interest earned (add) |
| Outstanding checks (subtract) | Bank service charges (subtract) |
| Bank errors (add or subtract) | NSF checks returned by the bank (subtract) |
| | Errors in the company's books (add or subtract) |

Only the book-side items need journal entries. The bank-side items will clear on their own when the bank records them.

**Example.** At December 31, Bear Co.'s bank statement shows \$48,000 and its general ledger shows \$45,860. Bear identifies the following:

- deposits in transit of \$6,000 and outstanding checks of \$7,500
- a bank service charge of \$50
- a customer's \$1,200 check returned NSF
- a \$1,800 note receivable collected by the bank for Bear
- a \$450 check to a supplier that Bear recorded as \$540

| Balance per bank | | Balance per books | |
| --- | --: | --- | --: |
| Balance, Dec 31 | \$48,000 | Balance, Dec 31 | \$45,860 |
| Add: deposits in transit | 6,000 | Add: note collected by bank | 1,800 |
| Less: outstanding checks | (7,500) | Add: error on check (\$540 - \$450) | 90 |
| | | Less: NSF check | (1,200) |
| | | Less: service charge | (50) |
| **Adjusted cash balance** | **\$46,500** | **Adjusted cash balance** | **\$46,500** |

Bear records the book-side items in one entry. The NSF check goes back into accounts receivable, because the customer still owes the money, and the check error is corrected against accounts payable:

```journal
Dec 31
Dr. Cash[a] 640
Dr. Accounts receivable[a] 1,200
Dr. Bank service charge expense[x] 50
    Cr. Notes receivable[a] 1,800
    Cr. Accounts payable[l] 90
```

If the two adjusted balances do not agree, something is unreconciled. Investigate before booking a plug: the difference is usually an unrecorded book-side item or an error on one side, and only a book-side item calls for an adjustment to the general ledger. [Exercise 1 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-1-bear-co-bank-reconciliation) works a reconciliation that does not balance, from the bank statement to the adjusting entry.

<MultipleChoice>

Polar Co.'s general ledger showed a cash balance of \$65,210 at December 31, Year 2. Its bank reconciliation at that date identified the following items:

| Item | Amount |
|---|---:|
| Deposit in transit | \$7,400 |
| Outstanding checks | 12,600 |
| Bank service charge | 100 |
| Customer's check returned for not-sufficient funds (NSF) | 1,800 |
| Interest earned on the account, credited by the bank | 300 |

Polar also found that a \$2,450 check to a supplier had been recorded in the ledger as \$2,540. What amount should Polar report as cash in its December 31, Year 2, balance sheet?

- \$58,500
  > This also adjusts the book balance for the deposit in transit and the outstanding checks. Those items are already in Polar's ledger; they adjust the bank's balance, not the books.
- \$63,400
  > This leaves out the \$300 of interest. The bank has credited it but Polar has not recorded it, so it is a book-side addition.
- \$63,520
  > This corrects the check error in the wrong direction. Polar recorded \$90 too much as a payment, so the correction adds \$90 to its cash balance.
- [o] \$63,700
  > The ledger balance of \$65,210, less the \$100 service charge and the \$1,800 NSF check, plus the \$300 of interest and the \$90 overstatement of the supplier check.

The book-side items are the ones the bank knew about and Polar did not, plus Polar's own error: \$65,210 - \$100 - \$1,800 + \$300 + \$90 = \$63,700. As a check, the bank balance must have been \$68,900, because \$68,900 + \$7,400 - \$12,600 = \$63,700. Only the book-side items need journal entries.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s December 31, Year 2, bank reconciliation lists the following reconciling items. Which of them requires a journal entry in Bear's general ledger?

- [o] Interest of \$85 that the bank credited to Bear's account in December
  > Bear learned of the interest from the bank statement and has not recorded it. It is a book-side item, so Bear debits cash and credits interest income.
- A \$6,200 deposit recorded December 31 and credited by the bank January 2
  > This is a deposit in transit. Bear's books are right; it adjusts the balance per bank and clears on its own in January.
- A \$3,400 check written December 29 that had not cleared the bank by year-end
  > This is an outstanding check. Bear recorded it when it was written, so it adjusts the balance per bank, with no entry.
- A \$500 check of another bank customer that the bank charged to Bear's account
  > This is a bank error. Bear's books are right, so the \$500 is added back to the balance per bank, and Bear asks the bank to reverse the charge.

Only book-side items need journal entries: the items the bank knew about and Bear did not, such as interest, service charges, NSF checks, and collections, plus errors in Bear's own books. Deposits in transit and outstanding checks clear when the bank catches up, and the bank corrects its own errors.

</MultipleChoice>

## Trade Receivables {/* #trade-receivables */}

Receivables are claims to cash arising from sales, loans, or other transactions. **Accounts receivable** are open-account customer balances. **Notes receivable** are written promises to pay, usually with interest and a specific maturity date. Other receivables include interest receivable, advances to employees, and tax refunds.

Trade receivables are reported at their amortized cost (for most trade receivables, the amount billed) less an **allowance for credit losses**, which leaves the net amount the entity expects to collect:

$$
\text{Net receivables} = \text{Gross receivables} - \text{Allowance for credit losses}
$$

Expected sales returns are also estimated at the time of sale. Under ASC 606 that estimate reduces revenue and is recorded as a refund liability (with an asset for the right to recover the goods), not as part of the credit loss allowance. The [revenue recognition chapter](../special-topics-and-transactions/revenue-recognition.md#customer-right-of-return) works an example.

<MultipleChoice>

At December 31, Year 2, Grizzly Inc.'s trade accounts receivable, at the amounts billed, total \$400,000, and its aging schedule calls for an allowance for credit losses of \$14,000. Grizzly also expects customers to return goods they bought in December for \$9,000. The goods cost Grizzly \$6,000, and Grizzly has recorded a refund liability and an asset for its right to recover them. What amount should Grizzly report as net accounts receivable in its December 31, Year 2, balance sheet?

- \$377,000
  > This also deducts the \$9,000 of expected returns, as if they were part of the allowance. Expected returns reduce revenue and are recorded as a refund liability, not as a reduction of receivables.
- \$383,000
  > This deducts the expected returns net of the \$6,000 asset for the goods Grizzly expects to get back. Neither the refund liability nor that asset is part of the measurement of receivables.
- [o] \$386,000
  > The \$400,000 billed, less the \$14,000 allowance for credit losses. The expected returns are a separate refund liability.
- \$392,000
  > This adds the \$6,000 asset for the right to recover goods to receivables. That asset is a claim on the returned goods, not on cash from customers, and it is reported separately.

Trade receivables are reported at amortized cost, here the amount billed, less the allowance for credit losses: \$400,000 - \$14,000 = \$386,000. The expected returns were dealt with when the sales were made: revenue excludes the \$9,000, which is a refund liability, and the \$6,000 cost of the goods Grizzly expects to get back is a separate asset. Neither touches the receivable or the allowance for credit losses.

</MultipleChoice>

## The Allowance for Credit Losses (CECL) {/* #the-allowance-for-credit-losses-cecl */}

U.S. generally accepted accounting principles (GAAP) use the **current expected credit loss (CECL)** model in ASC 326 for trade receivables and most other financial assets measured at amortized cost. Under CECL, an entity records an allowance for the **lifetime expected credit losses** on its receivables, starting the day they are recognized. The estimate draws on historical loss experience, adjusted for current conditions and reasonable and supportable forecasts. The goal is to show the expected loss in the period of the sale, before any specific account goes bad.

The **direct write-off method**, which records expense only when a specific account proves uncollectible, is not acceptable under GAAP when credit losses are material. It recognizes the expense in the wrong period and overstates receivables until the write-off.

<MultipleChoice>

Bear Co. sells to retailers on 30-day terms. Under the current expected credit loss (CECL) model in ASC 326, when does Bear first recognize credit losses on a trade receivable, and for what losses?

- When a loss on the receivable becomes probable, for that loss
  > This is the incurred loss model that CECL replaced. Waiting until a loss is probable pushes the expense past the period of the sale.
- When the customer fails to pay, for the amount written off
  > This is the direct write-off method, which is not acceptable under GAAP when credit losses are material, because it records the expense in the wrong period.
- When the receivable is recognized, for losses expected in the next 12 months
  > This limits the allowance to losses expected over the next 12 months. CECL measures expected losses over the receivable's whole life.
- [o] When the receivable is recognized, for its lifetime expected losses
  > CECL requires an allowance for lifetime expected credit losses from the day the receivable is recognized, so the expense falls in the period of the sale.

Under CECL, the allowance covers the lifetime expected credit losses on a receivable from the day it is recognized. The estimate draws on historical loss experience, adjusted for current conditions and reasonable and supportable forecasts, so the expense is recognized in the period of the sale, before any specific account goes bad.

</MultipleChoice>

### Estimating the Allowance {/* #estimating-the-allowance */}

Most trade receivable questions use one of two approaches. The **percentage of receivables** approach applies a single expected loss rate to the ending balance. The **aging** approach groups balances by how long they have been outstanding and applies a higher loss rate to older groups, because they are less likely to be collected. Either way, the result is the **required ending balance** of the allowance. Credit loss expense is whatever adjustment brings the allowance to that balance.

Both approaches estimate losses for pools of receivables that share risk characteristics, such as customer type, credit rating, or age. A receivable that no longer shares them, such as the balance of a customer that has filed for bankruptcy, is taken out of the pool and evaluated on its own: its allowance is the part of that balance the entity does not expect to collect. Leaving it in the pool as well would count its loss twice.

:::note[Practical expedient for current receivables (ASU 2025-05)]

For current accounts receivable and current contract assets that arise under ASC 606, any entity may elect to assume that conditions at the balance sheet date do not change over the asset's remaining life. That removes the need for a forecast, though the entity must still adjust historical loss rates for current conditions, such as a customer known to be in financial distress. An entity other than a public business entity that elects the expedient may also elect to consider cash collected after the balance sheet date but before the statements are available to be issued: balances collected by then need no allowance. This guidance is eligible for testing starting April 1, 2026.

:::

<MultipleChoice>

At December 31, Year 2, Grizzly Inc.'s gross accounts receivable were \$500,000, and its aging schedule showed:

| Age | Balance | Expected loss rate |
|---|---:|---:|
| Current | \$300,000 | 1% |
| 1-60 days past due | 120,000 | 4% |
| Over 60 days past due | 80,000 | 15% |

The over-60-day group includes \$40,000 owed by Kodiak Corp., which filed for bankruptcy in December. Kodiak's balance no longer shares the risk characteristics of Grizzly's other receivables, and Grizzly expects to collect 25% of it. Before adjustment, the allowance for credit losses had a credit balance of \$6,000. What amount should Grizzly report as the allowance for credit losses in its December 31, Year 2, balance sheet?

- \$19,800
  > This applies the 15% pool rate to Kodiak's balance as if it were like the rest. A receivable that no longer shares the pool's risk characteristics is evaluated on its own, and Grizzly expects to lose 75% of this one.
- \$23,800
  > This uses 25% as Kodiak's loss rate. Grizzly expects to collect 25%, so it expects to lose 75%, or \$30,000.
- [o] \$43,800
  > The pool without Kodiak requires \$13,800 (\$3,000 + \$4,800 + 15% of the remaining \$40,000 over 60 days), and Kodiak's balance requires \$30,000 (75% of \$40,000).
- \$49,800
  > This adds Kodiak's \$30,000 loss but leaves its balance in the over-60-day pool too, so 15% of the same \$40,000 is counted again.

The pool excludes Kodiak: 1% of \$300,000 + 4% of \$120,000 + 15% of \$40,000 = \$13,800. Kodiak is measured on its own: \$40,000 × 75% = \$30,000. The required allowance is \$43,800. The \$6,000 unadjusted balance does not change it; it only sets credit loss expense, \$37,800.

</MultipleChoice>

### Recording the Allowance, Write-Offs, and Recoveries {/* #recording-the-allowance-write-offs-and-recoveries */}

Polar Co. begins the year with a \$5,000 credit balance in the allowance. During the year it writes off \$4,500 of specific accounts and recovers \$500 of an account written off earlier. At December 31, gross accounts receivable are \$200,000, and its aging schedule shows:

| Age | Balance | Expected loss rate | Required allowance |
| --- | --: | --- | --: |
| Current | \$150,000 | 1% | \$1,500 |
| 1-30 days past due | 30,000 | 5% | 1,500 |
| 31-90 days past due | 15,000 | 10% | 1,500 |
| Over 90 days past due | 5,000 | 30% | 1,500 |
| **Total** | **\$200,000** | | **\$6,000** |

A write-off removes a specific account from both receivables and the allowance. It does **not** create credit loss expense, because the expense was recognized when the allowance was established:

```journal
Dr. Allowance for credit losses[ca] 4,500
    Cr. Accounts receivable[a] 4,500
```

A recovery first reinstates the account:

```journal
Dr. Accounts receivable[a] 500
    Cr. Allowance for credit losses[ca] 500
```

and then records the collection:

```journal
Dr. Cash[a] 500
    Cr. Accounts receivable[a] 500
```

Before the year-end adjustment, the allowance has a credit balance of \$1,000 (\$5,000 - \$4,500 + \$500). The aging requires \$6,000, so credit loss expense is \$5,000:

```journal
Dec 31
Dr. Credit loss expense[x] 5,000
    Cr. Allowance for credit losses[ca] 5,000
```

Polar reports accounts receivable of \$200,000 less an allowance of \$6,000, or \$194,000 net. Notice that net receivables did not change when the account was written off: gross receivables and the allowance fell by the same amount.

<MultipleChoice>

Grizzly Inc. estimates its allowance for credit losses with an aging schedule. At January 1, Year 2, the allowance had a credit balance of \$20,000. During Year 2, Grizzly wrote off \$26,000 of customer accounts and recovered \$4,000 of accounts written off in Year 1. At December 31, Year 2, gross accounts receivable were \$640,000, and the aging schedule showed a required allowance of \$25,000. What amount should Grizzly report as credit loss expense for Year 2?

- \$22,000
  > This is the direct write-off method: write-offs less recoveries. GAAP requires the allowance method, under which expense is the amount needed to bring the allowance to its required balance.
- \$25,000
  > This is the required ending balance of the allowance. Before the adjustment the allowance has a \$2,000 debit balance, so the expense must also cover that shortfall.
- [o] \$27,000
  > The allowance stands at a \$2,000 debit balance before adjustment (\$20,000 - \$26,000 + \$4,000), so bringing it to a \$25,000 credit balance takes \$27,000 of expense.
- \$31,000
  > This leaves out the \$4,000 recovery. Reinstating an account written off earlier credits the allowance, which reduces the expense needed at year-end.

Write-offs reduce the allowance and recoveries restore it, so the unadjusted balance is \$20,000 - \$26,000 + \$4,000 = \$2,000 debit. Credit loss expense is whatever brings the allowance to the \$25,000 the aging requires: \$25,000 + \$2,000 = \$27,000. Grizzly reports net receivables of \$615,000 (\$640,000 - \$25,000).

</MultipleChoice>

<MultipleChoice>

Polar Co. uses the allowance method for credit losses. On March 15, Year 2, it wrote off a \$4,000 account receivable from a customer that had gone out of business. Before the write-off, the allowance for credit losses had a credit balance of \$12,000. What effect did the entry recording the write-off have on Polar's net accounts receivable and on its Year 2 net income, respectively?

- Decreases; decreases
  > This treats the write-off as creating credit loss expense, as the direct write-off method would. Under the allowance method, the expense was recognized when the allowance was established.
- Decreases; no effect
  > This sees that gross receivables fall but misses that the allowance falls by the same amount, which leaves the net amount unchanged.
- No effect; decreases
  > This gets the balance sheet right but records an expense. The write-off debits the allowance, a balance sheet account, not credit loss expense.
- [o] No effect; no effect
  > The entry reduces gross receivables and the allowance by \$4,000 each, so net receivables do not change, and no expense is recorded.

A write-off removes a specific account that the allowance already provided for:

```journal
Mar 15, Year 2
Dr. Allowance for credit losses[ca] 4,000
    Cr. Accounts receivable[a] 4,000
```

Gross receivables and the allowance fall together, so net receivables stay the same, and the entry touches no income statement account. Credit loss expense comes only from the adjustment that brings the allowance to its required balance.

</MultipleChoice>

### Rollforwards and Reconciliations {/* #rollforwards-and-reconciliations */}

A **rollforward** explains how a balance moved from the beginning of the period to the end, and it is a favorite simulation format because it can be used to solve for any one missing amount. The two rollforwards for receivables are:

| Accounts receivable | | Allowance for credit losses | |
| --- | --: | --- | --: |
| Beginning balance | \$180,000 | Beginning balance | \$5,000 |
| Add: credit sales | 900,000 | Add: credit loss expense | 5,000 |
| Less: write-offs | (4,500) | Less: write-offs | (4,500) |
| Add: recoveries reinstated | 500 | Add: recoveries | 500 |
| Less: cash collected | (876,000) | | |
| **Ending balance** | **\$200,000** | **Ending balance** | **\$6,000** |

If the cash collected were unknown, you could solve for it as the amount that makes the column foot to \$200,000.

The same logic applies to the **accounts receivable subledger**, which lists each customer's balance. The subledger total should equal the general ledger control account. When it does not, trace each difference to its source, such as a credit memo entered in the subledger but not posted to the ledger. Adjust the general ledger only for errors in the ledger itself, and correct subledger errors in the subledger. [Exercise 2 in Reconciliations and Rollforwards](../accounting-basics/reconciliations-and-rollforwards.md#exercise-2-polar-co-trade-receivables) carries Polar Co. into the next year: it builds the rollforward from the sales journal, cash receipts, credit memos, write-offs, and recoveries, reconciles the subledger to the ledger, and recomputes the allowance on the corrected aging.

<MultipleChoice>

Polar Co.'s accounts receivable were \$150,000 at January 1, Year 2, and \$170,000 at December 31, Year 2. During Year 2, Polar made credit sales of \$900,000 and cash sales of \$60,000, issued \$15,000 of credit memos for returns and allowances, and wrote off \$7,000 of accounts. It also reinstated and collected a \$2,000 account that it had written off in Year 1. What amount did Polar collect from customers on account during Year 2?

- \$858,000
  > This leaves the recovery out of the rollforward. Reinstating the account adds \$2,000 to receivables, and collecting it is part of the cash collected on account.
- [o] \$860,000
  > \$150,000 + \$900,000 of credit sales + \$2,000 reinstated - \$15,000 of credit memos - \$7,000 of write-offs - \$170,000 ending balance.
- \$867,000
  > This treats the write-offs as collections. A write-off removes an account from receivables and the allowance without any cash coming in.
- \$875,000
  > This ignores the credit memos. Returns and allowances reduce what customers owe, so they are a decrease in receivables that is not a collection.

Solve the receivables rollforward for the missing line. The increases are the credit sales and the reinstated account; the decreases are the credit memos, the write-offs, and the collections. Collections are \$150,000 + \$900,000 + \$2,000 - \$15,000 - \$7,000 - \$170,000 = \$860,000. The cash sales never passed through receivables.

</MultipleChoice>

<MultipleChoice>

At December 31, Year 2, Polar Co.'s accounts receivable control account shows \$86,500, and its customer subledger totals \$84,600. A review traces the difference to three items:

| Item | Amount |
|---|---:|
| Approved credit memo entered in the subledger; never posted to the general ledger | \$1,500 |
| Valid invoice recorded in the ledger by a manual entry; never entered in the subledger | 1,000 |
| Invoice entered twice in the subledger and once in the ledger | 600 |

By what amount should Polar reduce accounts receivable in its general ledger?

- [o] \$1,500
  > Only the credit memo is an error in the ledger. The missing invoice and the duplicate are errors in the subledger, corrected there with no ledger entry.
- \$1,900
  > This books the whole difference between the two records as a plug. Part of the difference comes from errors in the subledger, which the ledger does not share.
- \$2,100
  > This also takes the duplicated invoice out of the ledger. The ledger recorded that invoice once, correctly; the duplicate is deleted from the subledger.
- \$2,500
  > This also removes the valid invoice from the ledger to match the subledger. The ledger is right about that invoice; the customer's subledger account needs it added.

Adjust the general ledger only for errors in the ledger itself, and correct subledger errors in the subledger. The ledger falls by the \$1,500 credit memo, to \$85,000. The subledger rises by the missing \$1,000 invoice and falls by the \$600 duplicate, to \$85,000 as well.

```journal
Dec 31, Year 2
Dr. Sales returns and allowances[cr] 1,500
    Cr. Accounts receivable[a] 1,500
```

</MultipleChoice>

## Notes Receivable {/* #notes-receivable */}

An **interest-bearing note** is recorded at its face amount, and interest income is accrued over its life. A **non-interest-bearing note**, or one with an unreasonably low stated rate, is recorded at the **present value** of its future cash receipts, discounted at the market rate of interest. The difference between face value and present value is a **discount**, amortized to interest income over the life of the note.

Sloth Security sells merchandise and accepts a \$50,000 note due in two years. The note states no interest, and the market rate is 8%:

$$
\text{Present value} = \frac{\$50{,}000}{1.08^2} \approx \$42{,}867
$$

```journal
Dr. Notes receivable[a] 50,000
    Cr. Sales revenue[r] 42,867
    Cr. Discount on notes receivable[ca] 7,133
```

The \$7,133 discount becomes interest income under the effective interest method: \$3,429 in the first year (\$42,867 × 8%) and \$3,704 in the second (\$46,296 × 8%), which brings the carrying amount to \$50,000 at maturity. Recording the full \$50,000 as revenue would overstate sales and understate interest income. When payment is due within one year of the sale, ASC 606 lets the seller skip this discounting as a practical expedient.

<MultipleChoice>

On January 1, Year 1, Panda Industries sold merchandise and accepted a \$133,100 non-interest-bearing note due December 31, Year 3. The merchandise has no established cash price, and the market rate of interest for a note of this kind is 10%. The present value of \$1 at 10% for three periods is 0.751315. Panda amortizes the discount using the effective interest method. What amount should Panda report as interest income on the note for Year 2?

- [o] \$11,000
  > The note is recorded at \$100,000 (\$133,100 × 0.751315, rounded). Year 1 interest of \$10,000 raises the carrying amount to \$110,000, and 10% of that is \$11,000.
- \$11,033
  > This spreads the \$33,100 discount evenly over the three years. The effective interest method applies the market rate to the carrying amount, so interest income grows each year.
- \$12,100
  > This applies 10% to the carrying amount at the end of Year 2 (\$121,000), which gives Year 3's interest. Interest for a year is based on the carrying amount at the start of that year.
- \$13,310
  > This applies 10% to the face amount. The face amount already includes the interest, so the market rate is applied to the note's present value, its carrying amount.

Panda records the note at its present value of \$100,000, with a \$33,100 discount. Interest income each year is 10% of the carrying amount at the start of the year: \$10,000 for Year 1, \$11,000 for Year 2 (on \$110,000), and \$12,100 for Year 3 (on \$121,000), which brings the carrying amount to \$133,100 at maturity.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 2, Panda Industries sold merchandise that cost \$70,000 and accepted a \$100,000, two-year note from the customer. The note bears interest at 2%, payable each December 31, far below the 10% market rate for a note of this kind, and the merchandise has no established cash price. Present value factors at 10% for two periods are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.826446 |
| Present value of an ordinary annuity of \$1 | 1.735537 |
| Present value of an annuity due of \$1 | 1.909091 |

What amount should Panda report as sales revenue from this sale?

- \$82,645
  > This discounts only the \$100,000 due at maturity. The customer also pays \$2,000 of interest each year, and the present value of those payments is part of what Panda receives.
- [o] \$86,116
  > The present value of the cash Panda will receive at the market rate: \$100,000 × 0.826446 + \$2,000 × 1.735537.
- \$86,463
  > This uses the annuity due factor for the interest. The interest is paid at the end of each year, so the payments are an ordinary annuity.
- \$100,000
  > This records the note at its face amount. A note with an unreasonably low stated rate is recorded at the present value of its cash flows at the market rate.

When a note's stated rate is unreasonably low, the sale is measured at the present value of the note's cash flows, discounted at the market rate: \$100,000 × 0.826446 = \$82,645 for the principal, plus \$2,000 × 1.735537 = \$3,471 for the interest, or \$86,116. The \$13,884 difference from face value is a discount, amortized to interest income over the two years along with the stated interest.

```journal
Jan 1, Year 2
Dr. Notes receivable[a] 100,000
    Cr. Sales revenue[r] 86,116
    Cr. Discount on notes receivable[ca] 13,884
```

</MultipleChoice>

### Discounting a Note at a Bank {/* #discounting-a-note-at-a-bank */}

A company that needs cash before a note matures can **discount** it, transferring it to a bank in exchange for the maturity value less the bank's charge. Work it in four steps:

1. Compute the **maturity value**: face value plus interest to maturity.
2. Compute the **bank discount**: maturity value × bank discount rate × time remaining to maturity.
3. Compute the **proceeds**: maturity value less the bank discount.
4. Compare the proceeds with the note's carrying amount (face value plus interest accrued to date) to find the gain or loss.

Grizzly Inc. holds a \$20,000, 9%, six-month note dated March 1. On May 1, after accruing two months of interest (\$300), it discounts the note at a bank at 12%, and the transfer qualifies as a sale. The maturity value is \$20,900 (\$20,000 + \$20,000 × 9% × 6/12). The bank discount for the four months remaining is \$836 (\$20,900 × 12% × 4/12), so the proceeds are \$20,064. The carrying amount is \$20,300, so Grizzly records a \$236 loss:

```journal
May 1
Dr. Cash[a] 20,064
Dr. Loss on sale of note receivable[lo] 236
    Cr. Notes receivable[a] 20,000
    Cr. Interest receivable[a] 300
```

Discounting is a transfer of a receivable, so the sale-or-borrowing test in the next section applies to it. Banks often discount notes **with recourse**: if the maker does not pay at maturity, the company that discounted the note must. When the transfer still qualifies as a sale, the company records its recourse obligation as a liability at fair value, which increases the loss. When it does not qualify, the note stays on the books, and the proceeds are recorded as a borrowing.

<MultipleChoice>

On April 1, Year 2, Polar Co. accepted a \$30,000, 8%, nine-month note from a customer, with all interest due at maturity. On July 1, Year 2, after accruing interest to that date, Polar discounted the note at its bank at 10%. The bank has recourse to Polar if the customer does not pay. The transfer meets the conditions for a sale, and the recourse obligation has a fair value of \$200. What amount should Polar report as a loss on the transfer?

- \$390
  > This is the loss before the recourse obligation. Polar must record that obligation as a liability at its fair value, which adds \$200 to the loss.
- \$500
  > This computes the bank's discount on the \$30,000 face amount (\$1,500). The bank discounts what it will collect at maturity, the \$31,800 maturity value, so the discount is \$1,590.
- [o] \$590
  > The proceeds are \$30,210 (\$31,800 maturity value less a \$1,590 discount). Net of the \$200 recourse liability, Polar receives \$30,010 for a note carried at \$30,600.
- \$1,790
  > This adds the \$200 recourse liability to the bank's whole \$1,590 discount. The maturity value includes \$1,200 of interest for the six months after the transfer, which offsets most of the discount.

The maturity value is \$30,000 + \$30,000 × 8% × 9/12 = \$31,800. The bank's discount for the six months remaining is \$31,800 × 10% × 6/12 = \$1,590, so the proceeds are \$30,210. The carrying amount is the face amount plus three months of accrued interest, \$30,600. The loss is \$30,600 - (\$30,210 - \$200) = \$590.

```journal
Jul 1, Year 2
Dr. Cash[a] 30,210
Dr. Loss on sale of note receivable[lo] 590
    Cr. Notes receivable[a] 30,000
    Cr. Interest receivable[a] 600
    Cr. Recourse liability[l] 200
```

</MultipleChoice>

## Transfers of Receivables {/* #transfers-of-receivables */}

Companies also raise cash from receivables before customers pay. The accounting question is always the same: did the company **sell** the receivables, or did it **borrow** using them as collateral?

Under ASC 860, a transfer is a **sale** only if the transferor gives up control. All three conditions must be met: the receivables are legally isolated from the transferor (beyond the reach of its creditors, even in bankruptcy), the transferee has the right to pledge or exchange them, and the transferor does not keep effective control (for example, through an agreement to repurchase them). If any condition fails, the transfer is a **secured borrowing**: the receivables stay on the balance sheet, and the cash received is recorded as a liability.

Two common borrowing arrangements are the simplest. In a **pledge**, the company uses its receivables in general as collateral for a loan. It records only the loan and discloses the pledge. In an **assignment**, specific receivables are assigned to a lender as collateral. The company records the loan, reclassifies the assigned receivables to a separate account (Accounts receivable assigned), and discloses the arrangement. Panda Industries assigns \$50,000 of receivables to its bank as collateral for a \$40,000 loan, and the bank charges a 1% finance fee:

```journal
Dr. Cash[a] 39,600
Dr. Interest expense[x] 400
    Cr. Notes payable[l] 40,000
```

In **factoring**, the company sells receivables to a finance company (the factor). In a factoring **without recourse**, the factor bears the credit risk. In a factoring **with recourse**, the seller must reimburse the factor for accounts that prove uncollectible. A transfer with recourse can still be a sale if the control conditions are met. The seller then records the recourse obligation as a liability at fair value, which increases the loss on the sale.

Bear Co. factors \$120,000 of receivables without recourse. The factor charges a 2% fee (\$2,400) and holds back 5% (\$6,000) to cover returns and allowances, which it will pay Bear once the accounts are settled:

```journal
Dr. Cash[a] 111,600
Dr. Due from factor[a] 6,000
Dr. Loss on sale of receivables[lo] 2,400
    Cr. Accounts receivable[a] 120,000
```

If the same transfer were with recourse and the recourse obligation had a fair value of \$1,500, Bear would also credit a recourse liability for \$1,500, and the loss would be \$3,900.

:::tip[Sale or borrowing?]

When an exam question describes a receivables transfer, decide first whether the seller gave up control. A sale removes the receivables and produces a gain or loss. A secured borrowing leaves the receivables on the books and adds a liability, with the bank's charges recorded as interest expense.

:::

<MultipleChoice>

Bear Co. transfers \$200,000 of trade receivables to a finance company for cash. The receivables are legally isolated from Bear and its creditors. In which of the following cases should Bear account for the transfer as a secured borrowing rather than a sale?

- The finance company takes the credit risk and may resell the receivables
  > A transfer without recourse in which the transferee can pledge or exchange the receivables is the clearest case of a sale: Bear has given up control.
- [o] Bear is both entitled and obligated to buy the receivables back before maturity
  > An agreement that both entitles and obligates Bear to repurchase the receivables before they mature means Bear keeps effective control, so the transfer fails the sale conditions.
- Bear guarantees collection of the receivables, and all three control conditions are met
  > Recourse alone does not make a transfer a borrowing. When the control conditions are met, the transfer is a sale, and Bear records the recourse obligation as a liability, which increases the loss.
- The finance company holds back 5% of the price to cover sales returns
  > A holdback for returns and allowances is common in a sale, and Bear records it as a receivable from the factor. It does not affect whether control has passed.

Under ASC 860, a transfer is a sale only if the receivables are legally isolated from the transferor, the transferee can pledge or exchange them, and the transferor does not keep effective control. A repurchase agreement keeps effective control with Bear, so Bear leaves the receivables on its balance sheet, records the cash received as a liability, and treats the finance company's charges as interest.

</MultipleChoice>

<MultipleChoice>

On October 1, Year 2, Grizzly Inc. factored \$80,000 of trade receivables with recourse. The factor charged a 3% fee and held back 10% of the receivables to cover sales returns and allowances, which it will pay Grizzly once the accounts are settled. The transfer meets all three conditions for a sale, and Grizzly's recourse obligation has a fair value of \$1,000. What amount should Grizzly report as a loss on the sale of the receivables?

- \$0
  > This treats the transfer as a secured borrowing because Grizzly gave recourse, with the fee recorded as interest. Recourse alone does not make a transfer a borrowing, and this one meets the sale conditions.
- \$2,400
  > This is the factor's fee alone. Grizzly must also record its recourse obligation as a liability at fair value, which adds \$1,000 to the loss.
- [o] \$3,400
  > The \$2,400 fee (3% of \$80,000) plus the \$1,000 recourse liability. The \$8,000 holdback is an amount due from the factor, not a cost.
- \$11,400
  > This treats the \$8,000 holdback as part of the loss. The factor will pay it once the accounts are settled, so Grizzly records it as a receivable from the factor.

The transfer is a sale, so Grizzly removes the receivables and records what it received: \$69,600 of cash (\$80,000 less the \$2,400 fee and the \$8,000 holdback) and an \$8,000 receivable from the factor, less a \$1,000 recourse liability. The \$3,400 shortfall is the loss.

```journal
Oct 1, Year 2
Dr. Cash[a] 69,600
Dr. Due from factor[a] 8,000
Dr. Loss on sale of receivables[lo] 3,400
    Cr. Accounts receivable[a] 80,000
    Cr. Recourse liability[l] 1,000
```

</MultipleChoice>
