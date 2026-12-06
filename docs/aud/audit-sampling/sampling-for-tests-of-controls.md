---
uid: aud-sampling-for-tests-of-controls
---

# Sampling for Tests of Controls

When the auditor plans to rely on a control to reduce substantive testing, the auditor needs evidence that the control actually worked throughout the period. Attribute sampling provides that evidence by estimating how often the control failed. This chapter walks through the process in the order the auditor performs it: defining what a deviation is and what population to sample, deciding how many items to test, evaluating the results, and responding when the control does not hold up. It ends with discovery sampling, a variation used when even one deviation matters.

---

## How Attribute Sampling Works {/* #how-attribute-sampling-works */}

Each item in an attribute sample is evaluated on a **yes/no basis**: either the control was performed as prescribed, or it was not. The auditor cares about the **rate** of deviations, not the dollar amount of any misstatement that resulted. That is why attribute sampling is the method for tests of controls, while variables sampling is the method for tests of details.

The process follows a predictable sequence:

1. **Define the objective and the deviation.** State which control is being tested and exactly what counts as a failure (for example, "an invoice over \$1,000 paid without two approvals").
2. **Define the population and sampling unit.**
3. **Determine the sample size** from the confidence level, the tolerable deviation rate, and the expected deviation rate.
4. **Select the sample** using a random-based method, so the sample can be expected to represent the population.
5. **Perform the test** on each item.
6. **Evaluate the results** by comparing the upper deviation rate to the tolerable deviation rate and considering the nature of any deviations.
7. **Conclude** whether the control can be relied on as planned.

Sampling is not the right tool for every control. An automated control (such as a system edit that rejects a sale over the customer's credit limit) performs the same way every time, so the auditor usually tests one or a few instances and relies on effective IT general controls for the rest. A control that leaves no documentary trail, such as segregation of duties, is tested by observation and inquiry rather than by sampling documents.

<MultipleChoice>

The auditor of Grizzly Industries plans to rely on four controls over sales. The auditor has tested Grizzly's IT general controls and found them effective. For which control would the auditor most likely test one or a few instances rather than an attribute sample?

- A supervisor's approval of each credit memo over \$500
  > A manual approval depends on the person performing it each time, so the auditor needs a sample to estimate how often it was skipped.
- A clerk's match of each invoice to its shipping document
  > A manual comparison can be performed carefully on one day and skipped on another, so it calls for an attribute sample.
- The controller's monthly review of sales by region
  > A manual review performed each month is tested with a sample of months, because its performance can vary from one month to the next.
- [o] A system edit rejecting sales over a credit limit
  > An automated control performs the same way every time, so with effective IT general controls the auditor usually tests one or a few instances rather than a sample.

Attribute sampling suits manual controls that leave evidence of performance and may be performed inconsistently. An automated control, such as a system edit that rejects a sale over the customer's credit limit, performs the same way each time it runs. When the IT general controls that protect it, such as controls over program changes, are effective, the auditor usually tests one or a few instances and relies on those IT general controls for the rest of the period.

</MultipleChoice>

---

## Defining the Population and Sampling Unit {/* #defining-the-population-and-sampling-unit */}

The population must include **every item that was subject to the control** during the period the auditor intends to rely on it. If the auditor tests Polar Inc.'s purchase order approval control using only January through September purchase orders, the results say nothing about October through December. The auditor must either extend testing to the remaining months or perform other procedures to cover them.

The **sampling unit** is the individual item the auditor selects and examines. It should match the way the control operates.

| Control being tested | Population | Sampling unit |
|---|---|---|
| Approval of purchase orders at Bear Co. | All purchase orders issued during the year | Individual purchase order |
| Three-way match before payment at Kodiak Partners | All cash disbursements during the year | Individual disbursement (check or EFT) |
| Daily review of cash receipts reconciliation at Grizzly Industries | All business days during the year | One day's reconciliation |

A few practical rules follow from the definition of a deviation. If a selected document has been properly voided, the auditor replaces it with another item, because a voided purchase order was never subject to the control. If a selected document cannot be found, the auditor treats it as a **deviation**, because there is no evidence the control was performed.

<MultipleChoice>

The auditor of Kodiak Partners tests the approval of disbursement vouchers using a random sample of 60 voucher numbers. Two of the selected vouchers were properly voided before they were used, and one selected voucher cannot be located. How should the auditor treat the two voided vouchers and the missing voucher, respectively?

- Replace them with other vouchers; replace it with another voucher
  > Replacing the voided vouchers is right, but a voucher that cannot be found is not simply swapped out. Without the document, there is no evidence the control was performed.
- [o] Replace them with other vouchers; count it as a deviation
  > A properly voided voucher was never subject to the approval control, so it is replaced. A missing voucher offers no evidence of approval, so it counts as a deviation.
- Count them as deviations; replace it with another voucher
  > This reverses the two rules. Properly voided vouchers did not fail the control, while a missing one is treated as a failure.
- Count them as deviations; count it as a deviation
  > A properly voided voucher was never processed or paid, so its lack of approval is not a control failure. Counting it overstates the deviation rate.

The sample must come from items subject to the control. A properly voided document never was, so the auditor replaces it with another randomly selected item. A selected document that cannot be found is different: the auditor has no evidence that the control was performed, so it is treated as a deviation. Here the auditor replaces the two voided vouchers and counts one deviation.

</MultipleChoice>

<MultipleChoice>

The auditor of Polar Inc. plans to rely on the approval of purchase orders for all of Year 2. During interim fieldwork in October, the auditor tests a random sample of 60 purchase orders drawn from those issued January through September and finds no deviations. What must the auditor do to support reliance on the control for the full year?

- [o] Obtain evidence about the control for October to December
  > The sample says nothing about the last three months. The auditor extends testing to those months or performs other procedures to cover them.
- Rely on the control for the full year without further testing
  > Nine months of results do not cover the period of reliance. The population must include every item subject to the control while the auditor relies on it.
- Project the January to September results to the whole year
  > A sample represents only the population it was drawn from. October to December purchase orders had no chance of selection, so the results cannot be projected to them.
- Treat the October to December purchase orders as deviations
  > A selected document that cannot be found is treated as a deviation, but these orders are not missing. They simply were not part of the population tested.

The population for a test of controls must include every item subject to the control during the period the auditor intends to rely on it. A sample drawn from January through September supports a conclusion about those nine months only. To rely on the control for the full year, the auditor either extends testing to October through December or performs other procedures that cover those months.

</MultipleChoice>

---

## Determining the Sample Size {/* #determining-the-sample-size */}

### Tolerable Deviation Rate {/* #tolerable-deviation-rate */}

The **tolerable deviation rate** is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The auditor sets it before selecting the sample, based on how much reliance the auditor plans to place on the control. The more the auditor wants to rely on a control (and the more substantive testing that reliance will replace), the lower the tolerable rate and the larger the sample. If the auditor plans no reliance at all, the control is not tested.

<MultipleChoice>

The auditor of Bear Co. plans to test two controls. It plans to rely heavily on the three-way match performed before payment (Control 1), so that it can greatly reduce its substantive tests of accounts payable. It plans to rely only moderately on the review of monthly sales reports (Control 2). Compared with Control 2, what tolerable deviation rate and sample size should the auditor plan for Control 1, respectively?

- Higher; larger
  > Heavier reliance calls for a lower tolerable rate, not a higher one. A higher tolerable rate would also mean a smaller sample, not a larger one.
- Higher; smaller
  > This reverses the link between reliance and the tolerable rate. The more the auditor relies on a control, the less deviation it can tolerate.
- [o] Lower; larger
  > Heavier reliance means a lower tolerable deviation rate, and a lower tolerable rate requires a larger sample.
- Lower; smaller
  > The tolerable rate is right, but a lower tolerable rate requires a larger sample, because the auditor must show that the true rate is below a tighter limit.

The tolerable deviation rate is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The more the auditor relies on a control, and the more substantive testing that reliance replaces, the lower the tolerable rate, and the tolerable rate moves opposite to sample size. Control 1 therefore gets a lower tolerable rate and a larger sample than Control 2. A control the auditor does not plan to rely on at all is not tested.

</MultipleChoice>

### Factors That Drive Sample Size {/* #factors-that-drive-sample-size */}

| Factor | Effect on sample size |
|---|---|
| **Confidence level** (1 minus the risk of assessing control risk too low) | Higher confidence, larger sample |
| **Tolerable deviation rate** | Lower tolerable rate, larger sample |
| **Expected population deviation rate** | Higher expected rate, larger sample |
| **Population size** | Little effect, except for very small populations |

Confidence level and the expected deviation rate move in the **same direction** as sample size. The tolerable deviation rate moves in the **opposite direction**. If the auditor expects the deviation rate to be at or above the tolerable rate, the test cannot support reliance, so the auditor assesses control risk at the maximum and does not perform it.

To see the size of the effect, consider a sample planned at 95% confidence with no deviations expected. A tolerable rate of 5% requires 59 items. Doubling the tolerable rate to 10% cuts the sample to 29 items. The expected rate pushes the other way: keeping the 5% tolerable rate, an expected rate of 1% raises the sample to 93 items, and an expected rate of 2% raises it to 181. These sizes come from published sampling tables, so you do not need to memorize them; what you need to know is which way each factor moves the sample size.

<MultipleChoice>

The auditor of Bear Co. is planning an attribute sample to test the approval of credit memos. Holding all other factors constant, which of the following changes would reduce the required sample size?

- Raising the confidence level from 90% to 95%
  > Higher confidence means a lower acceptable risk of assessing control risk too low, which requires a larger sample, not a smaller one.
- Raising the expected deviation rate from 1% to 2%
  > The more deviations the auditor expects, the larger the sample needed to conclude that the true rate does not exceed the tolerable rate.
- Increasing the population from 5,000 to 50,000 credit memos
  > Population size has little effect on sample size for large populations. If anything, a larger population increases the sample slightly.
- [o] Raising the tolerable deviation rate from 5% to 8%
  > The tolerable rate moves opposite to sample size. Accepting a higher rate of deviation, for example because the auditor plans less reliance on the control, allows a smaller sample.

In attribute sampling, the confidence level and the expected deviation rate move in the same direction as sample size, and the tolerable deviation rate moves in the opposite direction. Population size matters little except for very small populations. Of the four changes, only a higher tolerable deviation rate reduces the sample.

</MultipleChoice>

---

## Evaluating the Results {/* #evaluating-the-results */}

### Step 1: Compute the Sample Deviation Rate {/* #step-1-compute-the-sample-deviation-rate */}

$$
\text{Sample Deviation Rate} = \frac{\text{Number of Deviations Found}}{\text{Sample Size}}
$$

If the auditor examines 50 of Bear Co.'s purchase orders and 2 lack the required approval, the sample deviation rate is 2 ÷ 50 = 4%.

### Step 2: Determine the Upper Deviation Rate {/* #step-2-determine-the-upper-deviation-rate */}

The sample rate is the auditor's best estimate of the population rate, but the true rate could be higher. Using statistical tables or software, the auditor finds the **upper deviation rate** (also called the upper limit or achieved upper precision limit): the highest rate the population could have at the chosen confidence level. The difference between the two is the **allowance for sampling risk**:

$$
\text{Upper Deviation Rate} = \text{Sample Deviation Rate} + \text{Allowance for Sampling Risk}
$$

The upper deviation rate is always higher than the sample rate. Even a sample with zero deviations has an upper limit above zero.

### Step 3: Compare to the Tolerable Deviation Rate {/* #step-3-compare-to-the-tolerable-deviation-rate */}

| Comparison | Conclusion | Action |
|---|---|---|
| Upper deviation rate ≤ tolerable rate | The control is operating effectively | Rely on the control as planned |
| Upper deviation rate > tolerable rate | The control is **not** operating effectively enough to rely on | Assess control risk higher and expand substantive procedures |

### Worked Example: Honey Entertainment {/* #worked-example-honey-entertainment */}

Honey Entertainment requires two approvals on every vendor invoice over \$1,000. The auditor sets a tolerable deviation rate of 6%, works at 95% confidence, and tests 100 invoices.

| Deviations found | Sample rate | Upper deviation rate (95% confidence) | Compared to 6% tolerable | Conclusion |
|---|---|---|---|---|
| 1 | 1% | 4.7% | Below | Rely on the control |
| 2 | 2% | 6.2% | Above | Do not rely on the control |

The allowance for sampling risk is the gap between the two rates: 3.7 percentage points in the first row (4.7% - 1%) and 4.2 points in the second (6.2% - 2%). The second row is the classic exam trap. A 2% sample rate looks comfortably below the 6% tolerable rate, but once the allowance for sampling risk is added, the auditor cannot be 95% confident that the true rate is 6% or less. The decision always turns on the **upper** deviation rate, never the sample rate alone.

<MultipleChoice>

The auditor of Bear Co. tests the required approval of credit memos using attribute sampling at 95% confidence, with a tolerable deviation rate of 7% and an expected deviation rate of 1%. The auditor examines 80 credit memos and finds 2 without the required approval. For these results, the statistical table gives an upper deviation rate of 7.7%. What should the auditor conclude?

- [o] The control cannot be relied on as planned, because 7.7% exceeds the 7% tolerable rate
  > The decision turns on the upper deviation rate. At 7.7%, the auditor cannot be 95% confident that the true rate is 7% or less, so control risk is assessed higher and substantive work expands.
- The control can be relied on, because the 2.5% sample deviation rate is below the 7% tolerable rate
  > Comparing the sample rate (2 ÷ 80 = 2.5%) with the tolerable rate ignores sampling risk. The true rate could be higher than the sample shows.
- The control can be relied on, because the 5.2% allowance for sampling risk is below the 7% rate
  > The allowance (7.7% - 2.5% = 5.2%) is not compared with the tolerable rate on its own. It is added to the sample rate, and that total is what is compared.
- The auditor should test 40 more credit memos and evaluate only those additional items
  > The auditor may extend the sample, but the original 80 items and their 2 deviations must be evaluated together with the new ones, not set aside.

The sample deviation rate is 2 ÷ 80 = 2.5%. Adding the allowance for sampling risk gives the upper deviation rate of 7.7%, which exceeds the 7% tolerable rate, so the auditor cannot rely on the control as planned. The auditor assesses control risk higher, expands substantive procedures, looks for other controls that address the same risk, and evaluates the deviations as a control deficiency. The 1% expected deviation rate affected the planned sample size, not the evaluation.

</MultipleChoice>

### Step 4: Consider the Nature of the Deviations {/* #step-4-consider-the-nature-of-the-deviations */}

Numbers are not the whole story. Even when the upper deviation rate is acceptable, the auditor asks whether the deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A single deviation that points to fraud calls for investigation far beyond what the deviation rate would suggest.

<MultipleChoice>

The auditor of Panda Industries tests the approval of vendor payments with a sample of 100 payments, at 95% confidence and a 6% tolerable deviation rate. It finds one deviation: the purchasing manager signed the approver's name on a payment to a vendor whose address is the manager's home. The upper deviation rate for the sample is 4.7%. What should the auditor do?

- Rely on the control, since 4.7% is below the 6% tolerable rate
  > The rates alone would support reliance, but the auditor also considers the nature of each deviation. A forged approval on a payment to the manager's own address suggests fraud.
- [o] Investigate the deviation as possible fraud
  > A deviation that points to fraud calls for investigation far beyond what the deviation rate suggests, including its effect on the auditor's risk assessment and other procedures.
- Replace the payment with another one and retest the control
  > Replacement is for items that were never subject to the control, such as properly voided documents. This payment was made without a valid approval.
- Ignore the deviation, since one in 100 is an isolated error
  > A single deviation matters when it suggests intentional override or fraud. Its nature, not its frequency, drives the response.

Numbers are not the whole story. Even when the upper deviation rate is below the tolerable rate, the auditor considers whether deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A forged approval on a payment to an address linked to the manager is an indicator of fraud, so the auditor investigates it and considers its effect on the assessed risks and the rest of the audit, whatever the deviation rate says.

</MultipleChoice>

---

## When the Control Fails {/* #when-the-control-fails */}

If the upper deviation rate exceeds the tolerable rate, the auditor cannot rely on the control as planned. The auditor then:

1. **Reassesses control risk** for the related assertions at a higher level.
2. **Expands substantive procedures** to make up for the lost reliance.
3. **Looks for other controls** that address the same risk and could be tested instead.
4. **Evaluates the deviation as a control deficiency**, which may need to be communicated to management and those charged with governance (see [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md)).

For example, the auditor of Panda Industries sets a 5% tolerable rate for the monthly review of bank reconciliations, but the upper deviation rate from the sample is 8.3%. The auditor stops relying on the review and expands substantive testing of cash, for example by obtaining a cutoff bank statement directly from the bank and testing the year-end reconciling items in detail.

:::warning[Common Pitfall]

An auditor whose initial sample fails may test more items, but the original and additional items must be evaluated together as one sample. The auditor cannot discard the original deviations or keep adding items until the results look acceptable.

:::

<MultipleChoice>

The auditor of Grizzly Industries tested the review of vendor invoices before payment and found an upper deviation rate of 9.1%, well above the 5% tolerable rate. The auditor has decided to assess control risk higher for the related assertions and to expand its substantive procedures for accounts payable. What else should the auditor do with the deviations found?

- Propose an adjusting entry for the dollar amount of each one
  > A deviation means the control was not performed, not necessarily that an amount is wrong. Dollar misstatements are found and measured by substantive procedures.
- Replace each one with another randomly selected invoice
  > Replacement is only for items that were never subject to the control, such as voided documents. Deviations cannot be discarded.
- Disregard them, because the added substantive work covers them
  > Expanded substantive work responds to the higher risk but does not make the control failures go away. They still have to be evaluated.
- [o] Evaluate them as a possible control deficiency
  > When a control fails, the auditor evaluates the deviations as a control deficiency, which may need to be communicated to management and those charged with governance.

When the upper deviation rate exceeds the tolerable rate, the auditor reassesses control risk at a higher level, expands substantive procedures, looks for other controls that address the same risk, and evaluates the deviations as a control deficiency. Depending on its severity, the deficiency may need to be communicated to management and those charged with governance. Whether the failures led to dollar misstatements is a question for the substantive procedures.

</MultipleChoice>

---

## Discovery Sampling {/* #discovery-sampling */}

**Discovery sampling** is a form of attribute sampling designed to find **at least one** deviation if deviations exist at or above a very low rate. It is used when the expected deviation rate is near zero and a single deviation would be significant, such as testing whether any unauthorized wire transfers occurred at Grizzly Industries.

The auditor sets the sample size so that, if the deviation rate in the population were at or above the critical rate, the sample would almost certainly contain at least one. If the sample turns up no deviations, the auditor concludes, at the planned confidence level, that the rate is below the critical rate. If even one deviation appears, that conclusion is no longer possible, and the auditor typically stops sampling and investigates the deviation directly.

<MultipleChoice>

The auditor of Polar Inc. is choosing a sampling approach for four procedures. For which procedure is discovery sampling most appropriate?

- Estimating the rate of missing approvals on purchase orders
  > Estimating a deviation rate for comparison with a tolerable rate is ordinary attribute sampling. Discovery sampling is for finding at least one occurrence of a critical deviation.
- Estimating the dollar misstatement in the pricing of inventory
  > Dollar amounts call for variables sampling, such as PPS or classical variables sampling, not an attribute method.
- [o] Determining whether any wire transfers lacked authorization
  > An unauthorized wire transfer is expected to be rare, and even one would be significant. Discovery sampling is designed to find at least one if they occur at or above a very low rate.
- Testing a control whose expected deviation rate is about 4%
  > Discovery sampling assumes an expected deviation rate near zero. A control expected to fail 4% of the time would produce deviations in almost any sample, so the method would add nothing.

Discovery sampling is a form of attribute sampling used when the expected deviation rate is near zero and a single deviation would be significant, as with fraud or unauthorized transactions. The sample is sized so that, if the population rate were at or above a critical rate, at least one deviation would almost certainly appear. Finding none supports the conclusion that the rate is below the critical rate; finding one usually leads the auditor to investigate rather than continue sampling.

</MultipleChoice>
