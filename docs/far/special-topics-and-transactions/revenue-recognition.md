---
uid: far-revenue-recognition
---

# Revenue Recognition (ASC 606)

Revenue is usually the largest number on the income statement, and for decades the rules for recognizing it differed by industry. Accounting Standards Codification (ASC) 606, _Revenue from Contracts with Customers_, replaced them with one model for all industries. Its **core principle**: recognize revenue when (or as) the entity transfers promised goods or services to a customer, in the amount of consideration the entity expects to be entitled to in exchange. FAR asks you to recall the five-step model, determine the amount and timing of revenue and prepare the journal entries, and account for the costs of obtaining and fulfilling contracts. This chapter takes the five steps in order, then covers contract assets and liabilities, contract costs, and the special arrangements that appear most often on the exam. Contributions received by not-for-profit entities follow different rules and are covered in [Not-for-Profit Accounting](../specialized-reporting/not-for-profit-accounting.md).

```mermaid
graph TD
    S1[Step 1: Identify Contract] --> S2[Step 2: Identify Performance Obligations]
    S2 --> S3[Step 3: Determine Transaction Price]
    S3 --> S4[Step 4: Allocate Transaction Price]
    S4 --> S5[Step 5: Recognize Revenue]
```

---

## Step 1: Identify the Contract {/* #step-1-identify-the-contract */}

A **contract** is an agreement that creates enforceable rights and obligations. It falls under ASC 606 only when all five criteria are met:

1. Both parties have **approved** the contract and are committed to perform
2. Each party's **rights** regarding the goods or services are identifiable
3. The **payment terms** are identifiable
4. The contract has **commercial substance**
5. Collection of substantially all of the consideration is **probable**

If a contract does not meet all five criteria, any consideration received is recorded as a **liability**. It becomes revenue only when the criteria are later met, or when the consideration received is nonrefundable and the entity's obligations have ended: for example, the contract has been terminated, or the entity has transferred everything it promised and collected substantially all of the consideration.

<MultipleChoice>

Panda Industries has agreed to build and deliver custom equipment to a customer. Which of the following, by itself, would keep the agreement from being accounted for as a contract with a customer under ASC 606?

- The customer has not paid anything and will pay only after delivery
  > Payment after delivery is an ordinary payment term. The criterion is that payment terms can be identified, not that the customer has already paid.
- The parties approved the agreement orally rather than in writing
  > A contract may be approved in writing, orally, or by customary business practice. What matters is that both parties have approved it and are committed to perform.
- Part of the price is a bonus that depends on an early delivery date
  > A performance bonus is variable consideration, estimated in Step 3 when the transaction price is determined. It does not stop the agreement from being a contract.
- [o] Collection of substantially all of the price is not probable
  > Probable collection of substantially all of the consideration is one of the five criteria. Without it, any amounts received are recorded as a liability until the criteria are met or the obligations end.

An agreement is a contract under ASC 606 only when all five criteria are met: approval and commitment by both parties, identifiable rights, identifiable payment terms, commercial substance, and probable collection of substantially all of the consideration. Oral approval, payment after delivery, and a bonus for early delivery are all consistent with those criteria. Doubtful collection is not, so Panda would record any cash it received as a liability rather than revenue.

</MultipleChoice>

### Contract Combination {/* #contract-combination */}

Two or more contracts entered into at or near the same time with the same customer are **combined** if any of the following applies: they were negotiated as a package with a single commercial objective, the price in one depends on the price or performance of the other, or the goods or services promised in them are a single performance obligation.

### Contract Modifications {/* #contract-modifications */}

A modification is treated as a **separate contract** when both conditions are met:

1. The scope increases because of **distinct** goods or services, **and**
2. The price increases by the **standalone selling price** of those goods or services

If the modification is not a separate contract, it is accounted for in one of two ways. If the remaining goods or services are distinct from those already transferred, the entity accounts for it **prospectively**, as if it had terminated the old contract and created a new one. If they are not distinct, the entity records a **cumulative catch-up adjustment** to revenue on the existing contract. Under the prospective method, the consideration not yet recognized under the original contract and the consideration added by the modification are pooled and allocated to the goods or services still to be delivered; revenue already recognized is not adjusted.

<MultipleChoice>

Polar Co. contracts to sell a customer 1,000 units of a product for \$50 each; each unit is a distinct good. After Polar has delivered 400 units, the parties modify the contract: the customer will buy 200 more units at \$35 each. Polar's standalone selling price for the product at the time of the modification is \$45, and the \$35 price does not reflect it. During the rest of Year 1, Polar delivers 500 more units. What amount of revenue should Polar recognize for those 500 units?

- \$22,500
  > This uses the \$45 standalone selling price. Revenue comes from the consideration in the contract; standalone selling prices only help allocate it.
- \$22,750
  > This is a cumulative catch-up, which applies only when the remaining goods are not distinct from those already delivered. Each unit here is distinct, so the modification is accounted for prospectively.
- [o] \$23,125
  > The \$37,000 of consideration not yet recognized (600 × \$50 + 200 × \$35) is spread over the 800 undelivered units, \$46.25 each, and 500 × \$46.25 = \$23,125.
- \$25,000
  > This treats the modification as a separate contract and keeps the original \$50 price for these units. A modification is a separate contract only if the added units are priced at their standalone selling price, and \$35 is below it.

The added units are distinct, but their price does not reflect their standalone selling price, so the modification is not a separate contract. Because the remaining units are distinct from the 400 already delivered, Polar accounts for it prospectively, as if it had ended the old contract and signed a new one for the 800 undelivered units. The consideration for them is \$30,000 still due under the original contract plus \$7,000 for the added units, or \$46.25 a unit. Revenue for the 500 units is \$23,125, and the \$20,000 already recognized for the first 400 units is not adjusted.

</MultipleChoice>

---

## Step 2: Identify Performance Obligations {/* #step-2-identify-performance-obligations */}

A **performance obligation** is a promise to transfer a distinct good or service, or a series of distinct goods or services that are substantially the same and have the same pattern of transfer.

A good or service is **distinct** if both conditions are met:

1. **Capable of being distinct:** the customer can benefit from it on its own or together with readily available resources
2. **Distinct within the context of the contract:** it is separately identifiable from other promises in the contract (it is not, for example, an input to a combined item the customer contracted for)

Bear Co. sells a software license and provides 2 years of post-contract customer support (PCS). The software functions without the PCS. These are **two** performance obligations because the license is distinct from the PCS.

Shipping and handling deserves a note. Shipping performed **before** the customer obtains control is a fulfillment cost, not a performance obligation. Shipping performed **after** control transfers is a promised service, but the entity may elect to treat it as a fulfillment cost as well.

<MultipleChoice>

Kodiak Corp. contracts to sell a customer a packaging machine, together with standard installation, a one-year warranty that the machine will work as specified, and two years of maintenance service. The installation does not modify the machine, and other vendors routinely provide it. Kodiak ships the machine FOB destination, so it controls the machine until delivery. How many performance obligations does the contract contain?

- 1
  > This treats the whole contract as one combined item. That would be right only if the promises were inputs to a single combined output, such as installation that significantly customizes the machine.
- 2
  > This combines the installation with the machine. The installation is distinct: the customer could have other vendors install the machine, and it does not modify the machine.
- [o] 3
  > The machine, the installation, and the maintenance are each distinct. The warranty only assures that the machine works as specified, and shipping before control transfers is a fulfillment activity.
- 4
  > This counts either the warranty or the shipping as a separate obligation. An assurance-type warranty is accrued as a cost, not a performance obligation, and shipping before the customer obtains control is a fulfillment cost.

A promise is a separate performance obligation if the good or service is capable of being distinct and is distinct within the context of the contract. The machine, the standard installation, and the maintenance each qualify. A warranty that only assures the product works as agreed is not a performance obligation; its expected cost is accrued. Shipping done while Kodiak still controls the machine is part of fulfilling the promise to deliver it, not a separate service.

</MultipleChoice>

---

## Step 3: Determine the Transaction Price {/* #step-3-determine-the-transaction-price */}

The **transaction price** is the amount of consideration the entity expects to be entitled to in exchange for the promised goods or services. It excludes amounts collected for third parties, such as sales taxes. Four items can make it differ from the stated contract price.

### Variable Consideration {/* #variable-consideration */}

Variable amounts (discounts, rebates, refunds, bonuses, penalties) are estimated using whichever of two methods better predicts the amount:

| Method | When to Use |
|---|---|
| **Expected value** (probability-weighted amount) | A large number of contracts with similar characteristics |
| **Most likely amount** | Only two possible outcomes, such as a performance bonus that is earned or not |

Variable consideration is included only to the extent it is **probable** that a **significant reversal** of cumulative revenue will not occur when the uncertainty is resolved. This limit is called the **constraint**, and it is reassessed at each reporting date.

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. contracts to build a custom machine for a customer for \$400,000, plus a \$50,000 bonus if the machine is delivered by June 30, Year 1. The bonus is earned in full or not at all, and Grizzly estimates an 80% chance of earning it. Based on its experience with similar machines, Grizzly concludes that including the bonus will not lead to a significant reversal of revenue. Grizzly will also bill the customer \$24,000 of sales tax, which it collects for the state. What transaction price should Grizzly use for the contract?

- \$400,000
  > This leaves out the bonus. Variable consideration is included in the transaction price to the extent the constraint allows, and Grizzly has concluded that the bonus passes it.
- \$440,000
  > This is the expected value (\$400,000 + 80% × \$50,000). With only two possible outcomes, the most likely amount predicts the consideration better.
- [o] \$450,000
  > The bonus has two possible outcomes, so Grizzly estimates it using the most likely amount, the full \$50,000, and the constraint does not limit it.
- \$474,000
  > This also includes the sales tax. Amounts collected on behalf of third parties, such as sales taxes, are excluded from the transaction price.

Grizzly estimates variable consideration with whichever method better predicts the amount it will be entitled to. For a bonus that is earned in full or not at all, that is the most likely amount: \$50,000, because earning it is more likely than not. The constraint does not limit it, so the transaction price is \$400,000 + \$50,000 = \$450,000. The sales tax is a liability to the state, not revenue.

</MultipleChoice>

### Significant Financing Component {/* #significant-financing-component */}

If the timing of payments gives the customer or the entity a significant financing benefit, the transaction price is adjusted for the time value of money. As a **practical expedient**, no adjustment is needed if the period between payment and transfer is expected to be **one year or less**.

The adjustment works in both directions. When the entity delivers first and the customer pays later, revenue is the cash selling price, and the rest is interest income. When the customer pays well in advance, the entity is the borrower: it accrues interest expense on the contract liability, and the revenue it recognizes when it transfers the goods includes that interest.

<MultipleChoice>

On January 1, Year 1, a customer pays Panda Industries \$100,000 for a machine that Panda will build and deliver on December 31, Year 2, when control will transfer to the customer. The customer accepted a lower price in return for paying two years in advance, and the contract has a significant financing component. The rate Panda would pay to borrow from the customer in a separate financing transaction is 6%. What amount of revenue should Panda recognize when it delivers the machine?

- \$89,000
  > This discounts the payment, as if Panda were the lender. Panda received the cash two years early, so it is the borrower: the contract liability grows with interest, and revenue grows with it.
- \$100,000
  > This ignores the financing component. The practical expedient applies only when payment and transfer are one year or less apart, and here they are two years apart.
- \$106,000
  > This accrues only one year of interest. The contract liability accrues interest for both years between payment and delivery.
- [o] \$112,360
  > Panda accrues interest expense on the \$100,000 contract liability for two years at 6% (\$6,000, then \$6,360), so the liability, and the revenue at delivery, is \$112,360.

The customer financed Panda by paying in advance, so Panda accounts for the financing: it records a \$100,000 contract liability, recognizes interest expense of \$6,000 in Year 1 and \$6,360 in Year 2, and adds the interest to the liability. When it delivers the machine, it recognizes the \$112,360 balance as revenue.

```journal
Dec 31, Year 2
Dr. Contract liability[l] 112,360
    Cr. Revenue[r] 112,360
```

</MultipleChoice>

### Noncash Consideration {/* #noncash-consideration */}

Noncash consideration, such as goods, services, or shares received from the customer, is measured at **fair value at contract inception**. If fair value cannot be reasonably estimated, it is measured by reference to the standalone selling price of the goods or services promised. Later changes in fair value that come only from the form of the consideration, such as a change in a share price, do not change the transaction price.

ASU 2025-07, eligible for testing January 1, 2027, addresses payment in equity instruments. When an entity receives shares or share options from a customer as payment, it applies this Topic 606 noncash consideration guidance, and not the derivatives guidance (ASC 815) or the equity securities guidance (ASC 321), until its right to receive or keep the instruments is unconditional. Only then does the entity account for them as an investment under that other guidance. For example, Polar Co. agrees to provide a year of consulting in exchange for 1,000 shares of its customer's stock, worth \$20 per share at contract inception. The transaction price is \$20,000, recognized as Polar performs, and a rise or fall in the share price does not change it. Once Polar's right to the shares is unconditional, it accounts for them as an equity investment under ASC 321.

<MultipleChoice>

On April 1, Year 1, Polar Co. agreed to provide a customer with one year of consulting services in exchange for 2,000 shares of the customer's stock, which Polar will receive when the work is finished. The shares were worth \$15 each at contract inception and \$18 each at December 31, Year 1. Polar's standalone selling price for the services is \$28,000. Polar performs the services evenly over the year. What amount of revenue should Polar recognize for Year 1?

- \$21,000
  > This measures the contract at Polar's standalone selling price. That is used only when the fair value of the noncash consideration cannot be reasonably estimated, and the shares' value is known.
- [o] \$22,500
  > The transaction price is the shares' \$30,000 fair value at contract inception (2,000 × \$15), and Polar has performed 9 of the 12 months.
- \$27,000
  > This measures the shares at their December 31 price. Noncash consideration is measured at fair value at contract inception, and later changes in the share price do not change the transaction price.
- \$30,000
  > This recognizes the whole transaction price in Year 1. Polar performs over the year, so it recognizes revenue as it performs: 9 of 12 months by December 31.

Noncash consideration is measured at its fair value at contract inception: 2,000 × \$15 = \$30,000. The rise to \$18 comes only from the form of the consideration, a share price, so it does not change the transaction price. Polar satisfies its obligation evenly over the year, and by December 31, Year 1, it has performed for 9 months, so Year 1 revenue is \$30,000 × 9/12 = \$22,500.

</MultipleChoice>

### Consideration Payable to a Customer {/* #consideration-payable-to-a-customer */}

Payments to a customer, such as slotting fees or cooperative advertising allowances, **reduce the transaction price** unless they are for a **distinct good or service** the entity receives from the customer. Even then, any amount paid above the fair value of that good or service reduces the transaction price, and if the fair value cannot be reasonably estimated, the whole payment does.

Polar Co. pays a retailer \$50,000 for shelf space. This is consideration payable to a customer, so it reduces revenue:

```journal
Dr. Revenue (contra)[cr]       50,000
    Cr. Cash[a]                        50,000
```

Some companies pay customers in equity, for example warrants that vest as the customer buys more. This **share-based consideration payable to a customer** is measured under the stock compensation guidance (ASC 718) and also reduces the transaction price. ASU 2025-04, eligible for testing January 1, 2027, clarifies three points for these awards: vesting conditions based on the customer's purchases (including purchases by the customer's own customers) are **performance conditions**; the entity must **estimate forfeitures** rather than recognize them as they occur; and the variable consideration constraint does not apply. Awards to employees and other nonemployees are unaffected.

<MultipleChoice>

During Year 1, Bear Co. sold \$600,000 of products to Grizzly Inc., a retailer. Bear also paid Grizzly a \$30,000 fee for prominent shelf placement of its products and \$20,000 for in-store advertising of Bear's products, a distinct service with a fair value of \$12,000. What amount should Bear report as revenue from its sales to Grizzly for Year 1?

- [o] \$562,000
  > The \$30,000 shelf fee buys nothing distinct, so it reduces revenue in full, and so does the \$8,000 by which the advertising payment exceeds the service's fair value.
- \$570,000
  > This reduces revenue only by the shelf fee and treats the whole advertising payment as an expense. The \$8,000 paid above fair value is a price concession, not advertising.
- \$580,000
  > This reverses the two payments: it treats the shelf fee as an expense and the advertising payment as a price reduction. The shelf fee buys nothing distinct, so all of it reduces revenue, while only the \$8,000 excess of the advertising payment does.
- \$600,000
  > This treats both payments as expenses. A payment to a customer reduces the transaction price unless it buys a distinct good or service, and even then the excess over fair value does.

Consideration payable to a customer reduces the transaction price unless it pays for a distinct good or service. The shelf placement fee buys nothing distinct, so it reduces revenue by \$30,000. The advertising is distinct, so Bear expenses \$12,000, its fair value, as advertising, and the \$8,000 excess reduces revenue. Revenue is \$600,000 - \$30,000 - \$8,000 = \$562,000.

</MultipleChoice>

---

## Step 4: Allocate the Transaction Price {/* #step-4-allocate-the-transaction-price */}

The transaction price is allocated to each performance obligation based on **relative standalone selling prices (SSP)**.

### Determining Standalone Selling Price {/* #determining-standalone-selling-price */}

The best evidence of SSP is the **observable price** when the entity sells the good or service separately. If that price is not directly observable, SSP is estimated using one of these methods:

| Method | Description |
|---|---|
| Adjusted market assessment | Estimate the price customers in the market would pay |
| Expected cost plus margin | Forecast costs and add an appropriate margin |
| Residual approach | Total transaction price minus the observable SSPs of the other goods or services; allowed only if SSP is highly variable or uncertain |

<MultipleChoice>

Bear Co. sells a package of hardware, a software license, and two years of support for \$150,000. Bear regularly sells the hardware separately for \$90,000 and the support separately for \$20,000. It sells the license to different customers for widely varying amounts, so its standalone selling price is highly uncertain; the license's list price is \$70,000. Bear estimates the license's standalone selling price by the residual approach. What amount of the transaction price should Bear allocate to the license?

- [o] \$40,000
  > The residual approach subtracts the observable standalone selling prices of the hardware and support from the total price: \$150,000 - \$90,000 - \$20,000.
- \$58,333
  > This allocates the price in proportion to the hardware and support prices and the license's list price (\$150,000 × \$70,000 ÷ \$180,000). A list price is not an observable standalone selling price, and Bear uses the residual approach.
- \$60,000
  > This subtracts only the hardware's price. The support also has an observable standalone selling price, so it is subtracted too.
- \$70,000
  > This uses the license's list price. A list price is not evidence of what customers pay, and the license's standalone selling price is highly uncertain.

The residual approach is allowed only when a standalone selling price is highly variable or uncertain, as the license's is. The license's standalone selling price is the total transaction price less the observable standalone selling prices of the other goods and services: \$150,000 - \$90,000 - \$20,000 = \$40,000. The hardware is allocated \$90,000 and the support \$20,000.

</MultipleChoice>

### Allocating Discounts {/* #allocating-discounts */}

A discount is allocated to **all** performance obligations proportionally, unless the entity has observable evidence that the discount relates entirely to one or more (but not all) of them.

Grizzly Inc. enters a \$120,000 contract for equipment and installation. The SSPs are \$100,000 (equipment) and \$40,000 (installation), a total of \$140,000. The \$20,000 discount is spread across both obligations by allocating the \$120,000 price in proportion to SSP:

| Obligation | SSP | Ratio | Allocated Price |
|---|--:|---|--:|
| Equipment | \$100,000 | 71.4% | \$85,714 |
| Installation | \$40,000 | 28.6% | \$34,286 |
| **Total** | **\$140,000** | **100%** | **\$120,000** |

<MultipleChoice>

Grizzly Inc. sells products A, B, and C to a customer for \$120,000. Their standalone selling prices are \$40,000 for A, \$55,000 for B, and \$45,000 for C, a total of \$140,000. Grizzly regularly sells A on its own for \$40,000 and regularly sells B and C together for \$80,000. Each product is a separate performance obligation. What amount of the transaction price should Grizzly allocate to product B?

- \$35,000
  > This assigns the whole \$20,000 discount to product B. The evidence ties the discount to B and C together, so it is shared by the two in proportion to their standalone selling prices.
- [o] \$44,000
  > The discount belongs to the B and C bundle, so A gets its \$40,000, and B gets \$55,000 ÷ \$100,000 of the \$80,000 left for B and C.
- \$47,143
  > This spreads the discount over all three products (\$120,000 × \$55,000 ÷ \$140,000). A discount is allocated proportionally only when there is no observable evidence that it belongs to some of the obligations.
- \$55,000
  > This is product B's standalone selling price, which ignores the discount. The \$120,000 transaction price is less than the \$140,000 total of standalone selling prices, so some obligations must get less.

The \$20,000 discount equals the discount Grizzly regularly gives on B and C sold together (\$100,000 - \$80,000), and A is regularly sold alone at its full price. That is observable evidence that the discount relates entirely to B and C, so A is allocated \$40,000 and B and C share \$80,000 in proportion to their standalone selling prices: B gets \$80,000 × \$55,000 ÷ \$100,000 = \$44,000, and C gets \$36,000.

</MultipleChoice>

### Allocating Variable Consideration {/* #allocating-variable-consideration */}

Variable consideration is allocated entirely to one performance obligation only if the variable payment relates specifically to that obligation **and** allocating it entirely to that obligation is consistent with the overall allocation objective.

---

## Step 5: Recognize Revenue {/* #step-5-recognize-revenue */}

Revenue is recognized when (or as) the entity **satisfies a performance obligation** by transferring **control** of the promised good or service to the customer. The first question is whether control transfers over time or at a point in time.

### Satisfaction Over Time {/* #satisfaction-over-time */}

A performance obligation is satisfied over time if **any one** of the following criteria is met:

1. The customer simultaneously receives and consumes the benefits as the entity performs (for example, cleaning services)
2. The entity's performance creates or enhances an asset the customer controls (for example, a building on the customer's land)
3. The entity's performance does not create an asset with an alternative use to the entity, **and** the entity has an enforceable right to payment for performance completed to date

Revenue is then recognized by measuring **progress** toward completion. **Output methods** measure value transferred, such as units delivered, milestones reached, or surveys of work performed. **Input methods** measure the entity's efforts, most often costs incurred to date relative to total expected costs (the cost-to-cost method):

$$
\text{Percentage Complete (Cost-to-Cost)} = \frac{\text{Costs Incurred to Date}}{\text{Total Estimated Costs}}
$$

Kodiak Partners has a \$2,000,000 construction contract that it accounts for over time using the cost-to-cost method. Total estimated costs are \$1,500,000. Costs incurred in Year 1 are \$600,000, and nothing has been billed yet.

$$
\% \text{ Complete} = \frac{\$600{,}000}{\$1{,}500{,}000} = 40\%
$$

$$
\text{Revenue Year 1} = \$2{,}000{,}000 \times 40\% = \$800{,}000
$$

Because the revenue has not been billed, the debit is to a contract asset:

```journal
Dr. Contract asset[a]         800,000
    Cr. Revenue[r]                    800,000
```

```journal
Dr. Construction expense[x]   600,000
    Cr. Cash (or Materials, Payables)[Cash=a, Materials=a, Payables=l]  600,000
```

Year 1 gross profit is \$200,000 (\$800,000 - \$600,000).

In later years, progress is measured **cumulatively**, using the latest estimate of total costs. Revenue for the year is cumulative revenue to date less the revenue recognized in earlier years. A revised cost estimate is a change in estimate, so its whole effect falls in the current year (a **cumulative catch-up**), and earlier years are not restated. Suppose that by the end of Year 2 Kodiak has incurred \$1,170,000 in total and now expects total costs of \$1,800,000. Progress is 65% (\$1,170,000 ÷ \$1,800,000), cumulative revenue is \$1,300,000, and Year 2 revenue is \$500,000 (\$1,300,000 - \$800,000). Against Year 2 costs of \$570,000, Year 2 shows a gross loss of \$70,000, even though the contract is still profitable: cumulative gross profit is \$130,000, which is 65% of the \$200,000 now expected.

:::warning[Loss recognition on long-term contracts]

For construction-type and production-type contracts, when a contract becomes unprofitable, the **entire estimated loss is recognized immediately**, whether revenue is recognized over time or at a point in time.

In Year 2, Kodiak Partners revises total estimated costs to \$2,200,000. The contract now has an expected loss of \$200,000 (\$2,200,000 of costs against \$2,000,000 of revenue). The full \$200,000 loss must be reflected by the end of Year 2. Because Year 1 already recognized \$200,000 of gross profit, Year 2 reports a loss of **\$400,000**: \$200,000 to reverse the Year 1 profit plus the \$200,000 expected loss.

:::

<MultipleChoice>

Polar Co. has a \$3,000,000 fixed-price contract to build a warehouse. It recognizes revenue over time and measures progress using the cost-to-cost method. Data for the first two years:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred during the year | \$800,000 | \$760,000 |
| Estimated costs to complete at year-end | 1,200,000 | 840,000 |
| Billings during the year | 900,000 | 1,100,000 |

What amount of revenue should Polar recognize for Year 2?

- [o] \$750,000
  > Progress at the end of Year 2 is 65% (\$1,560,000 ÷ \$2,400,000), so cumulative revenue is \$1,950,000. Less the \$1,200,000 recognized in Year 1, Year 2 revenue is \$750,000.
- \$950,000
  > This measures progress on Year 2 costs alone (\$760,000 ÷ \$2,400,000 × \$3,000,000). The revised estimate also changes the progress on Year 1's costs, so revenue is computed cumulatively and the Year 1 amount subtracted.
- \$1,140,000
  > This measures progress against the original \$2,000,000 estimate of total costs. Progress at each year-end uses the latest estimate, \$2,400,000 at the end of Year 2.
- \$1,950,000
  > This is cumulative revenue through Year 2. Year 2 revenue is the cumulative amount less the \$1,200,000 recognized in Year 1.

Progress is measured on a cumulative basis with the latest estimate of total costs:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred to date | \$800,000 | \$1,560,000 |
| Estimated total costs | 2,000,000 | 2,400,000 |
| Percentage complete | 40% | 65% |
| Cumulative revenue | 1,200,000 | 1,950,000 |
| Less revenue recognized in earlier years | 0 | (1,200,000) |
| Revenue for the year | \$1,200,000 | \$750,000 |

The higher cost estimate is a change in estimate, recognized in Year 2 through this cumulative catch-up rather than by restating Year 1. Billings do not determine revenue; they decide only whether Polar reports a contract asset or a contract liability.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners has a \$5,000,000 fixed-price contract to build a bridge. It recognizes revenue over time and measures progress using the cost-to-cost method. Data for the first two years:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred during the year | \$1,800,000 | \$2,100,000 |
| Estimated costs to complete at year-end | 2,700,000 | 1,300,000 |

What amount should Kodiak report as gross profit or loss on the contract for Year 2?

- \$200,000 loss
  > This recognizes the \$200,000 loss now expected on the whole contract but does not reverse the \$200,000 of gross profit recognized in Year 1. Cumulative results through Year 2 must equal the expected loss.
- \$350,000 loss
  > This is the result of cost-to-cost accounting alone (\$1,750,000 of revenue less \$2,100,000 of costs), which recognizes only 75% of the expected loss. The entire expected loss on a contract is recognized as soon as it is expected.
- [o] \$400,000 loss
  > The contract is now expected to lose \$200,000 (\$5,200,000 of total costs against \$5,000,000 of revenue). Year 2 must reverse Year 1's \$200,000 profit and record that whole loss.
- \$550,000 loss
  > This adds the full \$200,000 expected loss to the \$350,000 loss from cost-to-cost accounting. That \$350,000 already includes \$150,000 of the expected loss, so only the remaining \$50,000 is added.

In Year 1, progress was 40% (\$1,800,000 ÷ \$4,500,000), so Kodiak recognized \$2,000,000 of revenue and \$200,000 of gross profit. By the end of Year 2, total estimated costs are \$5,200,000 (\$3,900,000 incurred plus \$1,300,000 to complete), so the contract will lose \$200,000. The whole expected loss must be recognized by the end of Year 2, so Year 2 shows a \$400,000 loss: \$200,000 to reverse Year 1's profit and \$200,000 for the expected loss. Cost-to-cost accounting gives a Year 2 loss of \$350,000 (progress is 75%, so cumulative revenue is \$3,750,000), and Kodiak adds a \$50,000 provision for the loss on the remaining 25% of the work.

</MultipleChoice>

### Satisfaction at a Point in Time {/* #satisfaction-at-a-point-in-time */}

If none of the over-time criteria are met, revenue is recognized at the **point in time** when control transfers. Indicators of transfer include a present right to payment, the customer's legal title, physical possession, the significant risks and rewards of ownership, and the customer's acceptance of the asset.

Bear Co. ships inventory FOB (free on board) shipping point on December 28 for \$75,000. The inventory cost \$50,000. Control transfers at shipment, so Bear Co. recognizes the sale on December 28:

```journal
Dr. Accounts receivable[a]     75,000
    Cr. Sales revenue[r]               75,000
```

```journal
Dr. Cost of goods sold[x]      50,000
    Cr. Inventory[a]                   50,000
```

<MultipleChoice>

On October 1, Year 1, Panda Industries contracts to sell a customer a packaging machine, install it, and maintain it for the two years beginning October 1, Year 1, for a total price of \$90,000, which the customer pays that day. Panda delivers and installs the machine on October 1, Year 1. The machine, the installation, and the maintenance are separate performance obligations, and Panda sells each one separately at the following standalone selling prices:

| Performance obligation | Standalone selling price |
|---|---:|
| Machine | \$80,000 |
| Installation | 10,000 |
| Two years of maintenance | 10,000 |

Panda has no evidence that the discount relates to any one of the obligations, and it provides the maintenance evenly over the two years. What amount of revenue should Panda recognize from this contract for the year ended December 31, Year 1?

- \$81,000
  > This recognizes the machine and the installation but defers all of the maintenance. Panda has provided three of the 24 months of maintenance by December 31, so \$1,125 of that obligation's \$9,000 is earned.
- \$81,250
  > This charges the whole \$10,000 discount to the machine. Without evidence that the discount relates to one obligation, Panda spreads it across all three in proportion to their standalone selling prices.
- [o] \$82,125
  > The \$90,000 price is 90% of the \$100,000 total standalone selling price, so the machine gets \$72,000, the installation \$9,000, and the maintenance \$9,000, of which three months, or \$1,125, is earned in Year 1.
- \$91,250
  > This uses the standalone selling prices without allocating the discount: \$80,000 + \$10,000 + \$1,250. Total revenue from the contract can never exceed its \$90,000 transaction price.

Allocate the \$90,000 transaction price in proportion to standalone selling prices: each obligation gets 90% of its price (\$90,000 / \$100,000). The machine and the installation are satisfied at a point in time on October 1, so their \$72,000 and \$9,000 are recognized in Year 1. The maintenance is satisfied over time, so its \$9,000 is earned at \$375 a month (\$9,000 / 24), and three months fall in Year 1. Revenue for Year 1 is \$72,000 + \$9,000 + \$1,125 = \$82,125, and the remaining \$7,875 is a contract liability at December 31.

</MultipleChoice>

---

## Contract Assets and Contract Liabilities {/* #contract-assets-and-contract-liabilities */}

When performance and payment happen at different times, the contract creates an asset or a liability:

| Term                   | Definition                                                                 | Example                           |
| ---------------------- | -------------------------------------------------------------------------- | --------------------------------- |
| **Contract asset**     | Right to consideration conditional on something other than the passage of time | Revenue recognized before the entity has the right to bill |
| **Receivable**         | Unconditional right to consideration (only the passage of time is required) | Billed amount due                 |
| **Contract liability** | Obligation to transfer goods or services for which consideration was received (or is due) | Customer prepayments              |

Cub Entertainment receives \$30,000 upfront for a 12-month subscription service:

```journal
Dr. Cash[a]                    30,000
    Cr. Contract liability[l]          30,000
```

Each month, as service is provided (\$30,000 ÷ 12 = \$2,500):

```journal
Dr. Contract liability[l]       2,500
    Cr. Subscription revenue[r]         2,500
```

A contract asset arises when the entity has performed but its right to be paid still depends on something other than the passage of time, most often on delivering something else in the same contract. When that condition is met, and only time stands between the entity and payment, the contract asset becomes a receivable.

<MultipleChoice>

On December 15, Year 1, Kodiak Partners agrees to deliver product X and product Y to a customer for \$10,000, payable only after both products have been delivered. Each product is a separate performance obligation, and \$4,000 of the price is allocated to product X. Kodiak delivers product X on December 20, Year 1, and expects to deliver product Y in February, Year 2. What should Kodiak record when it delivers product X?

- [o] Revenue of \$4,000 and a contract asset of \$4,000
  > Kodiak has satisfied one obligation, so it recognizes the \$4,000 allocated to it. Its right to that amount depends on also delivering product Y, so the asset is a contract asset.
- Revenue of \$4,000 and an account receivable of \$4,000
  > A receivable is an unconditional right to payment, which requires only the passage of time. Kodiak cannot collect anything until it also delivers product Y.
- Revenue of \$10,000 and a contract liability of \$6,000
  > Revenue is recognized as each performance obligation is satisfied. Product Y has not been delivered, and Kodiak has received nothing for it, so there is no liability either.
- No revenue until product Y is delivered to the customer
  > Control of product X has passed to the customer, so that performance obligation is satisfied now. Payment terms decide whether the asset is a receivable or a contract asset, not when revenue is recognized.

Revenue is recognized when each performance obligation is satisfied, so Kodiak recognizes \$4,000 when it delivers product X. Because the customer owes nothing until product Y is also delivered, Kodiak's right to the \$4,000 is conditional on its own further performance, which makes it a contract asset. When Kodiak delivers product Y, it reclassifies the \$4,000 to accounts receivable and records a receivable for the other \$6,000.

```journal
Dec 20, Year 1
Dr. Contract asset[a] 4,000
    Cr. Revenue[r] 4,000
```

</MultipleChoice>

---

## Costs to Obtain and Fulfill a Contract {/* #costs-to-obtain-and-fulfill-a-contract */}

**Incremental costs of obtaining a contract**, costs the entity would not have incurred if it had not won the contract, such as sales commissions, are capitalized as an asset if the entity expects to recover them. Costs that would be incurred whether or not the contract is obtained, such as legal fees for drafting a bid, are expensed as incurred. As a practical expedient, incremental costs may be expensed immediately if the amortization period would be **one year or less**.

**Costs to fulfill a contract** that are not covered by another standard (such as inventory or property, plant, and equipment) are capitalized only when all three of the following are met:

1. The costs relate directly to a specific contract (or anticipated contract)
2. The costs generate or enhance resources used to satisfy performance obligations in the future
3. The costs are expected to be recovered

Capitalized contract costs are **amortized** on a systematic basis consistent with the pattern of transfer of the related goods or services. That period can extend beyond the current contract to specific anticipated renewals, for example when a commission is paid on the first contract but not on renewals. The asset is also tested for **impairment**: a loss is recognized when its carrying amount exceeds the remaining consideration the entity expects to receive, less the costs of providing the related goods or services that have not yet been expensed. Under U.S. GAAP, an impairment loss on contract costs is never reversed.

Bear Co. pays a salesperson a \$12,000 commission for signing a customer to a 3-year service contract. The commission would not have been paid without the contract, and Bear expects to recover it, so Bear capitalizes it:

```journal
Jan 1
Dr. Contract acquisition costs[a] 12,000
    Cr. Cash[a] 12,000
```

The service is provided evenly, so Bear amortizes the asset over the 3-year contract:

```journal
Dec 31
Dr. Commission expense[x] 4,000
    Cr. Contract acquisition costs[a] 4,000
```

<MultipleChoice>

On January 1, Year 1, Panda Industries signed a customer to a two-year service contract and paid its salesperson a \$24,000 commission for it. Panda expects the customer to renew for two more years and pays no commission on renewals. Panda also spent \$4,000 on legal fees to draft its proposal and \$2,000 on travel to present it, costs it would have incurred even if it had lost the bid. Panda provides the service evenly. What amount, if any, should Panda report as capitalized contract costs in its December 31, Year 1, balance sheet?

- \$0
  > This expenses the commission under the practical expedient, which is available only when the amortization period is one year or less. Here the commission benefits four years of service.
- \$6,000
  > This is the amortization for Year 1, the part of the commission charged to expense. The question asks for the asset that remains at year-end.
- \$12,000
  > This amortizes the commission over the two-year initial contract. Because no commission is paid on the expected renewal, the commission also relates to the renewal period, so it is amortized over four years.
- [o] \$18,000
  > The \$24,000 commission is an incremental cost of obtaining the contract, amortized over the four years of expected service, so \$6,000 is amortized in Year 1 and \$18,000 remains.

Only incremental costs of obtaining a contract, costs Panda would not have incurred without it, are capitalized, so the commission qualifies and the \$6,000 of legal and travel costs, which Panda would have spent anyway, is expensed. The commission is amortized over the period of service it relates to, which includes the expected renewal because renewals earn no commission of their own: \$24,000 ÷ 4 = \$6,000 a year. At December 31, Year 1, the asset is \$24,000 - \$6,000 = \$18,000.

</MultipleChoice>

---

## Principal vs. Agent {/* #principal-vs-agent */}

When another party is involved in providing goods or services to a customer, the entity must decide whether it is a **principal** or an **agent**. The key test is whether the entity **controls** the specified good or service **before** it is transferred to the customer. Indicators of control are that the entity is **primarily responsible** for fulfilling the promise, bears **inventory risk**, and has **discretion to set the price**.

| Role | Controls the Good or Service First? | Revenue Equals |
|---|---|---|
| **Principal** | Yes | Full consideration from the customer (gross) |
| **Agent** | No; it arranges for another party to provide it | Fee or commission only (net) |

Cub Entertainment operates a ticket marketplace. For standard listings, Cub never takes possession of the tickets and has no pricing discretion. It simply connects the seller and buyer and earns a 15% commission. Cub is an **agent** and recognizes revenue equal to its commission.

<MultipleChoice>

Cub Entertainment operates an online ticket marketplace. During Year 1, it sold \$500,000 of tickets listed by other sellers, who set the prices; Cub never controls those tickets and keeps a 15% commission. Cub also bought tickets to a concert series from the promoter for \$150,000, which it cannot return, and resold all of them for \$200,000 at prices it set. What amount should Cub report as revenue for Year 1?

- \$125,000
  > This reports the concert tickets net, as a \$50,000 margin. Cub controlled those tickets before reselling them: it bore the inventory risk and set the prices, so it is the principal and reports the gross \$200,000.
- [o] \$275,000
  > Cub is an agent for the listed tickets, so it reports its \$75,000 commission, and the principal for the concert tickets, so it reports the \$200,000 it charged customers.
- \$550,000
  > This reverses the two roles, reporting the listed tickets gross and the concert tickets net. Cub never controls the listed tickets, so it reports only its commission on them.
- \$700,000
  > This reports all ticket sales gross. For the listed tickets, Cub only arranges the sale for a 15% commission, so it reports that commission as revenue.

The question for each line of business is whether Cub controls the tickets before the customer gets them. It never controls the listed tickets, so it is an agent and reports its commission: 15% × \$500,000 = \$75,000. It bought the concert tickets, could not return them, and set the prices, so it is the principal and reports \$200,000 of revenue and \$150,000 of cost of sales. Total revenue is \$275,000.

</MultipleChoice>

---

## Special Arrangements {/* #special-arrangements */}

### Repurchase Agreements {/* #repurchase-agreements */}

A **repurchase agreement** is a contract in which an entity sells an asset and promises (or has the option) to repurchase it later. If the entity must or may repurchase the asset, the customer never really obtains control, so no sale is recorded.

| Type | Description | Accounting |
|---|---|---|
| **Forward** | Entity is **obligated** to repurchase | No sale. Repurchase price below the original selling price: lease. Repurchase price at or above the original selling price: financing arrangement |
| **Call option** | Entity has the **right** to repurchase | Same as a forward: lease or financing arrangement, based on the same price comparison |
| **Put option** | **Customer** has the right to require repurchase | Repurchase price below the original selling price: lease if the customer has a significant economic incentive to exercise; otherwise, a sale with a right of return. Repurchase price at or above the original selling price: financing arrangement if it exceeds the asset's expected market value; otherwise, a sale with a right of return |

When a repurchase agreement is a **financing arrangement**, the entity keeps the asset on its books and records a financial liability for the consideration received.

<MultipleChoice>

On January 1, Year 1, Polar Co. sells a machine from its inventory to Bear Co. for \$500,000. The contract gives Polar the right to buy the machine back on December 31, Year 2, for \$540,000. The machine cost Polar \$380,000, and its expected market value at December 31, Year 2, is \$450,000. How should Polar account for the transaction on January 1, Year 1?

- As a lease, with Polar as the lessor
  > A repurchase right is accounted for as a lease only when the repurchase price is below the original selling price. Here it is above.
- [o] As a financing arrangement
  > Polar's right to buy the machine back means Bear never obtains control, and the \$540,000 repurchase price is at least the \$500,000 selling price, so Polar keeps the machine and records a liability for the cash received.
- As a sale with a right of return
  > A sale with a right of return can arise when the customer holds a put option, not when the seller has the right to repurchase.
- As a sale, with \$500,000 of revenue
  > Because Polar can take the machine back, Bear does not obtain control, so no sale is recorded.

When the seller has an obligation (a forward) or a right (a call option) to repurchase an asset, the customer does not obtain control, and no revenue is recognized. If the repurchase price is below the original selling price, the arrangement is a lease; if it is equal to or above the original price, it is a financing arrangement. Polar keeps the machine in inventory, records a \$500,000 liability, and recognizes the \$40,000 difference as interest expense over the two years. The expected market value would matter only for a put option held by the customer.

```journal
Jan 1, Year 1
Dr. Cash[a] 500,000
    Cr. Financing liability[l] 500,000
```

</MultipleChoice>

### Bill-and-Hold Arrangements {/* #bill-and-hold-arrangements */}

In a **bill-and-hold** arrangement, the entity bills the customer but keeps physical possession of the goods. Revenue may be recognized before delivery only if **all** of the following criteria are met:

1. There is a **substantive reason** for the arrangement (for example, the customer lacks warehouse space)
2. The product has been **separately identified** as belonging to the customer
3. The product is currently **ready for transfer** to the customer
4. The entity **cannot** use the product or direct it to another customer

Grizzly Inc. manufactures specialized equipment for Bear Co. The equipment is complete and Bear Co. has been billed \$200,000, but Bear Co.'s facility is not yet ready to receive it. Grizzly holds the equipment in its warehouse. If all four criteria are met, Grizzly recognizes revenue at the billing date.

<MultipleChoice>

On December 28, Year 1, Grizzly Inc. finished specialized equipment for Bear Co. and billed Bear \$200,000. At Bear's request, because Bear's new plant will not be ready until March, Year 2, Grizzly is holding the equipment in its warehouse, tagged as Bear's and ready to ship. Which of the following facts, by itself, would prevent Grizzly from recognizing revenue on the equipment in Year 1?

- Bear has not yet paid any part of the \$200,000 it was billed
  > Payment is not one of the bill-and-hold criteria. Grizzly has billed Bear and has a right to payment, and when the cash arrives does not decide when control transfers.
- Grizzly will store and insure the equipment until Bear asks for it
  > Holding the goods is what makes this a bill-and-hold arrangement. Storage may be a separate service that receives part of the price, but it does not prevent revenue on the equipment.
- Bear asked for the arrangement because its plant is not finished
  > A customer's request because it lacks space is the substantive reason the criteria require, so this fact supports recognizing revenue now.
- [o] Grizzly may ship the equipment to another customer if needed
  > Revenue can be recognized on a bill-and-hold basis only if the entity cannot use the product or direct it to another customer. If Grizzly can, Bear has not obtained control.

In a bill-and-hold arrangement, the customer obtains control of goods the seller still holds only if there is a substantive reason for the arrangement, the goods are identified as the customer's, they are ready for transfer, and the seller cannot use them or send them to another customer. Grizzly's freedom to ship the equipment elsewhere would mean Bear does not control it, so Grizzly would wait until delivery. Unpaid invoices and storage services do not affect the test, and Bear's request supports it.

</MultipleChoice>

### Consignment Arrangements {/* #consignment-arrangements */}

In a **consignment**, an entity (the consignor) delivers a product to a dealer (the consignee) to hold until a third-party customer buys it. The consignor keeps control until the ultimate sale, so delivery to the consignee is not a sale. The consignor recognizes revenue when the consignee sells to the end customer (or when a defined holding period expires). Indicators of a consignment are that the consignor controls the product until a specified event, can require its return or transfer it to another dealer, and the consignee has no unconditional obligation to pay for it.

<MultipleChoice>

On November 1, Year 1, Bear Co. shipped 100 units of a product, which cost Bear \$300 each, to Polar Co. on consignment. Polar sells the units to its customers for \$500 each, keeps a 10% commission, and may return any unsold units to Bear. By December 31, Year 1, Polar had sold 60 units to its customers and had remitted \$18,000 to Bear for 40 of them. What amount should Bear report as revenue from the consignment for Year 1?

- \$18,000
  > This is the cash Polar has remitted. Bear recognizes revenue when Polar sells to the end customer, whether or not Polar has paid Bear yet.
- \$27,000
  > This reports revenue net of Polar's commission. Bear sells the units to the end customers, so it reports the full selling price as revenue and the commission as an expense.
- [o] \$30,000
  > Bear keeps control until Polar sells to an end customer, and Polar had sold 60 units at \$500 each by year-end.
- \$50,000
  > This treats shipment to Polar as a sale. A consignee holds the goods for the consignor, so control has not passed until the end customer buys them.

Delivery to a consignee is not a sale: Bear keeps control of the units, Polar may return them, and Polar has no unconditional obligation to pay for them. Bear recognizes revenue when Polar sells to its customers: 60 × \$500 = \$30,000. Polar's 10% commission, \$3,000, is a selling expense of Bear's, and Bear's cost of goods sold is 60 × \$300 = \$18,000. The 40 unsold units remain in Bear's inventory at \$12,000, and the \$9,000 Polar still owes for the units sold is a receivable.

</MultipleChoice>

### Warranties {/* #warranties */}

An **assurance-type warranty** (assuring the product works as agreed) is not a separate performance obligation; its expected cost is accrued as a liability at the point of sale. A **service-type warranty** (sold separately, or providing a service beyond assurance) is a separate performance obligation, so part of the transaction price is allocated to it and recognized over the coverage period. A warranty is more likely to be a service-type warranty if it is **not** required by law, its coverage period is **long**, or it promises **specified tasks** beyond fixing defects. The journal entries for both kinds are shown in [Contingencies and Commitments](../liabilities/contingencies-and-commitments.md#warranties).

Polar Co. sells a laptop for \$1,200 with a standard 1-year warranty (assurance-type) and offers an optional 2-year extended warranty for \$150 (service-type). The \$1,200 is recognized at the point of sale, along with an accrual for estimated costs under the standard warranty. The \$150 is recognized ratably over the 2-year extended period.

<MultipleChoice>

On October 1, Year 1, Polar Co. sold 400 laptops for \$1,200 each, the laptops' standalone selling price. Each laptop comes with a standard 1-year warranty that assures it works as specified; Polar expects the standard warranty to cost \$20 per laptop. In addition, 100 of the customers bought a 2-year extended warranty, beginning on the date of sale and covering accidental damage, for \$150 each, its standalone selling price. What amount, if any, should Polar report as a contract liability for these sales at December 31, Year 1?

- \$0
  > This recognizes the extended warranty revenue at the point of sale. A warranty sold separately is a service-type warranty, a separate performance obligation satisfied over its 2-year coverage period.
- \$1,875
  > This is the part of the extended warranty revenue earned by December 31 (3 of 24 months). The contract liability is the part not yet earned.
- \$8,000
  > This is the expected cost of the standard warranties, which Polar accrues as a warranty liability when it sells the laptops. That is a cost accrual, not consideration received for a service not yet performed.
- [o] \$13,125
  > The \$15,000 received for the extended warranties is earned evenly over 24 months; after 3 months, 21 months' worth remains unearned.

The standard warranty is an assurance-type warranty, so it is not a separate performance obligation: the \$480,000 for the laptops is revenue at the point of sale, and Polar accrues the \$8,000 expected cost as a warranty liability. The extended warranty is sold separately, so it is a service-type warranty and a separate performance obligation. Polar received 100 × \$150 = \$15,000 for it and recognizes that amount over the 24-month coverage period. By December 31, Year 1, it has earned \$15,000 × 3/24 = \$1,875, and the remaining \$13,125 is a contract liability.

</MultipleChoice>

### Customer Right of Return {/* #customer-right-of-return */}

When a customer has the right to return a product, the entity:

1. Recognizes revenue for the consideration it expects to be **entitled to keep** (excluding estimated returns)
2. Records a **refund liability** for the amount expected to be refunded
3. Recognizes an **asset** (with a corresponding reduction of cost of sales) for the right to recover the products expected to be returned

Kodiak Partners sells \$500,000 of merchandise and estimates a 5% return rate based on historical data. Cost of goods is 60% of the selling price.

```journal
Dr. Accounts receivable[a]     500,000
    Cr. Sales revenue[r]               475,000
    Cr. Refund liability[l]             25,000
```

```journal
Dr. Cost of goods sold[x]      285,000
Dr. Right of return asset[a]    15,000
    Cr. Inventory[a]                   300,000
```

Total cost is \$500,000 × 60% = \$300,000. The cost of the expected returns is \$25,000 × 60% = \$15,000, which becomes the right of return asset.

<MultipleChoice>

In December, Year 1, Grizzly Inc. sold \$800,000 of merchandise on account. Customers may return the merchandise for a full refund within 60 days, and from experience Grizzly expects 4% to be returned. Its cost is 70% of the selling price, and returned goods can be resold at a profit. No goods had been returned by December 31, Year 1. What amount should Grizzly report as sales revenue from these sales for Year 1?

- [o] \$768,000
  > Grizzly recognizes the consideration it expects to keep: the \$800,000 billed less the \$32,000 it expects to refund.
- \$777,600
  > This reduces revenue only by the \$22,400 cost of the goods expected to be returned. Revenue is reduced by the full \$32,000 expected refund, and the cost of those goods becomes a separate asset.
- \$790,400
  > This nets the \$32,000 refund liability against the \$22,400 asset for goods expected back. The two are reported separately, and revenue excludes the whole expected refund.
- \$800,000
  > This ignores the expected returns. When customers have a right of return, revenue includes only the consideration the entity expects to be entitled to keep.

Grizzly expects to refund \$800,000 × 4% = \$32,000, so it recognizes \$768,000 of revenue and a \$32,000 refund liability. It also records an asset for its right to recover the goods expected back, at their \$22,400 cost (\$32,000 × 70%), and reduces cost of goods sold by the same amount:

```journal
Dr. Accounts receivable[a] 800,000
    Cr. Sales revenue[r] 768,000
    Cr. Refund liability[l] 32,000
```

```journal
Dr. Cost of goods sold[x] 537,600
Dr. Right of return asset[a] 22,400
    Cr. Inventory[a] 560,000
```

</MultipleChoice>

### Customer Options and Gift Cards {/* #customer-options-and-gift-cards */}

An option to buy more goods or services later, such as loyalty points or a discount voucher, is a separate performance obligation only if it gives the customer a **material right**: a benefit the customer would not get without entering into the contract, such as a discount larger than the one other customers receive. Part of the transaction price is allocated to the material right based on relative SSP, and that part is recognized when the customer uses the option or it expires.

Bear Co. sells \$9,000 of goods and awards loyalty points. Taking into account the points it expects customers never to redeem, Bear estimates the SSP of the points at \$1,000. It allocates \$8,100 to the goods (\$9,000 × \$9,000 ÷ \$10,000), recognized now, and \$900 to the points, recorded as a contract liability. When customers have redeemed half of the points Bear expects to be redeemed, Bear recognizes \$450 of the \$900 as revenue.

A **gift card** is a prepayment for future goods or services, so the cash received is a contract liability. Some cards are never redeemed, and the unredeemed amount is called **breakage**. If the entity expects to be entitled to breakage, it recognizes the expected breakage as revenue in proportion to the pattern of redemptions. If it does not, it recognizes breakage only when the chance of redemption becomes remote. Amounts the entity must remit to a state under unclaimed property laws are a liability, never revenue.

Cub Entertainment sells \$10,000 of gift cards and expects \$1,000 (10%) never to be redeemed. During the year, customers redeem \$4,500 of cards, half of the \$9,000 Cub expects to be redeemed, so Cub also recognizes half of the expected breakage (\$500):

```journal
Dr. Contract liability[l]       5,000
    Cr. Revenue[r]                     5,000
```

<MultipleChoice>

During Year 1, Cub Entertainment sold \$250,000 of gift cards. Cub expects 10% of the value of the cards never to be redeemed, and no unclaimed property law requires it to remit unredeemed amounts, so it expects to be entitled to the breakage. Customers redeemed \$90,000 of the cards during Year 1. What amount should Cub report as a contract liability for the gift cards at December 31, Year 1?

- \$135,000
  > This recognizes all \$25,000 of expected breakage in Year 1. Breakage the entity expects to be entitled to is recognized in proportion to the pattern of redemptions, and only 40% of the expected redemptions have occurred.
- [o] \$150,000
  > Redemptions of \$90,000 are 40% of the \$225,000 Cub expects to be redeemed, so it also recognizes 40% of the \$25,000 of expected breakage, \$10,000.
- \$151,000
  > This measures progress against all \$250,000 of cards sold (36%) rather than the \$225,000 expected to be redeemed (40%), so it recognizes only \$9,000 of breakage.
- \$160,000
  > This recognizes no breakage until the cards expire. That approach applies only when the entity does not expect to be entitled to breakage; Cub does.

Cub expects \$250,000 × 90% = \$225,000 of cards to be redeemed and \$25,000 to go unredeemed. Redemptions to date are \$90,000 ÷ \$225,000 = 40% of the expected total, so Cub recognizes \$10,000 of breakage along with the \$90,000 redeemed, for \$100,000 of revenue. The contract liability is \$250,000 - \$100,000 = \$150,000.

```journal
Dr. Contract liability[l] 100,000
    Cr. Revenue[r] 100,000
```

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

Revenue may be presented as a single line item on the income statement. Entities must also disclose revenue **disaggregated** into categories that show how economic factors affect the nature, amount, timing, and uncertainty of revenue and cash flows, such as type of good or service, geography, market or customer type, contract type, and timing of transfer (point in time vs. over time). Nonpublic entities may elect to disclose, at a minimum, revenue disaggregated by timing of transfer, plus qualitative information.
