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

### Restricted Cash and Overdrafts {/* #restricted-cash-and-overdrafts */}

**Restricted cash** is set aside for a stated purpose, such as debt service, collateral, or plant expansion. If the restriction is material, report it separately from unrestricted cash, as a current or noncurrent asset depending on when the cash will be used. In the statement of cash flows, however, restricted cash is included with cash and cash equivalents in the beginning and ending balances.

**Bank overdrafts** are generally reported as **current liabilities**. If an entity has more than one account at the same bank, a negative balance may be offset against a positive balance at that bank. An overdraft may not be netted against an account at a different bank.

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

## Trade Receivables {/* #trade-receivables */}

Receivables are claims to cash arising from sales, loans, or other transactions. **Accounts receivable** are open-account customer balances. **Notes receivable** are written promises to pay, usually with interest and a specific maturity date. Other receivables include interest receivable, advances to employees, and tax refunds.

Trade receivables are reported at their amortized cost (for most trade receivables, the amount billed) less an **allowance for credit losses**, which leaves the net amount the entity expects to collect:

$$
\text{Net receivables} = \text{Gross receivables} - \text{Allowance for credit losses}
$$

Expected sales returns are also estimated at the time of sale. Under ASC 606 that estimate reduces revenue and is recorded as a refund liability (with an asset for the right to recover the goods), not as part of the credit loss allowance. The [revenue recognition chapter](../special-topics-and-transactions/revenue-recognition.md#customer-right-of-return) works an example.

## The Allowance for Credit Losses (CECL) {/* #the-allowance-for-credit-losses-cecl */}

U.S. generally accepted accounting principles (GAAP) use the **current expected credit loss (CECL)** model in ASC 326 for trade receivables and most other financial assets measured at amortized cost. Under CECL, an entity records an allowance for the **lifetime expected credit losses** on its receivables, starting the day they are recognized. The estimate draws on historical loss experience, adjusted for current conditions and reasonable and supportable forecasts. The goal is to show the expected loss in the period of the sale, before any specific account goes bad.

The **direct write-off method**, which records expense only when a specific account proves uncollectible, is not acceptable under GAAP when credit losses are material. It recognizes the expense in the wrong period and overstates receivables until the write-off.

### Estimating the Allowance {/* #estimating-the-allowance */}

Most trade receivable questions use one of two approaches. The **percentage of receivables** approach applies a single expected loss rate to the ending balance. The **aging** approach groups balances by how long they have been outstanding and applies a higher loss rate to older groups, because they are less likely to be collected. Either way, the result is the **required ending balance** of the allowance. Credit loss expense is whatever adjustment brings the allowance to that balance.

:::note[Practical expedient for current receivables (ASU 2025-05)]

For current accounts receivable and current contract assets that arise under ASC 606, any entity may elect to assume that conditions at the balance sheet date do not change over the asset's remaining life. That removes the need for a forecast, though the entity must still adjust historical loss rates for current conditions, such as a customer known to be in financial distress. An entity other than a public business entity that elects the expedient may also elect to consider cash collected after the balance sheet date but before the statements are available to be issued: balances collected by then need no allowance. This guidance is eligible for testing starting April 1, 2026.

:::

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
