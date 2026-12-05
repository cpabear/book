---
uid: far-contingencies-and-commitments
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Contingencies and Commitments

On any balance sheet date, some outcomes are still open. A customer injured by a product has sued, a regulator is looking at an old plant site, the company has guaranteed a dealer's bank loan, and a supply contract commits it to buy batteries for three more years. None of these is an ordinary payable with a fixed amount and due date, yet each can cost real money. Accounting Standards Codification (ASC) 450 sorts these uncertain situations by how likely a loss or gain is, and other topics fill in the details: ASC 460 for guarantees and ASC 440 for commitments. Mistakes in either direction matter. An unrecorded probable loss overstates income, and so does a recorded gain that never arrives.

The FAR blueprint tests this area at three skill levels. At **Remembering and Understanding**: "Recall the recognition and disclosure criteria used to identify commitments and contingencies." At **Application**: "Calculate amounts of contingencies and prepare journal entries." At **Analysis**: "Review supporting documentation to determine whether a commitment or contingency requires recognition and/or disclosure in the financial statements." A simulation for the last task hands you a lawyer's letter, board minutes, contracts, and claims data, and asks what belongs in the statements.

This chapter starts with the rules: the three likelihood categories, loss contingencies (including ranges, unasserted claims, insurance recoveries, and events after year-end), guarantees, gain contingencies, commitments, and warranties and premiums. It then shows how to review supporting documents and works a full exercise for Grizzly Inc.: eight documents at year-end, a staff accountant's draft accruals and note with errors, and the corrected versions. A summary table, common traps, and practice questions close the chapter. Ordinary payables and accrued liabilities are covered in [Current Liabilities](./current-liabilities-and-contingencies.md).

---

## Contingencies Defined {/* #contingencies-defined */}

A **contingency** is an existing condition, situation, or set of circumstances involving uncertainty about a possible **gain** or **loss**. The uncertainty is resolved when one or more future events occur or fail to occur (ASC 450). The key point is that the **condition already exists** at the balance sheet date. A lawsuit has been filed, a product has been sold with a warranty, a loan has been guaranteed. Only the **outcome** is uncertain.

---

## Three Likelihood Categories {/* #three-likelihood-categories */}

The accounting depends on how likely the future event is:

| Likelihood | Definition | Loss Treatment | Gain Treatment |
|---|---|---|---|
| **Probable** | Likely to occur | Accrue if reasonably estimable; otherwise disclose | **Disclose only**; never accrue |
| **Reasonably possible** | More than remote but less than probable | Disclose only | Disclose only |
| **Remote** | Slight chance of occurring | Generally no disclosure | No disclosure |

The two columns are deliberately asymmetric. A probable, estimable loss is recorded now, but even a probable gain waits until it is realized, because recording it early could recognize income that never arrives.

---

## Loss Contingencies {/* #loss-contingencies */}

A loss contingency is **accrued** (recognized as a liability and an expense) when **both** conditions are met:

1. It is **probable** that a liability has been incurred (or an asset impaired) as of the balance sheet date.
2. The amount of the loss can be **reasonably estimated**.

If a loss is probable but cannot be reasonably estimated, or if it is only reasonably possible, the contingency is **disclosed** in the notes but not accrued. The disclosure describes the nature of the contingency and gives an estimate of the possible loss or range of loss, or states that an estimate cannot be made.

### Measuring a Range of Loss {/* #measuring-a-range-of-loss */}

Often the best that legal counsel can offer is a range. If one amount within the range is a better estimate than any other, accrue that **best estimate**. If no amount is better than any other, accrue the **minimum** of the range and disclose the possible additional loss. Never accrue the midpoint just because it is in the middle. The accrual is normally not discounted, because the amount and timing of payment are rarely fixed or reliably determinable.

Kodiak Partners is the defendant in a lawsuit at December 31, Year 1. Legal counsel advises that a loss is **probable** and estimates it at between \$200,000 and \$500,000, with no amount more likely than another. Kodiak accrues the minimum:

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 200,000
    Cr. Litigation liability[l] 200,000
```

Kodiak Partners also **discloses** the nature of the lawsuit and the reasonably possible additional loss of up to \$300,000 above the accrued amount. If counsel had instead named \$350,000 as the most likely outcome, Kodiak would accrue \$350,000 and disclose a reasonably possible additional loss of up to \$150,000.

Change the facts and the answer changes. If counsel instead advised that the loss was only **reasonably possible**, Kodiak would record no entry and would disclose the lawsuit and the \$200,000 to \$500,000 range. If counsel considered the loss **remote**, as with a frivolous claim, Kodiak would generally neither record nor disclose anything.

<MultipleChoice>

At December 31, Year 1, Bear Co. is the defendant in two lawsuits, and its insurance covers neither. In the first, which seeks \$1,500,000, counsel advises that a loss is probable and estimates it at \$300,000 to \$900,000, with no amount in that range a better estimate than any other. In the second, counsel advises that a loss is reasonably possible but not probable and estimates it at \$100,000 to \$250,000. What amount should Bear report as an accrued litigation liability in its December 31, Year 1, balance sheet?

- [o] \$300,000
  > The first suit is probable and estimable, and with no best estimate in the range, Bear accrues the minimum. The second suit is only reasonably possible, so it is disclosed, not accrued.
- \$400,000
  > This also accrues the low end of the second suit's range. A reasonably possible loss is disclosed with its range but not accrued.
- \$600,000
  > This is the midpoint of the first range. When no amount in a range is a better estimate than any other, the accrual is the minimum, not the midpoint.
- \$900,000
  > This accrues the top of the range. Bear accrues the minimum and discloses the reasonably possible additional loss of up to \$600,000.

A loss contingency is accrued only when the loss is probable and can be reasonably estimated. The first suit meets both tests, and because counsel names no best estimate, Bear accrues the \$300,000 minimum and discloses that the loss could be up to \$600,000 more. The second suit is only reasonably possible, so Bear discloses it and its \$100,000 to \$250,000 range without recording anything. The \$1,500,000 the plaintiff seeks is not an estimate of the loss and is not used.

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 300,000
    Cr. Litigation liability[l] 300,000
```

</MultipleChoice>

### What the Notes Disclose {/* #what-the-notes-disclose */}

For an accrued loss, the note describes the nature of the accrual and, when needed to keep the statements from being misleading, the amount accrued. Use a descriptive name such as "estimated litigation liability," not "reserve." If it is reasonably possible that the loss will exceed the accrual, the note also gives the nature of the contingency and an estimate of the additional loss or range, or says that an estimate cannot be made. An unaccrued loss that is reasonably possible, or probable but not estimable, gets the same disclosure.

**General or unspecified business risks** are not contingencies. A possible recession, a tariff increase, or the chance of a future fire creates no present obligation, so it is neither accrued nor disclosed under ASC 450. A board that wants to signal such a risk may **appropriate retained earnings**, but the appropriation stays in equity, and no cost or loss may ever be charged against it.

### Unasserted Claims {/* #unasserted-claims */}

An **unasserted claim** is one that no one has made yet, although the event behind it has already happened: a defect the company has found but customers have not, or an injury the victim has not yet reported. Two questions are asked in order. First, is it **probable that a claim will be asserted**? If not, the matter is neither accrued nor disclosed, even if a claim would probably succeed. If assertion is probable, apply the usual test to the outcome: accrue a probable, estimable loss, and disclose a reasonably possible one.

In December, Polar Co. discovers that 400 space heaters it sold in the fall have a faulty thermostat. No customer has complained yet. Counsel expects claims once the defect is noticed and expects Polar to lose them, and Polar plans to replace every thermostat at \$125 each. Polar accrues \$50,000 (400 × \$125). Had counsel concluded that a claim was unlikely ever to be asserted, Polar would record and disclose nothing.

Because a lawyer who volunteered a client's unasserted claims could invite them, the auditor's letter to counsel handles them differently: management lists the ones it considers probable of assertion, and the lawyer confirms an understanding instead of listing them. The [sample letter](../../aud/completing-the-audit-and-reporting/sample-audit-letters.mdx#audit-inquiry-letter-to-legal-counsel) in AUD includes one, which is disclosed but not accrued because an unfavorable outcome is only reasonably possible.

<MultipleChoice>

In December, Year 1, Polar Co. discovers that a faulty switch in electric kettles it sold during Year 1 can cause burns. No customer has made a claim yet. Counsel advises that claims are probable of being asserted and that, once they are, an unfavorable outcome is reasonably possible but not probable, with losses of \$40,000 to \$120,000. How should Polar report the matter in its December 31, Year 1, financial statements?

- Accrue \$40,000 and disclose a possible additional loss of \$80,000
  > This treats the loss as probable. Assertion is probable, but the outcome is only reasonably possible, and a reasonably possible loss is disclosed, not accrued.
- [o] Disclose the matter and the range of loss, but accrue no loss
  > Because claims are probable of being asserted, Polar applies the usual test to the outcome. A reasonably possible loss calls for disclosure, with the estimated range, and no accrual.
- Disclose the matter, but omit the range so as not to invite claims
  > The note must give an estimate of the possible loss or range, or say that no estimate can be made. Keeping unasserted claims out of view is a concern of the lawyer's letter to the auditor, not of the financial statements.
- Neither accrue nor disclose the matter, because no claim has been made
  > An unasserted claim is left out only when assertion is not probable. Here counsel expects claims, so the matter is judged like any other loss contingency.

An unasserted claim is evaluated in two steps. First, is it probable that a claim will be asserted? If not, Polar neither accrues nor discloses it. Here assertion is probable, so the second step applies the usual likelihood test to the outcome. The loss is reasonably possible but not probable, so Polar discloses the nature of the matter and the \$40,000 to \$120,000 range and records no entry.

</MultipleChoice>

### Insurance and Other Recoveries {/* #insurance-and-other-recoveries */}

An insurance policy, an indemnity from a supplier, or another party's share of a cleanup can make a loss less painful, but it does not make the liability smaller. The liability is measured on its own. The recovery is a separate **asset**, recognized only when it is **probable**, and only up to the amount of the loss recognized; any recovery expected above that amount is a gain contingency. On the balance sheet the two are reported **gross**. The company owes the plaintiff and the insurer owes the company, so the conditions for offsetting, which require amounts owed between the same two parties, are almost never met. In the income statement, the recovery may reduce the related loss.

Suppose Kodiak's policy covers the lawsuit above a \$75,000 deductible and the insurer has accepted the claim. Kodiak reports the \$200,000 liability and a \$125,000 insurance receivable separately, and its net expense is \$75,000. Netting them into a \$75,000 liability would understate both assets and liabilities by \$125,000.

<MultipleChoice>

Kodiak Partners is the defendant in a product liability suit over an accident in Year 1. At December 31, Year 1, counsel advises that a loss is probable and that \$500,000 is the best estimate. Before year-end, Kodiak's insurer accepted coverage of the claim in writing, subject to a \$150,000 deductible and a \$2,000,000 policy limit. What amounts should Kodiak report as a litigation liability and an insurance receivable, respectively, in its December 31, Year 1, balance sheet?

- \$150,000; \$0
  > This nets the recovery against the liability and reports only the deductible. Kodiak owes the plaintiff and the insurer owes Kodiak, so the two amounts are reported gross.
- \$500,000; \$0
  > This leaves out the recovery. A recovery that is probable, as the insurer's written acceptance makes this one, is recognized as a separate asset.
- \$500,000; \$150,000
  > This records the deductible as the receivable. The deductible is the part of the loss Kodiak bears itself; the insurer pays the rest.
- [o] \$500,000; \$350,000
  > The liability is the \$500,000 best estimate, measured on its own, and the probable recovery is the loss less the deductible, reported separately as an asset.

Kodiak accrues the probable, estimable loss at its best estimate, \$500,000. The insurer's acceptance makes a recovery probable, so Kodiak also recognizes a receivable for \$500,000 - \$150,000 = \$350,000, which does not exceed the loss recognized; the policy limit is not reached. Offsetting requires amounts owed between the same two parties, so the liability and the receivable are reported gross, while in the income statement the recovery reduces the loss to a net \$150,000:

```journal
Dec 31, Year 1
Dr. Litigation loss[lo] 150,000
Dr. Insurance receivable[a] 350,000
    Cr. Litigation liability[l] 500,000
```

</MultipleChoice>

### Events After the Balance Sheet Date {/* #events-after-the-balance-sheet-date */}

The likelihood test is applied as of the balance sheet date, but evidence keeps arriving until the statements are issued (or, for an entity that is not an SEC filer, available to be issued). Information in that window about a condition that **existed at year-end** is used to decide whether to accrue and how much. If Kodiak settles its lawsuit on February 10 for \$260,000, before its statements are issued, the settlement is the best evidence of the year-end loss: Kodiak accrues \$260,000, an increase of \$60,000 over the \$200,000 minimum. A loss from an event **after** year-end, such as a lawsuit over a January accident, is never accrued in the year-end statements. It is disclosed if leaving it out would make the statements misleading.

In a simulation, the facts usually come from documents such as a letter from the company's lawyer, board minutes, or a contract. Read them for three things: the likelihood of loss, any estimate or range, and when the underlying event happened. What counts is when the event behind the claim occurred, not when the claim was filed or the notice arrived. The [Subsequent Events](../special-topics-and-transactions/subsequent-events.md#type-i-recognized-subsequent-events) chapter covers that timing.

<MultipleChoice>

Cub Entertainment's financial statements for the year ended December 31, Year 1, will be issued on March 10, Year 2. Which of the following should Cub accrue as a liability in its December 31, Year 1, balance sheet?

- A loss on a suit over a January, Year 2, accident that counsel expects Cub to lose
  > The accident happened after year-end, so no condition existed at the balance sheet date. Cub discloses the suit if leaving it out would make the statements misleading, but it does not accrue it.
- A loss on a suit over a Year 1 accident that counsel considers reasonably possible
  > A loss that is reasonably possible but not probable is disclosed with an estimate or range, not accrued, whenever the underlying event occurred.
- [o] A loss on a suit over a Year 1 accident that Cub settled in February, Year 2
  > The accident, and so the condition, existed at year-end. The settlement, reached before the statements are issued, is the best evidence of the loss at December 31, Year 1, so Cub accrues it.
- The balance due on a noncancelable Year 1 contract for a ride to be delivered in Year 2
  > This is an unexecuted commitment. Neither party has performed, so Cub discloses the commitment if it is significant but records no liability.

Information that arrives after year-end but before the statements are issued is used to measure conditions that existed at the balance sheet date. The settlement of a suit over a Year 1 accident shows the loss that existed at December 31, Year 1, so Cub accrues the settlement amount. A suit over an accident after year-end is a nonrecognized subsequent event, a reasonably possible loss is disclosed only, and an unexecuted purchase commitment is disclosed rather than recorded.

</MultipleChoice>

---

## Guarantees {/* #guarantees */}

A guarantee is a promise to pay someone else's obligation if that party does not. When Bear Co. guarantees another company's bank loan, it takes on two obligations at once: it must **stand ready** to pay for the whole term (the noncontingent part), and it must **actually pay** if the borrower defaults (the contingent part). The default may be remote, but the stand-ready obligation is real from the first day.

**Disclosure, even when remote.** Guarantees of the indebtedness of others (including indirect guarantees), standby letters of credit, and guarantees to repurchase receivables that have been sold are disclosed even when the chance of paying is remote. The note gives the nature of the guarantee (its term, how it arose, what would trigger payment, and the current status of the risk), the **maximum potential amount of future payments**, undiscounted and not reduced by possible recoveries, the carrying amount of any liability, and any recourse or collateral that would let the guarantor recover what it pays.

**Recognition at inception.** ASC 460 requires the guarantor to recognize a liability at the start of the guarantee for the **fair value** of its stand-ready obligation, even when payment is remote. When the guarantee is issued for a fee in a standalone, arm's-length transaction with an unrelated party, the fee is used as the fair value. The liability is then reduced, with a credit to income, as the guarantor is released from risk, usually by systematic amortization over the term. The contingent part, the chance of actually paying, is accounted for separately: under the credit loss rules of ASC 326 for a guarantee of a loan, and under the loss contingency rules for other guarantees.

Bear Co. guarantees a \$900,000, three-year bank loan of an unrelated distributor and receives a \$27,000 fee:

```journal
At inception
Dr. Cash[a] 27,000
    Cr. Guarantee liability[l] 27,000
```

Each year Bear Co. reduces the liability by \$9,000 (debit guarantee liability, credit guarantee fee income), and it discloses the \$900,000 maximum potential payment.

**Exceptions to recognition, not to disclosure.** A parent's guarantee of its subsidiary's debt, a subsidiary's guarantee of its parent's debt, and guarantees between companies under common control are disclosed but not recognized. Product warranties are a kind of guarantee too, but they follow the warranty rules below.

<MultipleChoice>

On January 1, Year 1, Panda Industries issued each of the following guarantees. In every case, the chance that Panda will have to pay is remote. For which guarantee must Panda recognize a liability at inception for the fair value of its obligation to stand ready to perform?

- A guarantee of a bank loan made to Panda's wholly owned subsidiary
  > A parent's guarantee of its subsidiary's debt is excepted from the recognition rule. Panda discloses it, with the maximum potential payments, but records no liability.
- A guarantee of bonds issued by the parent company that controls Panda
  > A subsidiary's guarantee of its parent's debt is also excepted from recognition, though it must be disclosed.
- [o] A guarantee of a bank loan made to an unrelated dealer, for a fee
  > A guarantee of an unrelated party's debt falls under the recognition rule, so Panda records a liability for its stand-ready obligation, measured at the fee received, even though default is remote.
- A one-year warranty that Panda's products will work as specified
  > Product warranties follow the warranty rules: Panda accrues the expected cost of claims when it makes the sale. They are not measured as a stand-ready obligation at fair value.

A guarantor recognizes a liability at inception for the fair value of its obligation to stand ready to perform, even when payment is remote. An arm's-length fee from an unrelated party is used as that fair value, and the liability is reduced as Panda is released from risk. Guarantees between a parent and its subsidiaries, or between companies under common control, are excepted from recognition but not from disclosure. Product warranties are guarantees too, but they follow their own rules.

</MultipleChoice>

---

## Gain Contingencies {/* #gain-contingencies */}

Gain contingencies are never accrued. A probable or reasonably possible gain may be disclosed, with care not to mislead readers about how likely it is to be realized. Polar Co. files a patent infringement lawsuit against a competitor, and legal counsel considers a favorable outcome **probable**. Polar Co. may only disclose the expected gain in the notes:

> *"The Company is the plaintiff in a patent infringement action. While the outcome cannot be determined with certainty, management believes a favorable resolution is probable."*

The gain is recognized only when **realized**, typically when a court judgment is final or a settlement is reached. A jury verdict that the defendant has appealed is still a gain contingency.

---

## Commitments {/* #commitments */}

A **commitment** is a promise to act in the future, such as a contract to buy inventory, a non-cancelable purchase obligation, or a signed construction contract. Because neither party has performed yet, an unexecuted commitment is generally **not recorded**. Significant commitments, such as contracts to acquire plant and equipment, unconditional purchase obligations, and long-term supply contracts, are **disclosed** in the notes. Disclose what remains to be paid, not the original contract price: amounts already paid are on the books.

### Unconditional Purchase Obligations {/* #unconditional-purchase-obligations */}

Under a **take-or-pay** or **throughput** contract, the buyer must pay for a minimum quantity whether or not it takes delivery. Suppliers often use such contracts to finance the plant that will make the goods. ASC 440 requires disclosure of an unrecorded unconditional purchase obligation that has three features:

1. It is **noncancelable**, or cancelable only on a remote contingency, with the other party's permission, by signing a replacement agreement, or by paying a penalty large enough that continuing is reasonably assured.
2. It was negotiated as part of arranging **financing** for the facilities that will provide the goods or services.
3. Its **remaining term** is more than one year.

The note gives the nature and term of the obligation, the **fixed and determinable portion** at the balance sheet date in total and for each of the next five years, the nature of any variable components, and the amounts purchased under the obligation in each year for which an income statement is presented.

### Losses on Firm Purchase Commitments {/* #losses-on-firm-purchase-commitments */}

There is one important exception to not recording commitments. When the market price of goods covered by a firm, non-cancelable purchase commitment falls below the contract price, and the loss will not be recovered through firm sales contracts, the buyer recognizes the expected loss and a liability in the current period, measured the way inventory losses are. In the [Inventory](../assets/inventory.md#firm-purchase-commitments) chapter's example, Polar Co. has committed to pay \$90,000 for materials now worth \$74,000, so it recognizes a \$16,000 loss and liability before delivery and records the materials at \$74,000 when they arrive. A commitment priced below market produces no gain.

---

## Premiums and Warranties {/* #premiums-and-warranties */}

Product warranties and premium offers create estimated liabilities that are accrued much like loss contingencies. The obligation arises from a past event (the sale), a future cost is probable, and the amount can be reasonably estimated from experience.

### Warranties {/* #warranties */}

Revenue recognition (ASC 606) sorts warranties into two kinds. An **assurance-type warranty** promises only that the product works as intended, so its expected cost is accrued as an expense at the time of sale. A **service-type warranty** is sold separately or provides a service beyond that assurance. It is a separate performance obligation, so part of the price is deferred and recognized as revenue over the coverage period. The [Revenue Recognition](../special-topics-and-transactions/revenue-recognition.md) chapter lists the indicators that separate the two.

<Tabs>
<TabItem value="expense" label="Assurance-Type Warranty (Accrual)" default>

Under the **expense warranty approach** (the accrual approach), the estimated cost of an assurance-type warranty is expensed in the **same period as the sale**.

Panda Industries sells 1,000 units at \$500 each during Year 1. Historical data indicates that 5% of units will require warranty service at an average cost of \$60 per unit:

$$
\text{Estimated warranty cost} = 1{,}000 \times 5\% \times \$60 = \$3{,}000
$$

```journal
Dec 31, Year 1
Dr. Warranty expense[x] 3,000
    Cr. Warranty liability[l] 3,000
```

During Year 2, Panda spends \$2,400 on actual warranty repairs:

```journal
Year 2
Dr. Warranty liability[l] 2,400
    Cr. Parts inventory[a] 1,600
    Cr. Wages payable[l] 800
```

The remaining \$600 of the liability covers claims still to come on the Year 1 units. The repairs are not expensed again: the expense was recognized in Year 1, when the units were sold.

</TabItem>
<TabItem value="sales" label="Service-Type Warranty (Deferred Revenue)">

When a warranty is sold **separately**, such as an extended warranty, it is a service-type warranty (older texts call this the **sales warranty approach**). The revenue is **deferred** and recognized over the warranty period.

Cub Entertainment sells a 2-year extended warranty for \$600 on January 1, Year 1, and recognizes the revenue evenly over the coverage period:

```journal
Jan 1, Year 1
Dr. Cash[a] 600
    Cr. Unearned warranty revenue[l] 600
```

Revenue recognized at the end of Year 1:

```journal
Dec 31, Year 1
Dr. Unearned warranty revenue[l] 300
    Cr. Warranty revenue[r] 300
```

Actual warranty costs incurred in Year 1 are expensed as incurred:

```journal
Year 1
Dr. Warranty expense[x] 180
    Cr. Cash[a] 180
```

</TabItem>
</Tabs>

The notes describe the company's warranty accounting and reconcile the warranty liability for the period: the beginning balance, accruals for warranties issued, payments, any change in estimates for earlier warranties, and the ending balance.

<MultipleChoice>

Grizzly Inc. sells scooters for \$900 each with a two-year assurance-type warranty. Experience shows that 5% of scooters need warranty repairs, at an average cost of \$120 per claim. Grizzly sold 6,000 scooters in Year 2. Its warranty liability was \$40,000 at January 1, Year 2, and it paid \$45,000 of warranty claims during Year 2 on scooters sold in both years. What amount should Grizzly report as warranty liability in its December 31, Year 2, balance sheet?

- [o] \$31,000
  > The \$40,000 beginning balance plus the \$36,000 accrual for Year 2 sales, less the \$45,000 of claims paid.
- \$36,000
  > This is only the accrual for Year 2 sales. The liability also carries the balance left from earlier sales and is reduced by the claims paid.
- \$40,000
  > This expenses claims as they are paid and leaves the liability unchanged. An assurance-type warranty is expensed in the year of sale, and later claims reduce the liability.
- \$76,000
  > This adds the Year 2 accrual to the beginning balance but does not subtract the \$45,000 of claims paid, which settle part of the liability.

The expected cost of claims on Year 2 sales is 6,000 × 5% × \$120 = \$36,000, accrued as warranty expense in Year 2. Claims paid reduce the liability, whichever year's sales they relate to:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$40,000 |
| Accrual for Year 2 sales | 36,000 |
| Claims paid | (45,000) |
| Balance, December 31, Year 2 | \$31,000 |

The \$900 selling price is not used: the accrual depends on the expected number of claims and their cost.

</MultipleChoice>

### Premium Offers {/* #premium-offers */}

Premium offers (for example, "send in 5 box tops and receive a free toy") create a liability similar to a warranty. The company estimates how many premiums will be redeemed and accrues the cost in the period of the sale.

Bear Co. sells cereal and offers a toy (cost \$2 each) for every 5 box tops returned. During Year 1, Bear Co. sells 100,000 boxes and estimates that 60% of box tops will be redeemed:

$$
\text{Premiums expected} = \frac{100{,}000 \times 60\%}{5} = 12{,}000 \text{ toys}
$$

$$
\text{Premium expense} = 12{,}000 \times \$2 = \$24{,}000
$$

Bear Co. purchases 15,000 toys and distributes 8,000 during Year 1:

**Purchase of premiums inventory:**

```journal
Dr. Premiums inventory[a] 30,000
    Cr. Cash[a] 30,000
```

**Premiums distributed (8,000 toys × \$2):**

```journal
Dr. Premium expense[x] 16,000
    Cr. Premiums inventory[a] 16,000
```

**Year-end accrual for remaining expected redemptions (12,000 - 8,000 = 4,000 toys × \$2):**

```journal
Dec 31
Dr. Premium expense[x] 8,000
    Cr. Estimated premium liability[l] 8,000
```

Total Year 1 premium expense is \$24,000 (\$16,000 + \$8,000), which equals the estimate.

This cost-accrual approach is the traditional way to account for premiums, and older questions use it. Under ASC 606, a promise of free goods that a company's own customers earn by buying from it is often a **material right** instead: part of the sale price is deferred as a contract liability and recognized as revenue when the premiums are redeemed, as shown in [Customer Options and Gift Cards](../special-topics-and-transactions/revenue-recognition.md#customer-options-and-gift-cards). Follow the method the question describes.

---

## Decision Framework for Loss Contingencies {/* #decision-framework-for-loss-contingencies */}

```mermaid
graph TD
    A[Loss Contingency Identified] --> B{Is a loss probable?}
    B -- Yes --> C{Can the amount be<br/>reasonably estimated?}
    B -- No --> D{Is a loss<br/>reasonably possible?}
    C -- Yes --> E["Accrue the loss<br/>(debit expense, credit liability)"]
    C -- No --> F[Disclose in notes]
    D -- Yes --> F
    D -- No --> G{Is it a guarantee<br/>of another's debt?}
    G -- Yes --> F
    G -- No --> H[No entry or disclosure]
```

---

## Reviewing Supporting Documentation {/* #reviewing-supporting-documentation */}

Contingencies arrive as documents, not as labeled facts. A lawyer's letter never says "accrue \$400,000"; it says a loss is probable and gives a range. Board minutes mention a guarantee in passing, and a supply contract hides a take-or-pay clause in its fine print. The Analysis task asks you to read the documents and decide. Work each item the same way:

1. **Find the condition and its date.** What happened, and when? A condition that existed at the balance sheet date can be accrued even if the evidence arrives later; a condition that arose after year-end cannot.
2. **Classify it.** Is it a loss contingency, a gain contingency, a guarantee, a commitment, an estimate such as a warranty, or a general business risk that is not a contingency at all?
3. **Read the likelihood in the source's own words.** Lawyers and engineers use the ASC 450 terms (probable, reasonably possible, remote) or close equivalents. "We are unable to predict the outcome" does not mean probable, and it does not mean remote either.
4. **Measure.** Use the best estimate, or the minimum of the range if no amount is better. Measure any recovery separately, and only when it is probable.
5. **Decide the disclosure.** The note may need the nature of the matter, the amount accrued, the range or reasonably possible excess, the maximum payments under a guarantee, or the fixed portion of a purchase obligation by year.
6. **Write the entry and compare it with the draft.** Check the amount, the accounts, and the presentation: gross, not net.

Each kind of document tends to reveal certain things:

| Source | What it can reveal |
|---|---|
| Lawyer's response letter | Likelihood and estimate for each matter; matters missing from management's list |
| Board and committee minutes | Settlements authorized, recalls, guarantees, major contracts, "reserves" |
| Contracts and loan agreements | Purchase minimums, take-or-pay clauses, guarantees, indemnities |
| Claims and sales data | Rates and averages for warranty and similar estimates |
| Regulator correspondence | Assessments and notices, and the period the underlying event belongs to |
| Insurance policies and insurer letters | Deductibles, limits, exclusions, and whether coverage is accepted |
| Legal expense invoices | Lawyers and matters nobody mentioned |

The auditor's side of this work, including how the letter of audit inquiry is prepared and what lawyers will and will not say in reply, is covered in AUD's [Litigation, Claims, and Assessments](../../aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md#the-letter-of-audit-inquiry), and a complete inquiry letter is in [Sample Audit Letters](../../aud/completing-the-audit-and-reporting/sample-audit-letters.mdx#audit-inquiry-letter-to-legal-counsel).

---

## Exercise: Grizzly Inc. {/* #exercise-grizzly-inc */}

Grizzly Inc. is a calendar-year private company that makes e-bikes and scooters. Its 2026 financial statements will be available to be issued on March 12, 2027, and Honeycomb & Hollow LLP is its auditor. A staff accountant drafted the year-end entries for contingencies and commitments and the commitments and contingencies note. You are the controller reviewing them. Pretax income in the draft is \$4,000,000.

### Supporting Documents {/* #supporting-documents */}

1. **Lawyer's response letter.** Burrow & Briar LLP, Grizzly's outside counsel, replied directly to the auditor, with an effective date of March 5, 2027:
   - *Hollis v. Grizzly Inc.* The plaintiff was injured on June 14, 2026, when the folding latch on a Grizzly scooter failed, and sued in September 2026 for \$2,000,000. Counsel: "An unfavorable outcome is probable. We estimate the loss at \$400,000 to \$1,000,000, and no amount within that range is a better estimate than any other."
   - *Kodiak Cycle Works v. Grizzly Inc.* Filed in November 2026, alleging that Grizzly's motor mount infringes a patent, and seeking \$1,500,000. Counsel: "An unfavorable outcome is reasonably possible but not probable. If the outcome is unfavorable, we estimate the loss at \$300,000 to \$900,000."
   - Counsel states that management's list of pending and threatened litigation is complete and confirms its understanding about unasserted claims.
2. **Board minutes, December 15, 2026.** Management reported that tariffs on imported frames may rise in 2027, and the board "directed the controller to record a reserve of \$500,000 for future tariff costs." The board also approved a \$3,000,000 contract with Ursa Automation for a new assembly line, to be installed in 2027. Grizzly signed the contract on December 20 and paid a \$200,000 deposit, recorded as construction in progress.
3. **Supply contract.** Under a 2025 contract with Sun Bear Battery Co., Grizzly must buy at least 20,000 battery packs a year from 2026 through 2029 at \$90 a pack, and must pay for any shortfall. Sun Bear financed a production line dedicated to Grizzly's packs on the strength of the contract. Grizzly bought 20,000 packs in 2026, its production plans call for more than 20,000 a year, and comparable packs cost \$95 at December 31, 2026.
4. **Loan guarantee.** On July 1, 2026, Grizzly guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer that Grizzly does not own, for the loan's three-year term ending June 30, 2029. Cub Cycles paid Grizzly an arm's-length fee of \$60,000. Cub Cycles is current on its payments, Grizzly's credit review rates a default as remote and the expected credit loss as immaterial, and Grizzly can recover from Cub Cycles anything it pays.
5. **Warranty claims data.** Every e-bike carries a two-year assurance-type warranty. Claims over the past three years have run at 4% of units sold, at an average of \$250 per claim, and 2026 claims show no change. Grizzly sold 12,000 e-bikes in 2026. The warranty liability was \$80,000 on January 1, 2026, and Grizzly paid \$95,000 of claims in 2026 (\$55,000 on 2025 sales and \$40,000 on 2026 sales).
6. **Environmental notice.** On January 18, 2027, the state Department of Environmental Quality named Grizzly a responsible party for solvent contamination of groundwater at its former Riverside plant, which Grizzly operated from 2005 to 2019. An engineering firm estimates remediation at \$600,000 to \$900,000 over 2027 to 2029, with \$750,000 as the most likely cost.
7. **Insurance policy.** Grizzly's product liability policy with Den Mutual Insurance Co. covers bodily injury and property damage caused by its products, with a \$250,000 deductible per occurrence and a \$5,000,000 limit. It excludes patent and other intellectual property claims and pollution. On February 2, 2027, Den Mutual accepted coverage of the Hollis claim in writing.
8. **Gain contingency.** Grizzly sued Spectacled Frame Co. over defective frames delivered in 2025. On December 8, 2026, a jury awarded Grizzly \$500,000. Spectacled appealed on January 6, 2027, and Burrow & Briar believes the award is likely to be upheld.

### Draft Accrual List {/* #draft-accrual-list */}

The staff accountant's year-end list shows each item, its entry, and what the draft commitments and contingencies note says about it:

| Item | Draft entry | Draft note |
|---|---|---|
| Hollis suit | Litigation loss and liability, \$250,000 (the deductible, since the insurer accepted the claim) | Describes the suit and the \$250,000 accrual |
| Kodiak patent suit | None | Reasonably possible loss of \$300,000 to \$900,000 |
| Tariffs | Tariff expense and "reserve for tariffs," \$500,000 | Describes the reserve |
| Assembly line | None | Remaining commitment of \$2,800,000 |
| Battery contract | None | Total minimum purchases of \$7,200,000 through 2029 |
| Guarantee | \$60,000 fee credited to other income | Omitted, because default is remote |
| Warranties | Claims paid of \$95,000 expensed; liability left at \$80,000 | "Warranty costs are expensed as claims are paid" |
| Environmental | None, because the notice came after year-end | Subsequent event, cost \$600,000 to \$900,000 |
| Jury award | Litigation receivable and gain, \$500,000 | Award included in other income |

Before reading the solution, decide for each document whether Grizzly should accrue, disclose only, or do neither, compute any amount, and write the entry. Then compare your answers with the draft.

### Solution {/* #solution */}

**1. Hollis suit and the insurance policy (documents 1 and 7): accrue \$400,000, recognize a \$150,000 recovery, and report both.** The accident happened in June 2026, so the condition existed at year-end. Counsel calls the loss probable and gives a range with no best estimate, so Grizzly accrues the minimum, \$400,000, and discloses a reasonably possible additional loss of up to \$600,000. The insurer's written acceptance makes a recovery probable. The recovery is limited to the loss recognized less the deductible: \$400,000 - \$250,000 = \$150,000. The draft netted the two and accrued only the \$250,000 deductible. Pretax income was right, but liabilities and assets were each understated by \$150,000, and the note said nothing about the range. The correcting entry:

```journal
Dec 31, 2026
Dr. Insurance receivable[a] 150,000
    Cr. Litigation liability[l] 150,000
```

After the correction, Grizzly reports a \$400,000 liability and a separate \$150,000 receivable, and its litigation loss, net of the recovery, is \$250,000.

**2. Kodiak patent suit (document 1): disclose only. Right as drafted.** A reasonably possible loss is disclosed with its range and not accrued. The insurance policy excludes patent claims, so no recovery is mentioned.

**3. Tariff reserve (document 2): neither.** Higher tariffs next year are a general business risk. No condition existed at year-end that obligates Grizzly to anyone, so nothing is accrued or disclosed, whatever the board directs. The draft's entry is reversed:

```journal
Dec 31, 2026
Dr. Reserve for tariffs[l] 500,000
    Cr. Tariff expense[x] 500,000
```

If the board wants the risk visible, it can appropriate \$500,000 of retained earnings within equity.

**4. Assembly line (document 2): disclose only. Right as drafted.** A signed contract to acquire plant is an unexecuted commitment. The \$200,000 deposit is already recorded as an asset, so the note discloses the remaining \$2,800,000 (\$3,000,000 - \$200,000).

**5. Battery contract (document 3): disclose only.** The contract is noncancelable, supports the supplier's financing of a dedicated line, and has three years left, so it is an unconditional purchase obligation that must be disclosed. There is no loss to record: the \$95 market price is above the \$90 contract price, and Grizzly will use every pack. The draft's \$7,200,000 counts all four years, including 2026, which is complete. The fixed and determinable portion at December 31, 2026, is \$1,800,000 (20,000 × \$90) for each of 2027, 2028, and 2029, or \$5,400,000 in total, and the note must also give 2026 purchases of \$1,800,000.

**6. Loan guarantee (document 4): recognize a \$50,000 liability and disclose.** A guarantee of an unrelated company's loan is in the scope of ASC 460, so Grizzly recognizes the \$60,000 arm's-length fee as a guarantee liability at inception and reduces it as it is released from risk. Six of the 36 months have passed, so \$10,000 (\$60,000 × 6/36) is earned in 2026 and \$50,000 remains. A remote chance of default does not excuse the disclosure; it is exactly the case the remote-guarantee rule covers. The draft took the whole fee into income:

```journal
Dec 31, 2026
Dr. Other income[r] 50,000
    Cr. Guarantee liability[l] 50,000
```

**7. Warranties (document 5): accrue.** The warranty cost belongs to the year of sale. Expected claims on 2026 sales are 12,000 × 4% × \$250 = \$120,000. The claims paid (\$95,000) should have been charged against the liability, not to expense:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, 2026 | \$80,000 |
| Accrual for 2026 sales | 120,000 |
| Claims paid | (95,000) |
| **Balance, December 31, 2026** | **\$105,000** |

As a check, the ending balance is the \$25,000 still expected on 2025 sales (\$80,000 - \$55,000) plus the \$80,000 still expected on 2026 sales (\$120,000 - \$40,000). The draft shows \$95,000 of expense and an \$80,000 liability, so both are \$25,000 short:

```journal
Dec 31, 2026
Dr. Warranty expense[x] 25,000
    Cr. Warranty liability[l] 25,000
```

**8. Environmental notice (document 6): accrue \$750,000.** The notice arrived in January, but the contamination happened while Grizzly ran the plant, years before the balance sheet date. The notice is evidence, received before the statements are available to be issued, about a condition that existed at year-end, so it is used in the 2026 statements. Being named a responsible party for a site it operated makes an unfavorable outcome probable, and the engineers' most likely cost is a best estimate, so Grizzly accrues \$750,000 rather than the \$600,000 minimum. The amount is not discounted, because the timing is not fixed. The note adds a reasonably possible additional cost of up to \$150,000 (\$900,000 - \$750,000). The insurance policy's pollution exclusion rules out a recovery.

```journal
Dec 31, 2026
Dr. Environmental remediation expense[x] 750,000
    Cr. Environmental remediation liability[l] 750,000
```

**9. Jury award (document 8): disclose only.** A verdict under appeal is not realized, however confident counsel is. The draft's receivable and gain are reversed, and the note describes the award without implying that it will be collected:

```journal
Dec 31, 2026
Dr. Gain on litigation[g] 500,000
    Cr. Litigation receivable[a] 500,000
```

### Corrected Accruals and Note {/* #corrected-accruals-and-note */}

The corrections change the statements as follows (increases are positive):

| Correction | Pretax income | Liabilities | Assets |
|---|---:|---:|---:|
| Hollis: report gross | \$0 | \$150,000 | \$150,000 |
| Tariff reserve reversed | 500,000 | (500,000) | 0 |
| Guarantee fee deferred | (50,000) | 50,000 | 0 |
| Warranty accrual | (25,000) | 25,000 | 0 |
| Environmental accrual | (750,000) | 750,000 | 0 |
| Jury award reversed | (500,000) | 0 | (500,000) |
| **Total** | **(\$825,000)** | **\$475,000** | **(\$350,000)** |

Pretax income falls from \$4,000,000 to \$3,175,000. The accrued liabilities on the list rise from \$830,000 (litigation \$250,000, tariffs \$500,000, warranties \$80,000) to \$1,305,000 (litigation \$400,000, environmental \$750,000, warranties \$105,000, guarantee \$50,000). Two of the errors offset in income and one did not touch income at all, which is why a review of the documents, item by item, finds what a glance at the bottom line would miss.

The corrected note:

> **Note 14: Commitments and Contingencies**
>
> *Litigation.* The Company is a defendant in *Hollis v. Grizzly Inc.*, a product liability suit arising from a June 2026 scooter accident, which seeks \$2,000,000. Based on the advice of counsel, the Company believes a loss is probable and estimates it at \$400,000 to \$1,000,000, with no amount in that range a better estimate than any other. The Company has accrued \$400,000, and it is reasonably possible that the loss will exceed the accrual by up to \$600,000. The Company's insurer has accepted coverage of the claim above a \$250,000 deductible, and the Company has recorded a receivable of \$150,000 for the expected recovery, presented separately from the liability.
>
> The Company is also a defendant in a patent infringement suit brought by Kodiak Cycle Works, which seeks \$1,500,000. Counsel believes an unfavorable outcome is reasonably possible, with a possible loss of \$300,000 to \$900,000. No amount has been accrued.
>
> *Environmental matter.* In January 2027, the state Department of Environmental Quality named the Company a responsible party for groundwater contamination at a plant the Company operated from 2005 to 2019. The Company has accrued \$750,000, its best estimate of remediation costs, which it expects to incur from 2027 through 2029. The accrual is not discounted. It is reasonably possible that costs will exceed the accrual by up to \$150,000.
>
> *Guarantee.* In July 2026, the Company guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer, through June 30, 2029, and would be required to pay if Cub Cycles defaults. The maximum potential amount of future payments is \$2,000,000, and the Company would have a claim against Cub Cycles for any amount paid. Cub Cycles is current on the loan. The carrying amount of the guarantee liability is \$50,000.
>
> *Product warranties.* The Company warrants its products for two years and accrues the estimated cost of warranty claims when products are sold. The warranty liability was \$80,000 at the beginning of 2026; accruals for warranties issued were \$120,000 and claims paid were \$95,000, leaving \$105,000 at December 31, 2026.
>
> *Purchase obligations.* The Company has an agreement with Sun Bear Battery Co., which financed a production line dedicated to the Company's battery packs, to buy at least 20,000 packs a year at \$90 a pack through 2029, or to pay for any shortfall. The fixed and determinable portion of the obligation is \$1,800,000 for each of 2027, 2028, and 2029, \$5,400,000 in total. Purchases under the agreement were \$1,800,000 in 2026.
>
> *Capital commitment.* In December 2026, the Company contracted for a new assembly line to be installed in 2027. The remaining commitment is \$2,800,000.
>
> *Gain contingency.* In December 2026, a jury awarded the Company \$500,000 in its suit against Spectacled Frame Co. over defective frames. The defendant has appealed. No amount will be recognized until the matter is resolved.

The tariff paragraph is gone: a general business risk does not belong in this note.

---

## Summary {/* #summary */}

| Situation | Recognize? | Disclose? |
|---|---|---|
| Loss probable and estimable | Yes: best estimate, else minimum of range | Nature; amount if needed; reasonably possible excess |
| Loss probable, not estimable | No | Yes, saying an estimate cannot be made |
| Loss reasonably possible | No | Yes, with an estimate or range |
| Loss remote | No | No, except guarantees |
| Unasserted claim | Only if assertion and loss are both probable, and estimable | If assertion is probable and loss at least reasonably possible |
| Insurance or other recovery | Separate asset when probable, up to the loss | Reported gross |
| Guarantee of another's debt | Stand-ready liability at fair value; not for parent and subsidiary | Always: nature, term, maximum payments, carrying amount |
| Gain contingency | No, until realized | May disclose, without misleading |
| Assurance-type warranty or premium | Yes, at the sale | Policy and liability rollforward |
| Unexecuted commitment | No, unless a loss on a firm purchase commitment | Significant commitments; purchase obligations by year |
| General business risk | No | No |
| Loss event after year-end | No | Yes, if omission would mislead |

---

## Common Traps {/* #common-traps */}

- **Netting a recovery.** The liability is reported in full and the insurance receivable separately. Netting leaves income unchanged but understates both sides of the balance sheet.
- **Accruing the midpoint.** With no best estimate, accrue the low end of the range and disclose the rest.
- **Using the notice date instead of the event date.** A claim or notice received after year-end about an event before year-end is evidence about the year-end condition and can require an accrual.
- **Booking "reserves" for future risks.** Tariffs, recessions, and future fires are not contingencies. Neither is self-insurance against losses that have not happened.
- **Recognizing a gain early.** A favorable verdict under appeal, or a settlement reached after year-end, is still a gain contingency at the balance sheet date.
- **Skipping a remote guarantee.** Guarantees of others' debt are disclosed even when remote, and a guarantee fee is a liability first, earned over the term.
- **Recording commitments, or disclosing the wrong amount.** Unexecuted contracts are not recorded unless a firm purchase commitment has a loss, and the note gives what remains, not the original total.
- **Expensing warranty costs as paid.** An assurance-type warranty is expensed in the year of sale; later claims reduce the liability.

---

## Practice Questions {/* #practice-questions */}

1. Bear Co.'s counsel says a loss on a breach-of-contract claim is probable and estimates it at \$150,000 to \$450,000, with no amount in the range more likely than any other. What does Bear Co. record and disclose? What changes if counsel names \$250,000 as the most likely amount?

2. In December, Cub Entertainment learns that one of its rides injured a guest, who has not complained or contacted a lawyer. Counsel thinks a claim is unlikely to be asserted but would probably succeed if it were. Should Cub accrue, disclose, or do neither?

3. On November 1, Sloth Security signs a noncancelable contract to buy 10,000 cameras at \$12 each for delivery in February. At December 31, the market price is \$9, and the cameras are not covered by firm sales contracts. Prepare the December 31 entry and the entry at delivery.

4. Panda Industries guarantees a \$5,000,000 bank loan of its wholly owned subsidiary. Default is remote. Does Panda recognize a liability for the guarantee? What does it disclose?

5. Polar Co.'s patent suit against a competitor, in which counsel considered a favorable outcome probable at December 31, settles on February 5 for \$400,000, paid in cash on February 20. Polar's December 31 statements have not yet been issued. How is the settlement reported in them?

6. A lawyer's response letter says: "We are unable to evaluate the likelihood of an unfavorable outcome or to estimate the loss, which could be as much as \$2,000,000." Management proposes to accrue and disclose nothing because counsel did not say a loss is probable. Do you agree?

:::tip[Answers]

1. Accrue the **minimum, \$150,000**, and disclose the nature of the claim and a reasonably possible additional loss of up to \$300,000. With a best estimate of \$250,000, accrue \$250,000 and disclose up to \$200,000 more.

2. **Neither.** For an unasserted claim, the first question is whether assertion is probable. It is not, so nothing is accrued or disclosed, even though a claim would probably succeed.

3. The loss is 10,000 × (\$12 - \$9) = **\$30,000**: debit estimated loss on purchase commitment and credit estimated liability on purchase commitment for \$30,000. At delivery, debit inventory \$90,000 and the estimated liability \$30,000, and credit cash \$120,000.

4. **No liability**: a parent's guarantee of its subsidiary's debt is excepted from ASC 460's recognition rule. Panda still **discloses** the guarantee, including its nature and term and the \$5,000,000 maximum potential payment, even though default is remote.

5. **Not recognized** in the December 31 statements. At year-end the gain was a contingency, and gains are recognized only when realized, here in February. Polar discloses the settlement as a subsequent event and records the \$400,000 gain in the new year.

6. **No.** A loss that has not been shown to be probable and estimable is not accrued, but nothing in the letter suggests the chance of loss is remote, and a claim of up to \$2,000,000 is at least reasonably possible. The company must disclose the matter and say that an estimate cannot be made (it may cite the amount claimed). For the auditor, counsel's inability to evaluate the outcome is an inherent uncertainty, not a scope limitation; see [Limits on the Lawyer's Response](../../aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md#limits-on-the-lawyers-response).

:::
