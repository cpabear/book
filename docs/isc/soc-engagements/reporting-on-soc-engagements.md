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

### Results With and Without Exceptions {/* #results-with-and-without-exceptions */}

| Criterion | Control | Test Performed | Results |
|---|---|---|---|
| CC6.1 | Access to production systems requires multi-factor authentication | Inspected the authentication settings for all production servers | No exceptions noted |
| CC7.2 | Security events are monitored with a SIEM tool that alerts on anomalies | Inspected the SIEM alert rules and, for a sample of 25 days, evidence that alerts were reviewed | No exceptions noted |
| CC6.2 | Access is removed within 24 hours of an employee's termination | Inspected access removal records for a sample of 30 employees terminated during the period | **Exception noted:** For 3 of the 30 terminations sampled, access was removed 2 to 5 days after termination |

When an exception is found, the results should state **how many items were tested** and the **number and nature of the deviations**, factually and without minimizing them. The service auditor also investigates the cause of each deviation and considers its effect on whether the criterion was met; that evaluation shapes the opinion. [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md#writing-the-test-result) works through that evaluation and writes results for exceptions that do and do not change the opinion.

**Management's responses** to exceptions, such as "we installed automated termination triggers on September 1," are management's statements, not the service auditor's findings. They do not belong in the service auditor's test results. If management wants to include them, they usually go in a separate section of other information provided by the service organization, which the service auditor reads for material inconsistencies but does not cover in the opinion.

**Example:** The service auditor for **Illini Security**, a managed security provider, finds that 2 of 25 sampled terminations had access removed 25 to 48 hours after termination, against a 24-hour requirement. The results column reads: "Exception noted: For 2 of the 25 terminations sampled, access was removed between 25 and 48 hours after termination." The exception alone does not modify the opinion; the service auditor evaluates whether CC6.2 was still met.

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

### SOC 2® Report {/* #soc-2-report */}

| Section | Title | Contents |
|---|---|---|
| **I** | Independent Service Auditor's Report | Scope, responsibilities, inherent limitations, and the opinion on the description, suitability of design, and (Type 2) operating effectiveness against the applicable Trust Services Criteria |
| **II** | Management's Assertion | Management's assertion that the description follows the description criteria and that the controls provide reasonable assurance of achieving the service commitments and system requirements |
| **III** | Description of the System | Services, principal service commitments and system requirements, the five system components, relevant system incidents, the applicable criteria and related controls, CUECs, subservice organizations and CSOCs, and (Type 2) significant changes |
| **IV** | Criteria, Controls, Tests, and Results | The applicable criteria mapped to the related controls; in a Type 2 report, the tests and results |
| **V** | Other Information (optional) | Management's additional information, not covered by the opinion |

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

### SOC 1® and SOC 2® Compared {/* #soc-1-and-soc-2-compared */}

| Dimension | SOC 1® | SOC 2® |
|---|---|---|
| **Standard** | AT-C 320 (with AT-C 105 and 205), and the SOC 1® guide | AT-C 105 and 205, with the SOC 2® guide |
| **Criteria** | Control objectives relevant to user entities' ICFR | Trust Services Criteria (security, plus any other categories selected) and the description criteria |
| **Primary users** | User auditors and user entity management | User entities and other specified parties: customers, business partners, regulators |
| **Use** | Restricted (Type 1 and Type 2) | Restricted (Type 1 and Type 2); SOC 3® is the general-use alternative |
| **Supports a financial statement audit?** | Yes, directly | Not designed to; it addresses operational and compliance concerns |

**Example:** **Kingfisher Industries** runs its accounting on a cloud ERP application and receives two reports from the provider. Its external auditor uses the **SOC 1®** report to evaluate controls relevant to financial reporting, such as controls over automated calculations, interfaces, and changes to the application. Kingfisher's IT governance team uses the **SOC 2®** report to evaluate the provider's security, availability, and confidentiality controls.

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
