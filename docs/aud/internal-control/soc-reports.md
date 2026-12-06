---
uid: aud-soc-reports
---

# SOC Reports

Many entities hand important processes to outside providers: payroll to a payroll processor, investment custody to a bank, the entire accounting system to a cloud software company. When those providers process transactions that end up in the financial statements, their controls become part of the entity's system of internal control, and the auditor cannot ignore them just because they sit in someone else's building. The usual way the auditor learns about them is a **SOC report**, a report by the provider's own CPA on its controls. This chapter explains the types of SOC reports, the difference between Type 1 and Type 2 reports, how the auditor uses a report, complementary user entity controls, subservice organizations, and the effect on the auditor's report.

Some vocabulary first. The entity being audited is the **user entity**, and its auditor is the **user auditor**. The provider is the **service organization**, and the CPA who reports on its controls is the **service auditor**. **SOC** stands for **System and Organization Controls**. The user auditor's responsibilities are in **AU-C 402** for nonissuers and **AS 2601** for issuers. The service auditor reports under the attestation standards: **AT-C 320** for SOC 1 reports and **AT-C 205** for SOC 2 and SOC 3 reports.

---

## Why SOC Reports Matter {/* #why-soc-reports-matter */}

When a user entity outsources a process that is significant to its financial reporting, the controls over that process may sit partly or entirely at the service organization. The user auditor must understand them, and may need evidence that they worked, just as if they were the user entity's own controls. Visiting every service organization would be impractical for both sides, so service organizations engage a service auditor once and provide the resulting report to all their customers and their auditors.

**Example:** Bear Co. outsources payroll to a payroll processor that maintains employee data, calculates pay and withholdings, issues payments, and files payroll tax returns. Payroll is a significant class of transactions for Bear Co., so its auditor needs to understand the processor's controls. The auditor obtains the processor's SOC 1 report.

<MultipleChoice>

Polar Inc. uses several outside providers. Which provider's controls would Polar's auditor most likely need to understand as part of Polar's system of internal control?

- [o] A cloud company that processes Polar's sales and receivables
  > The provider processes transactions that end up in Polar's financial statements, so its controls over that processing are part of Polar's system of internal control for the audit.
- A cleaning company that maintains Polar's offices and warehouses
  > The cleaning company's work does not touch Polar's financial records. Polar records its invoices like any other vendor's, through its own payables process.
- An advertising agency that designs Polar's marketing campaigns
  > The agency provides a service but processes none of Polar's transactions. Its fees are recorded through Polar's own purchasing and payables controls.
- A staffing agency that supplies temporary workers for Polar's warehouse
  > The agency bills Polar for the workers, and Polar records the invoices through its own controls. The agency does not process Polar's transactions or keep its records.

When a user entity outsources a process that is significant to its financial reporting, such as processing its sales and receivables, the controls over that process sit partly or entirely at the service organization, and the user auditor must understand them as if they were the entity's own. A provider whose services do not touch the entity's transactions or records is simply a vendor. Because visiting every provider would be impractical, service organizations engage a service auditor once and give the resulting SOC report to their customers and their customers' auditors.

</MultipleChoice>

---

## Types of SOC Reports {/* #types-of-soc-reports */}

| Report | Standard | Subject matter | Intended users |
|---|---|---|---|
| **SOC 1** | AT-C 320 | Controls at the service organization relevant to **user entities' internal control over financial reporting** | Management of the service organization, user entities, and user auditors (restricted use) |
| **SOC 2** | AT-C 205 | Controls relevant to **security, availability, processing integrity, confidentiality, or privacy**, evaluated against the AICPA Trust Services Criteria | Specified parties with sufficient knowledge of the system, such as customers, business partners, and regulators (restricted use) |
| **SOC 3** | AT-C 205 | The same Trust Services Criteria as SOC 2, in a short report without the detailed description of tests and results | Anyone (general use), for example posted on the provider's website |

A **SOC 1** report is the one built for financial statement audits. It describes the service organization's system, the **control objectives** (for example, "controls provide reasonable assurance that payroll changes are authorized"), and the controls designed to achieve them.

A **SOC 2** report addresses broader questions about a system, such as whether it is secure and available as promised. Every SOC 2 report covers **security**; the other four categories are included when they are relevant to the service. A SOC 2 report can contain useful information about IT controls, but it is not designed to address financial reporting assertions, so the user auditor cannot treat it as a substitute for a SOC 1 report.

:::tip[Exam Tip]

**SOC 1** is about financial reporting and is what the user auditor uses. **SOC 2** is about the Trust Services Criteria and goes to knowledgeable specified parties. **SOC 3** covers the same criteria as SOC 2 for general use. If the question involves a financial statement audit, the answer is almost always a SOC 1 report.

:::

<MultipleChoice>

Kodiak Partners' cloud hosting provider engages a service auditor for a SOC 2 report. Its customers care most about whether the system is available when needed and whether their data is kept confidential. Besides availability and confidentiality, which Trust Services category must the report cover?

- None, because the provider chooses which categories to include
  > The provider chooses the other categories based on what is relevant to its service, but security is not optional.
- Privacy
  > Privacy is included only when it is relevant to the service, such as when the provider handles personal information under privacy commitments.
- Processing integrity
  > Processing integrity is included only when it is relevant, such as when customers rely on the provider to process transactions completely and accurately.
- [o] Security
  > Every SOC 2 report covers security. The other four categories, availability, processing integrity, confidentiality, and privacy, are added when they are relevant to the service.

A SOC 2 report addresses controls relevant to security, availability, processing integrity, confidentiality, or privacy, evaluated against the AICPA Trust Services Criteria. Security is always covered; the service organization adds the other categories that are relevant to its service and its customers. A SOC 2 report goes to specified parties with sufficient knowledge of the system, and it is not designed to address financial reporting assertions, so a user auditor looking for evidence about controls over financial reporting needs a SOC 1 report instead.

</MultipleChoice>

---

## Type 1 and Type 2 Reports {/* #type-1-and-type-2-reports */}

SOC 1 and SOC 2 reports come in two types.

| Feature | Type 1 | Type 2 |
|---|---|---|
| **What the service auditor reports on** | Whether management's description of the system is fairly presented and the controls are **suitably designed** | The same, plus whether the controls **operated effectively** |
| **Period** | **As of a specified date** | **Throughout a specified period**, such as January 1 through September 30 |
| **Tests of controls** | None | The service auditor tests operating effectiveness and describes the tests and results |
| **Use to the user auditor** | Helps the user auditor understand the controls, but provides no evidence that they worked | Can provide evidence of operating effectiveness that supports a control risk assessment below the maximum |

A **Type 1** report alone cannot support reliance on controls, because it says nothing about whether they operated. To rely on controls at the service organization, the user auditor needs a **Type 2** report covering an appropriate period, or must perform other tests of those controls.

<MultipleChoice>

Grizzly Inc., whose year ends December 31, outsources payroll processing to a service organization. Payroll is a significant class of transactions, and Grizzly's auditor plans to assess control risk for payroll below the maximum by relying on controls at the service organization. Which report would best support that assessment?

- A SOC 1 Type 1 report on the controls as of September 30
  > A Type 1 report covers the description and the suitability of the design at a point in time. With no tests of operating effectiveness, it cannot support reliance.
- [o] A SOC 1 Type 2 report for January 1 through September 30
  > A SOC 1 report addresses controls relevant to user entities' financial reporting, and a Type 2 report includes the service auditor's tests of operating effectiveness over a period. The auditor still covers October through December, for example with a bridge letter and procedures at Grizzly.
- A SOC 2 Type 2 report on security and availability for the year
  > A SOC 2 report addresses the Trust Services Criteria, not financial reporting assertions, so it cannot substitute for a SOC 1 report even though it includes tests.
- A SOC 3 report on security posted on the provider's website
  > A SOC 3 report is a short general-use report on the Trust Services Criteria, with no description of the tests and results.

To rely on controls at a service organization, the user auditor needs evidence that they operated effectively. A SOC 1 Type 2 report provides that evidence for the controls and period it covers, provided the auditor is satisfied with the service auditor's competence and independence and the controls address Grizzly's relevant assertions. The auditor also tests any complementary user entity controls it relies on and obtains evidence about the months the report does not cover.

</MultipleChoice>

<MultipleChoice>

Ursa Security outsources payroll to a service organization. Ursa's auditor plans a substantive approach to payroll and does not intend to rely on the service organization's controls. The service organization provides only a SOC 1 Type 1 report as of September 30. How can Ursa's auditor use the report?

- To show that the controls operated effectively on September 30
  > A Type 1 report includes no tests of operating effectiveness, even at its report date. It covers the description and the suitability of the design of the controls.
- To support an assessment of control risk for payroll below the maximum
  > Assessing control risk below the maximum requires evidence that controls operated effectively, which a Type 1 report does not provide.
- [o] To help understand the controls over payroll processing
  > A Type 1 report covers the fairness of the description and the suitability of the design as of a date. That helps the auditor understand the controls and assess risk, even though it gives no evidence that they worked.
- To replace substantive procedures on payroll expense at year-end
  > No SOC report replaces the auditor's substantive procedures, and a Type 1 report provides no evidence about how the controls operated.

A Type 1 report covers whether management's description of the system is fairly presented and the controls are suitably designed as of a specified date; a Type 2 report adds whether the controls operated effectively throughout a period. A Type 1 report helps the user auditor understand the controls at the service organization, which is part of understanding the user entity's system of internal control, but it cannot support reliance. Ursa's auditor, who plans no reliance, can use it for its understanding and risk assessment.

</MultipleChoice>

---

## Using a SOC 1 Report {/* #using-a-soc-1-report */}

The user auditor's work with a SOC 1 report follows a logical sequence.

1. **Understand the services.** Determine the nature and significance of the services the service organization provides and how they affect the user entity's internal control and its risks of material misstatement.
2. **Evaluate the service auditor and the report.** Be satisfied with the service auditor's professional competence and independence from the service organization, and with the adequacy of the standards under which the report was issued.
3. **Check relevance and timing.** Determine whether the controls and control objectives described address the assertions that matter to the user entity, and whether the report's date or period is appropriate for the audit.
4. **Evaluate the tests and results (Type 2).** Decide whether the tests and their results provide sufficient appropriate evidence for the user auditor's purposes, and consider the effect of any **deviations** the service auditor found. If a relevant control did not operate effectively, or the service auditor's opinion on a relevant control objective is modified, the user auditor cannot rely on that control as planned and does more work at the user entity instead, such as testing the user entity's own controls over the outsourced data or performing more substantive procedures.
5. **Address the gap.** If the report period does not cover all of the user entity's year, obtain evidence about the remaining period, for example by asking the service organization about significant changes (often documented in a **bridge letter** from service organization management) and by performing procedures at the user entity.
6. **Consider complementary user entity controls.** Determine whether the user entity has the controls the service organization assumes its customers have, and test them if the auditor plans to rely on them.

The user auditor also asks user entity management whether the service organization has reported any fraud, noncompliance with laws and regulations, or uncorrected misstatements affecting the user entity's financial statements, and evaluates how any such matters affect the audit.

If no suitable report is available, the user auditor can obtain evidence in other ways: by performing procedures at the service organization, by having another auditor perform them, or by performing more substantive procedures on the records the user entity keeps.

**Example:** Polar Inc. uses a cloud-hosted accounting platform. The service organization provides a SOC 1 Type 2 report covering January 1 through September 30, Year 1, with no deviations in the controls relevant to Polar Inc. Because Polar Inc.'s year ends December 31, the auditor obtains a bridge letter from the service organization stating that there were no significant changes to its controls in the fourth quarter, tests Polar Inc.'s own reconciliations of the platform's output for those months, and then relies on the report for the controls it covers.

The SOC report is evidence, not a substitute for judgment. The user auditor decides how much it supports and remains fully responsible for the conclusion.

<MultipleChoice>

Grizzly Inc.'s auditor plans to rely on controls at Grizzly's payroll processor over changes to employees' pay rates. The processor's SOC 1 Type 2 report covers January 1 through September 30. The service auditor found deviations in the pay rate change control and qualified its opinion on that control objective. What should Grizzly's auditor most likely do?

- Rely on the control as planned, since the deviations are described in the report
  > Describing the deviations does not make the control effective. The service auditor's qualified opinion means the control objective was not achieved.
- Qualify the opinion on Grizzly's financial statements because of a scope limitation
  > The auditor can still obtain evidence at Grizzly, so there is no scope limitation. A deviation at the service organization changes the audit plan, not the opinion.
- Refer to the service auditor's qualified opinion in the auditor's report
  > A deviation at the service organization is not a reason to modify the opinion, and the user auditor does not refer to the service auditor's work in an unmodified opinion.
- [o] Perform more work at Grizzly, such as testing its own controls over pay rates
  > When a relevant control did not operate effectively, the user auditor cannot rely on it as planned and obtains evidence at the user entity instead, through its own controls or more substantive testing.

A Type 2 report supports reliance only on controls that operated effectively. When the service auditor finds deviations in a relevant control, or modifies its opinion on a relevant control objective, the user auditor cannot rely on that control as planned and obtains evidence elsewhere: by testing the user entity's own controls over the outsourced data, such as Grizzly's review of pay rate change reports, or by performing more substantive procedures on payroll. The auditor must still cover October through December as well.

</MultipleChoice>

<MultipleChoice>

Panda Industries' auditor plans to use the SOC 1 Type 2 report of Panda's payroll processor as audit evidence. Under AU-C 402, about which of the following must Panda's auditor be satisfied before using the report?

- [o] The service auditor's competence and independence from the processor
  > The user auditor must be satisfied with the service auditor's professional competence and independence from the service organization, and with the adequacy of the standards under which the report was issued.
- The service auditor's independence from Panda, the user entity
  > The service auditor reports on the processor's controls, not on Panda. Independence from the service organization is what matters.
- The service auditor's agreement to let Panda's auditor review its working papers
  > The user auditor evaluates the report itself; it does not need access to the service auditor's working papers before using the report.
- The service auditor's prior experience auditing Panda's own financial statements
  > The service auditor need not have any relationship with Panda. Its work is on the processor's controls, and the same report goes to all of the processor's customers.

The user auditor works through a sequence when using a SOC 1 report: understand the services, evaluate the service auditor and the report, check relevance and timing, evaluate the tests and results in a Type 2 report, cover any gap period, and consider complementary user entity controls. Evaluating the service auditor means being satisfied with its professional competence and its independence from the service organization, and with the adequacy of the standards under which it issued the report.

</MultipleChoice>

---

## Complementary User Entity Controls {/* #complementary-user-entity-controls */}

Service organizations design their systems assuming that each customer will perform certain controls of its own. The system description lists these **complementary user entity controls (CUECs)**. The service organization's controls achieve their objectives only if the user entity's complementary controls are in place and working.

**Example:** Kodiak Partners uses an investment custodian whose SOC 1 Type 2 report covers trade processing and securities pricing. The report lists CUECs, including that each customer:

- reconciles its investment records to the custodian's statements monthly;
- restricts access to the custodian's online portal to authorized employees; and
- reviews and approves trade confirmations within two business days.

If Kodiak Partners does not perform these controls, the control objectives in the report may not be achieved for Kodiak Partners, whatever the custodian does. The auditor cannot rely on those controls without more testing.

<MultipleChoice>

Kodiak Partners' investment custodian provides a SOC 1 Type 2 report covering Kodiak's full year, with no deviations. The report lists a complementary user entity control: each customer reconciles its investment records to the custodian's statements monthly. Kodiak's auditor, who had planned to rely on the custodian's controls, learns that Kodiak stopped performing the reconciliations in March, when its investment accountant left. What is the most likely effect?

- None, because the service auditor found no deviations in the custodian's controls
  > The service auditor tests the custodian's controls, not Kodiak's. The control objectives assume Kodiak's reconciliations, so a clean report is not enough when they are missing.
- [o] The auditor cannot rely on the related controls as planned without more work
  > The custodian's controls achieve their objectives only if Kodiak's complementary controls operate. Without the reconciliations, the auditor obtains more evidence, for example by confirming holdings with the custodian at year-end.
- The auditor should obtain a Type 1 report covering the period after March
  > A Type 1 report covers design at a point in time and provides no evidence of operation. The gap is at Kodiak, not at the custodian.
- The service auditor must modify its opinion to reflect Kodiak's missing control
  > The service auditor reports on the custodian's controls for all its customers. One customer's failure to perform its own controls does not change that report.

A service organization designs its controls assuming its customers perform complementary user entity controls, and the system description lists them. The control objectives in a SOC 1 report may not be achieved for a user entity that does not perform them, however well the service organization's controls work. The user auditor determines whether the user entity has the controls and tests them if it plans to rely on the related controls at the service organization. When they are missing, it does more substantive work instead.

</MultipleChoice>

---

## Subservice Organizations {/* #subservice-organizations */}

A service organization may itself outsource part of its work to a **subservice organization**, as when a payroll processor uses a separate company to host its data center. The service organization's report handles the subservice organization in one of two ways.

| Method | What it means | Effect on the user auditor |
|---|---|---|
| **Inclusive method** | The subservice organization's relevant controls are included in the description and in the service auditor's testing | The report covers both organizations |
| **Carve-out method** | The subservice organization's services are described, but its controls are excluded from the description and testing | The user auditor may need evidence about the subservice organization's controls from another source, such as the subservice organization's own SOC 1 report |

Under the carve-out method, the description also identifies **complementary subservice organization controls**: the controls the service organization assumes the subservice organization performs.

**Example:** Honey Entertainment uses a benefits administrator that relies on a subservice organization to process health claims. The administrator's SOC 1 report uses the carve-out method. If the claims processing is significant to Honey Entertainment's financial statements, its auditor obtains the subservice organization's SOC 1 report or performs other procedures to address those controls.

<MultipleChoice>

Kodiak Partners uses a payroll processor whose SOC 1 Type 2 report covers its payroll calculation controls. The processor runs its system in a data center operated by another company, and its report uses the carve-out method for the data center. The data center's controls over access to the payroll system are relevant to Kodiak's audit. How should Kodiak's auditor obtain evidence about those controls?

- From the processor's report, because its service auditor tested the data center's controls
  > That describes the inclusive method. Under the carve-out method, the data center's controls are excluded from the description and from the service auditor's tests.
- From testing the complementary user entity controls described in the processor's report
  > Complementary user entity controls are controls Kodiak itself must perform. They complement the processor's controls but say nothing about the data center's.
- [o] From another source, such as the data center's own SOC 1 report or other procedures
  > The carve-out method leaves the subservice organization's controls outside the report, so the user auditor looks elsewhere for evidence about them when they are relevant.
- From an inquiry of the processor's management about the data center's controls
  > Inquiry of the processor's management alone does not show that controls at another company were designed and operated effectively.

A service organization's report handles a subservice organization in one of two ways. The inclusive method brings the subservice organization's relevant controls into the description and the tests; the carve-out method leaves them out and lists the complementary subservice organization controls the service organization assumes. Under the carve-out method, the user auditor obtains evidence about relevant subservice controls from another source, such as the subservice organization's own SOC 1 report or procedures performed there.

</MultipleChoice>

---

## Who Is Responsible for What {/* #who-is-responsible-for-what */}

| Party | Responsibilities |
|---|---|
| **Service organization management** | Prepares the description of the system; identifies control objectives, CUECs, and subservice organizations; provides a written assertion about the description, design, and (Type 2) operating effectiveness |
| **Service auditor** | Examines the description and controls and issues an opinion on them; for Type 2, tests operating effectiveness and describes the tests and results |
| **User entity management** | Monitors the service organization; designs and operates the CUECs |
| **User auditor** | Understands the services, evaluates and uses the SOC report, tests CUECs when relying on them, addresses any gap period, and decides on further procedures and the effect on the opinion |

<MultipleChoice>

While reading the SOC 1 Type 2 report of Bear Co.'s payroll processor, Bear's auditor notices that the system description lists the complementary user entity controls but never mentions the data center company that hosts the processor's system. Whose responsibility was it to identify that subservice organization in the description?

- The processor's service auditor
  > The service auditor examines the description and gives an opinion on it, but it does not prepare it.
- [o] The processor's management
  > Service organization management prepares the description of the system and identifies the control objectives, the complementary user entity controls, and any subservice organizations.
- Bear Co.'s management
  > User entity management monitors the service organization and performs the complementary user entity controls. It does not write the processor's description.
- Bear Co.'s auditor
  > The user auditor evaluates and uses the report. It has no role in preparing the service organization's description.

Each party to a SOC report has its own job. Service organization management prepares the description of the system, identifies the control objectives, the complementary user entity controls, and any subservice organizations, and provides a written assertion about them. The service auditor examines the description and the controls and gives an opinion. User entity management monitors the provider and performs the complementary controls, and the user auditor evaluates and uses the report. Here Bear's auditor would also consider whether the data center's controls are relevant to the audit and, if so, how to obtain evidence about them.

</MultipleChoice>

---

## Effect on the Auditor's Report {/* #effect-on-the-auditors-report */}

If the user auditor cannot obtain sufficient appropriate evidence about services that are significant to the user entity's financial statements (for example, there is no SOC report and the service organization will not allow other procedures), the result is a **scope limitation**. Depending on how material and pervasive the possible effects are, the user auditor issues a **qualified opinion** or a **disclaimer of opinion**.

The user auditor should **not refer** to the work of the service auditor in a report containing an unmodified opinion, unless law or regulation requires it. A reference could be misread as dividing responsibility or as a qualification. If a reference is relevant to explaining a modification of the opinion, the report should state that the reference does not diminish the user auditor's responsibility for the opinion.

**Example:** Panda Industries, a private company, uses a service organization to process most of its sales. The service organization refuses to provide a SOC 1 report or allow the auditor to perform procedures, and Panda Industries' own records are not detailed enough to test sales substantively. The auditor concludes that the possible effects are material but not pervasive and issues a qualified opinion because of the scope limitation.

:::tip[Exam Tip]

A user auditor never divides responsibility with a **service auditor**. Do not confuse this with a group audit, where the group auditor may decide to **make reference** to a **referred-to auditor**, another firm that audited a component and whose report the group auditor uses without supervising its work.

:::

<MultipleChoice>

Polar Inc., a nonissuer, uses a service organization to process all of its sales, receivables, and cash receipts. The service organization has no SOC 1 report and will not let Polar's auditor perform procedures there, and Polar keeps no records of its own that would let the auditor test these accounts substantively. The auditor concludes that the possible effects are material and pervasive. Which opinion should the auditor express?

- [o] A disclaimer of opinion
  > When the auditor cannot obtain sufficient appropriate evidence and the possible effects are both material and pervasive, the auditor disclaims an opinion.
- A qualified opinion
  > A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. Here they are pervasive.
- An adverse opinion
  > An adverse opinion is for misstatements that are material and pervasive. The auditor has not found misstatements; it cannot obtain evidence.
- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph draws attention to a matter properly presented in the financial statements. It cannot make up for evidence the auditor could not obtain.

If the user auditor cannot obtain sufficient appropriate evidence about services that are significant to the user entity's financial statements, the result is a scope limitation. The opinion depends on how material and pervasive the possible effects are: a qualified opinion when they are material but not pervasive, and a disclaimer of opinion when they are also pervasive. Whatever the opinion, the user auditor does not divide responsibility with a service auditor.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners' auditor relied on a SOC 1 Type 2 report from Kodiak's investment custodian, found no problems, and is issuing an unmodified opinion on Kodiak's financial statements. No law or regulation requires a reference to the service auditor. How should the auditor's report treat the service auditor's work?

- Refer to it, to show that part of the evidence came from another CPA
  > A reference could be misread as dividing responsibility for the opinion or as a qualification, so it is not made in an unmodified opinion.
- Refer to it and state that responsibility is divided with the service auditor
  > A user auditor never divides responsibility with a service auditor. Making reference to another auditor belongs to group audits, with a referred-to auditor of a component.
- [o] Make no reference to it in the auditor's report
  > The user auditor does not refer to the work of a service auditor in a report containing an unmodified opinion, unless law or regulation requires it.
- Refer to it in an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph draws attention to a matter presented in the financial statements. The service auditor's work is not such a matter.

The user auditor remains fully responsible for the opinion, and the SOC report is evidence like any other. In a report containing an unmodified opinion, the user auditor does not refer to the service auditor's work unless law or regulation requires it, because a reference could be misread as dividing responsibility or as a qualification. If a reference is relevant to explaining a modified opinion, the report states that the reference does not diminish the user auditor's responsibility for the opinion.

</MultipleChoice>
