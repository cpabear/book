---
uid: far-adjusting-journal-entries
---

# Adjusting Journal Entries

During the year, most entries are triggered by cash: a customer pays, a supplier is paid, payroll goes out. At period-end, though, some revenues have been earned and some expenses incurred without any cash moving yet, and some cash that already moved relates partly to the next period. **Adjusting journal entries** fix that timing so the statements are on the accrual basis, with revenues and expenses in the period they belong to. This chapter covers the four types of adjustment, shows what goes wrong when one is missed, and distinguishes adjustments from corrections of errors.

Three features make adjusting entries easy to spot. They are recorded at period-end, before the financial statements are issued. They do not involve cash. And each one touches one income statement account and one balance sheet account.

## The Four Types of Adjustment {/* #the-four-types-of-adjustment */}

Every adjustment is either an accrual or a deferral. **Accruals** record revenue or expense before cash changes hands. **Deferrals** adjust amounts for which cash changed hands first.

### Accrued Revenue {/* #accrued-revenue */}

Revenue has been earned, but cash has not been received and the customer may not yet have been billed. Kodiak Partners earns \$8,000 of consulting revenue in December and bills the client in January. On December 31, it records:

```journal
Dr. Accounts receivable[a]       8,000
    Cr. Consulting revenue[r]        8,000
```

### Accrued Expense {/* #accrued-expense */}

An expense has been incurred, but cash has not yet been paid. Panda Industries owes employees \$12,000 for the last week of the year and will pay them in January. On December 31, it records:

```journal
Dr. Wages expense[x]            12,000
    Cr. Wages payable[l]            12,000
```

### Deferred Revenue {/* #deferred-revenue */}

Cash has already been received, but the revenue has not yet been earned. The receipt creates a liability, and the adjustment moves the earned portion to revenue. On October 1, Cub Entertainment collects \$36,000 for a 12-month subscription:

```journal
Oct 1
Dr. Cash[a]                     36,000
    Cr. Unearned revenue[l]         36,000
```

By December 31, three months have been earned (\$36,000 × 3/12):

```journal
Dec 31
Dr. Unearned revenue[l]          9,000
    Cr. Subscription revenue[r]      9,000
```

### Deferred Expense {/* #deferred-expense */}

Cash has already been paid, but part of what was bought is still unused at year-end. The payment creates an asset, and the adjustment moves the used portion to expense. On July 1, Bear Co. pays \$24,000 for one year of insurance coverage:

```journal
Jul 1
Dr. Prepaid insurance[a]        24,000
    Cr. Cash[a]                     24,000
```

By December 31, six months of coverage have expired (\$24,000 × 6/12):

```journal
Dec 31
Dr. Insurance expense[x]        12,000
    Cr. Prepaid insurance[a]        12,000
```

### Summary of Effects {/* #summary-of-effects */}

| Situation at year-end | Balance sheet effect of the adjustment | Income statement effect |
| --- | --- | --- |
| Earned but not yet collected | Asset increases (receivable) | Revenue increases |
| Incurred but not yet paid | Liability increases (payable) | Expense increases |
| Collected before earned | Liability decreases (unearned revenue) | Revenue increases |
| Paid before incurred | Asset decreases (prepaid) | Expense increases |

<MultipleChoice>

Kodiak Partners reports unadjusted pretax income of \$150,000 for Year 1 and has made no adjusting entries. At December 31, Year 1, interest of \$2,000 has accrued on a note receivable, and employees have earned \$7,000 of wages that Kodiak will pay on January 6, Year 2. On October 1, Year 1, Kodiak paid \$18,000 for one year of insurance and debited prepaid insurance. On December 1, Year 1, a client paid \$12,000 in advance for four months of services beginning that day, and Kodiak credited unearned revenue. What amount should Kodiak report as pretax income for Year 1?

- [o] \$143,500
  > \$150,000 + \$2,000 of interest - \$7,000 of wages - \$4,500 of expired insurance + \$3,000 of earned revenue.
- \$145,000
  > This records the two accruals but skips the deferrals. The insurance payment and the advance were recorded in balance sheet accounts, so the expired and earned parts must still be moved to the income statement.
- \$148,500
  > This records the two deferrals but skips the accruals, perhaps because no cash has moved. That is exactly why accruals are needed: the interest was earned and the wages incurred in Year 1.
- \$150,500
  > This leaves out the accrued wages. The employees earned them in Year 1, so they are a Year 1 expense even though Kodiak pays them in January.

Each adjustment touches one income statement account and one balance sheet account. Accrued interest adds \$2,000 of revenue; accrued wages add \$7,000 of expense; three months of insurance have expired (\$18,000 × 3/12 = \$4,500 of expense); and one month of the advance has been earned (\$12,000 × 1/4 = \$3,000 of revenue). \$150,000 + \$2,000 - \$7,000 - \$4,500 + \$3,000 = \$143,500.

</MultipleChoice>

## Why Adjusting Entries Matter {/* #why-adjusting-entries-matter */}

Because each adjustment touches both statements, a missing adjusting entry misstates both. Return to Bear Co., which paid \$24,000 for annual insurance on July 1. If Bear Co. makes no adjusting entry on December 31, prepaid insurance is overstated by \$12,000 and insurance expense is understated by \$12,000, so pretax income is overstated by \$12,000.

When you work an adjustment problem, start by asking whether cash or performance came first. If performance came first, you are accruing a receivable or a payable. If cash came first, you are reducing an unearned revenue liability or a prepaid asset.

The direction of a deferral adjustment also depends on how the cash was first recorded. Some companies post a prepayment straight to expense, or a customer's advance straight to revenue, and adjust at year-end. The adjustment then runs the other way: it moves the part not yet used or earned back to the balance sheet. Had Bear Co. debited the \$24,000 to insurance expense on July 1, its December 31 entry would debit prepaid insurance and credit insurance expense for \$12,000. The adjusted balances are the same either way, but a missed adjustment now has the opposite effect: prepaid insurance is understated by \$12,000, and pretax income is understated by \$12,000.

<MultipleChoice>

On November 1, Year 1, Polar Co. collected \$18,000 in advance for six months of maintenance services, which it performs evenly from November 1, Year 1, through April 30, Year 2. Polar credited the full \$18,000 to service revenue and made no adjusting entry for the advance at December 31, Year 1. Ignore income taxes. What is the effect of the omission on Polar's total liabilities at December 31, Year 1, and on its Year 1 net income, respectively?

- No effect; overstated
  > This sees that revenue is too high but misses the other side of the entry. The \$12,000 for services not yet performed is an obligation to the customer, so it belongs in unearned revenue, a liability.
- Overstated; understated
  > This is the effect of a missed adjustment under the usual recording, a credit to unearned revenue. Polar credited revenue instead, so its missed adjustment runs the other way.
- Understated; no effect
  > This misses where the credit went. The \$12,000 that should be a liability was recorded as revenue, so net income is overstated by the same amount that liabilities are understated.
- [o] Understated; overstated
  > Polar has earned two of the six months (\$6,000), so \$12,000 of the revenue it recorded is still unearned. Without the adjustment, liabilities are \$12,000 too low and net income \$12,000 too high.

Because Polar credited revenue when it collected the cash, the year-end adjustment moves the unearned part back to a liability: \$18,000 × 4/6 = \$12,000.

```journal
Dec 31, Year 1
Dr. Service revenue[r] 12,000
    Cr. Unearned revenue[l] 12,000
```

Omitting it overstates Year 1 revenue and net income by \$12,000 and understates liabilities by the same amount. If the error is never corrected, it reverses in Year 2, when Polar earns the \$12,000 without recording it as revenue.

</MultipleChoice>

## Correcting Entries Are Different {/* #correcting-entries-are-different */}

An adjusting entry updates timing. A **correcting entry** fixes an error, such as a payment posted to the wrong account. Correcting entries may involve cash and may touch two balance sheet accounts or two income statement accounts; adjusting entries do not. Errors discovered after the statements are issued are corrected under the error correction rules covered in the accounting changes chapter.

<MultipleChoice>

Before issuing its Year 1 financial statements, Bear Co.'s accountant prepared the following entries at December 31, Year 1. Each one debits the first account named and credits the second. Which of them is an adjusting entry rather than a correcting entry?

- Cash and accounts receivable, for a customer payment that was never posted
  > This records a transaction that was missed, so it fixes an error. A correcting entry may involve cash; an adjusting entry never does.
- [o] Interest receivable and interest income, for interest earned in December
  > Interest earned but not yet received is accrued revenue. The entry updates timing at period-end, pairs one balance sheet account with one income statement account, and involves no cash.
- Service revenue and sales revenue, for service fees posted to the sales account
  > This fixes a posting error between two income statement accounts. An adjusting entry always pairs one income statement account with one balance sheet account.
- Supplies and utilities expense, for a supplies purchase posted to utilities expense
  > This entry has the shape of an adjustment (one balance sheet account, one income statement account, and no cash), but its purpose is to fix a misposting. That makes it a correcting entry.

Ask what the entry is for. An adjusting entry updates timing at period-end, so that revenues and expenses fall in the period they belong to; it touches one income statement account and one balance sheet account and never involves cash. A correcting entry fixes an error, such as a missed or misposted transaction, and it may involve cash or two accounts of the same kind. Only the interest accrual is a timing adjustment.

</MultipleChoice>
