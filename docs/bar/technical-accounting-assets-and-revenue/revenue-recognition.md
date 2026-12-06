---
uid: bar-revenue-recognition
---

# Revenue Recognition

FAR tests whether you can apply the five-step revenue model in ASC 606. BAR assumes you can, and asks the harder practical question: given a real contract, or a report built from a company's revenue data, has revenue been recognized in the right amount and at the right time? The 2027 BAR blueprint (Area II, Group C) puts it in two tasks: interpret agreements and supporting documents to determine the amount and timing of revenue, and interpret data analytics output to detect, investigate, and resolve discrepancies such as errors, outliers, and unexpected contract terms. This chapter reviews the model briefly, works through the judgment calls that contracts force on you, and then turns to spotting revenue errors in data. For the full five-step model, contract costs, and arrangements such as warranties, rights of return, and bill-and-hold sales, see the FAR chapter [Revenue Recognition (ASC 606)](../../far/special-topics-and-transactions/revenue-recognition.md).

---

## The Five-Step Model in Brief {/* #the-five-step-model-in-brief */}

ASC 606 applies one framework to every contract with a customer. The idea behind it is that revenue should reflect the transfer of promised goods or services to customers, in an amount that reflects what the entity expects to be entitled to in exchange.

| Step | Core question | Where BAR questions focus |
| --- | --- | --- |
| **1. Identify the contract** | Is there an enforceable contract that meets the five criteria? | Missing terms, side letters, unapproved changes, doubtful collection |
| **2. Identify the performance obligations** | Which promises are distinct? | Whether bundled deliverables should be combined |
| **3. Determine the transaction price** | How much does the entity expect to receive? | Variable consideration and the constraint |
| **4. Allocate the transaction price** | How is the price split among the obligations? | Relative standalone selling prices, discounts, bonuses |
| **5. Recognize revenue** | When does control transfer? | Over time or at a point in time, and how to measure progress |

The five contract criteria in Step 1 are that the parties have approved the contract and are committed to it, each party's rights are identifiable, the payment terms are identifiable, the contract has commercial substance, and collection of substantially all of the consideration is probable. BAR questions rarely ask you to list the steps. They give you a contract and ask for the revenue figure, the recognition pattern, or the reason a company's treatment is wrong.

<MultipleChoice>

In Year 2, Polar Inc. and Grizzly Inc. sign a contract under which Polar will deliver equipment to Grizzly for \$500,000. Both parties have approved the contract and are committed to it, and it states each party's rights and the payment terms. Which of the following additional facts would keep the arrangement from qualifying as a contract with a customer under Step 1?

- Grizzly has not yet paid any part of the price
  > Payment is not one of the criteria. A contract can exist before the customer pays anything.
- The price includes a bonus for early delivery
  > A bonus is variable consideration, which Step 3 deals with when it determines the transaction price. It does not keep a contract from existing.
- The deal bundles the equipment with two years of on-site service
  > Several promises in one contract are sorted out in Step 2, which identifies the performance obligations. They do not keep a contract from existing.
- [o] Collecting substantially all of the price is not probable
  > Collection of substantially all of the consideration must be probable. Until it is, there is no contract to which the rest of the model applies.

Step 1 requires five things: the parties have approved the contract and are committed to it, each party's rights are identifiable, the payment terms are identifiable, the contract has commercial substance, and collection of substantially all of the consideration is probable. Doubtful collection fails the last criterion. Unpaid amounts, variable consideration, and bundled promises are all normal features of contracts that the later steps handle.

</MultipleChoice>

---

## Counting Performance Obligations {/* #counting-performance-obligations */}

Reading a contract and deciding **how many performance obligations** it contains is the most heavily tested skill in this area, because every later step depends on it. A promised good or service is a separate performance obligation only if it is **distinct**, and it is distinct only if both of these are true:

1. It is **capable of being distinct**: the customer can benefit from it on its own or together with resources readily available to it.
2. It is **distinct within the context of the contract** (separately identifiable): the promise to transfer it is separable from the other promises.

```mermaid
graph TD
    A["Is the good or service<br/>capable of being distinct?"] -->|Yes| B["Is it separately identifiable<br/>within the contract?"]
    A -->|No| D["Combine with other<br/>promises into a single<br/>performance obligation"]
    B -->|Yes| C["Separate<br/>performance obligation"]
    B -->|No| D
    style C fill:#b4efbf,stroke:#333
    style D fill:#ffd2cc,stroke:#333
```

The second test fails, and the promises are combined, when the seller provides a **significant integration service** that uses the items as inputs to one combined output, when one item **significantly modifies or customizes** another, or when the items are **highly interdependent** so that each significantly affects the other.

<MultipleChoice>

Bear Co. signs four contracts, each with a different customer. In which contract are the two promised items combined into a single performance obligation?

- A machine plus routine installation that other vendors offer
  > Routine installation that other vendors also perform does not modify the machine, so the machine and the installation are each distinct.
- [o] Software plus implementation that heavily customizes it
  > When one item significantly modifies or customizes another, the two are not separately identifiable within the contract, so they are combined.
- A software license plus two years of standard support
  > Standard support that is sold separately and not tied to any customization is distinct from the license.
- Equipment plus an operator course sold separately
  > A training course sold separately that does not change the equipment is distinct from it.

A promised good or service is a separate performance obligation only if it is capable of being distinct and separately identifiable within the contract. Every item here passes the first test. The second fails when the seller provides a significant integration service, when one item significantly modifies or customizes another, or when the items are highly interdependent. Only the implementation that heavily customizes the software meets one of those conditions.

</MultipleChoice>

### Example: Bear Co. Software Bundle {/* #example-bear-co-software-bundle */}

Bear Co. sells Panda Industries a software license, implementation services, and two years of post-contract support (PCS) for \$500,000. The implementation significantly customizes the software to fit Panda's operations.

| Deliverable | Capable of being distinct? | Separately identifiable? | Conclusion |
| --- | --- | --- | --- |
| Software license | Yes (it runs on its own) | No (the implementation significantly modifies it) | Combined with implementation |
| Implementation | Yes (other firms offer it) | No (it customizes the license) | Combined with license |
| PCS (2 years) | Yes (sold separately) | Yes (standard support, not tied to the customization) | Separate obligation |

The contract has **two** performance obligations: the customized software (license plus implementation) and PCS. Implementation that a third party could perform still passes the first test, but significant customization makes it fail the second. If the implementation were routine setup instead, the contract would have three performance obligations.

<MultipleChoice>

Grizzly Inc. contracts with Panda Industries for \$9,000,000 to design and build a production line. Grizzly will supply six machines, install them, and write the control software that links them, and it is responsible for integrating all of them into a working line that meets Panda's output specifications. Grizzly sells each machine separately, and other firms offer installation. The contract also includes a standard training course for Panda's operators, which Grizzly sells separately and which does not change the line, and three years of remote monitoring once the line is running, which Grizzly also sells separately. How many performance obligations does the contract contain?

- 1
  > This combines everything in the contract because it has one price. The training and the monitoring are sold separately and are not inputs to the line, so each is a separate performance obligation.
- 2
  > This combines the training with the production line because the course is about the line. A standard course sold separately that does not modify the line is distinct.
- [o] 3
  > The machines, installation, and software are inputs to the integrated line Grizzly has promised, so they form one performance obligation. The training and the monitoring are each distinct.
- 10
  > This counts each machine, the installation, and the software separately. Each is capable of being distinct, but Grizzly's significant integration service makes them inputs to one combined output, so they are not separately identifiable.

A promise is a separate performance obligation only if it is capable of being distinct and separately identifiable within the contract. The machines, installation, and software each pass the first test, but Grizzly's significant integration service combines them into one output, the working line, so together they are one performance obligation. The training and the monitoring are sold separately and do not modify or depend on the integration, so each is distinct. The monitoring is a series of similar services over three years and counts as one performance obligation. The total is three.

</MultipleChoice>

---

## Variable and Noncash Consideration {/* #variable-and-noncash-consideration */}

### Estimating Variable Consideration {/* #estimating-variable-consideration */}

Many contracts include consideration that depends on future events: discounts, rebates, refunds, performance bonuses, penalties, and rights of return. The entity estimates the variable amount using whichever of two methods better predicts what it will receive:

| Method | How it works | Best used when |
| --- | --- | --- |
| **Expected value** | Probability-weighted sum of the possible amounts | There are many possible outcomes, often across many similar contracts |
| **Most likely amount** | The single most likely amount | There are only two possible outcomes, such as a bonus that is earned or not |

<MultipleChoice>

Kodiak Corp. agrees to redesign Panda Industries' supply chain for a fixed fee of \$500,000 plus an incentive fee based on the cost savings Panda achieves in the first year. Based on many similar contracts, Kodiak estimates the incentive fee as follows:

| Incentive fee | Probability |
|---:|---:|
| \$0 | 10% |
| 40,000 | 30% |
| 80,000 | 40% |
| 120,000 | 20% |

Kodiak concludes that it is probable that a significant reversal of the estimated amount will not occur. What transaction price should Kodiak use for the contract?

- \$500,000
  > This leaves out the incentive fee. Kodiak has concluded that a significant reversal of its estimate probably will not occur, so the constraint does not exclude the estimated fee.
- \$560,000
  > This adds a simple average of the four possible fees (\$60,000), ignoring their probabilities. The expected value weights each outcome by its probability.
- [o] \$568,000
  > The fixed fee plus the expected value of the incentive fee: \$40,000 × 30% + \$80,000 × 40% + \$120,000 × 20% = \$68,000.
- \$580,000
  > This adds the most likely amount (\$80,000), the method suited to two possible outcomes. With a range of outcomes and many similar contracts, the expected value better predicts the fee.

When variable consideration has many possible outcomes and the entity has many similar contracts, the expected value, a probability-weighted sum of the outcomes, is the better estimate: \$0 × 10% + \$40,000 × 30% + \$80,000 × 40% + \$120,000 × 20% = \$68,000. The constraint does not limit it, so the transaction price is \$500,000 + \$68,000 = \$568,000.

</MultipleChoice>

### The Constraint {/* #the-constraint */}

The estimate is then **constrained**: variable consideration is included in the transaction price only to the extent it is **probable that a significant reversal** of cumulative revenue will not occur once the uncertainty is resolved. The risk of a reversal is higher when the amount depends on factors outside the entity's influence (such as market prices or weather), when the uncertainty will last a long time, when the entity has limited experience with similar contracts, or when the range of possible outcomes is broad.

<MultipleChoice>

On January 1, Year 1, Kodiak Corp. agrees to manage an investment fund for Polar Inc. for two years. Kodiak receives a fixed base fee of \$250,000 a year, earned evenly as it provides the service, plus an incentive fee of 20% of the fund's return above a market benchmark, measured over the full two years and paid at the end of Year 2. The fund's return depends on market prices, which are highly volatile. If the incentive fee were measured on December 31, Year 1, it would be \$400,000. Kodiak estimates a 50% chance that it will earn about that amount and a 50% chance that it will earn nothing. What amount of revenue should Kodiak recognize from the contract for Year 1?

- [o] \$250,000
  > The base fee for Year 1. The incentive fee depends on market prices outside Kodiak's influence, and the uncertainty lasts another year, so the constraint keeps it out of the transaction price.
- \$350,000
  > This includes the expected value of the incentive fee (\$200,000) in the transaction price and recognizes half of the total: (\$500,000 + \$200,000) × 50%. The constraint excludes the incentive fee.
- \$450,000
  > This includes the incentive fee as measured at the end of Year 1 (\$400,000) and recognizes half of the total: (\$500,000 + \$400,000) × 50%. The fee can still fall to zero, so it is excluded.
- \$650,000
  > This treats the incentive fee measured at the end of Year 1 as earned. The fee is not known until the end of Year 2, and until then it is variable consideration subject to the constraint.

Variable consideration goes into the transaction price only to the extent it is probable that a significant reversal of cumulative revenue will not occur. An incentive fee based on a fund's market return is the standard case that fails that test: the amount depends on market prices outside Kodiak's influence, the uncertainty lasts until the end of Year 2, and the possible outcomes range from \$0 to well above \$400,000. Kodiak's transaction price is the \$500,000 base fee, and it recognizes \$250,000 in Year 1. It adds the incentive fee when the uncertainty resolves.

</MultipleChoice>

### Example: Bear Co. Performance Bonus {/* #example-bear-co-performance-bonus */}

Bear Co. agrees to a consulting engagement with Polar Inc. for a base fee of \$200,000, plus a \$50,000 bonus if the project is finished by March 31. Bear Co. estimates a 90% chance of finishing on time, based on a strong record on similar projects.

The expected value would be \$50,000 × 90% = \$45,000, but that amount cannot actually occur: Bear Co. will receive either \$50,000 or nothing. Because the outcome is binary, the **most likely amount** (\$50,000) is the better estimate. Given its track record, Bear Co. concludes that it is probable a significant reversal will **not** occur, so the constraint does not limit the estimate. Note which way the test runs: the entity must judge that a reversal probably will not happen, a higher bar than judging that a reversal is merely not probable. The transaction price is \$200,000 + \$50,000 = \$250,000.

<MultipleChoice>

Grizzly Inc. agrees to install a new inventory system for Polar Inc. for a fixed fee of \$300,000. Polar will pay a \$60,000 bonus if the system is running by June 30, and Grizzly will pay Polar a \$20,000 penalty if it is not. Based on a strong record on similar projects, Grizzly estimates an 85% chance of finishing by June 30 and concludes that the constraint does not limit its estimate. What transaction price should Grizzly use for the contract?

- \$300,000
  > This leaves out the variable consideration. Grizzly has concluded that the constraint does not limit its estimate, so the estimated outcome is included.
- \$340,000
  > This adds the bonus and subtracts the penalty, but only one of them can happen. The system is either running by June 30 or it is not.
- \$348,000
  > This is the expected value: \$360,000 × 85% + \$280,000 × 15%. With only two possible outcomes, the expected value is an amount Grizzly cannot actually receive, so the most likely amount is the better estimate.
- [o] \$360,000
  > The contract has two possible outcomes, \$360,000 or \$280,000, and finishing on time is the more likely one, so the most likely amount is \$300,000 + \$60,000.

When variable consideration has only two possible outcomes, such as a bonus that is earned or a penalty that is paid, the most likely amount is usually the better estimate. Grizzly will receive either \$360,000 (on time) or \$280,000 (late), and on time is 85% likely. The constraint does not limit the estimate, so the transaction price is \$360,000.

</MultipleChoice>

### Noncash Consideration and Consideration Payable to a Customer {/* #noncash-consideration-and-consideration-payable-to-a-customer */}

**Noncash consideration**, such as goods, services, or shares received from the customer, is measured at fair value at contract inception. **Consideration payable to a customer**, such as a coupon, a slotting fee, or equity instruments the seller grants to the customer, reduces the transaction price unless it pays for a distinct good or service the customer provides to the seller. Even then, only the fair value of that good or service is a purchase; any payment above fair value reduces the transaction price, and if the seller cannot estimate the fair value, the whole payment does.

Two ASUs refine how these rules apply to shares and options. Both are effective for annual periods beginning after December 15, 2026, and are eligible for testing starting January 1, 2027.

- **Shares or options granted to a customer (ASU 2025-04).** If the award vests based on the customer's purchases (including purchases by the customer's own customers), the vesting condition is a **performance condition** under Topic 718, so the award reduces revenue only if it is probable that the customer will meet the purchase target. Topic 718 alone decides that probability: the Topic 606 constraint on variable consideration does not apply to the award. The seller must also estimate forfeitures; it cannot elect to account for them as they occur. Awards to employees and other nonemployees are unchanged.
- **Shares or options received from a customer (ASU 2025-07).** These are accounted for as noncash consideration under Topic 606, not as a derivative (Topic 815) or an equity investment (Topic 321), until the seller's right to receive or keep them is unconditional.

<MultipleChoice>

In Year 1, Bear Co. sells \$1,000,000 of products to Polar Inc., a retailer, and control of all of them passes to Polar during the year. Bear pays Polar a \$30,000 slotting fee to place the products on its shelves. Bear also pays Polar \$60,000 to feature the products in Polar's weekly advertising. The advertising is a distinct service that Bear could buy from others, and its fair value is \$40,000. What amount of revenue should Bear recognize from Polar for Year 1?

- \$910,000
  > This deducts the whole advertising payment. The advertising is a distinct service, so its \$40,000 fair value is a selling expense, and only the \$20,000 paid above fair value reduces revenue.
- [o] \$950,000
  > The slotting fee (\$30,000) and the advertising payment in excess of fair value (\$20,000) reduce the transaction price: \$1,000,000 - \$30,000 - \$20,000.
- \$970,000
  > This deducts the slotting fee but treats the whole advertising payment as an expense. Only the service's \$40,000 fair value is a purchase; the \$20,000 above it reduces revenue.
- \$1,000,000
  > This expenses both payments. A slotting fee buys no distinct good or service from the customer, so it reduces the transaction price, as does the advertising payment above fair value.

Consideration payable to a customer reduces the transaction price unless it pays for a distinct good or service, and then only up to that good or service's fair value. Shelf space bought with a slotting fee is not a distinct service separate from the sale, so the \$30,000 reduces revenue. Of the \$60,000 advertising payment, \$40,000 buys a distinct service and is selling expense, and the \$20,000 excess reduces revenue. Revenue is \$1,000,000 - \$30,000 - \$20,000 = \$950,000.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Panda Industries agrees to provide consulting services to Kodiak Corp. over six months in exchange for 10,000 shares of Kodiak's common stock, to be delivered when the work is complete. Panda's standalone selling price for the services is \$210,000. Kodiak's shares are worth \$20 each on January 1, Year 1; \$26 each on June 30, Year 1, when Panda completes the work and receives the shares; and \$23 each on December 31, Year 1. What amount of revenue should Panda recognize from the contract for Year 1?

- [o] \$200,000
  > Noncash consideration is measured at its fair value at contract inception: 10,000 shares × \$20.
- \$210,000
  > This uses the standalone selling price of the services. That is the fallback only when the fair value of the noncash consideration cannot be reasonably estimated; the shares' fair value is known.
- \$230,000
  > This measures the shares at their year-end fair value. Once Panda has received them, changes in their fair value are gains or losses on an investment, not revenue.
- \$260,000
  > This measures the shares when Panda receives them. The rise in their price after contract inception comes from the form of the consideration, not from Panda's performance, so it is not revenue.

Noncash consideration, such as shares received from a customer, is measured at fair value at contract inception: 10,000 × \$20 = \$200,000. The shares are accounted for as noncash consideration under Topic 606 until Panda's right to them is unconditional. After that, changes in their fair value, up to \$260,000 on June 30 and back to \$230,000 at year-end, are reported as gains and losses on an equity investment, not as revenue.

</MultipleChoice>

---

## Over Time or at a Point in Time {/* #over-time-or-at-a-point-in-time */}

When revenue is recognized depends on when the customer obtains **control** of the good or service. A performance obligation is satisfied **over time** if **any one** of three criteria is met. If none is met, it is satisfied at the **point in time** when control passes. Indicators that control has passed are that the seller has a present right to payment and the customer has legal title, physical possession, the significant risks and rewards of ownership, and has accepted the asset. No single indicator decides the question.

| Over-time criterion | Question to ask | Typical example |
| --- | --- | --- |
| The customer simultaneously **receives and consumes** the benefits as the entity performs | Would another provider have to substantially redo the work done so far? If not, the criterion is met | Cleaning services, monthly IT support |
| The entity's performance creates or enhances an **asset the customer controls** | Does the customer control the work in progress? | Construction on the customer's land |
| The asset has **no alternative use** to the entity, and the entity has an **enforceable right to payment** for performance to date | Could the entity redirect the partly finished asset to another customer, and would it be paid if the customer canceled? | Custom equipment built to the customer's specifications |

```mermaid
graph TD
    A["Does the customer simultaneously<br/>receive and consume benefits?"] -->|Yes| OT["Recognize over time"]
    A -->|No| B["Does performance create or enhance<br/>an asset the customer controls?"]
    B -->|Yes| OT
    B -->|No| C["No alternative use AND<br/>enforceable right to payment to date?"]
    C -->|Yes| OT
    C -->|No| PIT["Recognize at a point in time"]
    style OT fill:#b4efbf,stroke:#333
    style PIT fill:#fef925,stroke:#333
```

<MultipleChoice>

Bear Co. signs four contracts with customers. Any equipment or furniture is built in Bear's own plant. For which contract should Bear recognize revenue over time?

- [o] Making a custom machine, paid for work to date if canceled
  > A machine built to one customer's specifications has no alternative use to Bear, and Bear has an enforceable right to payment for its performance to date, so the third criterion is met.
- Making a custom machine, paid only when it is delivered
  > The machine has no alternative use, but Bear has no enforceable right to payment for work done so far. No over-time criterion is met, so revenue is recognized when control passes at delivery.
- Making standard desks that Bear could sell to any of its customers
  > Bear could redirect the desks to another customer, so they have an alternative use. Revenue is recognized at the point in time control passes.
- Shipping finished goods from stock to a distributor
  > Goods shipped from stock are transferred at a point in time, when indicators such as title, possession, and the right to payment show that control has passed.

A performance obligation is satisfied over time if the customer simultaneously receives and consumes the benefits, if the customer controls the asset as it is created, or if the asset has no alternative use to the seller and the seller has an enforceable right to payment for performance to date. Everything here is built in Bear's plant, so only the third criterion could apply, and only the custom machine with a right to payment for work to date meets both of its conditions.

</MultipleChoice>

### Measuring Progress {/* #measuring-progress */}

For an obligation satisfied over time, revenue follows a measure of progress toward complete satisfaction. **Input methods** measure the entity's efforts, most often costs incurred to date divided by total estimated costs (cost-to-cost). **Output methods** measure value transferred to the customer, such as units delivered, milestones reached, or surveys of work performed. Choose the method that best depicts the transfer of control; cost-to-cost works when costs track progress.

$$
\text{Cumulative revenue} = \text{Transaction price} \times \frac{\text{Costs incurred to date}}{\text{Total estimated costs}}
$$

<MultipleChoice>

Grizzly Inc. builds a distribution center on Panda Industries' land for a fixed price of \$6,000,000 and measures its progress using cost-to-cost. The contract data are:

| | Year 1 | Year 2 |
|---|--:|--:|
| Cumulative costs incurred | \$1,500,000 | \$3,600,000 |
| Estimated total costs | 5,000,000 | 4,800,000 |
| Billings to date | 2,000,000 | 4,000,000 |

What amount of revenue should Grizzly recognize for Year 2?

- \$2,100,000
  > This recognizes revenue equal to the costs incurred in Year 2, a method used only when an entity cannot reasonably measure the outcome of its performance obligation. Grizzly can, and it measures progress with cost-to-cost.
- \$2,520,000
  > This keeps the original \$5,000,000 cost estimate (72% complete). Each year's percentage uses the latest estimate of total costs.
- \$2,625,000
  > This applies the revised estimate to Year 2's costs alone (\$2,100,000 ÷ \$4,800,000 × \$6,000,000). Cumulative revenue less revenue already recognized also picks up the effect of the revised estimate on Year 1's work.
- [o] \$2,700,000
  > Cumulative revenue of 75% × \$6,000,000 = \$4,500,000, less the \$1,800,000 recognized in Year 1.

Under cost-to-cost, cumulative revenue is the transaction price times costs incurred to date over the latest estimate of total costs. In Year 1 Grizzly was 30% complete (\$1,500,000 ÷ \$5,000,000) and recognized \$1,800,000. At the end of Year 2 it is 75% complete (\$3,600,000 ÷ \$4,800,000), so cumulative revenue is \$4,500,000 and Year 2 revenue is \$4,500,000 - \$1,800,000 = \$2,700,000. Billings do not affect the amount.

</MultipleChoice>

### Example: Polar Inc. Builds a Warehouse {/* #example-polar-inc-builds-a-warehouse */}

Polar Inc. agrees to build a warehouse on Bear Co.'s land for a fixed price of \$3,000,000, with total estimated costs of \$2,400,000. Because Bear Co. controls the asset as it is built (the second criterion), Polar Inc. recognizes revenue over time using cost-to-cost.

| | Year 1 | Year 2 | Year 3 |
| --- | --: | --: | --: |
| Cumulative costs incurred | \$720,000 | \$1,800,000 | \$2,400,000 |
| Percent complete (÷ \$2,400,000) | 30% | 75% | 100% |
| Cumulative revenue | \$900,000 | \$2,250,000 | \$3,000,000 |
| **Revenue for the year** | **\$900,000** | **\$1,350,000** | **\$750,000** |

Each year's revenue is cumulative revenue to date minus revenue already recognized. In Year 2, for example, \$2,250,000 - \$900,000 = \$1,350,000. In Year 1, before Polar Inc. bills Bear Co., the revenue is recorded as a contract asset, and the costs are expensed as incurred:

```journal
Year 1
Dr. Contract Asset[a] 900,000
Cr. Construction Revenue[r] 900,000
```

```journal
Year 1
Dr. Construction Costs[x] 720,000
Cr. Cash, Materials, and Payables[Cash=a, Materials=a, Payables=l] 720,000
```

If revised estimates show that a construction-type or production-type contract will lose money overall, the **entire expected loss** is recognized immediately (ASC 605-35), not spread over the remaining work. In the year the loss first appears, the gross loss recognized is the total expected loss plus any gross profit recognized on the contract in earlier years, which must be reversed.

<MultipleChoice>

Polar Inc. contracts to build an office building on Grizzly Inc.'s land for a fixed price of \$5,000,000 and recognizes revenue over time using cost-to-cost. The contract and Polar's costs are:

| | Year 1 | Year 2 |
|---|--:|--:|
| Cumulative costs incurred | \$1,600,000 | \$3,900,000 |
| Estimated total costs | 4,000,000 | 5,200,000 |
| Billings to date | 1,800,000 | 3,600,000 |

What amount of gross profit or loss should Polar recognize on the contract for Year 2?

- [o] (\$600,000)
  > The entire expected loss of \$200,000 (\$5,000,000 - \$5,200,000) plus the reversal of the \$400,000 of gross profit recognized in Year 1.
- (\$550,000)
  > This recognizes only the loss on the work done so far: cumulative revenue of 75% × \$5,000,000 = \$3,750,000, less costs of \$3,900,000, less Year 1's \$400,000. The entire expected loss is recognized as soon as it appears.
- (\$200,000)
  > This recognizes the total expected loss but leaves Year 1's \$400,000 of gross profit in place. By the end of Year 2, cumulative results must show the whole \$200,000 loss, so the Year 1 profit is reversed.
- \$575,000
  > This keeps the original estimate of total costs (\$4,000,000), giving 97.5% complete and cumulative gross profit of \$975,000. The revised estimate must be used, and it shows a loss.

In Year 1, Polar was 40% complete (\$1,600,000 ÷ \$4,000,000) and recognized gross profit of 40% × (\$5,000,000 - \$4,000,000) = \$400,000. In Year 2, the revised total cost of \$5,200,000 means the contract will lose \$200,000. The entire expected loss is recognized at once, so cumulative gross profit at the end of Year 2 must be a \$200,000 loss. Year 2 gross loss is \$200,000 + \$400,000 = \$600,000. Billings do not affect the amount.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp. builds a warehouse on Polar Inc.'s land for \$4,000,000 and recognizes revenue over time using cost-to-cost. Estimated total costs are \$3,200,000. In Year 1, Kodiak incurs \$1,280,000 of costs, bills Polar \$1,800,000 under the contract's payment schedule, and collects \$1,500,000. What amount should Kodiak report as a contract liability in its December 31, Year 1, balance sheet?

- \$0
  > This compares revenue with the cash collected, which would suggest a contract asset. The contract position compares revenue with billings, and the billings not yet collected are a receivable.
- [o] \$200,000
  > Kodiak has billed \$1,800,000 but recognized only \$1,600,000 of revenue (40% × \$4,000,000), so it owes \$200,000 of performance for amounts already billed.
- \$300,000
  > This is the billings not yet collected. Those are an accounts receivable, because Kodiak has an unconditional right to the amounts billed.
- \$520,000
  > This compares billings with costs incurred. Under ASC 606, the contract position compares billings with revenue recognized.

Kodiak is 40% complete (\$1,280,000 ÷ \$3,200,000), so it has recognized \$1,600,000 of revenue. It has billed \$1,800,000, which is \$200,000 more than it has earned, so it reports a \$200,000 contract liability. Of the billings, \$300,000 is uncollected and is reported as accounts receivable. When revenue runs ahead of billings, as in Polar's warehouse above, the difference is a contract asset instead.

</MultipleChoice>

---

## Common Contract Scenarios {/* #common-contract-scenarios */}

### Allocating a Bundle Discount {/* #allocating-a-bundle-discount */}

Bear Co. sells three products together for \$180,000. Their standalone selling prices (SSPs), the prices at which Bear Co. sells each one separately, total \$200,000, so the bundle carries a \$20,000 discount. Absent evidence otherwise, the discount is spread across all three in proportion to SSP:

| Product | SSP | Share of total SSP | Allocated price |
| --- | --: | --- | --: |
| A | \$80,000 | 40% | \$72,000 |
| B | \$60,000 | 30% | \$54,000 |
| C | \$60,000 | 30% | \$54,000 |
| **Total** | **\$200,000** | **100%** | **\$180,000** |

The discount may be allocated to only some of the obligations if observable evidence shows it belongs to them, for example because Bear Co. regularly sells those items as a discounted bundle on their own.

<MultipleChoice>

Bear Co. sells products A, B, and C to Polar Inc. for \$112,000. Bear regularly sells each product separately at its standalone selling price: A at \$40,000, B at \$60,000, and C at \$40,000. Bear also regularly sells B and C together for \$72,000, and it regularly sells A alone at its full standalone selling price. Each product is a separate performance obligation. What amount of the transaction price should Bear allocate to product B?

- \$32,000
  > This puts the whole \$28,000 discount on product B. The evidence ties the discount to B and C together, so it is shared between them in proportion to their standalone selling prices.
- \$36,000
  > This splits the \$72,000 for B and C equally. The discount is shared between them in proportion to their standalone selling prices, and B's is the larger.
- [o] \$43,200
  > The \$28,000 discount matches the discount Bear regularly gives on B and C together, so A gets \$40,000 and the \$72,000 for B and C is split by standalone selling price: \$72,000 × 60%.
- \$48,000
  > This spreads the discount over all three products: \$112,000 × (\$60,000 ÷ \$140,000). Observable evidence shows the whole discount belongs to B and C.

The standalone selling prices total \$140,000, so the contract carries a \$28,000 discount. Bear regularly sells B and C together for \$72,000, a \$28,000 discount from their \$100,000 of standalone selling prices, and sells A at full price. That is observable evidence that the whole discount belongs to B and C. A is allocated \$40,000, and the remaining \$72,000 is split between B and C by standalone selling price: B gets \$72,000 × (\$60,000 ÷ \$100,000) = \$43,200 and C gets \$28,800.

</MultipleChoice>

### Contract Modifications {/* #contract-modifications */}

Bear Co. agrees to deliver 100 units to Polar Inc. at \$50 each. After 60 units are delivered, the parties add 40 more units at \$42 each. A modification is a **separate contract** only if it adds distinct goods **and** the added price reflects their standalone selling price.

- **If the SSP of a unit is \$42**, the modification is a separate contract. Bear Co. keeps recognizing \$50 for each of the 40 original units still to be delivered and \$42 for each new unit.
- **If the SSP is \$50**, the \$42 price is a discount, so the modification is not a separate contract. Because the remaining units are distinct from those already delivered, Bear Co. treats the change as ending the old contract and starting a new one, prospectively. The remaining consideration is spread over the 80 remaining units: (40 × \$50 + 40 × \$42) / 80 = \$46 per unit.
- **If the remaining goods or services are not distinct** from those already transferred (for example, part of one construction project), the modification is treated as part of the existing contract, with a **cumulative catch-up** adjustment to revenue on the modification date.

<MultipleChoice>

In Year 1, Polar Inc. contracts to sell Bear Co. 1,000 units of a product at \$100 each, its standalone selling price. Each unit is distinct, and control passes on delivery. By December 31, Year 1, Polar has delivered 500 units. On January 2, Year 2, the parties modify the contract to add 500 more units at \$70 each. Polar's standalone selling price for the product is still \$100 a unit. Polar delivers 600 units in Year 2. What amount of revenue should Polar recognize from the contract for Year 2?

- \$42,000
  > This prices all 600 units at the new \$70. The added units carry a discount, so the remaining consideration is spread over all of the remaining units, original and added.
- \$49,000
  > This applies a cumulative catch-up, which is used when the remaining goods are not distinct from those already delivered. These units are distinct, so the modification is accounted for prospectively.
- [o] \$51,000
  > The \$85,000 of consideration not yet recognized (500 × \$100 + 500 × \$70) is spread over the 1,000 remaining units at \$85 each, and 600 × \$85 = \$51,000.
- \$57,000
  > This treats the added units as a separate contract, delivering the 500 original units first (500 × \$100 + 100 × \$70). A separate contract requires the added units to be priced at their standalone selling price.

A modification is a separate contract only if it adds distinct goods at their standalone selling price. The \$70 price is a discount, so it is not. Because the remaining units are distinct from the 500 already delivered, Polar accounts for the modification as if it ended the old contract and began a new one. The consideration not yet recognized, \$50,000 for the original units plus \$35,000 for the added ones, is spread over the 1,000 remaining units at \$85 each. Year 2 revenue is 600 × \$85 = \$51,000, and the \$50,000 recognized in Year 1 is not changed.

</MultipleChoice>

<MultipleChoice>

In Year 1, Polar Inc. contracts to build a factory for Bear Co. for \$3,000,000 and recognizes revenue over time using cost-to-cost. Estimated total costs are \$2,000,000. By December 31, Year 1, Polar has incurred \$800,000 of costs and recognized \$1,200,000 of revenue. On January 2, Year 2, the parties change the factory's design, adding \$900,000 to the price, and Polar estimates that the change adds \$500,000 to total costs. The added work is not distinct from the rest of the factory. By December 31, Year 2, Polar has incurred \$2,000,000 of costs in total. What amount of revenue should Polar recognize for Year 2?

- \$1,200,000
  > This uses the revised costs but leaves the \$900,000 price increase out of the transaction price (80% × \$3,000,000, less \$1,200,000). The modification changes both the price and the costs.
- \$1,800,000
  > This ignores the modification, so the original \$2,000,000 of estimated costs makes the project look complete. The modification is part of the existing contract, with a new price of \$3,900,000 and new costs of \$2,500,000.
- \$1,872,000
  > This applies the new price to Year 2's costs alone (\$1,200,000 ÷ \$2,500,000 × \$3,900,000). It misses the cumulative catch-up of \$48,000 for the higher price on work already done.
- [o] \$1,920,000
  > Cumulative revenue of 80% (\$2,000,000 ÷ \$2,500,000) × \$3,900,000 = \$3,120,000, less the \$1,200,000 recognized in Year 1.

Because the added work is not distinct from the rest of the factory, the modification is treated as part of the existing contract. The price becomes \$3,900,000 and estimated costs \$2,500,000. On the modification date, Polar was 32% complete (\$800,000 ÷ \$2,500,000), so cumulative revenue should be \$1,248,000, and it records a \$48,000 catch-up. By year-end it is 80% complete, so cumulative revenue is \$3,120,000, and Year 2 revenue is \$3,120,000 - \$1,200,000 = \$1,920,000.

</MultipleChoice>

### Licenses of Intellectual Property {/* #licenses-of-intellectual-property */}

A license is either a **right to access** the entity's intellectual property (IP) as it exists throughout the license period, recognized **over time**, or a **right to use** the IP as it exists when the license is granted, recognized at the **point in time** the customer can first use it. Under U.S. GAAP, the answer depends on the nature of the IP:

| Type of IP | Examples | Revenue pattern |
| --- | --- | --- |
| **Functional IP**: has standalone functionality | Software, a drug formula, a completed film or song | Right to use: **point in time** |
| **Symbolic IP**: has no standalone functionality; its value comes from the licensor's ongoing activities | Brand names, logos, team or franchise rights | Right to access: **over time** |

Functional IP is recognized over time only in a narrow case: the licensor's ongoing activities are expected to substantively change the IP's functionality, and the customer must use the updated version. Updates that the licensor has promised to deliver are usually a separate performance obligation instead.

Suppose Bear Co. licenses its well-known bear logo to Polar Inc. for three years and receives \$300,000 up front. The logo is symbolic IP, so Bear Co. defers the payment and recognizes \$300,000 / 3 = \$100,000 per year:

```journal
At signing
Dr. Cash[a] 300,000
Cr. Contract Liability[l] 300,000
```

```journal
End of each year
Dr. Contract Liability[l] 100,000
Cr. License Revenue[r] 100,000
```

If Bear Co. instead licensed a finished software product for three years, with no further obligations, it would recognize the full \$300,000 when Polar Inc. could first use the software. Either way, revenue for a **renewal** of a license cannot be recognized before the renewal period begins.

Two more license rules come up often. First, a license fee paid as a **sales-based or usage-based royalty** is an exception to the variable consideration rules. The licensor does not estimate future royalties at contract inception; it recognizes royalty revenue when the later of two events occurs: the customer's sale or usage, or the satisfaction of the performance obligation the royalty relates to. Suppose Bear Co.'s logo license instead pays 5% of Polar Inc.'s sales of products bearing the logo, and Polar Inc. sells \$2,000,000 of them in Year 1. Bear Co. recognizes \$100,000 (\$2,000,000 × 5%) of royalty revenue in Year 1, as the sales occur, and nothing for royalties on sales Polar Inc. has not yet made, however predictable they are.

Second, the license must be **distinct** before these rules apply on their own. A license that is not distinct from other promises, such as a license the customer can use only together with the seller's online service, is combined with those promises, and the combined performance obligation follows the over-time or point-in-time criteria.

<MultipleChoice>

On January 1, Year 1, Bear Co. licenses its well-known brand name to Polar Inc. for four years. Polar pays a fixed fee of \$400,000 at signing plus a royalty of 3% of its sales of products bearing the brand. The license is Bear's only promise in the contract. Bear expects Polar's sales of these products to total \$12,000,000 over the four years, and Polar's sales in Year 1 are \$2,500,000. What amount of revenue should Bear recognize from the license for Year 1?

- \$100,000
  > This recognizes the fixed fee over the license term but leaves out the royalty. A sales-based royalty is recognized as the licensee's sales occur: 3% × \$2,500,000 = \$75,000 for Year 1.
- [o] \$175,000
  > A brand name is symbolic IP, so the \$400,000 fee is recognized over the four years (\$100,000 a year), and the royalty is recognized as Polar's sales occur (\$75,000).
- \$190,000
  > This estimates the royalties for the whole term (\$360,000) as variable consideration and spreads them evenly with the fee. Sales-based royalties on a license are not estimated in advance.
- \$475,000
  > This recognizes the whole fixed fee at signing, as for functional IP such as software. A brand has no standalone functionality, so the license is a right to access, recognized over time.

A license of symbolic IP, such as a brand name, gives the customer a right to access the IP as it exists throughout the license period, so the fixed fee is recognized over time: \$400,000 ÷ 4 = \$100,000 for Year 1. The royalty falls under the exception for sales-based and usage-based royalties, so Bear does not estimate it at inception. It recognizes royalty revenue at the later of the customer's sale and the satisfaction of the performance obligation the royalty relates to, which here means as Polar sells: \$2,500,000 × 3% = \$75,000. Year 1 revenue is \$175,000, and Bear reports the \$300,000 of the fee not yet earned as a contract liability.

</MultipleChoice>

<MultipleChoice>

On January 1, Year 1, Grizzly Inc. licenses its accounting software to Kodiak Corp. for three years for \$360,000, paid at signing. The contract also promises Kodiak the updates Grizzly releases during the three years. The license and the updates are distinct performance obligations, with standalone selling prices of \$270,000 and \$90,000. Kodiak can use the software from January 1, Year 1, and Grizzly provides the updates evenly over the term. What amount of revenue should Grizzly recognize from the contract for Year 1?

- \$120,000
  > This spreads the whole fee over three years, as for symbolic IP. Software has standalone functionality, so the license is recognized when Kodiak can first use it.
- \$270,000
  > This recognizes the license but nothing for the updates. The updates are a separate performance obligation, provided evenly over the term, so one-third of their \$90,000 is Year 1 revenue.
- [o] \$300,000
  > The license at the point Kodiak can first use the software (\$270,000), plus one year of the updates (\$90,000 ÷ 3 = \$30,000).
- \$360,000
  > This recognizes everything at signing. The updates are a separate performance obligation, so their \$90,000 is recognized as Grizzly provides them over the three years.

Software is functional IP, so a license to it is a right to use the software as it exists when the license is granted, recognized at the point in time the customer can first use it. Promised updates are usually a separate performance obligation. The \$360,000 equals the two standalone selling prices, so the license gets \$270,000, recognized on January 1, Year 1, and the updates get \$90,000, recognized evenly at \$30,000 a year. Year 1 revenue is \$300,000.

</MultipleChoice>

### Principal or Agent {/* #principal-or-agent */}

When another party is involved in providing goods to the customer, the seller must decide whether it is the **principal** (it controls the goods before they pass to the customer) or an **agent** (it arranges for another party to provide them). A principal reports revenue **gross**, at the full price the customer pays. An agent reports revenue **net**, at its fee or commission. Three indicators help decide control: primary responsibility for fulfilling the promise, inventory risk before and after transfer, and discretion in setting the price.

Polar Inc. runs an online store. In one product line, Polar Inc. buys goods from suppliers, stores them in its own warehouse, sets the retail price, handles customer complaints, and absorbs returned goods. It is the principal: on a \$100 sale of an item that cost \$80, it reports \$100 of revenue and \$80 of cost of sales. In another line, suppliers set the price, ship directly to customers, and handle returns, and Polar Inc. keeps a 20% fee. There, it is an agent and reports \$20 of revenue on a \$100 sale.

Brief physical possession, such as goods passing through a warehouse for a day, does not by itself establish control. Look for who bears the responsibility, the risk, and the pricing decision.

<MultipleChoice>

Polar Inc. runs an online store with two product lines. In Year 1:

| Product line | Terms | Year 1 results |
|---|---|---|
| Outdoor gear | Polar buys the goods, holds them in its warehouse, sets the prices, and accepts returns | Sales to customers \$2,000,000; cost of the goods \$1,500,000 |
| Home goods | Suppliers set the prices, ship directly to customers, and handle returns; Polar keeps a 15% fee | Customers paid \$3,000,000 |

What amount of revenue should Polar report for Year 1?

- \$950,000
  > This reports both lines net. Polar controls the outdoor gear before it passes to customers, so it is the principal for that line and reports the full \$2,000,000.
- [o] \$2,450,000
  > Polar is the principal for the outdoor gear (\$2,000,000 gross) and an agent for the home goods (15% × \$3,000,000 = \$450,000).
- \$3,500,000
  > This reverses the two lines, reporting the outdoor gear net (\$500,000) and the home goods gross. Polar controls the outdoor gear but only arranges the home goods sales.
- \$5,000,000
  > This reports both lines gross. For the home goods, the suppliers have the inventory risk, set the price, and fulfill the order, so Polar is an agent and reports only its fee.

A principal controls the goods before they pass to the customer and reports revenue gross; an agent arranges for another party to provide them and reports its fee. For the outdoor gear, Polar has the inventory risk, sets the price, and is responsible for the goods, so it reports \$2,000,000 of revenue and \$1,500,000 of cost of sales. For the home goods, the suppliers do all three, so Polar reports its \$450,000 fee. Revenue is \$2,000,000 + \$450,000 = \$2,450,000.

</MultipleChoice>

---

## Using Data Analytics to Detect Revenue Errors {/* #using-data-analytics-to-detect-revenue-errors */}

The second BAR task asks you to read **outputs from data analytic techniques** (reports, dashboards, and visualizations) and use them to find and resolve revenue errors. Each technique compares recorded revenue with something it should move with.

| Technique | What it reveals | Example |
| --- | --- | --- |
| **Trend analysis** | Unusual period-to-period changes | Q4 revenue jumps 40% with no increase in contracts signed |
| **Ratio analysis** | Accounts that stop moving together | Days sales outstanding rises while revenue grows, suggesting channel stuffing |
| **Cutoff testing** | Revenue recorded in the wrong period | Sales recorded on December 31 for goods shipped January 3 |
| **Contract-to-revenue reconciliation** | Revenue that does not match contract terms | Revenue recognized ratably on a contract that transfers control at delivery |
| **Outlier detection** | Transactions far outside normal ranges | One invoice is 60% of the quarter's revenue |

Two ratios come up often. **Days sales outstanding (DSO)** shows how long receivables take to collect, and a sudden rise suggests revenue that customers have not accepted or are not obligated to pay yet. The **contract liability balance** (deferred revenue) should usually move with new billings; a sharp drop can mean revenue was released before the work was done. For a business that bills in advance, the link is simple arithmetic: the ending contract liability equals the beginning balance plus billings minus the revenue recognized from it. Revenue that outruns billings must therefore show up as a falling contract liability.

$$
\text{DSO} = \frac{\text{Accounts receivable}}{\text{Revenue for the period}} \times \text{Days in the period}
$$

For a year, multiply by 365; for a quarter, use the quarter's revenue and about 91 days.

<MultipleChoice>

Grizzly Inc.'s Year 2 revenue dashboard shows revenue of \$7,665,000, accounts receivable of \$1,365,000 at December 31, and days sales outstanding (DSO) of 65 days, up from 48 days in Year 1. Investigating the rise, Grizzly's controller finds a \$365,000 sale that was billed and recorded as revenue on December 30, Year 2, but shipped on January 4, Year 3. Under the contract, control passes to the customer on shipment, and the customer does not have to pay until the goods are delivered. Based on a 365-day year, what is Grizzly's Year 2 DSO after the error is corrected?

- 47.6 days
  > This removes the sale from receivables but not from revenue: \$1,000,000 ÷ \$7,665,000 × 365. The correction reduces both.
- [o] 50.0 days
  > Corrected receivables of \$1,000,000 divided by corrected revenue of \$7,300,000, times 365.
- 65.0 days
  > This is the DSO before the correction. Removing the cutoff error changes both receivables and revenue.
- 68.3 days
  > This removes the sale from revenue but not from receivables: \$1,365,000 ÷ \$7,300,000 × 365. The billing is reversed too, because the customer has no obligation to pay until delivery.

Control passed on January 4, Year 3, so the sale belongs in Year 3, and the correction removes \$365,000 from both revenue and receivables. Corrected DSO is \$1,000,000 ÷ \$7,300,000 × 365 = 50.0 days. The cutoff error explains 15 of the 17 days added since Year 1, because a sale billed at year-end sits entirely in receivables.

</MultipleChoice>

### Example: Reading Bear Co.'s Revenue Dashboard {/* #example-reading-bear-cos-revenue-dashboard */}

Bear Co.'s quarterly dashboard shows the following (dollar amounts in thousands):

| Metric | Q1 | Q2 | Q3 | Q4 |
| --- | --: | --: | --: | --: |
| Revenue | \$1,200 | \$1,250 | \$1,180 | \$1,890 |
| New contracts signed | 45 | 48 | 42 | 47 |
| DSO (days) | 38 | 40 | 39 | 62 |
| Contract liability balance | \$320 | \$310 | \$330 | \$180 |

Three things stand out. First, Q4 revenue is 60% higher than Q3, yet new contracts are about flat, so the extra revenue did not come from new business. Second, DSO jumped from about 39 days to 62, which means much of the Q4 revenue has not been collected; that pattern fits bill-and-hold sales, shipments to distributors ahead of demand (channel stuffing), or side agreements that extend payment terms. Third, the contract liability fell by \$150,000 without a matching increase in completed work, which suggests deferred revenue was recognized before the related performance obligations were satisfied.

The approach is the same for any data question: identify the anomaly, form a hypothesis about which revenue error would explain it, then trace it to source documents and correct it using the five-step model.

```mermaid
graph TD
    A["Run analytical<br/>procedures"] --> B["Identify anomalies<br/>such as outliers, trends, ratios"]
    B --> C["Trace to source documents<br/>such as contracts, shipping logs"]
    C --> D{"Does the documentation<br/>support recorded revenue?"}
    D -->|Yes| E["No adjustment<br/>needed"]
    D -->|No| F["Investigate and<br/>propose an adjustment"]
    F --> G["Recalculate revenue<br/>using the five-step model"]
    style E fill:#b4efbf,stroke:#333
    style F fill:#ffd2cc,stroke:#333
```

<MultipleChoice>

Bear Co. sells one-year software subscriptions. It bills each subscription in full at the start of the term and recognizes the revenue evenly over the term. Its revenue dashboard shows the following (dollar amounts in thousands):

| Metric | Q3 | Q4 |
| --- | --: | --: |
| Billings | \$2,400 | \$2,450 |
| Revenue | \$2,300 | \$3,000 |
| Accounts receivable, end of quarter | \$1,200 | \$1,210 |
| Contract liability, end of quarter | \$4,800 | \$4,250 |
| New subscriptions signed | 410 | 415 |

Which of the following most likely explains the change in Q4?

- Billing customers earlier in each subscription term
  > Billing earlier would raise billings and the contract liability. Billings were about flat, and the contract liability fell.
- Granting customers longer payment terms
  > Longer terms would leave more of each quarter's billings uncollected, raising accounts receivable. Receivables barely moved.
- Recording next quarter's billings in this quarter
  > A billing cutoff error would raise billings, receivables, and the contract liability together. None of them rose.
- [o] Recognizing deferred revenue before it is earned
  > Revenue rose by \$700,000 while billings and new subscriptions were about flat, and the contract liability fell by \$550,000, so revenue was drawn out of deferred revenue faster than the service was provided.

For subscriptions billed in advance, billings flow into the contract liability, and revenue flows out of it evenly over each term. Revenue recognized ratably changes slowly, so with flat billings and flat new subscriptions, a 30% jump in one quarter does not fit. The contract liability confirms it: \$4,800,000 + \$2,450,000 - \$3,000,000 = \$4,250,000, a drop of \$550,000. The likely error is recognizing subscription revenue for service not yet provided, such as recording some annual subscriptions in full at the start of the term. The next step is to trace a sample of Q4 revenue entries to the subscription contracts, recompute the ratable amounts, and move any excess back to the contract liability.

</MultipleChoice>

---

## Putting It Together: A Multi-Element Contract {/* #putting-it-together-a-multi-element-contract */}

Bear Co. signs a contract with Polar Inc. for a fixed price of \$620,000 that includes:

- **Custom equipment** built to Polar Inc.'s specifications and delivered in 6 months. Bear Co. has an enforceable right to payment for work completed to date.
- **Installation**, a routine two-week job after delivery that other vendors could also perform.
- **Two years of maintenance**, with quarterly on-site inspections.
- A **performance bonus** of \$40,000 if the equipment reaches a specified output level within 90 days of installation.

**Step 1: Contract.** Both parties have signed, rights and payment terms are clear, the contract has commercial substance, and collection is probable.

**Step 2: Performance obligations.** All three deliverables are distinct. The equipment works without Bear Co.'s installation, the installation is routine and does not modify the equipment, and the maintenance is a standard service. The contract has **three** performance obligations.

**Step 3: Transaction price.** The bonus has two possible outcomes, so the most likely amount (\$40,000) is used. Bear Co. has met the output level on 9 of its last 10 similar contracts, so it is probable that a significant reversal will not occur, and the bonus is included. The transaction price is \$620,000 + \$40,000 = \$660,000.

**Step 4: Allocation.** The bonus depends only on how the equipment performs, so it is allocated entirely to the equipment. That treatment is allowed when a variable payment relates specifically to one performance obligation and the result is consistent with the allocation objective. The fixed \$620,000 is allocated by relative SSP:

| Obligation | SSP | Share | Fixed price allocated | Bonus | Total allocated |
| --- | --: | --- | --: | --: | --: |
| Equipment | \$450,000 | 60% | \$372,000 | \$40,000 | \$412,000 |
| Installation | \$75,000 | 10% | \$62,000 | | \$62,000 |
| Maintenance | \$225,000 | 30% | \$186,000 | | \$186,000 |
| **Total** | **\$750,000** | **100%** | **\$620,000** | **\$40,000** | **\$660,000** |

**Step 5: Recognition.** The equipment has no alternative use to Bear Co. and Bear Co. has a right to payment to date, so it is recognized over time (cost-to-cost). Installation and maintenance are also recognized over time, because Polar Inc. receives and consumes the benefits as Bear Co. performs.

When the equipment is 50% complete, Bear Co. has earned \$412,000 × 50% = \$206,000 on it:

```journal
Equipment, 50% complete
Dr. Contract Asset[a] 206,000
Cr. Revenue[r] 206,000
```

Installation revenue of \$62,000 is recognized over the two weeks of work. Maintenance revenue is recognized evenly over eight quarters, \$186,000 / 8 = \$23,250 per quarter. Assuming Bear Co. bills the maintenance quarterly as it performs, each quarter's entry is:

```journal
Each quarter of maintenance
Dr. Accounts Receivable[a] 23,250
Cr. Service Revenue[r] 23,250
```

<MultipleChoice>

Kodiak Corp. signs a contract with Grizzly Inc. for a fixed price of \$900,000 that covers custom equipment, routine installation that other vendors could perform, and one year of maintenance. The three are distinct performance obligations with standalone selling prices of \$800,000, \$50,000, and \$150,000. The equipment has no alternative use to Kodiak, which has an enforceable right to payment for work completed to date, so Kodiak recognizes it over time using cost-to-cost. The contract also offers a \$60,000 bonus if the equipment reaches a target output level, but Kodiak has never built equipment of this type and has no basis for predicting whether it will. At December 31, Year 1, the equipment is 40% complete, and installation and maintenance have not begun. What amount of revenue should Kodiak recognize for Year 1?

- [o] \$288,000
  > The equipment's share of the \$900,000 price is 80% (\$800,000 of \$1,000,000), or \$720,000, and 40% of that is \$288,000.
- \$312,000
  > This adds the \$60,000 bonus to the equipment's allocation. With no experience on which to predict the outcome, Kodiak cannot conclude that a significant reversal is improbable, so the constraint excludes the bonus.
- \$320,000
  > This applies the 40% to the equipment's \$800,000 standalone selling price. The \$100,000 discount is allocated across all three obligations, leaving \$720,000 for the equipment.
- \$360,000
  > This applies the equipment's progress to the whole \$900,000 price. Installation and maintenance are separate obligations, and none of their work has been done.

Step 3 sets the transaction price at \$900,000, because the bonus is constrained: Kodiak has no experience on which to base a conclusion that a significant reversal will not occur. Step 4 allocates the price by relative standalone selling price, giving the equipment \$900,000 × 80% = \$720,000. Step 5 recognizes the equipment over time: \$720,000 × 40% = \$288,000. Installation and maintenance have not started, so they add nothing for Year 1.

</MultipleChoice>

---

## Summary {/* #summary */}

| Skill | What to do |
| --- | --- |
| Counting performance obligations | Apply both distinct tests; combine items that are integrated, customized, or highly interdependent |
| Variable consideration | Use expected value for many outcomes and most likely amount for two; then apply the constraint |
| Shares and options with customers | Granted to a customer: Topic 718 performance condition (ASU 2025-04). Received from a customer: Topic 606 noncash consideration (ASU 2025-07) |
| Timing | Over time if any of the three criteria is met; otherwise at the point control transfers |
| Modifications | Separate contract only if distinct goods are added at SSP; otherwise prospective or cumulative catch-up |
| Licenses | Functional IP at a point in time; symbolic IP over time; sales-based or usage-based royalties only as the sales or usage occur |
| Principal or agent | Control before transfer decides gross or net |
| Data analytics | Identify the anomaly, explain it with a revenue error, trace it to documents, correct it |

BAR revenue questions reward interpretation more than memorization. Read the contract, map each term to a step in the model, and be ready to explain why revenue belongs in a particular amount and period. When a dashboard and the contracts disagree, find the gap and say how to fix it.
