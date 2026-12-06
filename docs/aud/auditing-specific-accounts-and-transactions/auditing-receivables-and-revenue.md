---
uid: aud-auditing-receivables-and-revenue
---

# Auditing Receivables and Revenue

Revenue is usually the largest number on the income statement and the one management is most tempted to inflate, which is why auditing standards presume a risk of fraud in revenue recognition. Receivables travel with revenue: a fictitious sale leaves behind a fictitious receivable. This chapter starts with the controls in the revenue cycle, then explains the fraud presumption and the substantive procedures that respond to it: tests in both directions, cutoff, confirmation of receivables, and evaluation of the allowance for credit losses.

---

## Controls in the Revenue Cycle {/* #controls-in-the-revenue-cycle */}

A well-controlled revenue cycle splits the work so that no one person can both create a sale and hide its effects.

| Function | Responsibility |
|---|---|
| **Sales order** | Receives the customer's order and prepares a sales order |
| **Credit approval** | Approves credit before goods are shipped |
| **Shipping** | Ships only approved orders and prepares the **bill of lading** (the shipping document) |
| **Billing** | Invoices the customer by matching the sales order to the shipping document |
| **Accounts receivable** | Maintains the subsidiary ledger of customer balances |
| **Cash receipts** | Opens the mail and prepares a **remittance list** of payments received |
| **General accounting** | Posts to the general ledger and reconciles it to the subsidiary ledger |

When payments arrive, the person opening the mail lists them on the remittance list. The checks go to the cashier for deposit intact each day, a copy of the list goes to accounts receivable for posting to customer accounts, and another copy goes to general accounting to compare against the deposit. Because the person who handles the cash never records it, a theft would show up as a difference between the deposit and the postings. Without this split, an employee could steal payments and hide the theft by lapping (see [Auditing Cash and Investments](./auditing-cash-and-investments.md)).

The same logic applies to write-offs. Writing off an uncollectible account should be approved by someone independent of both cash receipts and accounts receivable, typically in the treasurer's office. Otherwise an accounts receivable clerk at Polar Inc. could write off a customer's balance, then pocket the customer's payment when it arrives, and no one would notice the missing cash.

<MultipleChoice>

At Polar Inc., one employee opens the mail containing customer payments and also maintains the accounts receivable subsidiary ledger, including recording write-offs of uncollectible accounts. The auditor is concerned that this employee could keep a customer's payment and conceal the theft by writing off the customer's balance. Which control would best address this risk?

- [o] Treasurer's office approval of each write-off before posting
  > An approver independent of cash and receivables reviews each write-off, so the employee cannot clear a customer's balance alone. Without the write-off, the stolen payment would leave the balance open, and the theft would surface when the customer is billed again.
- Reconciling the subsidiary ledger to the general ledger each month
  > The write-off is posted to both the subsidiary ledger and the general ledger control account, so the two still agree. The reconciliation catches posting errors, not an improper write-off.
- Independent mailing of monthly statements to all customers
  > The customer paid and sees a zero balance, which is what it expects, so it has no reason to complain. Independent statements help expose lapping, where a payment is credited late, not a write-off that clears the balance.
- Credit approval by the credit department before shipment
  > Credit approval reduces sales to customers who cannot pay. It does nothing to stop an employee from writing off an account that the customer has already paid.

The scheme works because one person can both reach the cash and remove the customer's balance from the records. The control that breaks it is independent authorization of write-offs, typically in the treasurer's office, by someone who handles neither cash receipts nor the receivables records. The stronger fix is to segregate the duties themselves: someone outside accounts receivable opens the mail and lists the payments, so the receivables employee never touches the cash.

</MultipleChoice>

---

## Revenue Is a Presumed Fraud Risk {/* #revenue-is-a-presumed-fraud-risk */}

Under AU-C 240 (AICPA) and AS 2401 (PCAOB), the auditor presumes that there are **risks of material misstatement due to fraud in revenue recognition**. The auditor identifies which types of revenue, transactions, or assertions give rise to that risk. Common schemes include recording fictitious sales, recognizing revenue before control transfers to the customer, bill-and-hold arrangements that do not meet the criteria, and side agreements that give customers rights of return the contract does not show. The presumption can be overcome, for example when an entity has a single, simple type of revenue such as rent from one property, but the auditor must document the reasons.

The response typically combines several procedures: confirming contract terms (including the absence of side agreements) with customers, testing cutoff, examining credit memos and returns recorded after year-end, and analytical procedures such as revenue by month, gross margin, and days sales outstanding. A spike in revenue in the last week of the year, followed by heavy returns in January, is the pattern to look for.

---

## Testing in Both Directions {/* #testing-in-both-directions */}

The direction of a test determines which assertion it addresses.

- **Vouching** starts with a recorded entry and works back to the source documents. Selecting sales from the sales journal and examining the related customer orders and shipping documents tests **occurrence**: did the recorded sale really happen?
- **Tracing** starts with source documents and works forward to the records. Selecting bills of lading from the shipping department's file and tracing them to the sales journal tests **completeness**: was every shipment recorded?

:::tip[Exam Tip]

Ask where the sample came from. A sample drawn from the **journal or ledger** can only test whether recorded items are valid (occurrence or existence). A sample drawn from **source documents** outside the accounting records can test whether anything was left out (completeness).

:::

<MultipleChoice>

In auditing Panda Industries' revenue for Year 1, the auditor selects a sample of bills of lading from the shipping department's file for the year and traces each one to the related sales invoice and to an entry in the sales journal. Which assertion about sales does this procedure most directly test?

- Classification
  > Classification is about whether sales are recorded in the proper accounts. Tracing a shipment to the sales journal shows that it was recorded, not that the account was right.
- [o] Completeness
  > The sample starts with shipments, outside the accounting records, and looks for each one in the sales journal. A shipment that cannot be found there is an unrecorded sale.
- Occurrence
  > Occurrence is tested in the other direction: starting with recorded sales in the journal and vouching them back to shipping documents and customer orders.
- Valuation
  > Valuation concerns whether the resulting receivables are collectible and properly measured, which the auditor tests with the aging schedule and collections after year-end, not by tracing shipments.

The direction of a test decides the assertion. Starting from source documents (here, bills of lading) and tracing forward into the records tests completeness: was every shipment recorded as a sale? Starting from the records and vouching back to source documents tests occurrence: did each recorded sale really happen? A sample drawn from the sales journal can never reveal a sale that was left out of it.

</MultipleChoice>

---

## Cutoff {/* #cutoff */}

Cutoff testing checks that sales near year-end are recorded in the right period. Under ASC 606, revenue from selling goods is recognized when control passes to the customer, which for shipped goods often depends on the shipping terms: FOB shipping point usually transfers control at shipment, and FOB destination at delivery. The auditor examines shipping documents for the last few days before and the first few days after year-end and compares them to the dates and terms of the recorded sales. The auditor also reviews credit memos and returns recorded after year-end, since a large return in January may reveal a December sale that should not have been recorded.

If Cub Entertainment shipped goods FOB shipping point on January 2 but recorded the sale on December 30, revenue and receivables are overstated at year-end.

---

## Confirming Receivables {/* #confirming-receivables */}

Confirmation sends a request directly to the customer and asks the customer to respond directly to the auditor. It is strong evidence that a receivable **exists**, because it comes from an independent outside party. It is weaker evidence of **valuation**: a customer may confirm that it owes \$50,000 and still be unable to pay.

### When Confirmation Is Expected {/* #when-confirmation-is-expected */}

The two standard setters both expect receivables to be confirmed, but they frame the rule differently.

**Nonissuers (AICPA).** AU-C 330 presumes that the auditor will use external confirmation procedures for accounts receivable. The auditor may skip confirmation only when one of three conditions applies:

1. The overall account balance is immaterial.
2. Confirmation would be ineffective (for example, the customers are known not to respond).
3. The assessed risk of material misstatement is low, and other planned substantive procedures address that risk.

An auditor who does not confirm must document how the presumption was overcome.

**Issuers (PCAOB).** AS 2310 requires the auditor to confirm receivables or to obtain the evidence by **directly accessing** information held by a knowledgeable external source. If neither is feasible, the auditor performs other substantive procedures, including tests of details that obtain external evidence indirectly, such as examining subsequent cash receipts. When a significant risk involves receivables and the auditor neither confirmed nor used direct access, the auditor must tell the audit committee.

### Positive, Negative, and Blank Requests {/* #positive-negative-and-blank-requests */}

| Type | What it asks | When it fits |
|---|---|---|
| **Positive** | The customer replies in every case, agreeing or disagreeing with the stated balance | Large balances, higher assessed risk, or reason to expect disputes |
| **Blank (a form of positive request)** | The customer fills in the balance without being told the client's amount | When the auditor wants to avoid customers signing without checking; more reliable, but response rates are lower |
| **Negative** | The customer replies only if it disagrees | Many small, similar balances where little misstatement is expected |

Silence is weak evidence, so negative requests come with limits. Under AICPA standards, negative confirmations may be the **only** substantive procedure for an assertion only when all of these are true: the risk of material misstatement is assessed as low and the auditor has evidence that relevant controls operate effectively; the population consists of a large number of small, homogeneous balances; a very low exception rate is expected; and the auditor has no reason to believe recipients will ignore the request. Under PCAOB AS 2310, negative confirmations are **never sufficient on their own**; they provide evidence only when combined with other substantive procedures.

**Example.** The auditor of Kodiak Partners sends **positive** requests to its largest customers, Grizzly Industries and Cub Entertainment, because their balances are material. For several thousand small retail accounts, controls are effective and few errors are expected, so the auditor sends **negative** requests and, because Kodiak Partners is a nonissuer meeting all four conditions, may rely on them for that group.

Exceptions, nonresponses, and the alternative procedures that replace a missing reply (such as tracing subsequent cash receipts to the bank, or examining the sales invoice and shipping document) are covered in [External Confirmations](../audit-evidence-and-procedures/external-confirmations.md).

<MultipleChoice>

Polar Inc., an issuer, has several thousand small, similar retail receivable balances. The auditor has assessed the risk of material misstatement for these balances as low, has tested the related controls and found them effective, expects very few exceptions, and has no reason to think customers will ignore the requests. The auditor plans to send negative confirmation requests to a sample of these customers. Which of the following is correct?

- The negative requests may be the only substantive procedure for these balances
  > This is the AICPA rule for a nonissuer that meets all four conditions. Polar is an issuer, and under PCAOB AS 2310 negative confirmations are never sufficient on their own.
- Negative requests are not permitted for an issuer's receivables
  > AS 2310 does not prohibit negative requests. It accepts them as evidence when they are combined with other substantive procedures.
- [o] The negative requests must be combined with other substantive procedures
  > Under AS 2310, negative confirmation requests alone do not provide sufficient appropriate evidence, so the auditor pairs them with other substantive procedures, such as examining cash received after year-end.
- Blank requests must be used instead, because the balances are small
  > Blank requests are a form of positive request, chosen when the auditor wants customers to state the balance themselves. Many small, similar balances are the setting where negative requests fit.

The two standard setters treat negative confirmations differently. Under AICPA standards, a nonissuer's auditor may use negative requests as the only substantive procedure for an assertion when all four conditions hold: low assessed risk with evidence that controls operate effectively, a large number of small, homogeneous balances, a very low expected exception rate, and no reason to believe recipients will ignore the requests. Under PCAOB AS 2310, which governs Polar's audit because Polar is an issuer, negative requests are never sufficient on their own; they provide evidence only together with other substantive procedures. Meeting every AICPA condition does not change the PCAOB rule.

</MultipleChoice>

---

## The Allowance for Credit Losses {/* #the-allowance-for-credit-losses */}

The allowance is an accounting estimate, so the approaches in [Auditing Accounting Estimates](./auditing-accounting-estimates.md) apply. Typical procedures include:

- Testing the **aging schedule** by recalculating it and vouching a sample of invoices to confirm they sit in the right age category.
- Examining **cash collected after year-end**, which is direct evidence that a balance was collectible.
- Evaluating management's loss rates against the entity's collection history and its forecast of economic conditions, as the current expected credit loss model requires.
- Reviewing large past-due accounts with the credit manager and reading the customers' credit files.
- Comparing last year's allowance to the write-offs that actually followed.

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

The auditor also checks that the notes and the balance sheet tell users what they need to know: receivables that have been **pledged, factored, or sold** (which also bear on the rights assertion), receivables from related parties, concentrations of credit risk, the entity's revenue recognition policies, and the disaggregation of revenue and contract balances required by ASC 606.
