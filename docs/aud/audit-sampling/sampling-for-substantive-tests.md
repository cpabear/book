---
uid: aud-sampling-for-substantive-tests
---

# Sampling for Substantive Tests

Tests of controls ask how often a control failed. Tests of details ask a different question: how many dollars of misstatement does the account contain? **Variables sampling** answers that question by measuring misstatements in a sample and projecting them to the population. This chapter starts with the factors that drive sample size, then covers the two families of variables sampling the exam tests: probability-proportional-to-size (PPS) sampling and classical variables sampling. It closes with stratification and with projecting misstatements from a nonstatistical sample.

---

## Tolerable Misstatement and Sample Size {/* #tolerable-misstatement-and-sample-size */}

**Tolerable misstatement** is the largest misstatement in an account or class of transactions that the auditor can accept and still conclude, at the planned confidence level, that the account is not materially misstated. It plays the same role in a test of details that the tolerable deviation rate plays in a test of controls. Tolerable misstatement is set at or below performance materiality, so that misstatements found in different accounts, plus misstatements nobody found, do not add up to a material amount.

| Factor | Effect on sample size |
|---|---|
| **Tolerable misstatement** | Smaller tolerable misstatement, larger sample |
| **Acceptable risk of incorrect acceptance** | Lower acceptable risk (higher confidence), larger sample |
| **Assessed risk of material misstatement** | Higher assessed risk, larger sample |
| **Expected misstatement** | More misstatement expected, larger sample |
| **Variability of the population** (classical methods) | Greater variability (larger standard deviation), larger sample |
| **Acceptable risk of incorrect rejection** (classical methods) | Lower acceptable risk, larger sample |
| **Number of items in the population** | Little effect for large populations |

The relationships most often tested are these: a **higher tolerable misstatement** means a **smaller** sample, **more expected misstatement** means a **larger** sample, and a **higher acceptable risk of incorrect acceptance** means a **smaller** sample. Assessed risk matters too, because when controls are weak or risk is high, the auditor needs more substantive evidence.

For example, Grizzly Industries' inventory runs from \$0.50 parts to \$200,000 machines, and the auditor found pricing errors in the prior year. Both facts push the sample size up: the wide range of values raises variability, and the prior errors raise expected misstatement.

<MultipleChoice>

The auditor of Polar Inc. is planning a statistical sample for a substantive test of details of accounts receivable. Holding all other factors constant, which of the following changes would reduce the required sample size?

- [o] Raising the risk of incorrect acceptance from 5% to 10%
  > Accepting a higher risk of incorrect acceptance means working at a lower confidence level, 90% instead of 95%, which allows a smaller sample.
- Lowering tolerable misstatement from \$80,000 to \$60,000
  > A smaller tolerable misstatement means the auditor must be able to detect smaller misstatements, which requires a larger sample.
- Raising expected misstatement from \$10,000 to \$20,000
  > The more misstatement the auditor expects, the larger the sample needed to conclude that the total does not exceed tolerable misstatement.
- Raising the assessed risk of material misstatement to high
  > A higher assessed risk calls for more persuasive substantive evidence, which means a larger sample.

In a test of details, a higher tolerable misstatement, less expected misstatement, a higher acceptable risk of incorrect acceptance, and a lower assessed risk of material misstatement each reduce the sample size. Of the four changes, only raising the acceptable risk of incorrect acceptance, which lowers the confidence level from 95% to 90%, reduces the sample. Each of the other three increases it.

</MultipleChoice>

---

## Probability-Proportional-to-Size (PPS) Sampling {/* #probability-proportional-to-size-pps-sampling */}

**PPS sampling**, also called **monetary unit sampling** or **dollar unit sampling**, treats each individual dollar in the population as a sampling unit. A \$40,000 receivable contains 40,000 dollars and is 40 times as likely to be selected as a \$1,000 receivable. When a dollar is selected, the auditor tests the whole item (the customer balance, invoice, or line item) that contains it. PPS borrows the mathematics of attribute sampling but expresses its conclusion in dollars, which is why it is used for tests of details.

### Sample Size and Sampling Interval {/* #sample-size-and-sampling-interval */}

When the auditor expects no misstatements, the formulas are simple:

$$
\text{Sample Size} = \frac{\text{Recorded Balance} \times \text{Reliability Factor}}{\text{Tolerable Misstatement}}
\qquad
\text{Sampling Interval} = \frac{\text{Recorded Balance}}{\text{Sample Size}} = \frac{\text{Tolerable Misstatement}}{\text{Reliability Factor}}
$$

The **reliability factor** comes from a table and depends on the confidence level. For zero expected misstatements:

| Confidence level | Risk of incorrect acceptance | Reliability factor |
|---|---|---|
| 95% | 5% | 3.00 |
| 90% | 10% | 2.31 |
| 85% | 15% | 1.90 |
| 80% | 20% | 1.61 |

When the auditor expects some misstatement, the expected amount (multiplied by an expansion factor) is subtracted from tolerable misstatement before dividing, which shrinks the interval and enlarges the sample.

**Example.** Honey Entertainment's accounts receivable total \$6,000,000. Tolerable misstatement is \$200,000, and the auditor wants 95% confidence with no misstatements expected.

$$
\text{Sample Size} = \frac{\$6{,}000{,}000 \times 3.00}{\$200{,}000} = 90
\qquad
\text{Sampling Interval} = \frac{\$6{,}000{,}000}{90} = \$66{,}667
$$

The auditor picks a random starting dollar between 1 and 66,667 and then selects every 66,667th dollar after it. Any customer balance of \$66,667 or more is certain to be selected, so PPS automatically tests every large item.

<MultipleChoice>

The auditor of Grizzly Industries plans a PPS sample of accounts receivable, which have a recorded balance of \$3,000,000. No misstatements are expected. Performance materiality for the engagement is \$120,000, and the auditor sets tolerable misstatement for this test at \$90,000. The auditor will accept a 10% risk of incorrect acceptance and a 5% risk of incorrect rejection. The reliability factors for zero misstatements are 3.00 at 95% confidence and 2.31 at 90% confidence. What sample size should the auditor use?

- 34
  > This divides the recorded balance by tolerable misstatement (\$3,000,000 ÷ \$90,000 = 33.3, rounded up) and leaves out the reliability factor, which reflects the confidence level.
- 58
  > This uses performance materiality instead of tolerable misstatement (\$3,000,000 × 2.31 ÷ \$120,000 = 57.75, rounded up). The sample is sized to the tolerable misstatement set for this test.
- [o] 77
  > A 10% risk of incorrect acceptance means 90% confidence, so the factor is 2.31: \$3,000,000 × 2.31 ÷ \$90,000 = 77.
- 100
  > This uses the 95% factor, taking the 5% risk of incorrect rejection as the confidence level. The reliability factor depends on the risk of incorrect acceptance.

PPS sample size equals the recorded balance times the reliability factor, divided by tolerable misstatement, when no misstatements are expected. The reliability factor depends on the confidence level, which is 1 minus the risk of incorrect acceptance: 100% - 10% = 90%, a factor of 2.31. The sample size is \$3,000,000 × 2.31 ÷ \$90,000 = 77, and the sampling interval is \$3,000,000 ÷ 77, about \$38,961. The risk of incorrect rejection and performance materiality do not enter the formula.

</MultipleChoice>

### Evaluating a PPS Sample {/* #evaluating-a-pps-sample */}

For each misstatement found, the auditor computes a **projected misstatement**:

- If the item's recorded amount is **at least the sampling interval**, the misstatement is used as found. Every dollar of such an item was effectively tested, so there is nothing to project.
- If the item's recorded amount is **less than the interval**, the auditor computes the **tainting percentage** (misstatement divided by recorded amount) and multiplies it by the interval. The item stands in for the whole interval it was drawn from.

**Example.** Polar Inc.'s receivables total \$5,000,000. Tolerable misstatement is \$150,000, the confidence level is 95%, and no misstatements are expected, so the sample size is 100 and the interval is \$50,000. The auditor finds three overstatements:

| Customer | Recorded | Audited | Misstatement | Tainting | Projected misstatement |
|---|--:|--:|--:|---|---|
| A | \$80,000 | \$76,000 | \$4,000 | Not applicable (item exceeds interval) | \$4,000 |
| B | \$10,000 | \$9,000 | \$1,000 | 10% | 10% × \$50,000 = \$5,000 |
| C | \$2,000 | \$1,500 | \$500 | 25% | 25% × \$50,000 = \$12,500 |
| **Total** | | | **\$5,500** | | **\$21,500** |

The auditor found only \$5,500 of actual misstatement, but the best estimate of misstatement in the population is \$21,500. That projection is still only a point estimate, so the auditor adds an **allowance for sampling risk** to get the **upper misstatement limit**:

$$
\text{Upper Misstatement Limit} = \text{Projected Misstatement} + \text{Basic Precision} + \text{Incremental Allowance}
$$

- **Basic precision** is the allowance the auditor would need even if the sample contained no misstatements: the reliability factor for zero misstatements times the interval, here 3.00 × \$50,000 = \$150,000.
- The **incremental allowance** covers the extra uncertainty each misstatement adds. The auditor ranks the projected misstatements of items smaller than the interval from largest to smallest and multiplies each by the increase in the reliability factor for one more misstatement, minus 1. At 95% confidence the factors for zero, one, and two misstatements are 3.00, 4.75, and 6.30, so the multipliers are 0.75 (4.75 - 3.00 - 1) and 0.55 (6.30 - 4.75 - 1). Customer C's \$12,500 × 0.75 = \$9,375, and Customer B's \$5,000 × 0.55 = \$2,750, for a total of \$12,125. Customer A gets no allowance, because every dollar of it was tested.

The upper misstatement limit is \$21,500 + \$150,000 + \$12,125 = \$183,625, which exceeds the \$150,000 tolerable misstatement. In fact, basic precision alone used up the entire tolerable misstatement, so any misstatement at all would have pushed the limit over. (Had the sample turned up no misstatements, the limit would have been exactly \$150,000, and the auditor could have accepted the balance.) The auditor cannot conclude that receivables are fairly stated at 95% confidence and would ask Polar Inc. to investigate and correct the population, perform additional testing, or propose an adjustment. Had the auditor expected some misstatement during planning, the sample would have been larger and left room for these findings.

<MultipleChoice>

Kodiak Partners' accounts receivable total \$3,600,000. The auditor uses PPS sampling at 95% confidence (a reliability factor of 3.00 for zero misstatements), with tolerable misstatement of \$120,000 and no misstatements expected, which gives a sample of 90 items and a sampling interval of \$40,000. The auditor finds three overstatements:

| Customer | Recorded | Audited |
|---|---:|---:|
| A | \$64,000 | \$60,000 |
| B | 8,000 | 6,000 |
| C | 20,000 | 19,000 |

What is the total projected misstatement?

- \$7,000
  > This is the misstatement actually found. In PPS sampling, a misstatement in an item smaller than the interval stands for the whole interval it was drawn from, so it is projected.
- \$14,500
  > This projects Customer A's misstatement too (6.25% × \$40,000 = \$2,500). A \$64,000 balance is larger than the interval, so every dollar of it was tested, and its \$4,000 misstatement is used as found.
- [o] \$16,000
  > Customer A's \$4,000 is used as found. Customer B's tainting of 25% and Customer C's of 5% are each multiplied by the \$40,000 interval, giving \$10,000 and \$2,000.
- \$136,000
  > This adds basic precision (3.00 × \$40,000 = \$120,000) to the projected misstatement. Basic precision is part of the allowance for sampling risk used to compute the upper misstatement limit, not part of the projection.

For an item at least as large as the interval, the projected misstatement is the misstatement found: \$4,000 for Customer A. For a smaller item, it is the tainting percentage times the interval: \$2,000 ÷ \$8,000 = 25%, times \$40,000, is \$10,000 for Customer B, and \$1,000 ÷ \$20,000 = 5%, times \$40,000, is \$2,000 for Customer C. The total is \$16,000. Basic precision alone (\$120,000) brings the upper misstatement limit to \$136,000 before any incremental allowance, above the \$120,000 tolerable misstatement, so the auditor cannot accept the balance as recorded without further work.

</MultipleChoice>

<MultipleChoice>

The auditor of Kodiak Corp. uses PPS sampling to test accounts receivable at 95% confidence, with a sampling interval of \$60,000 and tolerable misstatement of \$180,000. The reliability factors at 95% confidence are 3.00 for zero misstatements and 4.75 for one misstatement. The only misstatement found is in a customer balance recorded at \$15,000 with an audited amount of \$12,000. What is the upper misstatement limit?

- \$185,250
  > This uses the \$3,000 actually found instead of projecting it. The balance is smaller than the interval, so its 20% tainting is applied to the \$60,000 interval, giving a projected misstatement of \$12,000.
- \$192,000
  > This adds the projected misstatement (\$12,000) to basic precision (\$180,000) but leaves out the incremental allowance for the misstatement found.
- [o] \$201,000
  > Projected misstatement of \$12,000, plus basic precision of \$180,000 (3.00 × \$60,000), plus an incremental allowance of \$9,000 (\$12,000 × 0.75).
- \$213,000
  > This multiplies the projected misstatement by the full increase in the reliability factor (1.75) instead of the increase minus 1 (0.75). The projected misstatement itself is already counted once.

The balance of \$15,000 is smaller than the \$60,000 interval, so its misstatement is projected: the tainting is \$3,000 ÷ \$15,000 = 20%, and 20% × \$60,000 = \$12,000. Basic precision is 3.00 × \$60,000 = \$180,000. The incremental allowance is \$12,000 × (4.75 - 3.00 - 1) = \$9,000. The upper misstatement limit is \$12,000 + \$180,000 + \$9,000 = \$201,000. It exceeds the \$180,000 tolerable misstatement, so the auditor cannot conclude at 95% confidence that receivables are not materially misstated.

</MultipleChoice>

### Advantages and Disadvantages {/* #advantages-and-disadvantages */}

PPS is popular because it is efficient when few misstatements are expected. It automatically emphasizes large items, so no separate stratification step is needed. Its sample size does not depend on the population's standard deviation, which the auditor would otherwise have to estimate. Sample selection can begin before the complete population is available, for example by applying the interval to transactions as they are processed.

The weaknesses come from the same design. Items recorded at small amounts are unlikely to be selected, and items recorded at zero (or not recorded at all) cannot be selected, so PPS is poorly suited to finding **understatements**. Credit balances in a debit population need separate treatment. When many misstatements exist, the allowance for sampling risk grows quickly and the projection can be overly conservative.

:::warning

PPS is well suited to testing for **overstatement**, such as the existence of receivables, and poorly suited to testing for **understatement**, such as the completeness of payables. An unrecorded liability has no recorded dollars, so it has no chance of being selected.

:::

<MultipleChoice>

The auditor of Bear Co. is deciding which of four substantive tests of details to perform with probability-proportional-to-size sampling. For which test would PPS sampling be **least** appropriate?

- [o] Testing the completeness of Bear's accounts payable
  > PPS selects recorded dollars, so a liability recorded at too small an amount is unlikely to be chosen and one not recorded at all cannot be. It is poorly suited to finding understatements.
- Testing the existence of Bear's accounts receivable
  > Existence is an overstatement concern, and PPS is well suited to it: every recorded dollar has a chance of selection, and large balances are certain to be tested.
- Testing a population in which few misstatements are expected
  > PPS is most efficient when few misstatements are expected. Many expected misstatements make its allowance for sampling risk grow quickly.
- Testing inventory pricing where a few large items dominate the balance
  > PPS automatically emphasizes large items, so it handles a population dominated by large balances without a separate stratification step.

Because PPS treats each recorded dollar as a sampling unit, the chance that an item is selected is proportional to its recorded amount. That makes PPS well suited to testing for overstatement, such as the existence of receivables, and efficient when few misstatements are expected. Items recorded at small amounts are unlikely to be selected, and unrecorded items cannot be, so PPS is poorly suited to testing for understatement, such as the completeness of payables. Credit balances in a debit population need separate treatment.

</MultipleChoice>

---

## Classical Variables Sampling {/* #classical-variables-sampling */}

Classical variables sampling uses the normal distribution to estimate the population's audited value and build a confidence interval (precision range) around that estimate. There are three methods.

### Mean-Per-Unit Estimation {/* #mean-per-unit-estimation */}

The auditor computes the average audited value of the sample items and multiplies it by the number of items in the population:

$$
\text{Estimated Population Value} = \text{Mean Audited Value per Item} \times \text{Number of Items in Population}
$$

If the auditor tests 100 of Panda Industries' 5,000 inventory items and the average audited value is \$82, the estimated population value is \$82 × 5,000 = \$410,000. Mean-per-unit does not need the recorded value of each item, so it works even when the client's detailed records are unreliable. Because it ignores recorded values, it usually needs the largest sample of the three methods.

<MultipleChoice>

Cub Entertainment's inventory consists of 4,000 items with a recorded total of \$1,980,000. The auditor has found Cub's detailed inventory records unreliable and uses mean-per-unit estimation. A random sample of 200 items has an audited total of \$104,000 and a recorded total of \$100,000. What is the estimated value of the inventory?

- \$2,000,000
  > This multiplies the sample's mean recorded value (\$500) by 4,000 items. Mean-per-unit estimation uses the audited values.
- \$2,059,200
  > This is ratio estimation: the sample's ratio of audited to recorded value (1.04) applied to the \$1,980,000 recorded total. Ratio estimation relies on recorded values, which here are unreliable.
- \$2,060,000
  > This is difference estimation: the average difference of \$20 per item (\$4,000 ÷ 200) times 4,000 items, added to the recorded total. Difference estimation also relies on recorded values.
- [o] \$2,080,000
  > The mean audited value is \$104,000 ÷ 200 = \$520, and \$520 × 4,000 items = \$2,080,000.

Mean-per-unit estimation multiplies the mean audited value per sample item by the number of items in the population: \$104,000 ÷ 200 = \$520, and \$520 × 4,000 = \$2,080,000. It does not use recorded values, which is why it suits a population whose detailed records are unreliable. The recorded totals of the sample and the population are not needed.

</MultipleChoice>

### Ratio Estimation {/* #ratio-estimation */}

The auditor computes the ratio of audited value to recorded value in the sample and applies it to the population's recorded total:

$$
\text{Estimated Population Value} = \frac{\text{Total Audited Value in Sample}}{\text{Total Recorded Value in Sample}} \times \text{Total Recorded Value of Population}
$$

If Bear Co.'s sampled receivables have a recorded value of \$150,000 and an audited value of \$147,000, the ratio is 0.98. Applied to a recorded population of \$3,000,000, the estimated value is \$2,940,000. Ratio estimation works best when misstatements are **proportional to the size** of the items.

<MultipleChoice>

Panda Industries' accounts receivable have a recorded total of \$5,000,000 spread over 2,000 customer accounts. The auditor uses ratio estimation. The 100 accounts sampled have a recorded total of \$200,000 and an audited total of \$194,000. What is the estimated audited value of the receivables?

- [o] \$4,850,000
  > The sample's ratio of audited to recorded value is \$194,000 ÷ \$200,000 = 0.97, and 0.97 × \$5,000,000 = \$4,850,000.
- \$4,880,000
  > This is difference estimation: the average misstatement of \$60 per account (\$6,000 ÷ 100) times 2,000 accounts is \$120,000, subtracted from the recorded total. Ratio estimation projects in proportion to recorded dollars, not per item.
- \$4,994,000
  > This subtracts only the \$6,000 found in the sample from the recorded total. The sample's misstatement must be projected to the whole population.
- \$5,150,000
  > This adds the projected misstatement instead of subtracting it. The audited values in the sample are lower than the recorded values, so the receivables are overstated.

Ratio estimation applies the sample's ratio of audited to recorded value to the population's recorded total: \$194,000 ÷ \$200,000 = 0.97, and 0.97 × \$5,000,000 = \$4,850,000. The estimated overstatement is \$5,000,000 - \$4,850,000 = \$150,000. The method fits misstatements that are proportional to the size of the items; the number of accounts would matter only for mean-per-unit or difference estimation.

</MultipleChoice>

### Difference Estimation {/* #difference-estimation */}

The auditor computes the average difference between audited and recorded values in the sample and projects it to the population:

$$
\text{Estimated Population Misstatement} = \text{Mean Difference per Item} \times \text{Number of Items in Population}
$$

If 80 of Polar Inc.'s fixed asset records show an average overstatement of \$45 and the population has 2,000 items, the estimated overstatement is \$45 × 2,000 = \$90,000. Difference estimation works best when misstatements are **roughly constant in dollar amount**, regardless of item size.

Both ratio and difference estimation need the recorded value of each item, and both need a reasonable number of misstatements in the sample to produce a reliable estimate. When the sample contains few or no misstatements, PPS is usually the better choice.

| Feature | Mean-per-unit | Ratio estimation | Difference estimation |
|---|---|---|---|
| Needs recorded value of each item? | No | Yes | Yes |
| Works best when misstatements are | Not applicable | Proportional to item size | Similar in dollar amount |
| Relative sample size | Largest | Smaller | Smaller |
| Usable when detailed records are unreliable? | Yes | No | No |

<MultipleChoice>

Panda Industries' perpetual inventory records list a recorded cost for each of its 6,000 items, and the auditor has tested the records and found them reliable. From prior years, the auditor expects to find many pricing errors, and those errors have been roughly proportional to each item's recorded cost: larger items have had larger errors. Which variables sampling method is most appropriate?

- Difference estimation
  > Difference estimation works best when misstatements are about the same dollar amount regardless of item size. Here they grow with the size of the item.
- Mean-per-unit estimation
  > Mean-per-unit ignores the recorded amounts, which makes it the choice when records are unreliable. With reliable records, it needs a larger sample than ratio estimation for the same precision.
- Probability-proportional-to-size sampling
  > PPS is efficient when few misstatements are expected. With many expected, its allowance for sampling risk grows quickly and the sample becomes large and conservative.
- [o] Ratio estimation
  > Ratio estimation applies the sample's ratio of audited to recorded value to the population's recorded total, which fits misstatements that are proportional to item size.

The classical methods differ in what they assume about misstatements. Mean-per-unit uses only audited values and works even when records are unreliable. Ratio and difference estimation use each item's recorded value and need a reasonable number of misstatements in the sample: ratio estimation when misstatements are proportional to recorded amounts, difference estimation when they are similar in dollar amount. PPS suits populations in which few misstatements, mostly overstatements, are expected.

</MultipleChoice>

### The Decision Rule {/* #the-decision-rule */}

The auditor compares the client's recorded amount to the confidence interval around the estimate. The width of that interval, called **precision** (the allowance for sampling risk in classical sampling), depends on the confidence level, the variability of the sample, and the sample size: a larger sample or a less variable population gives a tighter interval. Suppose the auditor estimates Kodiak Partners' receivables at \$4,850,000 with a precision of ±\$200,000, giving an interval of \$4,650,000 to \$5,050,000. The recorded balance of \$4,920,000 falls inside the interval, so the auditor concludes the balance is not materially misstated. A recorded amount outside the interval would mean the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

<MultipleChoice>

Using mean-per-unit estimation, the auditor estimates the audited value of Grizzly Industries' inventory at \$3,600,000, with precision (the allowance for sampling risk) of ±\$150,000 at the planned confidence level. Tolerable misstatement for inventory is \$250,000. What is the highest recorded inventory balance the auditor could accept as not materially misstated?

- \$3,600,000
  > This is the point estimate. Any recorded amount within the precision range around it is consistent with the sample, including amounts above the estimate.
- [o] \$3,750,000
  > The interval runs from \$3,450,000 to \$3,750,000, the estimate plus or minus \$150,000. A recorded amount inside it is accepted.
- \$3,850,000
  > This adds tolerable misstatement to the point estimate. The decision rule compares the recorded amount with the precision range around the estimate.
- \$3,900,000
  > This adds twice the precision, treating the full width of the interval (\$300,000) as the distance from the estimate. The \$150,000 is measured on each side of the estimate.

In classical variables sampling, the auditor compares the recorded amount with the confidence interval around the estimate. Here the interval is \$3,600,000 ± \$150,000, or \$3,450,000 to \$3,750,000. A recorded balance within that range is accepted as not materially misstated. A recorded balance above \$3,750,000 would fall outside the interval, so the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

</MultipleChoice>

---

## Stratification {/* #stratification */}

**Stratification** divides a population into groups (strata) of similar items, usually by dollar size, and samples each group separately. Because items within a stratum are more alike, variability falls, and a smaller total sample achieves the same precision. Stratification also guarantees attention to large items and lets the auditor apply different approaches to different strata.

Sloth Security has 3,000 customer accounts ranging from \$100 to \$750,000. The auditor stratifies the population:

| Stratum | Balance range | Number of accounts | Approach |
|---|---|--:|---|
| 1 | Over \$100,000 | 25 | Test all 25 (individually significant) |
| 2 | \$10,000 to \$100,000 | 275 | Select a sample |
| 3 | Under \$10,000 | 2,700 | Select a smaller sample |

Stratification matters most for classical variables sampling, where variability drives sample size. PPS stratifies automatically, because every dollar has an equal chance of selection and large items therefore dominate the sample.

<MultipleChoice>

Sloth Security's 3,000 customer accounts range from \$100 to \$750,000. The auditor plans to use classical variables sampling and divides the accounts into three strata by size, testing every account over \$100,000 and sampling the other two strata separately. What is the main benefit of stratifying the population?

- No sampling risk in any of the three strata
  > Only the stratum tested in full has no sampling risk. The two sampled strata still carry it.
- No need to test any of the smallest balances
  > The smallest balances form their own stratum and are still sampled, often with a smaller sample relative to their number.
- No need to project the misstatements found
  > Misstatements found in the sampled strata are still projected, stratum by stratum. Only those in the stratum tested in full are used as found.
- [o] Less variability, so a smaller total sample
  > Items within a stratum are more alike, so variability falls, and a smaller total sample achieves the same precision.

Stratification divides a population into groups of similar items, usually by dollar size, and samples each group separately. Because the items within each stratum are more alike, the variability that drives classical variables sample sizes falls, and a smaller total sample gives the same precision. Stratification also guarantees attention to the large items, here the accounts over \$100,000, and lets the auditor apply different approaches to different strata.

</MultipleChoice>

---

## Projecting Misstatements from a Nonstatistical Sample {/* #projecting-misstatements-from-a-nonstatistical-sample */}

Whatever the method, the auditor must project the misstatements found in the sample to the population. A sample's known misstatements are never the whole answer. In a nonstatistical sample, a common approach is the ratio of misstatement to the dollars sampled.

Bear Co.'s accounts payable total \$2,000,000. The auditor tests items totaling \$400,000 and finds \$6,000 of misstatement, a rate of 1.5%. The projected misstatement is 1.5% × \$2,000,000 = \$30,000. (Difference projection works the same way, using the average misstatement per item instead.)

When the auditor has also tested some items in full, such as every balance above a threshold, those items are not part of the sample. Their misstatements are added as found, not projected, and the sample's misstatement rate is applied only to the part of the population the sample was drawn from.

The auditor then compares projected misstatement to tolerable misstatement. If projected misstatement exceeds tolerable misstatement, the sample does not support the recorded amount. If it is well below, as \$30,000 is below a tolerable misstatement of \$100,000, the auditor can usually conclude the account is not materially misstated. If it is close, a nonstatistical sample cannot measure the remaining sampling risk, so the auditor generally performs more testing or asks the client to investigate and correct the population. The projected misstatement, not just the \$6,000 actually found, goes onto the summary of misstatements described in [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md).

<MultipleChoice>

Panda Industries' accounts payable total \$3,000,000. The auditor tests all 10 balances over \$100,000, which total \$1,200,000, and finds overstatements of \$8,000. From the remaining \$1,800,000, the auditor selects a nonstatistical sample of balances with recorded amounts totaling \$360,000 and finds overstatements of \$4,500. Using the ratio of misstatement to dollars sampled, what is the total projected misstatement for accounts payable?

- \$12,500
  > This is only the misstatement actually found (\$8,000 + \$4,500). The \$4,500 found in the sample must be projected to the \$1,800,000 it was drawn from.
- [o] \$30,500
  > The sample's rate is \$4,500 ÷ \$360,000 = 1.25%, and 1.25% of the \$1,800,000 it was drawn from is \$22,500. The \$8,000 in the items tested in full is added as found.
- \$37,500
  > This applies the 1.25% rate to the whole \$3,000,000, including the balances tested in full. Those items were not part of the sample, so their actual misstatement is used instead of a projection.
- \$45,500
  > This applies the 1.25% rate to the whole \$3,000,000 and then adds the \$8,000 as well, counting the large balances twice.

Items tested 100% are not sampled, so their misstatements are not projected: the \$8,000 is used as found. The sample was drawn from the remaining \$1,800,000, so its misstatement rate of \$4,500 ÷ \$360,000 = 1.25% is applied to that amount, giving \$22,500. Total projected misstatement is \$8,000 + \$22,500 = \$30,500, which the auditor compares with tolerable misstatement and carries to the summary of misstatements.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s accounts payable total \$4,000,000, and tolerable misstatement for payables is \$100,000. No balances were tested in full. The auditor selects a nonstatistical sample of balances with recorded amounts totaling \$500,000 and finds \$11,500 of overstatements. Using the ratio of misstatement to dollars sampled, what should the auditor conclude?

- Accept the balance, since \$11,500 is far below \$100,000
  > This compares only the misstatement found with tolerable misstatement. The sample's misstatement must first be projected to the \$4,000,000 population.
- [o] Do more testing, since \$92,000 is close to \$100,000
  > Projected misstatement is 2.3% of \$4,000,000, or \$92,000. That is close to tolerable misstatement, and a nonstatistical sample cannot measure the remaining sampling risk, so the auditor tests further or asks Polar to investigate and correct the population.
- Accept the balance, since \$92,000 is below \$100,000
  > Being below tolerable misstatement is not enough when the projection is this close. The sampling risk that a nonstatistical sample cannot measure could easily carry the true misstatement past \$100,000.
- Reject the balance, since \$103,500 exceeds \$100,000
  > This adds the \$11,500 found to the \$92,000 projection, counting the sample's misstatement twice. The projection already includes it.

The sample's misstatement rate is \$11,500 ÷ \$500,000 = 2.3%, and projected misstatement is 2.3% × \$4,000,000 = \$92,000. A projection well below tolerable misstatement usually supports the recorded amount, and one above it does not. When it is close, as \$92,000 is to \$100,000, a nonstatistical sample cannot measure the remaining sampling risk, so the auditor generally performs more testing or asks the client to investigate and correct the population. The projected \$92,000, not just the \$11,500 found, goes on the summary of misstatements.

</MultipleChoice>
