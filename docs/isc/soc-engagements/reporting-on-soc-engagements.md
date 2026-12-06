---
uid: isc-reporting-on-soc-engagements
---

# Reporting on SOC Engagements

All the planning and testing in a SOC engagement ends in a report, and the report is what users actually read. A user auditor deciding how much to rely on a payroll processor, or a customer deciding whether to trust a cloud provider with its data, will look first at the opinion, then at the system description, and then at the exceptions in the test results. The service auditor has to put each of those pieces together correctly.

This chapter covers how complementary user entity controls and subservice organizations show up in the report, the types of opinions and when each is issued, how test results and exceptions are presented in a SOC 2® report, and the overall form and content of SOC 1® and SOC 2® reports. The tasks are at the Remembering and Understanding and Application levels: expect to explain report features and to choose or prepare the right content for a given situation.

---

## The Effect of CUECs on the Report {/* #the-effect-of-cuecs-on-the-report */}

**Complementary user entity controls (CUECs)** are controls that the service organization's system assumes user entities will perform, such as reconciling output reports or removing access for their own departed employees. They appear in three places in the report:

- **The system description** lists them, so users know what is expected of them.
- **The service auditor's report** explains that the description includes CUECs, that the service auditor did not evaluate them, and that the control objectives or criteria can be achieved only if user entities perform them.
- **The opinion itself is conditioned on them.** It says, in effect, that the controls were suitably designed (and, in a Type 2 report, operated effectively) to achieve the objectives **if** user entities applied the complementary controls assumed in the design.

The existence of CUECs does not cause a modified opinion; nearly every SOC report has them. Their effect falls on the users. A user auditor relying on a SOC 1® report must consider whether the client actually performs the CUECs relevant to its audit, and a SOC 2® user should check the same for its own operations.

**Example:** **Grizzly Inc.** outsources payroll to **Bear Co.** Bear Co.'s SOC 1® report lists a CUEC: "User entities reconcile payroll registers to their general ledger each pay period." Before relying on Bear Co.'s controls, Grizzly Inc.'s auditor needs evidence that Grizzly Inc. actually performs that reconciliation. If it does not, the controls described in Bear Co.'s report do not, by themselves, achieve the related control objective for Grizzly Inc.

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 description lists a complementary user entity control (CUEC): user entities remove access to Polar Ledger for their own employees who leave. How does this CUEC affect Honeycomb & Hollow LLP's report?

- The opinion is qualified, because the CUEC was not tested
  > The existence of CUECs never modifies the opinion; nearly every SOC report has them. The service auditor is not expected to test controls that operate at user entities.
- [o] The opinion is conditioned on user entities applying the CUEC
  > The report explains that the description includes CUECs that were not evaluated, and the opinion states that the controls meet the criteria only if user entities apply the complementary controls assumed in the design.
- The results include tests of the CUEC at a sample of user entities
  > CUECs operate at user entities, outside the scope of the examination, so the service auditor does not test them.
- The CUEC has no effect, since it operates outside Polar Inc.
  > The CUEC is listed in the description and referred to in the scope section and the opinion, so it shapes how users must read the report.

CUECs appear in three places: the description lists them, the service auditor's report explains that they were not evaluated and that the criteria can be met only if user entities perform them, and the opinion is conditioned on their being applied. They do not modify the opinion. Their effect falls on users: each user entity, and any user auditor relying on the report, must consider whether the user entity actually performs the CUECs. A Polar customer that never removes departed employees' access has a gap that the report does not cover.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s auditor plans to rely on Bear Co.'s SOC 1® Type 2 report, which contains an unmodified opinion, to reduce control risk for Grizzly's payroll expense. The report lists a CUEC: user entities reconcile payroll registers to their general ledger each pay period. The auditor learns that Grizzly stopped performing the reconciliation in March. What should the auditor conclude?

- Grizzly's auditor can rely on the report, since its opinion is unmodified
  > The opinion is conditioned on user entities applying the CUECs. An unmodified opinion says nothing about whether Grizzly performs them.
- Bear Co.'s service auditor should modify its opinion for the unperformed CUEC
  > The service auditor did not evaluate CUECs and has no reason to modify its opinion. Grizzly's failure affects Grizzly's auditor, not Bear Co.'s report.
- Bear Co.'s controls over payroll registers have a deficiency to report
  > The gap is at Grizzly, the user entity. Bear Co.'s controls may operate as described; they were designed on the assumption that user entities reconcile.
- [o] The report alone cannot support reducing control risk for payroll
  > The controls achieve the related control objective only if user entities perform the CUEC. Grizzly does not, so its auditor cannot use the report as planned and must obtain other evidence.

A SOC 1® opinion is conditioned on user entities applying the complementary controls assumed in the system's design. A user auditor relying on the report must therefore obtain evidence that its client performs the CUECs relevant to the audit. Grizzly stopped reconciling payroll registers in March, so Bear Co.'s controls alone do not achieve the related control objective for Grizzly, and its auditor cannot use the report to reduce control risk for payroll as planned. The auditor plans other procedures instead, such as more extensive substantive tests of payroll expense. Bear Co.'s report and opinion are unaffected.

</MultipleChoice>

---

## Reporting Under the Carve-Out and Inclusive Methods {/* #reporting-under-the-carve-out-and-inclusive-methods */}

The previous chapter explained how management chooses between the two methods for presenting a **subservice organization**. The choice changes the report in specific ways:

| Report Element | Carve-Out Method | Inclusive Method |
|---|---|---|
| **System description** | Identifies the subservice organization, describes the services it provides, and lists the **complementary subservice organization controls (CSOCs)** assumed to operate there | Describes the subservice organization's relevant services, components, and controls, and identifies which parts of the system belong to it |
| **Management's assertion** | Only service organization management's assertion | Assertions from both service organization and subservice organization management |
| **Scope of the service auditor's report** | States that the subservice organization's controls are excluded and were not evaluated | Covers the subservice organization's relevant controls |
| **Opinion** | Conditioned on the CSOCs operating as assumed, as well as on the CUECs | Covers the subservice organization's controls directly |
| **Tests and results** | No tests of the subservice organization's controls (only of the service organization's monitoring of it) | Tests of the subservice organization's controls are included |
| **What users must do** | Obtain separate assurance over the subservice organization, usually its own SOC report | Rely on one report for the whole chain |

CSOCs work like CUECs, one level over: they are controls the service organization assumes its **subservice organization** performs, disclosed but not tested. The carve-out method is the more common in practice, because many subservice organizations, especially large cloud providers, will not take part in their customers' examinations. The inclusive method is most practical when the two organizations are closely related, such as members of the same corporate group, and the subservice organization agrees to participate.

<MultipleChoice>

Bear Co. presents Kingfisher Industries, the subservice organization that hosts its payroll servers, using the inclusive method in its SOC 2® Type 2 report. Which of the following will the report include?

- A list of CSOCs Bear Co. assumes Kingfisher performs, without tests of them
  > Listing complementary subservice organization controls without testing them is the carve-out method. Under the inclusive method, Kingfisher's controls are described and tested.
- A statement that Kingfisher's controls were excluded from the examination
  > Excluding the subservice organization's controls is the carve-out method's scope statement. Under the inclusive method they are included.
- [o] A written assertion from Kingfisher's management as well as Bear Co.'s
  > Under the inclusive method, the subservice organization's controls are part of the subject matter, so its management provides an assertion too.
- A statement that users must obtain separate assurance about Kingfisher
  > Users of a carve-out report look to Kingfisher's own SOC report. An inclusive report covers the whole chain in one report.

Under the inclusive method, the subservice organization's relevant services, components, and controls are described, the service auditor tests its controls along with the service organization's, and subservice organization management provides its own written assertion, so the opinion covers both. The carve-out method is the mirror image: the subservice organization is identified and its services described, the CSOCs are listed but not tested, the scope section states that its controls were excluded, the opinion is conditioned on the CSOCs, and users look to the subservice organization's own report. The inclusive method needs the subservice organization's cooperation, which is why it is the less common choice.

</MultipleChoice>

<MultipleChoice>

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the carve-out method in its SOC 2® Type 2 report. The description lists complementary subservice organization controls (CSOCs) for Kingfisher's physical access and environmental protections, and complementary user entity controls (CUECs) for Bear Co.'s customers. Honeycomb & Hollow LLP's opinion is unmodified. On which complementary controls is the opinion conditioned?

- Only the CUECs that Bear Co.'s user entities perform
  > Under the carve-out method, the opinion is also conditioned on the CSOCs, because Kingfisher's controls were excluded from the examination but are needed to meet the criteria.
- [o] Both the CUECs and the CSOCs assumed at Kingfisher
  > A carve-out opinion states that the controls meet the criteria if user entities apply the CUECs and Kingfisher applies the CSOCs assumed in the design of Bear Co.'s controls.
- Only the CSOCs assumed at Kingfisher
  > The carve-out method adds the CSOCs to the conditions; it does not replace the CUECs, on which every opinion with CUECs in the description is conditioned.
- Neither, since both kinds operate outside Bear Co.
  > Operating outside Bear Co. is why they are not tested, and also why the opinion is conditioned on them: Bear Co.'s controls meet the criteria only together with them.

Under the carve-out method, Kingfisher's controls are excluded from the examination: the description identifies Kingfisher, describes its services, and lists the CSOCs, the scope section states that Kingfisher's controls were not evaluated, and the opinion is conditioned on the CSOCs operating as assumed, as well as on user entities applying the CUECs. Neither condition modifies the opinion. Bear Co.'s customers must check that they perform the CUECs and obtain separate assurance about Kingfisher, usually from Kingfisher's own SOC report.

</MultipleChoice>

---

## Types of Opinions and Report Modifications {/* #types-of-opinions-and-report-modifications */}

In a SOC 1® or SOC 2® report, the service auditor's opinion addresses the same matters as management's assertion: (1) the description (fairly presented in SOC 1®, or presented in accordance with the description criteria in SOC 2®), (2) the suitability of design of the controls, and, in a Type 2 report, (3) their operating effectiveness throughout the period.

| Opinion | When It Is Issued |
|---|---|
| **Unmodified** | The description, design, and (for Type 2) operation all meet the criteria in all material respects |
| **Qualified** | A material problem exists but is confined to a specific part of the report, such as one control objective or one criterion; the rest is fairly stated |
| **Adverse** | The problems are both material and pervasive, so the description or the controls as a whole fail to meet the criteria |
| **Disclaimer** | The service auditor cannot obtain sufficient appropriate evidence, and the possible effects are pervasive, so no opinion is expressed |

The causes of modification and their usual results:

| Cause | Likely Result |
|---|---|
| The description is materially misstated or omits required information | Qualified or adverse, depending on pervasiveness |
| Controls are not suitably designed to achieve a control objective or meet a criterion | Qualified or adverse |
| Deviations show that controls did not operate effectively enough to achieve an objective or meet a criterion (Type 2 only) | Qualified or adverse |
| A scope limitation prevents the service auditor from obtaining sufficient evidence | Qualified or disclaimer, depending on pervasiveness |

Keep the two pervasive outcomes apart. An **adverse** opinion means the service auditor obtained the evidence, and it shows that the description or the controls fail to meet the criteria with pervasive effects; a **disclaimer** means the service auditor could not obtain enough evidence to form an opinion at all. Pervasive control failures that the evidence documents call for an adverse opinion, not a disclaimer.

A deviation in test results does **not** automatically modify the opinion. The question is whether, considering all the evidence (including other controls that address the same objective or criterion), the control objective was still achieved or the criterion still met. A Type 2 report often contains exceptions alongside an unmodified opinion.

When the opinion is modified, a paragraph before the opinion describes all the reasons for the modification, and the opinion is phrased to fit. A qualified opinion in a SOC 2® Type 2 report might read: "In our opinion, except for the effects of the matter giving rise to the modification described in the preceding paragraph, in all material respects... the controls stated in the description operated effectively throughout the period..." The opinion is expressed **directly on the subject matter** (the description and the controls). AT-C 205 requires a qualified or adverse opinion caused by a misstatement to be expressed that way, even if management revises its assertion to acknowledge the problem. A disclaimer, by contrast, does not describe the procedures the service auditor performed, because doing so might overshadow the disclaimer, but it still identifies any deficiencies the service auditor found.

<MultipleChoice>

In Polar Inc.'s SOC 2® Type 2 examination covering security, the service auditor finds that controls over logical access, change management, and security monitoring all failed to operate effectively for most of the period. The failures leave most of the criteria in scope unmet, and the service auditor concludes that their effects are both material and pervasive. The service auditor obtained all the evidence it needed. What opinion on operating effectiveness should it express?

- An unmodified opinion, with every exception listed in the results
  > Exceptions alone do not modify an opinion, but these deviations leave criteria unmet. Listing them under an unmodified opinion would mislead users.
- A qualified opinion, since each failure is in a specific control
  > A qualified opinion fits a material problem confined to one or a few criteria. These failures reach most of the criteria in scope.
- A disclaimer of opinion, since the problems are pervasive
  > A disclaimer is for a pervasive inability to obtain sufficient evidence. The service auditor obtained the evidence, and it shows that the controls failed.
- [o] An adverse opinion, since the effects are material and pervasive
  > When controls fail to meet the criteria and the effects are both material and pervasive, the opinion on operating effectiveness is adverse.

The type of modified opinion depends on the cause and on pervasiveness. Controls that fail to meet the criteria, through design deficiencies or operating deviations, lead to a qualified opinion when the problem is confined to one or a few criteria and an adverse opinion when it is material and pervasive. A disclaimer is reserved for scope limitations whose possible effects are pervasive. Polar's failures span access, change management, and monitoring and leave most of the criteria unmet, so the opinion on operating effectiveness is adverse, with a paragraph before the opinion describing the reasons.

</MultipleChoice>

<MultipleChoice>

In Polar Inc.'s SOC 2® Type 2 examination for Year 1, a database failure destroyed Polar's records of change approvals for March through May, and no other evidence shows whether the changes made in those months were approved. The service auditor concludes that the possible effects on criterion CC8.1 are material but confined to that criterion. Every other test is complete, with no exceptions. What opinion on operating effectiveness should the service auditor express?

- An unmodified opinion, with the missing records described in the results
  > The service auditor could not obtain sufficient evidence for CC8.1 for three months, and the possible effects are material. That calls for a modified opinion, not just a note in the results.
- [o] A qualified opinion, for the possible effects of the missing records
  > A scope limitation whose possible effects are material but confined to one criterion leads to a qualified opinion: except for the possible effects of the matter, the controls operated effectively.
- An adverse opinion, since CC8.1 was not met for three months
  > An adverse opinion rests on evidence that controls failed, with pervasive effects. Here the service auditor does not know whether the changes were approved, and the matter is confined to one criterion.
- A disclaimer of opinion, since evidence could not be obtained
  > A disclaimer is for a scope limitation whose possible effects are pervasive. This one is confined to CC8.1.

The cause and its pervasiveness decide the modification. A scope limitation, an inability to obtain sufficient appropriate evidence, leads to a qualified opinion when its possible effects are material but confined, as here to CC8.1, and to a disclaimer when they are pervasive. Controls that the evidence shows did not operate effectively lead instead to a qualified or adverse opinion. A paragraph before the opinion explains that the approval records for March through May were destroyed, and the opinion reads "except for the possible effects of the matter."

</MultipleChoice>

---

## Preparing Test Results for a SOC 2® Report {/* #preparing-test-results-for-a-soc-2-report */}

A SOC 2® Type 2 report includes the service auditor's **description of the tests of controls and the results**, usually as a separate section. The blueprint asks you to prepare these results, including when a test found an exception.

### What Each Entry Contains {/* #what-each-entry-contains */}

| Column | Content |
|---|---|
| **Criterion** | The Trust Services criterion the control addresses, such as CC6.2 |
| **Control** | The service organization's control, as stated in the description |
| **Test performed** | What the service auditor did, including the nature of the test and the sample tested |
| **Results** | "No exceptions noted," or a factual description of each exception |

The tests themselves are the familiar ones:

| Test | Description | Example |
|---|---|---|
| **Inquiry** | Asking personnel how the control works | Asked the security manager how access reviews are performed |
| **Observation** | Watching the control being performed | Observed a quarterly access review meeting |
| **Inspection** | Examining documents, records, or system settings | Inspected sign-offs for a sample of 25 access reviews |
| **Reperformance** | Performing the control independently | Reperformed the comparison of terminated employees to active accounts for a sample of 20 terminations |

Inquiry alone is never enough to conclude that a control operated effectively. It is always combined with observation, inspection, or reperformance.

<MultipleChoice>

Polar Inc.'s security manager must review and sign off on a report of privileged account activity every week. In Polar's SOC 2® Type 2 report, the result for this control reads "No exceptions noted." Which entry in the test performed column describes a test that supports that result?

- Inquired of the security manager about how the weekly review is performed
  > Inquiry alone never supports a conclusion that a control operated effectively. It must be combined with inspection, observation, or reperformance.
- Inspected the security policy that requires a weekly review and sign-off
  > The policy shows how the control was designed. It gives no evidence that reviews actually took place during the period.
- [o] Inquired of the manager and inspected sign-offs for 10 of the 52 weeks
  > Inquiry combined with inspection of evidence for a sample drawn from the period supports a conclusion on operating effectiveness, and the entry states both the nature of the tests and their extent.
- Obtained management's written representation that every review was done
  > A representation is management's statement, not a test of the control. The results must rest on the service auditor's own procedures.

Each entry in the description of tests gives the criterion, the control, the test performed, and the results. The test performed states the nature of the test (inquiry, observation, inspection, or reperformance) and its extent, such as the number of items tested. Inquiry alone never supports a conclusion that a control operated effectively, a policy shows only the design, and a representation is not a test, so only the inquiry combined with inspection of a sample from across the year supports "No exceptions noted."

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s control: each week, the identity team compares HR's list of terminated employees with the active accounts in Polar's identity system and disables any account that remains. For a sample of 5 weeks, the service auditor obtained both lists as of the date of the team's comparison and carried out the comparison itself, independently of the team's work, to see whether any terminated employee's account had been missed. Which kind of test did the service auditor perform?

- [o] Reperformance of the comparison
  > The service auditor performed the control itself, independently of the identity team, which is reperformance.
- Inspection of the team's sign-offs
  > Inspection examines documents, records, or settings, such as the team's sign-offs on each comparison. The service auditor went further and did the comparison itself.
- Observation of the comparison
  > Observation is watching the control being performed, such as sitting with the identity team while it runs the comparison. The service auditor did the work without the team.
- Inquiry of the identity team
  > Inquiry is asking personnel how the control works. Nothing here involved asking the team.

The four tests of controls are inquiry (asking), observation (watching the control being performed), inspection (examining documents, records, or settings), and reperformance (performing the control independently). Here the service auditor repeated the identity team's comparison on its own, so the test performed column would read something like "Reperformed the comparison of terminated employees to active accounts for a sample of 5 weeks." Reperformance gives direct evidence that the control achieved its purpose, rather than evidence that someone signed off on it.

</MultipleChoice>

### Results With and Without Exceptions {/* #results-with-and-without-exceptions */}

| Criterion | Control | Test Performed | Results |
|---|---|---|---|
| CC6.1 | Access to production systems requires multi-factor authentication | Inspected the authentication settings for all production servers | No exceptions noted |
| CC7.2 | Security events are monitored with a SIEM tool that alerts on anomalies | Inspected the SIEM alert rules and, for a sample of 25 days, evidence that alerts were reviewed | No exceptions noted |
| CC6.2 | Access is removed within 24 hours of an employee's termination | Inspected access removal records for a sample of 30 employees terminated during the period | **Exception noted:** For 3 of the 30 terminations sampled, access was removed 2 to 5 days after termination |

When an exception is found, the results should state **how many items were tested** and the **number and nature of the deviations**, factually and without minimizing them. The service auditor also investigates the cause of each deviation and considers its effect on whether the criterion was met; that evaluation shapes the opinion. [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md#writing-the-test-result) works through that evaluation and writes results for exceptions that do and do not change the opinion.

**Management's responses** to exceptions, such as "we installed automated termination triggers on September 1," are management's statements, not the service auditor's findings. They do not belong in the service auditor's test results. If management wants to include them, they usually go in a separate section of other information provided by the service organization, which the service auditor reads for material inconsistencies but does not cover in the opinion.

**Example:** The service auditor for **Illini Security**, a managed security provider, finds that 2 of 25 sampled terminations had access removed 25 to 48 hours after termination, against a 24-hour requirement. The results column reads: "Exception noted: For 2 of the 25 terminations sampled, access was removed between 25 and 48 hours after termination." The exception alone does not modify the opinion; the service auditor evaluates whether CC6.2 was still met.

<MultipleChoice>

Polar Inc.'s operations team must review backup job results every business day. In Polar's SOC 2® Type 2 examination, the service auditor first inspected evidence of review for 30 days and found 1 day with none: the reviewer was on leave and no backup reviewer had been assigned. It then inspected 20 more days, found no further deviations, and concluded that the criterion was met. Which entry should appear in the results column?

- [o] Exception noted. For 1 of the 50 days sampled, there was no evidence of review.
  > The entry states the extent of testing, every day inspected including the extension, and the number and nature of the deviation, in factual terms.
- Exception noted. For 1 of the 30 days first sampled, there was no evidence of review.
  > This gives the extent of the first sample only. The number of items tested includes the 20 days added when the sample was extended.
- No exceptions noted. The 20 days added to the sample showed no further deviations.
  > Every deviation is reported, even when the service auditor extends its testing and concludes that the criterion was met.
- Exception noted. For 1 day, the review was skipped, which was within the tolerable rate.
  > The entry omits the number of items tested, and "within the tolerable rate" is the service auditor's conclusion, which does not belong in the factual results.

When a test finds deviations, the results state the extent of the testing, including the number of items tested, and the number and nature of the deviations, even when the service auditor concludes that the criterion was met. When the service auditor extends a sample after finding a deviation, the extent covers every item tested: 30 days plus 20 days, or 50 days. The cause, a reviewer on leave with no backup assigned, may be added to help users, but conclusions about whether the deviation matters belong in the service auditor's evaluation and opinion, not in the results.

</MultipleChoice>

---

## Form and Content of SOC 1® and SOC 2® Reports {/* #form-and-content-of-soc-1-and-soc-2-reports */}

SOC reports are commonly organized in the sections below. The numbering is convention, not a requirement, but the content is consistent.

### SOC 1® Report {/* #soc-1-report */}

| Section | Title | Contents |
|---|---|---|
| **I** | Independent Service Auditor's Report | Scope, responsibilities, inherent limitations, and the opinion on fair presentation of the description, suitability of design, and (Type 2) operating effectiveness |
| **II** | Management's Assertion | Management's written assertion about the description and the controls |
| **III** | Description of the System | Services provided, classes of transactions, processing procedures, records and reports, control objectives and controls, CUECs, and subservice organizations (with CSOCs under the carve-out method) |
| **IV** | Control Objectives, Controls, and Tests | The control objectives and related controls; in a Type 2 report, the tests of controls and results |
| **V** | Other Information (optional) | Information from management not covered by the opinion, such as responses to exceptions |

The service auditor's report in Section I ends by restricting its use to the specified parties: management of the service organization, user entities of the system (as of the date, in a Type 1 report, or during some or all of the period, in a Type 2 report), and the auditors who audit those user entities' financial statements. These parties are expected to understand the system well enough to consider the report, together with information about the user entities' own controls, in assessing the risks of material misstatement. Prospective customers are not among them, unlike in a SOC 2® report, whose specified parties may include prospective user entities.

<MultipleChoice>

Honeycomb & Hollow LLP is issuing its report on Bear Co.'s SOC 1® Type 2 examination for the year ended September 30, Year 2. Bear Co. hopes to show the report to employers it is courting as new clients. To whom should the report restrict its use?

- Bear Co.'s management and its board of directors only
  > The report exists for user entities and their auditors, so restricting it to Bear Co.'s own management and board would exclude its main users.
- Bear Co.'s management, user entities, their auditors, and prospective user entities
  > Prospective user entities may be specified parties of a SOC 2® report, but a SOC 1® report is for user entities of the system during the period and their auditors.
- Any party Bear Co. chooses, since the opinion is unmodified
  > The opinion does not change a SOC 1® report's restricted use. General-use reports, such as a SOC 3® report, address other subject matter.
- [o] Bear Co.'s management, its user entities during the period, and their auditors
  > A SOC 1® Type 2 report is restricted to the service organization's management, user entities during some or all of the period, and their auditors, who use it in assessing the risks of material misstatement.

A SOC 1® report is a restricted-use report. The service auditor's report closes with a paragraph limiting its use to management of the service organization, user entities of the system during some or all of the period (or as of the date, in a Type 1 report), and their auditors, who have enough understanding to consider it, along with information about the user entities' own controls, in assessing the risks of material misstatement in user entities' financial statements. The employers Bear Co. hopes to sign are not user entities yet, so they are not among the specified parties.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s auditor obtains Bear Co.'s SOC 1® Type 2 report on its payroll system, organized in the usual five sections. Before relying on Bear Co.'s controls, the auditor wants the list of complementary user entity controls that Grizzly itself must perform. In which section of the report should the auditor look?

- Section I, Independent Service Auditor's Report
  > The service auditor's report explains that the description includes CUECs, that they were not evaluated, and that the opinion is conditioned on them, but it does not list them.
- Section II, Management's Assertion
  > Management's assertion states its conclusions about the description and the controls. The CUECs themselves are part of the description.
- [o] Section III, Description of the System
  > The description lists the services, processing procedures, control objectives and controls, CUECs, and subservice organizations, so users know what is expected of them.
- Section V, Other Information
  > Other information is management's additional material that the opinion does not cover, such as responses to exceptions. CUECs belong in the description, which the opinion does cover.

A SOC 1® report is commonly organized as the service auditor's report (Section I), management's assertion (Section II), the description of the system (Section III), the control objectives, controls, and tests (Section IV), and optional other information (Section V). The CUECs are listed in the description, so user entities and their auditors can see which controls the user entities must perform. The service auditor's report refers to them and conditions the opinion on them, and Grizzly's auditor must then consider whether Grizzly performs them.

</MultipleChoice>

### SOC 2® Report {/* #soc-2-report */}

| Section | Title | Contents |
|---|---|---|
| **I** | Independent Service Auditor's Report | Scope, responsibilities, inherent limitations, and the opinion on the description, suitability of design, and (Type 2) operating effectiveness against the applicable Trust Services Criteria |
| **II** | Management's Assertion | Management's assertion that the description follows the description criteria and that the controls provide reasonable assurance of achieving the service commitments and system requirements |
| **III** | Description of the System | Services, principal service commitments and system requirements, the five system components, relevant system incidents, the applicable criteria and related controls, CUECs, subservice organizations and CSOCs, and (Type 2) significant changes |
| **IV** | Criteria, Controls, Tests, and Results | The applicable criteria mapped to the related controls; in a Type 2 report, the tests and results |
| **V** | Other Information (optional) | Management's additional information, not covered by the opinion |

Section V is where management may put information that is not part of the description of the system during the period, such as its responses to exceptions or plans for future changes. The service auditor reads it for material inconsistencies with the description and the test results and asks management to correct any, but the opinion does not cover it, and the service auditor's report says that it expresses no opinion on that information.

<MultipleChoice>

After the service auditor found late removals of access in Polar Inc.'s SOC 2® Type 2 examination for Year 1, Polar installed automated termination triggers in February, Year 2. Management wants the report to explain that fix and to describe a move to a new data center it plans for Year 3. Where in the report should this information appear?

- In the description of the system, covered by the opinion on the description
  > The description presents the system during Year 1. A Year 2 fix and Year 3 plans are not part of that system, and placing them there would invite users to read them as covered by the opinion.
- In the results column, after each exception it addresses
  > The results are the service auditor's factual findings. Management's responses are management's statements and do not belong there.
- [o] In a separate section of other information that the opinion does not cover
  > Management's responses and plans go in a separate section of other information provided by the service organization. The service auditor reads it for material inconsistencies but expresses no opinion on it.
- Nowhere, since a SOC 2® report may contain no information from management
  > Management's assertion and the description are both management's information. The report may also include other information, set apart from what the opinion covers.

A SOC 2® opinion covers the description of the system during the period and the controls stated in it. Information that management adds beyond that, such as responses to exceptions and plans for the future, goes in a separate section of other information provided by the service organization, usually the fifth. The service auditor reads it for material inconsistencies with the description and the test results, asks management to correct any, and states in its report that it expresses no opinion on that information.

</MultipleChoice>

### The Service Auditor's Report {/* #the-service-auditors-report */}

Deciding the appropriate form and content of the report comes down to including the right elements. A SOC 2® Type 2 report from the service auditor typically contains:

1. A **title** that includes the word "independent."
2. An **addressee**, usually the service organization's management or board.
3. A **scope** section identifying the description, the period, the criteria, and how CUECs, subservice organizations, and any other information are treated.
4. The **service organization's responsibilities** for the description, the assertion, the controls, and the commitments.
5. The **service auditor's responsibilities**, including that the examination was conducted under AICPA attestation standards to obtain reasonable assurance, and that the service auditor is required to be independent and to meet its other ethical responsibilities.
6. The **inherent limitations** of controls, including the risk of projecting conclusions to future periods.
7. A reference to the **description of tests of controls** and their results.
8. The **opinion**.
9. A **restricted use** paragraph naming the specified parties.
10. The firm's **signature**, its **city and state**, and the **report date**.

A Type 1 report omits the operating effectiveness opinion and the tests of operating effectiveness. A SOC 3® report is much shorter: a general-use report with the service auditor's opinion, management's assertion, and a brief description of the system and its boundaries, without a detailed description or test results.

<MultipleChoice>

Polar Inc. receives both a SOC 2® Type 2 report and a SOC 3® report from Honeycomb & Hollow LLP on the same system for the same period. Which of the following appears in the SOC 2® Type 2 report but not in the SOC 3® report?

- Management's written assertion about the controls
  > Both reports include management's assertion. In a SOC 3® report it is a single statement that the controls were effective throughout the period.
- The service auditor's opinion on the controls
  > Both reports contain an opinion. The SOC 3® opinion addresses whether the controls were effective, without the detail of a SOC 2® report.
- A description of the boundaries of the system
  > A SOC 3® report includes a brief description of the system and its boundaries, although not the detailed description of a SOC 2® report.
- [o] The tests of controls and their results
  > A SOC 2® Type 2 report describes each test of controls and its results, including any exceptions. A SOC 3® report, written for general use, leaves them out.

A SOC 3® report covers the same system and criteria as a SOC 2® report but is written for general use, so it can be posted on a website. It contains the service auditor's opinion, management's assertion, and a brief description of the system and its boundaries. It leaves out what makes a SOC 2® report a restricted-use document: the detailed description of the system, including CUECs and subservice organization details, and the service auditor's description of the tests of controls and their results.

</MultipleChoice>

<MultipleChoice>

In September, Year 2, Grizzly Inc. reads Polar Inc.'s SOC 2® Type 2 report for the year ended December 31, Year 1, which contains unmodified opinions. Grizzly's controller concludes that Polar's controls must be operating effectively now. Which part of the service auditor's report warns against that conclusion?

- The restricted use paragraph naming the specified parties
  > The restricted use paragraph limits who may use the report. It says nothing about relying on the conclusions for later periods.
- [o] The section on the inherent limitations of controls
  > The inherent limitations section notes the limits of any system of internal control, such as human error and circumvention, and warns that projecting conclusions to future periods is risky, because controls may become inadequate or compliance with them may deteriorate.
- The statement of the service organization's responsibilities
  > That section sets out management's responsibility for the description, the assertion, the controls, and the commitments. It does not address later periods.
- The description of the tests of controls and their results
  > The tests show what the service auditor did during Year 1 and what it found. They do not warn about relying on the results for later periods.

Every SOC 2® service auditor's report includes a section on inherent limitations. It notes that the description serves the common needs of a broad range of users, that any system of internal control has inherent limitations, including the possibility of human error and the circumvention of controls, and that projecting any conclusions about the controls to future periods is subject to the risk that controls may become inadequate because of changes in conditions or that the degree of compliance with policies or procedures may deteriorate. Polar's Type 2 opinion covers Year 1 only; Grizzly needs other evidence about Polar's controls since then.

</MultipleChoice>

### SOC 1® and SOC 2® Compared {/* #soc-1-and-soc-2-compared */}

| Dimension | SOC 1® | SOC 2® |
|---|---|---|
| **Standard** | AT-C 320 (with AT-C 105 and 205), and the SOC 1® guide | AT-C 105 and 205, with the SOC 2® guide |
| **Criteria** | Control objectives relevant to user entities' ICFR | Trust Services Criteria (security, plus any other categories selected) and the description criteria |
| **Primary users** | User auditors and user entity management | User entities and other specified parties: customers, business partners, regulators |
| **Use** | Restricted (Type 1 and Type 2) | Restricted (Type 1 and Type 2); SOC 3® is the general-use alternative |
| **Supports a financial statement audit?** | Yes, directly | Not designed to; it addresses operational and compliance concerns |

**Example:** **Kingfisher Industries** runs its accounting on a cloud ERP application and receives two reports from the provider. Its external auditor uses the **SOC 1®** report to evaluate controls relevant to financial reporting, such as controls over automated calculations, interfaces, and changes to the application. Kingfisher's IT governance team uses the **SOC 2®** report to evaluate the provider's security, availability, and confidentiality controls.

<MultipleChoice>

Kingfisher Industries receives two reports on the cloud ERP application it uses for its accounting: a SOC 1® Type 2 report and a SOC 2® Type 2 report. Against what are the provider's controls evaluated in the SOC 1® report and in the SOC 2® report, respectively?

- [o] Control objectives specified by management; the Trust Services Criteria
  > A SOC 1® report measures controls against control objectives that service organization management specifies, relevant to user entities' financial reporting. A SOC 2® report measures them against the Trust Services Criteria.
- The Trust Services Criteria; control objectives specified by management
  > This reverses the two. Management writes its own control objectives in SOC 1®; the AICPA's Trust Services Criteria are the criteria for SOC 2®.
- Control objectives specified by management; the description criteria in DC section 200
  > The description criteria are the criteria for the SOC 2® description of the system. The controls themselves are evaluated against the Trust Services Criteria.
- The 17 principles of the COSO framework; the Trust Services Criteria
  > COSO's principles are restated within the SOC 2® common criteria, but a SOC 1® report does not evaluate controls against them. It uses the control objectives that management specifies.

The two kinds of examination differ first in their criteria. A SOC 1® engagement, under AT-C section 320, evaluates controls against control objectives that management specifies, which must be reasonable given the services that affect user entities' financial reporting. A SOC 2® engagement evaluates controls against the Trust Services Criteria for security and any other categories in scope, and evaluates the description against the description criteria in DC section 200. That is why Kingfisher's external auditor uses the SOC 1® report and its IT governance team the SOC 2® report.

</MultipleChoice>

<MultipleChoice>

Polar Inc. engages Honeycomb & Hollow LLP to perform a SOC 2® Type 2 examination of its cloud accounting platform, covering security and availability. Polar also receives a SOC 1® report on the same platform each year. Under which professional standards does Honeycomb & Hollow perform the SOC 2® examination?

- [o] AT-C sections 105 and 205, with the SOC 2® guide
  > SOC 2® examinations are attestation engagements under the general requirements of AT-C section 105 and the examination requirements of AT-C section 205, applied through the AICPA's SOC 2® guide.
- AT-C section 320, with AT-C sections 105 and 205
  > AT-C section 320 governs SOC 1® engagements, which address controls relevant to user entities' financial reporting. It does not apply to a SOC 2® examination.
- The AU-C sections for audits of financial statements
  > The AU-C sections govern audits of financial statements. A SOC examination is an attestation engagement on a system and its controls, not an audit.
- AT-C section 215 for agreed-upon procedures
  > An agreed-upon procedures engagement reports findings without an opinion. A SOC 2® examination ends in an opinion, so it is performed under the examination standards.

SOC 1® engagements are performed under AT-C section 320, together with the general requirements of AT-C sections 105 and 205, and the SOC 1® guide. SOC 2® examinations, like SOC 3® and SOC for Cybersecurity examinations, are performed under AT-C sections 105 and 205, with an AICPA guide for each. Polar's SOC 1® report on the same platform does not change the standards that govern its SOC 2® examination.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| CUECs | Listed in the description, not tested, and built into the opinion's wording; their existence does not modify the opinion |
| Carve-out reporting | Subservice controls excluded; CSOCs listed; opinion conditioned on them; most common method |
| Inclusive reporting | Subservice controls included and tested; the subservice organization also asserts |
| Opinions | Unmodified, qualified (material but confined), adverse (material and pervasive), disclaimer (pervasive scope limitation) |
| Test results | Criterion, control, test performed, results; exceptions state items tested and number and nature of deviations; management responses belong in other information |
| Report form | Service auditor's report, management's assertion, system description, tests and results, optional other information |

---

## Practice Questions {/* #practice-questions */}

**1.** **Illini Entertainment** relies on a SOC 1® Type 2 report from its payroll provider. The report lists a CUEC requiring user entities to review and approve payroll exception reports weekly. What should Illini Entertainment's external auditor do?

- A. Accept the SOC 1® report without further work, because the opinion is unmodified
- B. Ask the service auditor to test the CUEC next year
- C. Test whether Illini Entertainment actually reviews and approves the exception reports weekly
- D. Modify the audit opinion because a CUEC exists

**2.** A service organization uses a cloud infrastructure provider as a subservice organization and reports under the **carve-out method**. How does the subservice organization appear in the SOC 2® report?

- A. Its controls are tested and the results appear with the other tests
- B. It is not mentioned anywhere in the report
- C. The description identifies it and lists CSOCs, but its controls are not tested
- D. The service auditor issues a separate opinion on it

**3.** In a SOC 2® Type 2 examination, the service auditor inspects access removal records for 40 terminated employees and finds that 12 kept access for more than 72 hours, against a 24-hour policy. What is the most likely effect?

- A. None, because fewer than half of the items were exceptions
- B. The exceptions are listed in the results, but the opinion is unmodified because management has since fixed the process
- C. The service auditor evaluates whether the 30% deviation rate means the related criterion was not met, which would call for a qualified or adverse opinion
- D. The service auditor must disclaim an opinion

:::tip[Answers]

1. **C.** CUECs are outside the service auditor's testing but necessary for the control objectives to be achieved. The user auditor must obtain evidence that the client performs the CUEC before relying on the service organization's controls.

2. **C.** Under the carve-out method, the description identifies the subservice organization and lists the CSOCs assumed to operate there, but its controls are excluded from the examination, and the opinion is conditioned on those CSOCs.

3. **C.** A 30% deviation rate (12 of 40) is high. The service auditor must evaluate whether the deviations mean the related criterion was not met; if so, the opinion is qualified if the problem is confined, or adverse if it is pervasive. Remediation after the fact does not erase deviations during the period (so B is wrong), and nothing here limits the scope of the examination (so D is wrong).

:::
