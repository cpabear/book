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

<MultipleChoice>

Under AU-C 240, the auditor presumes that there are risks of material misstatement due to fraud in revenue recognition. For which of the following entities could the auditor most likely conclude that the presumption is overcome?

- A software company that sells multiyear licenses with bundled support
  > Bundled licenses and support require judgments about separate obligations and timing, which create room to shift revenue between periods. The presumption stands.
- A manufacturer that sells to distributors with broad rights of return
  > Rights of return, including those granted in side agreements, are a common way to inflate revenue. The presumption stands.
- [o] A company whose only revenue is rent from a single leased building
  > A single, simple type of revenue, such as rent from one property, leaves little room for manipulation. The auditor may conclude that the presumption is overcome and must document the reasons.
- A retailer whose sales rose sharply in the last week of the year
  > A revenue spike at year-end is a warning sign of exactly the fraud the presumption addresses, so it calls for more work, not less.

Under AU-C 240 and AS 2401, the auditor presumes risks of fraud in revenue recognition and identifies which types of revenue, transactions, or assertions give rise to them. The presumption can be overcome only in limited cases, such as an entity with a single, simple type of revenue like rent from one property, and the auditor must document the reasons. Complex arrangements, rights of return, and year-end spikes are reasons to keep the presumption and design responses such as cutoff tests and confirmation of contract terms.

</MultipleChoice>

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

<MultipleChoice>

Panda Industries' fiscal year ends December 31, Year 1, and control of its goods passes to customers according to the shipping terms. In testing sales cutoff, the auditor examines four sales that Panda recorded in December:

| Sale | Amount | Terms | Date shipped | Date delivered |
|---|---:|---|---|---|
| 1 | \$40,000 | FOB shipping point | Dec. 28 | Jan. 2 |
| 2 | 25,000 | FOB destination | Dec. 30 | Jan. 4 |
| 3 | 30,000 | FOB shipping point | Jan. 2 | Jan. 5 |
| 4 | 10,000 | FOB destination | Dec. 31 | Dec. 31 |

By what amount is Panda's Year 1 revenue overstated?

- \$30,000
  > This catches only Sale 3, shipped in January. Sale 2 was shipped FOB destination, so control did not pass until delivery on January 4.
- [o] \$55,000
  > Sale 2 (\$25,000) passed control on delivery in January, and Sale 3 (\$30,000) was not shipped until January. Both belong in Year 2.
- \$65,000
  > This treats every FOB destination sale as Year 2 revenue. Sale 4 was delivered on December 31, so control passed in Year 1.
- \$95,000
  > This uses the delivery date for every sale. Under FOB shipping point, control passed when Sale 1 was shipped on December 28, so it is Year 1 revenue.

Control of shipped goods passes at shipment under FOB shipping point and at delivery under FOB destination. Sales 1 and 4 passed control by December 31 and are properly recorded in Year 1. Sale 2 was still in transit to the customer at year-end, and Sale 3 had not shipped, so \$25,000 + \$30,000 = \$55,000 of revenue, and the related receivables, belong to Year 2. The auditor would also review January credit memos and returns for signs of other December sales that should not have been recorded.

</MultipleChoice>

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

<MultipleChoice>

Bear Co., a nonissuer, reports material accounts receivable, and the auditor has assessed the risk of material misstatement for receivables as moderate. Under AU-C 330, which of the following would allow the auditor to overcome the presumption that it will confirm Bear's receivables?

- Confirming would take longer and cost more than vouching invoices
  > Cost and inconvenience are not among the conditions. The presumption is overcome only when the balance is immaterial, confirmation would be ineffective, or the assessed risk is low and other procedures address it.
- Bear's management has represented that all receivables are valid
  > A written representation supports other evidence but never replaces procedures the auditor can perform. It does not overcome the presumption.
- Confirmations of the same customers last year found no exceptions
  > Last year's clean results may inform the risk assessment, but the assessed risk this year is moderate, not low, so that condition is not met.
- [o] Bear's customers are agencies known not to answer confirmations
  > When the customers are known not to respond, confirmation would be ineffective, which is one of the three conditions. The auditor performs other substantive procedures and documents how the presumption was overcome.

AU-C 330 presumes that the auditor will confirm accounts receivable. The auditor may skip confirmation only when the balance is immaterial, when confirmation would be ineffective, or when the assessed risk of material misstatement is low and other planned substantive procedures address it. Bear's balance is material and its risk is moderate, so only the ineffectiveness condition can apply, and customers known not to respond meet it. The auditor documents how the presumption was overcome.

</MultipleChoice>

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

<MultipleChoice>

At December 31, Year 1, Grizzly Industries owes Kodiak Partners \$80,000, and the balance is 120 days past due. Kodiak's management believes the balance is fully collectible and has included no allowance for it. Which procedure would provide the most persuasive evidence that the balance was collectible at year-end?

- [o] Examining Grizzly's payment of the balance after year-end
  > Cash collected after year-end is direct evidence that the balance was collectible, which is exactly what the allowance estimate turns on.
- Sending Grizzly a positive confirmation request for the balance
  > A confirmation is strong evidence that the receivable exists, but weaker evidence of valuation: Grizzly could agree that it owes \$80,000 and still be unable to pay.
- Vouching the original sales invoice and shipping document
  > Vouching to source documents supports the occurrence of the sale. It says nothing about whether Grizzly will pay.
- Recalculating the aging schedule to confirm the balance's age
  > The aging test shows that the balance sits in the right age category, an input to the allowance. It does not show whether this customer will pay.

The allowance for credit losses is an accounting estimate, and the most direct evidence about whether a specific balance was collectible is cash received after year-end. If Grizzly has not paid by the time the auditor finishes, the auditor reviews the account with the credit manager, reads Grizzly's credit file, and evaluates management's loss rates against Kodiak's collection history. A confirmation and the source documents support existence and occurrence, not collectibility.

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

The auditor also checks that the notes and the balance sheet tell users what they need to know: receivables that have been **pledged, factored, or sold** (which also bear on the rights assertion), receivables from related parties, concentrations of credit risk, the entity's revenue recognition policies, and the disaggregation of revenue and contract balances required by ASC 606.

<MultipleChoice>

In December, Year 1, Kodiak Partners sold \$400,000 of its receivables to a factor without recourse and pledged its remaining receivables as collateral for a bank line of credit. The auditor learns of both arrangements from the factoring agreement, the loan agreement, and the bank confirmation. Which assertion about Kodiak's receivables do these findings most directly bear on?

- Existence
  > The customers still owe these balances, so the amounts are real. The issue is whether Kodiak, rather than the factor, holds them and what claims the bank has on the rest.
- Completeness
  > Factoring and pledging do not leave any receivable unrecorded. Completeness asks whether all receivables Kodiak holds are in the records.
- Accuracy, valuation, and allocation
  > This assertion concerns the amounts and collectibility of the receivables, tested with the aging schedule and collections after year-end, not who owns them.
- [o] Rights and obligations
  > Receivables sold without recourse belong to the factor, and pledged receivables are subject to the bank's claim. Both go to whether Kodiak holds the rights to the receivables it reports.

The auditor checks that receivables that have been pledged, factored, or sold are reported and disclosed properly, which also bears on the rights assertion. Receivables sold to the factor without recourse no longer belong to Kodiak and should not be reported as its assets, and the receivables pledged to the bank remain Kodiak's but must be disclosed as collateral. Agreements, minutes, and bank confirmations are the usual sources of this evidence.

</MultipleChoice>
