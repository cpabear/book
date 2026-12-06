---
uid: aud-risk-assessment-procedures
---

# Risk Assessment Procedures

The modern audit is **risk-based**. Instead of testing everything equally, the auditor identifies where material misstatements are most likely and concentrates the work there. The previous chapter described what the auditor learns about the entity; this chapter explains how the auditor turns that understanding into an assessment of risk. It covers the risk assessment procedures themselves, the audit risk model, inherent risk and the inherent risk factors introduced by SAS 145, control risk, significant risks, the "stand-back" requirement, and how the assessed risk sets the level of detection risk and the substantive work that follows. The AICPA standard is AU-C 315, as revised by SAS 145; the PCAOB standard is AS 2110.

---

## The Procedures {/* #the-procedures */}

**Risk assessment procedures** are the procedures the auditor performs to understand the entity and its environment, the applicable financial reporting framework, and its system of internal control, and to identify and assess the risks of material misstatement. They are required in every audit and consist of:

- **Inquiries** of management, those charged with governance, internal audit, and others within the entity
- **Analytical procedures**, usually on high-level data, to spot unusual amounts and relationships. Increasingly these are **audit data analytics** run over whole populations, whose reports and visualizations (such as a chart of sales by day that spikes in the last week of the year) point the auditor to the transactions with a higher risk of misstatement (see [Audit Data Analytics](../audit-evidence-and-procedures/audit-data-analytics.md))
- **Observation and inspection**, such as touring facilities and reading minutes, business plans, and policy manuals

The engagement team also **discusses** how the entity's financial statements could be materially misstated, including through fraud. Risk assessment procedures tell the auditor where to look. They do not, on their own, provide sufficient appropriate evidence for the opinion.

---

## The Audit Risk Model {/* #the-audit-risk-model */}

**Audit risk** is the risk that the auditor expresses an inappropriate opinion when the financial statements are materially misstated; in practice, the risk of giving a clean opinion on materially misstated statements. The auditor reduces audit risk to an acceptably low level.

$$\text{Audit Risk} = \text{RMM} \times \text{Detection Risk}$$

The **risk of material misstatement (RMM)** is the risk that the statements are materially misstated **before** the audit. It is the entity's risk, made up of inherent risk and control risk:

$$\text{RMM} = \text{Inherent Risk} \times \text{Control Risk}$$

**Detection risk** is the risk that the auditor's procedures will fail to detect a misstatement that exists and could be material. The auditor does not control inherent risk or control risk; it **assesses** them. Detection risk is the only component the auditor sets, by choosing the nature, timing, and extent of procedures.

<MultipleChoice>

In auditing Bear Co.'s inventory, the auditor wants to hold audit risk to 5%. It assesses inherent risk at 50% and control risk at 40%. The inventory balance is \$2,000,000, and performance materiality is \$60,000. Using the audit risk model, what is the planned level of detection risk?

- 1.0%
  > This multiplies all three risks (5% × 50% × 40%). Detection risk is found by dividing audit risk by the risk of material misstatement.
- 10.0%
  > This divides audit risk by inherent risk alone (5% ÷ 50%), leaving out control risk.
- 12.5%
  > This divides audit risk by control risk alone (5% ÷ 40%), leaving out inherent risk.
- [o] 25.0%
  > The risk of material misstatement is 50% × 40% = 20%, and detection risk is 5% ÷ 20% = 25%.

Audit risk equals the risk of material misstatement times detection risk, and the risk of material misstatement equals inherent risk times control risk. Solving for detection risk gives 5% ÷ (50% × 40%) = 5% ÷ 20% = 25%. The auditor then sets the nature, timing, and extent of substantive procedures to achieve that detection risk. Higher assessed risks would leave a lower acceptable detection risk and call for more persuasive evidence. The balance and performance materiality do not enter the calculation.

</MultipleChoice>

---

## Inherent Risk and the Inherent Risk Factors {/* #inherent-risk-and-the-inherent-risk-factors */}

**Inherent risk** is the susceptibility of an assertion to a misstatement that could be material, **before considering any related controls**. SAS 145 asks the auditor to assess inherent risk by considering the **inherent risk factors**, the characteristics of events or conditions that affect how likely an assertion is to be misstated:

| Inherent Risk Factor | What It Captures | Examples |
|---|---|---|
| **Complexity** | Information that is hard to prepare or calculate | Derivatives, multiple-element revenue contracts, complex consolidations |
| **Subjectivity** | Limits on objectivity because judgment is needed | Fair value estimates, allowances, impairment tests |
| **Change** | Events or conditions that alter the business or its reporting | New accounting standards, new systems, acquisitions, new regulations |
| **Uncertainty** | Amounts that cannot be measured precisely | Litigation outcomes, long-range forecasts, warranty reserves |
| **Susceptibility to misstatement due to management bias or other fraud risk factors** | Pressure or opportunity to shade the numbers or misappropriate assets | Bonus targets tied to earnings, cash and easily sold inventory |

Inherent risk is assessed on a **spectrum**, from lower to higher, by considering the **likelihood** of a misstatement and its potential **magnitude** together. A risk that is both quite likely and potentially large sits near the top of the spectrum. Both do not have to be high, though: a misstatement that is fairly unlikely but would be very large if it occurred can also be assessed near the top.

**Example:** Cub Entertainment produces feature films and must estimate the ultimate revenue from each film to amortize its capitalized costs. The estimate is highly subjective and uncertain, and management's bonuses depend on reported earnings. Three inherent risk factors point the same way, so inherent risk for the film cost asset is near the upper end of the spectrum.

---

## Control Risk {/* #control-risk */}

**Control risk** is the risk that a material misstatement will **not be prevented, or detected and corrected, on a timely basis** by the entity's internal control. SAS 145 requires the auditor to assess control risk **separately** from inherent risk. Control risk can be assessed below the maximum only if the auditor plans to **test** the operating effectiveness of the related controls. If the auditor does not plan to test them, control risk is at the **maximum**, and the risk of material misstatement equals inherent risk. Even effective controls cannot reduce control risk to zero, because all controls have inherent limitations.

**Example:** Sloth Security separates its cash disbursement duties: one person prepares payments, another approves them, and a third reconciles the bank account. The auditor tests these controls, finds them operating effectively, and assesses control risk for the disbursement assertions as low.

---

## Financial Statement Level and Assertion Level {/* #financial-statement-level-and-assertion-level */}

The auditor identifies and assesses risks at two levels:

- **Financial statement level** risks are **pervasive**: they affect many assertions at once. A weak control environment, doubts about management's integrity, and going concern problems are examples. They call for **overall responses**, such as emphasizing professional skepticism, assigning more experienced staff, increasing supervision, and building unpredictability into the procedures.
- **Assertion level** risks relate to specific classes of transactions, account balances, and disclosures, such as the valuation of inventory. They call for **further audit procedures** aimed at those assertions.

The auditor's view of the **control environment** shapes the overall response. When the control environment is weak, the auditor cannot place much confidence in the entity's own controls, so it typically performs more procedures at year-end rather than at an interim date, obtains more evidence from substantive procedures, and extends the work to more locations.

A risk of material misstatement is **identified** when there is a reasonable possibility that a misstatement will occur and, if it does, a reasonable possibility that it will be material. An assertion with an identified risk of material misstatement is a **relevant assertion**, and an account, class of transactions, or disclosure with at least one relevant assertion is **significant**.

<MultipleChoice>

In planning the audit of Kodiak Corp., the auditor identifies the following four risks of material misstatement. Which of them is most likely a risk at the financial statement level, calling for an overall response?

- Kodiak's Level 3 investments may be overvalued because the valuation model is complex
  > Complexity raises inherent risk, but this risk concerns one assertion (valuation) for one account. It calls for further audit procedures aimed at that assertion.
- Sales shipped in the last week of the year may be recorded in the wrong period
  > A cutoff risk relates to a specific class of transactions and assertion. It is addressed with assertion-level procedures such as cutoff testing.
- [o] Kodiak's CEO dominates the board and has overridden controls in the past
  > Doubts about management's integrity and a weak control environment are pervasive. They could affect many assertions at once, so they are financial statement level risks that call for overall responses.
- The warranty reserve for a newly launched product may be understated
  > Uncertainty about a new product's claims affects the valuation and completeness of one liability. It is an assertion-level risk.

Financial statement level risks are pervasive: they relate to the statements as a whole and could affect many assertions. Examples are a weak control environment, doubts about management's integrity, and going concern problems. They call for overall responses, such as emphasizing professional skepticism, assigning more experienced staff, increasing supervision, and building in unpredictability. Assertion-level risks relate to specific classes of transactions, account balances, and disclosures and call for further audit procedures aimed at them.

</MultipleChoice>

---

## Significant Risks {/* #significant-risks */}

A **significant risk** is an identified risk of material misstatement for which the assessed inherent risk is **close to the upper end of the spectrum**, or one that another standard says must be treated as significant. The risks that must always be treated as significant include the **fraud risks** (the presumed risk in revenue recognition and the risk of management override, covered in [Fraud Risk](./fraud-risk.md)) and significant related party transactions outside the normal course of business (covered in [Auditing Related Parties](../auditing-specific-accounts-and-transactions/auditing-related-parties.md)). PCAOB AS 2110 defines a significant risk more briefly, as a risk of material misstatement that requires special audit consideration, and also treats every fraud risk as significant.

Significant risks carry extra requirements:

- The auditor evaluates the **design and implementation** of the controls that address them.
- The auditor performs substantive procedures that respond **specifically** to each one. If the response is substantive procedures only, it must include **tests of details**. In an issuer audit, AS 2301 requires tests of details for every significant risk, even when the auditor also tests controls.
- If the auditor relies on controls over a significant risk, those controls must be tested in the **current period**.

<MultipleChoice>

The auditor of Panda Industries, a nonissuer, identifies a significant risk in the valuation of Panda's Level 3 investments. The auditor plans to respond with substantive procedures only and will not rely on controls over the valuation. Which of the following must the auditor's response include?

- [o] Tests of details that respond specifically to the risk
  > When the response to a significant risk consists only of substantive procedures, those procedures must include tests of details.
- Substantive analytical procedures as the only substantive test
  > Substantive analytical procedures alone are not enough when a significant risk is addressed only with substantive procedures; tests of details are required.
- Tests of the operating effectiveness of controls in the current period
  > Controls over a significant risk must be tested in the current period only if the auditor plans to rely on them, and here it does not.
- An evaluation of the controls' design, but not of their implementation
  > For a significant risk, the auditor evaluates both the design and the implementation of the related controls.

A significant risk carries extra requirements: the auditor evaluates the design and implementation of the related controls, performs substantive procedures that respond specifically to the risk, and, when the response is substantive procedures only, includes tests of details. Controls over a significant risk must be tested in the current period only if the auditor relies on them. In an issuer audit, AS 2301 requires tests of details for every significant risk, even when the auditor also tests controls.

</MultipleChoice>

---

## The Stand-Back Requirement {/* #the-stand-back-requirement */}

After identifying the significant classes of transactions, account balances, and disclosures, the auditor **stands back** and looks at the material items that were **not** identified as significant. For each one, the auditor evaluates whether that conclusion is still appropriate. This guards against an overlooked risk. Separately, the auditor must perform substantive procedures for every material class of transactions, account balance, and disclosure, whether or not it was assessed as significant.

---

## Detection Risk and the Auditor's Response {/* #detection-risk-and-the-auditors-response */}

Detection risk moves **opposite** to the risk of material misstatement. The higher the assessed RMM, the lower the detection risk the auditor can accept, and the more persuasive the substantive evidence must be.

| Assessed RMM | Acceptable Detection Risk | Auditor's Response |
|---|---|---|
| **High** | Low | More extensive, more persuasive substantive procedures |
| **Low** | Higher | Less extensive procedures may be enough |

The auditor lowers detection risk by changing the **nature**, **timing**, and **extent** of procedures:

| Dimension | Lower Detection Risk (More Work) | Higher Detection Risk (Less Work) |
|---|---|---|
| **Nature** | More reliable procedures, such as external confirmations and tests of details | Analytical procedures or less rigorous tests may suffice |
| **Timing** | At or near the balance sheet date | Interim testing may be acceptable |
| **Extent** | Larger samples, more items tested | Smaller samples |

Detection risk can never be zero. Sampling, the choice of procedures, and human error in performing or evaluating them all leave some risk.

**Example:** Panda Industries licenses its products under contracts with variable consideration. Inherent risk for revenue is high (complexity and subjectivity), and the auditor does not plan to rely on controls, so control risk is at the maximum. With RMM high, the auditor sets detection risk low: it reads and recalculates revenue contract by contract (nature), concentrates the work at year-end (timing), and tests a larger sample of contracts (extent).

:::tip[Exam Tip]

If a question describes higher inherent risk (complex estimates, fraud risk factors, unusual transactions) or ineffective controls, the right answer involves **more persuasive** substantive work: more reliable procedures, testing closer to year-end, and larger samples.

:::

Once procedures are performed, the misstatements found are classified as factual, judgmental, or projected and evaluated against materiality, as described in [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md).

<MultipleChoice>

Last year, the auditor of Bear Co. assessed the risk of material misstatement for the existence of accounts receivable as low and confirmed a small sample of balances at October 31, two months before year-end. This year, Bear adopted a bonus plan based on each sales manager's December sales, and the auditor's walkthrough shows that billing clerks no longer check for a shipping document before issuing an invoice. The auditor raises the assessed risk to high. Which change to the substantive procedures for receivables is most appropriate?

- Confirm the balances at September 30, to leave more time to follow up on exceptions
  > Moving the work earlier increases the period the auditor must cover with other procedures. A higher assessed risk calls for testing at or near the balance sheet date, not further from it.
- [o] Confirm the balances at year-end, and increase the number of accounts confirmed
  > A higher risk of material misstatement leaves a lower acceptable detection risk. Moving the confirmations to year-end (timing) and confirming more accounts (extent) both lower detection risk.
- Replace confirmations with a comparison of the receivables turnover to last year
  > Analytical procedures are less persuasive than external confirmations. With a higher assessed risk, the auditor needs more persuasive evidence, not less.
- Rely on the billing clerks' review of shipping documents so that fewer accounts are confirmed
  > The walkthrough shows the control is no longer performed, so it cannot be relied on. Control risk is at the maximum, and substantive work cannot be reduced on the strength of that control.

Detection risk moves opposite to the assessed risk of material misstatement. When the assessed risk rises, the auditor lowers detection risk by changing the nature (more reliable procedures, such as confirmations and tests of details), the timing (at or near year-end rather than an interim date), and the extent (larger samples) of substantive procedures. The December bonus gives an incentive to record fictitious sales, and the lapsed billing control gives the opportunity, so the confirmation work should move to year-end and expand.

</MultipleChoice>

---

## Summary {/* #summary */}

| Concept | Key Point |
|---|---|
| **Risk assessment procedures** | Inquiry, analytical procedures, observation and inspection, plus the team discussion; required in every audit; not sufficient alone |
| **Audit risk model** | AR = RMM × DR, where RMM = IR × CR |
| **Inherent risk factors** | Complexity, subjectivity, change, uncertainty, and susceptibility to management bias or other fraud risk factors |
| **Spectrum of inherent risk** | Likelihood and magnitude assessed together |
| **Control risk** | Assessed separately; maximum unless controls will be tested, so RMM then equals inherent risk |
| **Significant risks** | Near the upper end of the spectrum, plus fraud risks; specific responses; tests of details if substantive only (AICPA) or always (PCAOB) |
| **Stand-back** | Re-evaluate material items not identified as significant |
| **Detection risk** | Set by the auditor; inversely related to RMM; never zero |
