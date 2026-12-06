---
uid: aud-tests-of-controls
---

# Tests of Controls

Once the auditor understands an entity's internal control and has identified the controls that address the risks of material misstatement, the next decision is whether to **test** them. A test of controls asks a simple question: did this control actually work, consistently, throughout the period? The answer drives the auditor's assessment of **control risk** and therefore how much substantive testing is needed. This chapter covers when tests of controls are required, the procedures used, how deviations are evaluated, timing and the use of evidence from prior audits, and dual-purpose tests. The AICPA standard is AU-C 330; the PCAOB standards are AS 2301 and, in an integrated audit, AS 2201.

Testing controls is different from understanding them. During risk assessment, the auditor evaluates the **design** of relevant controls and determines whether they have been **implemented** (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md)). That tells the auditor a control exists and could work. Only a test of **operating effectiveness** shows that it did work over the period.

---

## When Tests of Controls Are Required {/* #when-tests-of-controls-are-required */}

| Situation | Why Testing Is Required |
|---|---|
| **The auditor plans to rely on controls** | If the risk assessment assumes controls operate effectively, so that substantive testing can be reduced, the auditor must test them to support that assumption |
| **Substantive procedures alone cannot provide sufficient evidence** | In highly automated processes with little or no paper trail, evidence about the amounts may exist only if the controls over processing are effective |
| **Integrated audit of an issuer** | When an issuer's auditor must report on internal control over financial reporting under SOX Section 404(b), AS 2201 requires testing controls to support that opinion |

Otherwise, testing controls is a choice. The auditor may decide that a **substantive approach** is more efficient, for example when there are few, large transactions. In that case, control risk is assessed at the **maximum**, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

**Example:** Bear Co. requires two authorized signatures on every disbursement over \$10,000, a control that addresses the **occurrence** of recorded expenses (that only authorized, legitimate payments are made). To test it, the auditor selects a sample of disbursements over \$10,000 and inspects them for both signatures.

<MultipleChoice>

Honeycomb & Hollow LLP is planning its audit of Panda Industries, a nonissuer. In which of the following situations must Honeycomb test the operating effectiveness of Panda's controls?

- Panda has a few large equipment sales, and Honeycomb prefers a substantive approach
  > With few, large transactions, a substantive approach is often more efficient. Choosing it means control risk is assessed at the maximum, and no tests of controls are required.
- [o] Panda's online sales leave no evidence outside its systems for substantive testing
  > When substantive procedures alone cannot provide sufficient appropriate evidence, as with a highly automated process that leaves no trail outside the system, the auditor must test the controls over it.
- Panda's sales controls are well designed and have been implemented
  > Evaluating design and implementation is part of risk assessment on every audit. It shows that a control exists, but it does not by itself require testing whether the control operated effectively.
- Panda's revenue has a significant risk that Honeycomb will address with tests of details
  > A significant risk requires an evaluation of the related controls' design and implementation and a specific substantive response. Its controls must be tested only if Honeycomb plans to rely on them.

Under AU-C 330, tests of operating effectiveness are required in two situations: when the auditor's risk assessment assumes that controls operate effectively (the auditor plans to rely on them), and when substantive procedures alone cannot provide sufficient appropriate evidence at the assertion level. An integrated audit of an issuer adds a third. Otherwise testing controls is a choice, and a substantive approach with control risk at the maximum is acceptable.

</MultipleChoice>

---

## Procedures Used to Test Controls {/* #procedures-used-to-test-controls */}

### Inquiry {/* #inquiry */}

**Inquiry** means asking the people who perform or oversee a control how it works, how consistently it is applied, and what happens when exceptions occur. It is a useful starting point, but **inquiry alone is never sufficient** to test operating effectiveness.

**Example:** Grizzly Inc.'s accounts payable clerk explains in detail how she matches each invoice to the purchase order and receiving report before approving payment. The explanation is helpful but is not evidence that she actually does it.

### Observation {/* #observation */}

**Observation** means watching the control being performed. It is good evidence for the moment observed and weak evidence for any other time, because people tend to follow procedures more carefully when the auditor is watching.

**Example:** The auditor watches Polar Inc.'s warehouse supervisor count an incoming shipment and compare it to the packing slip before signing the receiving report. That shows the control operated on the day of the visit.

### Inspection {/* #inspection */}

**Inspection** means examining documents or records for evidence that the control was performed, such as signatures, initials, or electronic approvals. It is the most practical test for controls that leave a **documentary trail**.

**Example:** The auditor selects journal entries at Kodiak Partners and inspects each for evidence of supervisory approval in the accounting system.

### Reperformance {/* #reperformance */}

**Reperformance** means the auditor independently executes the control to see whether it produces the right result. It provides the **strongest evidence** of operating effectiveness.

**Example:** Cub Entertainment's sales system is supposed to reject orders that exceed a customer's credit limit. The auditor enters test transactions over the limit and confirms that the system rejects them.

| Procedure | Strength of Evidence | Best Used For |
|---|---|---|
| **Inquiry** | Weakest; never sufficient alone | Understanding the control; always combined with another procedure |
| **Observation** | Moderate; point in time only | Controls that leave no documentation, such as physical controls |
| **Inspection** | Strong | Controls that leave evidence (signatures, approvals, reviewed reconciliations) |
| **Reperformance** | Strongest | Calculations, reconciliations, and automated controls |

**Automated controls** behave consistently unless the program changes. So if the IT general controls over program changes and access are effective, testing a single operation of an automated control can provide sufficient evidence for the whole period. If the ITGCs are deficient, that conclusion does not hold.

<MultipleChoice>

Grizzly Inc.'s billing system automatically computes the sales tax on every invoice from rates stored in a table. The auditor plans to rely on this automated control. Tests of the IT general controls over program changes and access found them effective throughout the year, and the change log shows no changes to the billing program or the rate table. Which approach to testing the automated control is most appropriate?

- [o] Test the calculation on one or a few invoices and rely on the IT general controls
  > An automated control performs the same way every time unless the program or its data change. With effective program change and access controls, testing a single operation can support reliance for the whole year.
- Recalculate the sales tax on a statistical sample of 60 invoices from across the year
  > Attribute sampling suits manual controls, which people can perform inconsistently. Effective IT general controls already support the consistency of an automated calculation, so a large sample adds little.
- Ask the IT manager whether the calculation has changed during the year
  > Inquiry alone is never sufficient evidence of operating effectiveness, and asking about changes does not show that the calculation produces the right result.
- Observe the billing clerk entering invoices into the system on one day
  > Watching the clerk enter data shows how invoices are input, not whether the system computes the tax correctly, and observation covers only the moment observed.

Automated controls behave consistently, so the auditor can test one or a few operations, such as recomputing the tax on a handful of invoices or processing test transactions, and rely on effective IT general controls over program changes and access for the rest of the period. If the IT general controls were deficient, or the program or rate table had changed, that conclusion would not hold, and more testing would be needed.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners separates its cash receipts duties: one employee opens the mail and lists the checks received, and a different employee records the receipts in the accounting system. The separation leaves no documentary evidence. Which procedure, combined with inquiry, would best test whether the separation of duties operated as designed?

- [o] Observing the employees as they open the mail and record the receipts
  > A control that leaves no documentation is tested by watching it performed, together with inquiry. Observation covers only the times observed, so the auditor may observe on more than one occasion.
- Inspecting the daily check listings for the initials of the employee who prepared them
  > Initials on a listing show who prepared it, not that a different person recorded the receipts, so inspection cannot show that the duties were separated.
- Reperforming the posting of a sample of the listed checks to customer accounts
  > Reperformance tests whether the postings were correct, not who performed each duty. It says nothing about the separation.
- Asking each employee to describe the duties that the other one performs
  > This is more inquiry. Inquiry alone is never sufficient to test operating effectiveness, however many people are asked.

Each procedure suits different controls. Inquiry is never sufficient alone. Observation shows that a control operated at the moment observed and suits controls that leave no documentation, such as segregation of duties. Inspection suits controls that leave evidence, such as signatures and approvals, and reperformance suits calculations, reconciliations, and automated controls. Because this separation leaves no trail, the auditor combines inquiry with observation, keeping in mind that people tend to follow procedures more carefully while the auditor is watching.

</MultipleChoice>

---

## Evaluating Operating Effectiveness and Deviations {/* #evaluating-operating-effectiveness-and-deviations */}

The auditor evaluates how the control was applied at relevant times during the period, how **consistently** it was applied, **by whom**, and **by what means**. For a control that operates on every transaction (an approval), the auditor tests a sample of transactions. For a periodic control (a monthly reconciliation), the auditor tests a sample of the periods.

A **deviation** occurs when the control was not performed as designed. When deviations are found, the auditor:

1. Determines their **nature and cause** (an isolated lapse, a misunderstanding, or deliberate circumvention)
2. Compares the **sample deviation rate** with the **tolerable rate** set during planning, considering sampling risk
3. Decides whether the control can still be relied on and what that means for control risk
4. Evaluates whether the deviations indicate a **control deficiency**, and if so, how severe it is (see [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md))

**Example:** The auditor selects 40 purchase orders at Sloth Security and tests whether each was approved by an authorized manager before ordering. Three lack approval, a sample deviation rate of 7.5% (3 ÷ 40). The tolerable rate is 5%. Because the sample rate already exceeds the tolerable rate, the auditor cannot rely on the control as planned, even though all three were small supply orders. Control risk for the related assertions goes up, substantive testing is expanded, and the deviations are evaluated as a possible control deficiency.

The statistics behind sample sizes and deviation rates (attribute sampling) are covered in the [Sampling for Tests of Controls](../audit-sampling/sampling-for-tests-of-controls.md) chapter.

<MultipleChoice>

The auditor of Grizzly Inc. plans to rely on a control that requires a manager's approval of every credit memo, and set a tolerable deviation rate of 6% during planning. The auditor tests 50 credit memos issued during the year and finds 4 without approval. Each of the 4 was for a legitimate return of less than \$500 and was recorded correctly. What should the auditor conclude?

- Reliance is supported, because the four memos involved small amounts
  > The size of the transactions does not change the deviation rate. A control that was skipped on small memos may be skipped on large ones too.
- Reliance is supported, because none of the four memos was misstated
  > A deviation is a failure to perform the control, whether or not a misstatement resulted. The control test is evaluated on its deviation rate.
- Reliance is not supported, so the auditor must modify the opinion
  > Control deviations do not by themselves call for a modified opinion. The auditor responds by assessing control risk higher and expanding substantive procedures.
- [o] Reliance is not supported, so control risk is assessed higher
  > The sample deviation rate is 4 ÷ 50 = 8%, above the 6% tolerable rate, so the control cannot be relied on as planned. Control risk goes up and substantive testing expands.

The auditor compares the sample deviation rate with the tolerable rate set during planning, considering sampling risk. Here 4 ÷ 50 = 8%, which already exceeds 6%, so the control cannot be relied on as planned, however small or correctly recorded the memos were. Control risk for the related assertions is assessed higher, substantive procedures are expanded, and the deviations are evaluated as a possible control deficiency after the auditor determines their nature and cause.

</MultipleChoice>

<MultipleChoice>

Each month, Cub Entertainment's assistant controller reconciles the cash account in the general ledger to the bank statement, and the controller reviews and initials the reconciliation. About 3,000 checks and transfers clear Cub's bank account each month. The auditor plans to rely on the controller's review for the whole year. How should the auditor select items to test the control?

- [o] A sample of the monthly reconciliations, from across the year
  > The control operates once a month, so the population is the twelve monthly reconciliations. The auditor tests a sample of those periods for evidence of the controller's review.
- A sample of the checks and transfers that cleared the bank during the year
  > Individual transactions are the population for a control applied to each transaction, such as an approval. This control operates once each period.
- The December reconciliation only, since it supports the year-end balance
  > Testing December alone gives evidence about the year-end balance, a substantive purpose. Reliance for the year needs evidence that the control operated throughout the period.
- A sample of the reconciling items on the year-end bank reconciliation
  > Testing reconciling items is a substantive test of the cash balance, not a test of whether the monthly review operated.

The auditor evaluates how a control was applied at relevant times during the period, how consistently, by whom, and by what means. For a control that operates on every transaction, such as an approval, the auditor samples transactions. For a periodic control, such as a monthly reconciliation and its review, the auditor samples the periods. The 3,000 monthly transactions are not the population for this control, and the December reconciliation alone covers only one month of the year of reliance.

</MultipleChoice>

---

## Timing of Tests of Controls {/* #timing-of-tests-of-controls */}

### Testing at an Interim Date {/* #testing-at-an-interim-date */}

The auditor may test controls at an **interim date**. Because the auditor usually relies on a control for the whole year, the interim results must be **rolled forward** to year-end. AU-C 330 requires two steps: obtain evidence about any **significant changes** to the controls after the interim date, and determine what **additional evidence** is needed for the **remaining period**. The factors include the significance of the assessed risks, the controls tested and the results, the length of the remaining period, the planned reduction in substantive procedures, and the control environment.

**Example:** The auditor tests Bear Co.'s credit approval control on a sample of sales from January through September and finds no deviations. During year-end fieldwork, the auditor asks the credit manager whether the approval process, the people, or the credit limits in the system changed during October through December, inspects the change log for the credit module, and tests a small additional sample of fourth-quarter sales. Together, these procedures extend the conclusion to year-end.

<MultipleChoice>

The auditor of Polar Inc., a nonissuer, tests the approval of purchase orders on a sample drawn from January through September, Year 1, and finds no deviations. The auditor plans to rely on the control for all of Year 1. Under AU-C 330, what must the auditor do about the period from October through December?

- Nothing more, because the interim tests found no deviations
  > Interim results do not cover the rest of the year. If the auditor relies on the control for the whole year, it needs evidence that reaches year-end.
- Repeat the full interim sample on purchase orders from the fourth quarter
  > Testing more purchase orders may be part of the response, but the standard does not require repeating the full sample. How much more evidence is needed depends on factors such as the length of the remaining period and the planned reliance.
- [o] Obtain evidence about significant changes and decide what more is needed
  > AU-C 330 requires two steps when controls are tested at an interim date: obtain evidence about significant changes to the controls after that date, and determine what additional evidence is needed for the remaining period.
- Obtain a written representation that the control did not change
  > Written representations do not replace evidence about how a control operated. The auditor needs evidence such as inquiry combined with inspection of change logs, or further testing.

When controls are tested at an interim date and relied on for the full period, AU-C 330 requires the auditor to obtain evidence about any significant changes to those controls after the interim date and to determine what additional evidence is needed for the remaining period. The factors include the significance of the assessed risks, the results of the interim tests, the length of the remaining period, the planned reduction in substantive procedures, and the control environment.

</MultipleChoice>

### Using Evidence From Prior Audits {/* #using-evidence-from-prior-audits */}

The AICPA and PCAOB standards differ here, and the exam tests the difference.

Under **AICPA standards (AU-C 330)**, the auditor may use evidence about operating effectiveness obtained in a prior audit, but only after confirming that the control has **not changed**. That confirmation requires inquiry combined with observation or inspection. If the control has changed, it must be tested in the current audit. If it has not changed, the auditor must still test it **at least once every third audit** and should test some controls in each audit. Controls that address a **significant risk** must be tested in the current period.

Under **PCAOB standards**, there is no three-year rotation. The auditor obtains evidence each year about the controls it relies on, although knowledge from prior audits can reduce the amount of testing needed.

<MultipleChoice>

Honeycomb & Hollow LLP audits Bear Co., a nonissuer. In the Year 2 audit, it tested four controls and found them operating effectively. In the Year 3 audit, it plans to rely on the same four controls, and inquiry combined with inspection shows that none of them has changed. The only significant risk identified in Year 3 is improper recognition of revenue on bill-and-hold sales. Which control must Honeycomb test in the Year 3 audit?

- The approval of purchase orders over \$5,000 by a department manager
  > This control has not changed, was tested in the prior audit, and does not address a significant risk, so Honeycomb may use the Year 2 evidence this year.
- The monthly reconciliation of the payables subledger to the general ledger
  > This control is unchanged, was tested last year, and does not address a significant risk, so the Year 2 evidence may be used.
- The ERP's automated three-way match of orders, receipts, and invoices
  > This control is unchanged and was tested last year, so the Year 2 evidence may be used, as for any other control that does not address a significant risk.
- [o] The controller's review of each bill-and-hold sale before it is recorded
  > This control addresses the significant risk. AU-C 330 does not allow reliance on prior-audit evidence for such a control, so Honeycomb must test it in the current audit.

Under AU-C 330, the auditor may use evidence about operating effectiveness from a prior audit if inquiry combined with observation or inspection shows that the control has not changed. Unchanged controls must still be tested at least once in every third audit, and some controls should be tested in each audit. Controls that mitigate a significant risk must be tested in the current period. In an issuer audit, PCAOB standards have no rotation: the auditor obtains evidence each year about the controls it relies on.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP audits Polar Inc., a nonissuer, every year. In the Year 1 audit, it tested Polar's control over approving new vendors and found it operating effectively. Honeycomb plans to rely on the control in each later audit. The control does not address a significant risk, and in each audit, inquiry combined with inspection is expected to show that it has not changed. Under AU-C 330, what is the latest audit in which Honeycomb must test the control's operating effectiveness again?

- The Year 2 audit
  > Testing every relied-on control every year is the PCAOB approach for issuers. For a nonissuer, AU-C 330 lets the auditor use prior-audit evidence about an unchanged control that does not address a significant risk.
- The Year 3 audit
  > This allows only one audit without testing. Under the rule of at least once in every third audit, the Year 1 test can support reliance in both the Year 2 and Year 3 audits.
- [o] The Year 4 audit
  > Testing at least once in every third audit lets the Year 1 evidence be used in the next two audits, Year 2 and Year 3, so the control must be tested again no later than the Year 4 audit.
- The Year 5 audit
  > This allows three audits without testing. After the Year 1 test, an unchanged control may go untested for only the next two audits.

Under AU-C 330, the auditor may use evidence from a prior audit about an unchanged control that does not address a significant risk, after confirming through inquiry combined with observation or inspection that it has not changed. Such a control must still be tested at least once in every third audit, so a test in Year 1 can support the Year 2 and Year 3 audits, and the next test comes no later than Year 4. The auditor should also test some controls in each audit, so that the testing of all relied-on controls does not fall in a single year.

</MultipleChoice>

---

## Using the Results: Control Risk and Substantive Testing {/* #using-the-results-control-risk-and-substantive-testing */}

Under SAS 145, the auditor assesses inherent risk and control risk **separately**. The results of tests of controls set control risk, and control risk and the needed amount of substantive testing move in the same direction: the more effective the controls, the lower the control risk and the less substantive work is needed.

| Test Results | Assessed Control Risk | Effect on Substantive Procedures |
|---|---|---|
| Controls operated effectively, with deviations within the tolerable rate | Below maximum | May be reduced in nature, timing, or extent |
| Deviations exceed the tolerable rate, or controls did not operate effectively | Maximum (or close to it) | Expanded to compensate |
| Controls not tested (substantive approach) | Maximum | Full substantive procedures; RMM equals inherent risk |

**Example:** The auditor tests Bear Co.'s three-way match (purchase order, receiving report, and vendor invoice) on a sample of 50 purchases and finds no deviations. Control risk for the occurrence of purchases and existence of accounts payable is assessed as low, so the auditor vouches a smaller sample of recorded disbursements than it otherwise would.

Even with excellent controls, substantive procedures can be reduced but never eliminated for material classes of transactions, account balances, and disclosures. The [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md) chapter shows how control risk fits into the audit risk model.

<MultipleChoice>

Honeycomb & Hollow LLP decides not to test Panda Industries' controls over payroll, because a substantive approach is more efficient for Panda's small, stable workforce. Honeycomb evaluated the design of the payroll controls and determined that they have been implemented, and it assessed inherent risk for payroll as moderate. How should Honeycomb assess the risk of material misstatement for payroll?

- Below inherent risk, because the controls are designed well and implemented
  > Design and implementation show that a control exists, not that it worked. Without tests of operating effectiveness, control risk cannot be assessed below the maximum.
- Above inherent risk, because untested controls must be treated as deficient
  > Choosing not to test controls is not a finding that they are deficient. Control risk at the maximum leaves the risk of material misstatement equal to inherent risk, not above it.
- At the maximum, whatever inherent risk is, because no controls were tested
  > This confuses control risk with the combined risk. Control risk is at the maximum, but the risk of material misstatement still reflects the moderate inherent risk.
- [o] Equal to inherent risk, because control risk is at the maximum
  > When controls are not tested, control risk is assessed at the maximum, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

Under SAS 145, the auditor assesses inherent risk and control risk separately. Tests of operating effectiveness can support control risk below the maximum; without them, control risk is at the maximum, so the risk of material misstatement equals inherent risk, here moderate, and substantive procedures are designed for that level. Evaluating design and implementation is part of every audit's risk assessment, but it does not by itself support a lower control risk.

</MultipleChoice>

---

## Dual-Purpose Tests {/* #dual-purpose-tests */}

A **dual-purpose test** uses the same sample of transactions for a test of controls and a substantive test of details at the same time. It is efficient, and it is common in practice.

**Example:** The auditor selects 50 sales invoices at Panda Industries. For each one, the auditor:

- **Tests the control:** inspects for evidence that a supervisor approved the customer's credit before shipment
- **Tests the details:** agrees the invoice amount, date, and customer to the shipping document and customer order

Two rules apply. The sample must be large enough for **both** objectives. And the results must be **evaluated separately**: a missing credit approval is a control deviation, while a wrong price is a monetary misstatement. One can occur without the other, and they have different consequences. If the control test reveals deviations, the auditor also reconsiders whether the planned substantive testing is still enough.

<MultipleChoice>

For a dual-purpose test at Panda Industries, the auditor selects 50 sales invoices. For each one, it inspects for evidence that a supervisor approved the customer's credit before shipment and agrees the invoice amount to the shipping document and customer order. Four invoices lack evidence of credit approval. Two invoices were billed at the wrong price: one of the four without approval, and one that was approved. What is the sample deviation rate for the test of the credit approval control?

- 4%
  > This counts the two pricing errors (2 ÷ 50). A wrong price is a monetary misstatement in the test of details; the control deviations are the missing approvals.
- [o] 8%
  > Four of the 50 invoices lack credit approval, so the deviation rate is 4 ÷ 50 = 8%. Whether an invoice was also mispriced does not affect the control test.
- 10%
  > This counts every invoice with any exception (5 ÷ 50), adding the approved invoice with a pricing error. That error is a misstatement, not a control deviation.
- 12%
  > This adds the 4 missing approvals and the 2 pricing errors (6 ÷ 50), mixing the two tests and counting one invoice twice.

A dual-purpose test uses one sample for two objectives, and the results are evaluated separately. The control deviations are the invoices without credit approval, 4 of 50, or 8%, which the auditor compares with the tolerable rate. The two pricing errors are monetary misstatements, evaluated in the test of details. One can occur without the other, as the approved but mispriced invoice shows.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Purpose** | Evidence that controls operated effectively throughout the period of reliance |
| **When required** | Planned reliance on controls; substantive procedures alone insufficient; integrated audit of an issuer |
| **Procedures** | Inquiry (never alone), observation, inspection, reperformance (strongest) |
| **Deviations** | Compare the sample rate with the tolerable rate; consider cause; evaluate as a possible deficiency |
| **Interim testing** | Obtain evidence about significant changes after the interim date; decide what more is needed for the remaining period |
| **Prior-year evidence** | AICPA: allowed if unchanged, test at least every third audit, significant-risk controls every year; PCAOB: no rotation |
| **Effect on substantive work** | Effective controls reduce, but never eliminate, substantive procedures |
| **Dual-purpose tests** | One sample, two objectives; evaluate deviations and misstatements separately |
