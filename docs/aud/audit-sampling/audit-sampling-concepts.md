---
uid: aud-audit-sampling-concepts
---

# Audit Sampling Concepts

No auditor examines every invoice, paycheck, and receivable. Instead, the auditor tests part of a population and uses the results to reach a conclusion about the whole. That shortcut is what makes an audit affordable, but it carries a cost: the part tested may not look like the whole. This chapter explains what counts as audit sampling, how the auditor matches the sampling method to the procedure, how to choose the population to sample, and the risks that come with drawing conclusions from a sample. The next two chapters apply these ideas to tests of controls and to tests of details.

---

## What Counts as Audit Sampling {/* #what-counts-as-audit-sampling */}

**Audit sampling** is applying an audit procedure to less than 100% of the items in a population so that the items selected are expected to be representative, and then using the results to reach a conclusion about the entire population. The key word is *representative*: the auditor projects what the sample shows onto the items that were never looked at.

Not every selection of fewer than all items is sampling. When the auditor tests every item over \$50,000 in an account, or every journal entry posted on a weekend, the auditor is **selecting specific items**. The results tell the auditor about those items only; they are not projected to the rest of the population. If the remaining items could still hold a material misstatement, the auditor may sample them separately or apply other procedures.

Technology has made this distinction more practical. With audit data analytics, the auditor can run a query over all 40,000 of Bear Co.'s journal entries and flag the 120 that were posted after hours by senior management. Testing those 120 entries is a test of specific items, not sampling, and the analytic itself examined 100% of the population. Sampling remains useful when each item must be examined by hand, for example when the evidence is a signed approval on a paper invoice or a customer's confirmation reply.

<MultipleChoice>

The auditor of Bear Co. performs four procedures on Bear's Year 2 records. Which of them is audit sampling?

- Testing every journal entry that was posted on a weekend
  > Testing every item with a chosen characteristic is selecting specific items. The results describe those entries only and are not projected to the rest.
- [o] Testing 60 invoices chosen at random from 8,000
  > The procedure is applied to less than 100% of the population, in a way expected to be representative, so the results can support a conclusion about all 8,000 invoices.
- Examining all 25 receivable balances over \$100,000 each
  > Testing every item above a threshold is selecting specific items. Its results are not projected to the smaller balances.
- Running a query over all 40,000 of Bear's journal entries
  > An analytic run over the entire population examines 100% of the items, so there is no sampling risk and nothing to project.

Audit sampling applies a procedure to less than 100% of a population so that the items selected are expected to be representative, and uses the results to reach a conclusion about the whole population. Selecting specific items, such as every item over a threshold or every entry with an unusual feature, is not sampling, because the results are not projected to the items not tested. A procedure applied to every item, such as a data analytic over all the entries, is not sampling either.

</MultipleChoice>

---

## Matching the Method to the Procedure {/* #matching-the-method-to-the-procedure */}

The 2027 blueprint frames the choice in two pairs: the sampling method (attributes or variables) must fit the objective of the procedure (a test of controls or a test of details).

| Procedure | Sampling method | What the auditor measures | Question answered |
|---|---|---|---|
| **Test of controls** | **Attribute sampling** | The rate of deviation from a control (a yes/no characteristic) | Is the control operating effectively enough to rely on? |
| **Test of details** | **Variables sampling** (classical variables sampling or probability-proportional-to-size sampling) | The dollar amount of misstatement | Is the account balance or class of transactions materially misstated? |

Attribute sampling counts how often something happens. Each purchase order either carries the required approval or it does not. Variables sampling measures how much: each receivable is overstated by some number of dollars, or it is not misstated at all. A single sample can serve both purposes (a **dual-purpose test**), such as examining an invoice for approval and for the correct amount, but the auditor evaluates the deviation rate and the dollar misstatements separately.

<MultipleChoice>

The auditor of Grizzly Industries selects a sample of 80 sales invoices and examines each one for two things: evidence that the credit manager approved the sale, and whether the invoice was priced correctly. The sample turns up 3 invoices without approval and \$2,400 of pricing errors. How should the auditor evaluate the results?

- [o] Evaluate the deviation rate and the misstatements separately
  > In a dual-purpose test, the missing approvals are evaluated as a deviation rate for the control, and the pricing errors as dollar misstatements in the balance.
- Combine the deviations and misstatements into one error rate
  > A missing approval is a yes/no control deviation, and a pricing error is a dollar amount. They answer different questions and cannot be added into one rate.
- Evaluate only the dollar misstatements, since dollars matter most
  > The approval control was also tested, so its deviation rate must be evaluated to decide whether the control can be relied on.
- Evaluate only the deviations, since the test began as a control test
  > The pricing errors are evidence about the dollar amount of misstatement and must be projected and evaluated as well.

Attribute sampling measures how often a control fails; variables sampling measures how many dollars of misstatement an account contains. A single sample can serve both purposes, as here, but the auditor evaluates the two results separately: the 3 missing approvals as a deviation rate compared with the tolerable deviation rate, and the \$2,400 of pricing errors as misstatements projected to the population and compared with tolerable misstatement.

</MultipleChoice>

---

## Choosing the Population {/* #choosing-the-population */}

A sample can only tell the auditor about the population it was drawn from, so the population has to fit the objective of the procedure. Two questions settle the choice.

**Does the population point in the right direction?** To test whether recorded items are real (existence or occurrence), the auditor samples from the recorded items, such as Bear Co.'s aged list of receivables, and looks for support. To test whether anything was left out (completeness), sampling the recorded items is useless, because an omitted item is not on the list. The auditor instead samples from a population that would contain the omitted items, such as receiving reports or cash disbursements made after year-end, and traces them into the records.

**Is the population complete?** Before selecting the sample, the auditor obtains evidence that the listing to be sampled is complete, for example by footing Bear Co.'s receivables listing and agreeing its total to the general ledger. Auditing standards require this whenever the auditor samples from information the entity produced. A sample drawn from a listing that leaves out one branch office says nothing about that branch.

The auditor also defines the **sampling unit**, the individual item selected (a customer balance, an invoice, one day's reconciliation, or, in probability-proportional-to-size sampling, a single dollar), and decides what counts as a deviation or a misstatement before testing begins.

<MultipleChoice>

The auditor of Polar Inc. plans a sample to test whether Polar's accounts payable at December 31, Year 1, are complete. From which population should the auditor select the sample?

- Balances on the year-end accounts payable listing
  > Sampling recorded balances tests whether they exist and are accurate. A liability Polar failed to record is not on the listing, so it can never be selected.
- Vendor invoices recorded in the December purchases journal
  > These invoices were already recorded. Vouching them supports the occurrence of recorded purchases but cannot reveal one that was left out.
- [o] Cash disbursements made in January and February, Year 2
  > Payments made after year-end include payments of liabilities that existed at December 31. Tracing them back to the year-end records can reveal a liability that was never recorded.
- Cash disbursements made in December, Year 1
  > December payments settled liabilities before year-end, so they were no longer payables at December 31. They come from the wrong period to reveal an unrecorded year-end liability.

To test completeness, the auditor samples from a population that would contain the omitted items and traces them into the records. Unrecorded payables at year-end usually show up when they are paid, so cash disbursements after year-end (along with receiving reports and unmatched vendor invoices) are the natural population. Sampling the recorded payables points in the other direction and tests existence. Before sampling, the auditor also obtains evidence that the population listing is complete.

</MultipleChoice>

---

## Statistical and Nonstatistical Sampling {/* #statistical-and-nonstatistical-sampling */}

Either attribute or variables sampling can be statistical or nonstatistical. Both are acceptable under AICPA and PCAOB standards, and both can provide sufficient appropriate evidence when properly applied.

| Feature | Statistical sampling | Nonstatistical sampling |
|---|---|---|
| **Selection** | Random-based selection, so every item has a known chance of selection | Judgmental selection, still expected to be representative |
| **Evaluation** | Probability theory measures sampling risk | The auditor's judgment evaluates the results |
| **Sampling risk** | Quantified (for example, 5% risk at 95% confidence) | Considered, but not measured |

The difference lies in how sampling risk is handled, not in the quality of the evidence. A nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective. Professional judgment runs through both approaches: the auditor still defines the population, sets the acceptable risk and tolerable error, and decides what the results mean.

<MultipleChoice>

The auditor of Kodiak Partners plans a test of details of accounts receivable. A well-designed statistical sample for the test would contain about 90 items, but the auditor prefers nonstatistical sampling for this engagement. Which sample size is most appropriate for the nonstatistical sample?

- About 30 items, since nonstatistical sampling need not measure risk
  > Nonstatistical sampling does not quantify sampling risk, but it still has to hold that risk to an acceptable level. A much smaller sample would leave more risk than the auditor planned to accept.
- About 60 items, since judgment replaces probability theory
  > Using judgment to evaluate the results does not make a smaller sample adequate. The same objective calls for about the same amount of evidence.
- [o] About 90 items, about as large as the statistical sample
  > A nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective.
- About 180 items, twice as large to offset the unmeasured risk
  > Nonstatistical sampling does not call for doubling the sample. A size close to that of a well-designed statistical sample is generally appropriate.

Statistical and nonstatistical sampling differ in how sampling risk is handled, not in the quality of the evidence. Statistical sampling uses random-based selection and probability theory to measure sampling risk; nonstatistical sampling relies on the auditor's judgment to evaluate it. Both are acceptable, and a nonstatistical sample should usually be about as large as a well-designed statistical sample for the same objective, here about 90 items.

</MultipleChoice>

### Selection Methods {/* #selection-methods */}

| Method | How it works | Use |
|---|---|---|
| **Random selection** | Every item has an equal chance, typically chosen with a random number generator | Statistical or nonstatistical |
| **Systematic selection** | Every *n*th item after a random start | Statistical if the start is random; the auditor must make sure the population has no pattern that lines up with the interval |
| **Monetary unit selection** | Every *n*th dollar, so larger items are more likely to be chosen | Probability-proportional-to-size sampling (see the substantive tests chapter) |
| **Haphazard selection** | The auditor picks items without a structured technique but avoids conscious bias | Nonstatistical only |
| **Block selection** | A contiguous group, such as all December disbursements | Rarely appropriate on its own, because one block seldom represents a full year |

<MultipleChoice>

Sloth Security receives and deposits cash every day of the week. To test the daily review of cash receipts for Year 1, the auditor plans to select every 7th day of the year after a random start between 1 and 7. Sloth's largest and most error-prone receipts arrive on Mondays. What is the main weakness of this selection plan?

- Systematic selection can be used only in nonstatistical sampling
  > Systematic selection with a random start can be used in statistical sampling. The method is not the problem; the interval is.
- [o] Every day selected falls on the same day of the week
  > An interval of 7 lines up with the weekly pattern, so the sample is all Mondays or contains no Mondays at all. Either way it does not represent the year.
- The random start turns the method into haphazard selection
  > A random start is what makes systematic selection random-based. Haphazard selection uses no structured technique at all.
- Days with larger receipts are more likely to be chosen
  > That describes monetary unit selection, which favors larger items. Systematic selection by day gives each day the same chance.

Systematic selection picks every nth item after a random start, and with a random start it can be used in statistical sampling. Its weakness is a pattern in the population that lines up with the interval. Here the interval of 7 matches the weekly cycle, so all of the roughly 52 days selected fall on one weekday: if the start is a Monday, the sample holds only the busiest days, and otherwise it never tests a Monday. The auditor should choose an interval that does not match the weekly cycle or use random selection.

</MultipleChoice>

---

## Sampling Risk and Nonsampling Risk {/* #sampling-risk-and-nonsampling-risk */}

**Sampling risk** is the risk that the auditor's conclusion from a sample differs from the conclusion the auditor would reach if the entire population were tested. It exists only because the auditor looked at a sample. Larger samples reduce it, and testing 100% of the items eliminates it.

**Nonsampling risk** is the risk of a wrong conclusion for any other reason: choosing a procedure that cannot detect the problem (vouching recorded payables will never find an unrecorded one), misreading the evidence, or failing to recognize a deviation. A larger sample does nothing for nonsampling risk. Adequate planning, supervision, and the firm's quality management reduce it.

<MultipleChoice>

The auditor of Kodiak Partners tests a sample of 60 cash disbursements for evidence that each was approved before payment. Which of the following is an example of nonsampling risk?

- [o] A staff auditor overlooks a missing approval on a sampled disbursement
  > Failing to recognize a deviation in an item that was examined has nothing to do with which items were selected. A larger sample would not prevent it, so it is nonsampling risk.
- The sample's deviation rate is lower than the deviation rate in the population
  > A sample that happens to look better than the population is the definition of sampling risk: the conclusion would differ if every disbursement were tested.
- The sample suggests the control fails, though it operates effectively
  > This is the risk of assessing control risk too high, one of the four sampling risks. It arises because only part of the population was examined.
- A different random sample of 60 would have produced a different conclusion
  > Variation in results from one sample to another is sampling risk. It shrinks as the sample grows and disappears when every item is tested.

Sampling risk is the risk that a conclusion based on a sample differs from the conclusion the auditor would reach by testing the entire population, and a larger sample reduces it. Nonsampling risk is the risk of a wrong conclusion for any other reason, such as choosing an inappropriate procedure, misreading evidence, or failing to recognize a deviation. Planning, supervision, and quality management reduce nonsampling risk; sample size does not.

</MultipleChoice>

### The Four Sampling Risks {/* #the-four-sampling-risks */}

Sampling risk can push the auditor in either direction, and the consequences are not equal.

| Procedure | Risk to audit **effectiveness** (wrong opinion) | Risk to audit **efficiency** (extra work) |
|---|---|---|
| **Test of controls** | **Risk of assessing control risk too low** (risk of overreliance): the sample suggests the control works when it does not | **Risk of assessing control risk too high** (risk of underreliance): the sample suggests the control fails when it works |
| **Test of details** | **Risk of incorrect acceptance**: the sample suggests the balance is fairly stated when it is materially misstated | **Risk of incorrect rejection**: the sample suggests the balance is misstated when it is fairly stated |

The effectiveness risks are the dangerous ones. If the auditor relies on a control that does not work, or accepts a balance that is materially wrong, the audit can end in an inappropriate opinion. The efficiency risks are costly but self-correcting: the auditor does more testing than needed, and the extra work usually reveals that the population was fine.

:::tip[Memory Aid]

The risks that threaten the opinion are the ones that make things look **better** than they are: control risk assessed **too low**, and **incorrect acceptance**. Sample size planning focuses on these two.

:::

<MultipleChoice>

The auditor of Kodiak Partners tests a sample of purchase orders for the required approval and concludes that the control is operating effectively. In fact, the deviation rate in the population is well above the auditor's tolerable rate. Which sampling risk did the auditor encounter, and does it threaten the audit's effectiveness or its efficiency, respectively?

- Risk of overreliance; efficiency
  > The risk is named correctly, but relying on a control that does not work can lead to too little substantive testing and an inappropriate opinion. That threatens effectiveness, not just efficiency.
- Risk of underreliance; efficiency
  > Underreliance is the opposite case: the sample suggests the control fails when it works. It costs extra work but does not threaten the opinion.
- Risk of incorrect acceptance; effectiveness
  > Incorrect acceptance is the matching risk in a test of details, where the auditor accepts a materially misstated balance. This was a test of controls.
- [o] Risk of overreliance; effectiveness
  > The sample made the control look better than it is, so control risk was assessed too low, and relying on the control can leave material misstatements undetected.

In a test of controls, the risk of assessing control risk too low (overreliance) threatens effectiveness, and the risk of assessing it too high (underreliance) threatens efficiency. In a test of details, the matching risks are incorrect acceptance (effectiveness) and incorrect rejection (efficiency). The risks that make things look better than they are threaten the opinion, so sample size planning focuses on them.

</MultipleChoice>

### Confidence Level {/* #confidence-level */}

The **confidence level** (also called the reliability level) is the complement of the effectiveness risk the auditor is willing to accept: the risk of assessing control risk too low in a test of controls, or the risk of incorrect acceptance in a test of details.

$$
\text{Confidence Level} + \text{Acceptable Sampling Risk} = 100\%
$$

If the auditor will accept only a 5% risk of incorrect acceptance when testing Bear Co.'s accounts receivable, the auditor is working at a 95% confidence level. Moving to 90% confidence (10% risk) allows a smaller sample, and moving to 99% confidence requires a larger one.

<MultipleChoice>

In testing Bear Co.'s accounts receivable, the auditor will accept a 10% risk of incorrect acceptance and a 25% risk of incorrect rejection. What confidence level is the auditor working at?

- 10%
  > This is the risk of incorrect acceptance itself. The confidence level is its complement.
- 65%
  > This subtracts both risks from 100%. The confidence level is the complement of the effectiveness risk alone.
- 75%
  > This uses the risk of incorrect rejection, an efficiency risk. The confidence level is set by the risk of incorrect acceptance.
- [o] 90%
  > The confidence level is 100% minus the 10% risk of incorrect acceptance, the effectiveness risk in a test of details.

The confidence level, or reliability level, is the complement of the effectiveness risk the auditor will accept: the risk of incorrect acceptance in a test of details, or the risk of assessing control risk too low in a test of controls. Here 100% - 10% = 90%. The risk of incorrect rejection threatens only the audit's efficiency and does not set the confidence level.

</MultipleChoice>

---

## How the Next Two Chapters Fit {/* #how-the-next-two-chapters-fit */}

The chapter on tests of controls covers attribute sampling in detail: defining a deviation, setting the tolerable deviation rate, sizing the sample, and comparing the upper deviation rate to the tolerable rate. The chapter on substantive tests covers variables sampling: probability-proportional-to-size sampling, the classical methods (mean-per-unit, ratio, and difference estimation), stratification, and how to project the misstatements found in a sample onto the whole population.
