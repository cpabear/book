---
uid: isc-planning-and-performing-soc-engagements
---

# Planning and Performing SOC Engagements

Companies hand more and more of their work to outside providers: payroll to a payroll processor, servers to a cloud host, claims to a third-party administrator. Each customer, and each customer's auditor, needs to know whether the provider's controls work, but hundreds of customers cannot all inspect the same provider. A **System and Organization Controls (SOC) report** solves the problem: one independent CPA examines the provider's system and controls, and the report serves all of its customers.

This chapter covers the work before and during a SOC examination. It starts with the parties and the types of SOC reports, then the Trust Services Criteria and management's assertions. It moves on to planning matters (independence, materiality, risk assessment, and subservice organizations), then the system itself: service commitments and system requirements, the system description (covered in depth in [The System Description](./the-system-description.md)), and complementary user entity controls. It ends with reporting mechanisms, testing operating effectiveness, written representations, and events after the period. The blueprint tests Area III at the Remembering and Understanding and Application levels. For SOC 1® engagements the exam covers planning, certain procedures, and reporting, but not the testing of controls over financial reporting itself.

---

## The Parties {/* #the-parties */}

| Party | Role | Example |
|---|---|---|
| **Service organization** | Provides services to other entities; its system and controls are the subject of the report | **Bear Co.**, a payroll processor |
| **User entity** | A customer of the service organization | A small business that uses Bear Co. for payroll |
| **User auditor** | The auditor of a user entity's financial statements, who uses a SOC 1® report as audit evidence | The small business's CPA firm |
| **Service auditor** | The CPA who examines and reports on the service organization's system and controls | The firm Bear Co. engages for its SOC report |
| **Subservice organization** | A vendor of the service organization whose controls, together with the service organization's, are needed to achieve the objectives | **Kingfisher Industries**, which hosts Bear Co.'s servers |

<MultipleChoice>

Grizzly Inc. outsources its payroll to Bear Co., whose payroll servers are hosted by Kingfisher Industries. Bear Co. engages Honeycomb & Hollow LLP to examine its payroll system and issue a SOC 1® Type 2 report. Grizzly's financial statements are audited by a different CPA firm, which obtains Bear Co.'s SOC 1® report and reads the tests of controls in it to assess control risk over payroll. Which role does the CPA firm that audits Grizzly play in this arrangement?

- Service auditor
  > The service auditor is the CPA that examines and reports on the service organization's system and controls, here Honeycomb & Hollow. Reading the report does not make a firm the service auditor.
- Subservice organization
  > A subservice organization is a vendor of the service organization whose controls are needed to achieve the objectives, such as Kingfisher, which hosts Bear Co.'s servers.
- [o] User auditor
  > A user auditor audits a user entity's financial statements and uses the SOC 1® report as audit evidence, which is what Grizzly's CPA firm does.
- User entity
  > The user entity is the service organization's customer, here Grizzly itself, not the firm that audits it.

Bear Co. provides payroll services and is the service organization whose system and controls are the subject of the report. Grizzly, its customer, is a user entity. Kingfisher, whose hosting controls are needed together with Bear Co.'s, is a subservice organization. Honeycomb & Hollow, which examines Bear Co.'s controls, is the service auditor. The CPA firm that audits Grizzly's financial statements and uses the SOC 1® report as audit evidence is the user auditor.

</MultipleChoice>

---

## Types of SOC Reports {/* #types-of-soc-reports */}

The blueprint asks you to recall the purpose and intended users of four kinds of report:

| Report | Subject Matter | Criteria | Intended Users |
|---|---|---|---|
| **SOC 1®** | Controls at a service organization relevant to user entities' internal control over financial reporting (ICFR) | Control objectives specified by management, evaluated under AT-C 320 | **Restricted**: management of the service organization, user entities, and user auditors |
| **SOC 2®** | Controls at a service organization relevant to security, availability, processing integrity, confidentiality, or privacy | Trust Services Criteria, and Description Criteria (DC 200) for the system description | **Restricted**: management, user entities, and other specified parties with enough knowledge to understand it, such as business partners, prospective customers, and regulators |
| **SOC 3®** | The same subject as SOC 2®, without the detailed description or tests | Trust Services Criteria | **General use**: anyone; often posted on a company's website |
| **SOC for Cybersecurity** | An entity's whole cybersecurity risk management program; any entity, not just a service organization | Description criteria for the program, and control criteria such as the Trust Services Criteria | **General use**: boards, investors, analysts, business partners |

SOC 1® engagements are performed under AT-C section 320, together with the general requirements of AT-C sections 105 and 205. SOC 2®, SOC 3®, and SOC for Cybersecurity engagements are examinations under AT-C sections 105 and 205, with AICPA guides for each. The AICPA also offers SOC for Supply Chain, an examination of an entity's controls over a system that produces, manufactures, or distributes products, using the Trust Services Criteria. The blueprint does not list it.

SOC 1® and SOC 2® reports come in two types:

| Attribute | Type 1 | Type 2 |
|---|---|---|
| **Covers** | A **point in time** (as of a specific date) | A **period of time**, commonly 6 to 12 months |
| **Opinion addresses** | The description and the **suitability of design** of controls | The description, the suitability of design, **and the operating effectiveness** of controls throughout the period |
| **Testing** | Procedures to confirm the controls exist and are designed suitably | Tests of controls (inquiry, observation, inspection, reperformance) across the period, usually on samples |

:::warning

A Type 1 report says nothing about whether controls **operated** effectively. A user auditor who plans to rely on a service organization's controls to reduce control risk generally needs a **Type 2** report covering a period that overlaps the user entity's fiscal year.

:::

<MultipleChoice>

Illini Entertainment outsources its payroll processing to Bear Co. Illini Entertainment's auditor plans to rely on Bear Co.'s controls over payroll processing to reduce control risk in the audit of Illini Entertainment's financial statements for the year ended December 31, Year 2. Which report from Bear Co.'s service auditor would best support that plan?

- [o] A SOC 1® Type 2 report for the year ended December 31, Year 2
  > A SOC 1® report addresses controls relevant to user entities' internal control over financial reporting, and a Type 2 report gives an opinion on operating effectiveness throughout a period, here one that matches the year under audit.
- A SOC 1® Type 1 report as of December 31, Year 2
  > A Type 1 report covers only the description and the suitability of design at a point in time. It gives no evidence that the controls operated during the year, which reliance requires.
- A SOC 2® Type 2 report for the year ended December 31, Year 2
  > A SOC 2® report addresses security, availability, and the other Trust Services categories, not controls over financial reporting. It is not designed to support a financial statement audit.
- A SOC 3® report for the year ended December 31, Year 2
  > A SOC 3® report is a short general-use report with no detailed description and no tests of controls, so it gives a user auditor too little to assess control risk.

A user auditor who wants to rely on a service organization's controls needs evidence that the controls relevant to the audit operated effectively during the period under audit. A SOC 1® Type 2 report provides it: an opinion on the description, the design, and the operating effectiveness of controls over the services that affect user entities' financial reporting, for a period that overlaps the user entity's fiscal year. A Type 1 report stops at design, and SOC 2® and SOC 3® reports address the Trust Services categories rather than financial reporting. The auditor would also check that Illini Entertainment performs any complementary user entity controls the report lists.

</MultipleChoice>

<MultipleChoice>

Polar Inc. runs Polar Ledger, a cloud accounting platform. Its sales team asks for a report from Honeycomb & Hollow LLP on Polar Ledger's controls over security and availability that Polar can post on its public website, where prospective customers and anyone else can read it. Which report fits that purpose?

- A SOC 1® Type 2 report
  > A SOC 1® report addresses controls relevant to user entities' financial reporting, not security and availability, and its use is restricted to Polar's management, its user entities, and their auditors.
- [o] A SOC 3® report
  > A SOC 3® report covers the same Trust Services categories as a SOC 2® report but leaves out the detailed description and tests, so it is a general-use report that Polar can post for anyone to read.
- A SOC 2® Type 1 report
  > A SOC 2® report addresses security and availability, but it is a restricted-use report for specified parties with enough knowledge to understand it, not for anyone who visits a website.
- A SOC 2® Type 2 report
  > Adding operating effectiveness does not lift the restriction. A SOC 2® Type 2 report, with its detailed description and tests of controls, is still meant only for specified parties.

The intended users decide the report. SOC 1® and SOC 2® reports are restricted-use: a SOC 1® report to the service organization's management, its user entities, and their auditors, and a SOC 2® report to management, user entities, and other specified parties who understand the system, which can include prospective customers. A SOC 3® report addresses the same Trust Services categories as a SOC 2® report without the detailed description and the tests of controls, which is why it can be a general-use report posted on a website. Prospective customers who want the detail can ask to be specified parties of Polar's SOC 2® report; the public at large cannot.

</MultipleChoice>

---

## The Trust Services Criteria {/* #the-trust-services-criteria */}

The **Trust Services Criteria (TSC)** are criteria issued by the AICPA's Assurance Services Executive Committee for evaluating controls over **security, availability, processing integrity, confidentiality, and privacy**. They are the measuring stick in SOC 2® and SOC 3® engagements, and they can serve as control criteria in SOC for Cybersecurity.

The criteria are not limited to service organizations. A practitioner can be engaged to report, using the TSC, on controls within a service organization's system, on an entity's cybersecurity risk management program, on a system that produces or distributes products, or on controls at any level of an entity: the whole entity, a division or unit, a single function, or a particular type of information.

<MultipleChoice>

Grizzly Inc. provides no services to other entities. Its audit committee wants a CPA to examine whether the controls in Grizzly's accounts payable department, which holds vendors' confidential banking details, were effective in meeting the confidentiality criteria throughout Year 2. Can the CPA use the Trust Services Criteria as the criteria for this engagement?

- No, because the criteria apply only to a service organization's system
  > The criteria are not limited to service organizations. A practitioner can use them for controls within an entity's own operations as well as for a service organization's system.
- No, because the criteria can be applied only to an entity as a whole
  > Controls across a whole entity are one possible subject matter, but so are controls at a division or unit, at a single function, or over a particular type of information.
- Yes, but only within an examination of its cybersecurity risk management program
  > A cybersecurity risk management program is one subject matter the criteria can address. They can also be used on their own, for controls at a single function.
- [o] Yes, because the criteria can address a single function of an entity
  > The Trust Services Criteria can be applied to controls at any level of an entity, including a single function such as accounts payable or a particular type of information such as vendors' banking details.

The Trust Services Criteria are not tied to SOC 2® reports. A practitioner can be engaged to report, using them, on controls within a service organization's system, on an entity's cybersecurity risk management program, on a system that produces, manufactures, or distributes products, or on controls at any level of an entity: the whole entity, a division or unit, a single function, or a particular type of information. Grizzly's accounts payable department is a single function, and the confidentiality of vendors' banking details is a category the criteria address, so the CPA can use them.

</MultipleChoice>

### How the Criteria Are Organized {/* #how-the-criteria-are-organized */}

```mermaid
graph LR
    A["Trust Services<br/>Criteria"] --> B["Common criteria<br/>CC1-CC9"]
    A --> C["Additional specific<br/>criteria"]
    B --> B1["COSO-based criteria<br/>CC1-CC5"]
    B --> B2["Supplemental criteria<br/>CC6-CC9"]
    C --> C1["Availability A1"]
    C --> C2["Processing integrity PI1"]
    C --> C3["Confidentiality C1"]
    C --> C4["Privacy P1-P8"]
```

The **common criteria** apply in every SOC 2® engagement. They are the complete criteria for the security category and the foundation for every other category. They have two parts.

**CC1 through CC5** follow the COSO *Internal Control - Integrated Framework* (2013): each of COSO's 17 principles appears as a criterion, grouped by COSO's five components.

| COSO Component | Criteria | Topics |
|---|---|---|
| **Control environment** | CC1.1-CC1.5 | Integrity and ethics, board oversight, structure and authority, competence, accountability |
| **Communication and information** | CC2.1-CC2.3 | Quality information, internal communication, external communication |
| **Risk assessment** | CC3.1-CC3.4 | Objectives, risk identification and analysis, fraud risk, significant changes |
| **Monitoring activities** | CC4.1-CC4.2 | Ongoing and separate evaluations, communicating deficiencies |
| **Control activities** | CC5.1-CC5.3 | Selecting control activities, general controls over technology, policies and procedures |

**CC6 through CC9** are **supplemental criteria**. They add detail that COSO's principles do not spell out but that matters for security: CC6 for logical and physical access, CC7 for system operations (detecting and responding to security events), CC8 for change management, and CC9 for risk mitigation (business disruption and vendor risk).

The **additional specific criteria** apply only when the related category is in scope: availability (A1.1-A1.3), processing integrity (PI1.1-PI1.5), confidentiality (C1.1-C1.2), and privacy (P1 through P8). The earlier chapters on [Availability](../information-systems/availability.md), [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md), and [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) describe these.

Each criterion comes with **points of focus** (revised in 2022): characteristics that are often relevant to the criterion, offered as guidance. They are not criteria themselves, and management need not address every point of focus for a criterion to be met.

In late 2026 the AICPA exposed proposed revisions to both the Trust Services Criteria and the SOC 2® description criteria, adding points of focus and guidance on AI and other newer technologies. They are only proposals, with comments due January 15, 2027, and even if adopted, the revised Trust Services Criteria would apply to engagements beginning on or after December 31, 2027. The exam References name the 2017 criteria with the 2022 points of focus, so study those.

:::tip[Exam Tip]

**Security is always in scope.** Because the common criteria are the criteria for security and also underlie every other category, a SOC 2® report always covers security. Availability, processing integrity, confidentiality, and privacy are added when they are relevant to the service organization's commitments.

:::

<MultipleChoice>

Polar Inc.'s customers care mainly about whether its cloud accounting platform stays up, so Polar's management engages Honeycomb & Hollow LLP for a SOC 2® examination addressing the availability category. Management sees no need for the examination to address security. Which Trust Services Criteria apply?

- Criteria A1.1 to A1.3, without the common criteria
  > The availability criteria are additional specific criteria that build on the common criteria. They are never used alone.
- The common criteria, without criteria A1.1 to A1.3
  > The common criteria apply in every SOC 2® examination, but once availability is in scope, its additional criteria (capacity, environmental protections, backups and recovery infrastructure, and recovery testing) apply as well.
- [o] The common criteria together with criteria A1.1 to A1.3
  > A complete set of criteria for availability is all of the common criteria plus the availability criteria. Because the common criteria are the criteria for security, security is covered whether or not management wanted it.
- All of the criteria in the five Trust Services categories
  > The processing integrity, confidentiality, and privacy criteria apply only when those categories are in scope. Polar chose availability.

The Trust Services Criteria have two layers. The common criteria (CC1 through CC9) are the complete criteria for security and apply in every SOC 2® examination. The additional specific criteria apply only for the categories in scope: A1.1 to A1.3 for availability, PI1.1 to PI1.5 for processing integrity, C1.1 and C1.2 for confidentiality, and P1 through P8 for privacy. Polar's examination therefore uses the common criteria plus A1.1 to A1.3. Security cannot be left out, because the common criteria are both the security criteria and the foundation of every other category.

</MultipleChoice>

<MultipleChoice>

In Kodiak Corp.'s SOC 2® examination covering security, the service auditor maps each of Kodiak's controls to the Trust Services Criteria. Which control maps to the supplemental criteria (CC6 through CC9) rather than to a criterion that restates one of COSO's principles?

- [o] Each production change is tested and approved before it is deployed
  > Change management is criterion CC8, one of the supplemental criteria that add security detail COSO's principles do not spell out.
- The audit committee meets quarterly to oversee the system of internal control
  > Board oversight of internal control is one of COSO's control environment principles, restated in criterion CC1.2.
- Management assesses the potential for fraud when it identifies risks each year
  > Considering the potential for fraud is one of COSO's risk assessment principles, restated as criterion CC3.3.
- Internal audit performs separate evaluations of whether controls are functioning
  > Ongoing and separate evaluations are one of COSO's monitoring principles, restated as criterion CC4.1.

The common criteria have two parts. CC1 through CC5 restate COSO's 17 principles, grouped by COSO's five components: control environment (CC1), information and communication (CC2), risk assessment (CC3), monitoring activities (CC4), and control activities (CC5). CC6 through CC9 are supplemental criteria for logical and physical access (CC6), system operations (CC7), change management (CC8), and risk mitigation (CC9). Kodiak's change control maps to CC8; board oversight, the fraud risk assessment, and internal audit's separate evaluations map to criteria that restate COSO principles.

</MultipleChoice>

---

## Management's Assertions {/* #managements-assertions */}

Service organization management prepares the system description and gives the service auditor a **written assertion** about it and about its controls. The assertion is a precondition of the engagement: if management refuses to provide one, the service auditor withdraws from the engagement where law or regulation permits. The service auditor's opinion addresses the same matters as the assertion. The assertions differ by report type:

| Report | Management Asserts That... |
|---|---|
| **SOC 1® Type 1** | (a) The description fairly presents the system as designed and implemented **as of a date**; (b) the controls related to the control objectives were suitably designed as of that date to achieve those objectives |
| **SOC 1® Type 2** | (a) The description fairly presents the system as designed and implemented **throughout the period**; (b) the controls were suitably designed throughout the period; (c) the controls operated effectively throughout the period to achieve the control objectives |
| **SOC 2® Type 1** | (a) The description presents the system as designed and implemented **as of a date** in accordance with the description criteria; (b) the controls were suitably designed as of that date to provide reasonable assurance that the service commitments and system requirements would be achieved based on the applicable Trust Services Criteria |
| **SOC 2® Type 2** | (a) The description presents the system as designed and implemented **throughout the period** in accordance with the description criteria; (b) the controls were suitably designed throughout the period; (c) the controls operated effectively throughout the period to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable Trust Services Criteria |
| **SOC 3®** | The controls within the system were effective **throughout the period** to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable Trust Services Criteria |

Notice the pattern. A SOC 1® description must **fairly present** the system; a SOC 2® description must be **presented in accordance with the description criteria**. Type 1 assertions stop at design; Type 2 assertions add operating effectiveness. A SOC 3® report has no detailed description, so its assertion is a single statement about the effectiveness of controls over a period.

<MultipleChoice>

Bear Co.'s management gives its service auditor a written assertion stating that (a) the description presents Bear Co.'s system as designed and implemented as of June 30, Year 2, in accordance with the description criteria, and (b) the controls stated in the description were suitably designed as of that date to provide reasonable assurance that Bear Co.'s service commitments and system requirements would be achieved based on the applicable trust services criteria. For which engagement is this assertion written?

- A SOC 1® Type 1 examination
  > A SOC 1® assertion says that the description fairly presents the system and that controls were suitably designed to achieve the control objectives. It does not refer to description criteria or trust services criteria.
- [o] A SOC 2® Type 1 examination
  > The references to the description criteria and the trust services criteria mark a SOC 2® assertion, and an assertion limited to design as of a single date marks Type 1.
- A SOC 2® Type 2 examination
  > A Type 2 assertion covers a period rather than a date and adds a third part: that the controls operated effectively throughout the period.
- A SOC 3® examination
  > A SOC 3® assertion is a single statement that controls were effective throughout a period. A SOC 3® report has no detailed description presented in accordance with the description criteria.

Two features identify an assertion. The wording identifies the kind of report: a SOC 1® description "fairly presents" the system and the controls achieve "control objectives," while a SOC 2® description is "presented in accordance with the description criteria" and the controls are measured against the trust services criteria. The time frame identifies the type: "as of" a date, with design only, is Type 1; "throughout the period," with operating effectiveness added, is Type 2. Bear Co.'s assertion uses the SOC 2® wording and stops at design as of June 30, Year 2.

</MultipleChoice>

<MultipleChoice>

Bear Co. engages Honeycomb & Hollow LLP for a SOC 2® Type 2 examination. Bear Co.'s management prepares its system description but refuses to provide a written assertion, saying that the service auditor's opinion should be enough for its customers. Nothing in law or regulation prevents Honeycomb & Hollow from withdrawing. What should the service auditor do?

- Issue a qualified opinion because of the scope limitation
  > A qualified opinion is one possible result when management refuses some written representations. The assertion is a precondition of the engagement, so its absence is not handled by modifying the opinion.
- Draft the assertion for management and attach it to the report
  > The assertion is management's own statement about its description and controls. A service auditor who wrote it would be taking on management's responsibility.
- Rely on management's oral assurances in place of the assertion
  > The assertion must be written. Oral assurances do not meet the precondition.
- [o] Withdraw from the engagement where law or regulation permits
  > Management's written assertion is a precondition of the engagement. When management refuses to provide one, the service auditor withdraws where law or regulation permits.

Service organization management prepares the system description and gives the service auditor a written assertion about it and about its controls, and the service auditor's opinion addresses the same matters as that assertion. The assertion is a precondition of the engagement, not a piece of evidence that can be done without. Bear Co.'s refusal therefore leads the service auditor to withdraw, since nothing prevents it. The service auditor may not write the assertion for management or accept oral assurances instead.

</MultipleChoice>

---

## Independence {/* #independence */}

The service auditor must be **independent of the service organization**, under the AICPA Code of Professional Conduct. The service auditor does not need to be independent of each user entity. For subservice organizations, the answer depends on the reporting method: under the **inclusive method**, the subservice organization's controls are part of what the service auditor reports on, so the service auditor should be independent of it as well; under the **carve-out method**, its controls are excluded and independence from it is not required.

The usual threats to independence apply:

| Threat | Example in a SOC Engagement |
|---|---|
| **Self-review** | The firm helped design or implement the controls it is now examining |
| **Management participation** | The firm operates or monitors controls for the service organization |
| **Advocacy** | The firm promotes the service organization's services to prospective customers |
| **Familiarity** | Long, close relationships between the engagement team and service organization management |

**Example:** **Sloth Security** designed and set up **Polar Inc.**'s user access controls last year, and Polar Inc. now asks Sloth Security to perform its SOC 2® examination. Sloth Security would be examining its own work (a self-review threat), and designing an attest client's controls is a management responsibility. Sloth Security should not accept the examination.

<MultipleChoice>

Last year, Honeycomb & Hollow LLP designed and implemented the physical access controls at Kingfisher Industries' data center in a consulting engagement for Kingfisher. Bear Co., whose payroll servers Kingfisher hosts, now asks Honeycomb & Hollow to perform Bear Co.'s SOC 2® Type 2 examination. Kingfisher is a subservice organization of Bear Co., and Honeycomb & Hollow is independent of Bear Co. Under which approach could Honeycomb & Hollow accept the engagement?

- [o] If Bear Co. presents Kingfisher using the carve-out method
  > Under the carve-out method, Kingfisher's controls are excluded from the examination and not tested, so Honeycomb & Hollow would not evaluate its own work, and independence from Kingfisher is not required.
- If Bear Co. presents Kingfisher using the inclusive method
  > Under the inclusive method, Kingfisher's controls are part of the subject matter and are tested, so Honeycomb & Hollow should be independent of Kingfisher. Testing physical access controls it designed would be a self-review threat.
- Under either method, since Bear Co. is its only attest client
  > This overlooks the inclusive method, which brings the subservice organization's controls into the examination and calls for independence from it as well.
- Under neither method, since Kingfisher's controls are needed
  > Kingfisher's controls being necessary is what makes it a subservice organization, but independence from it matters only when its controls are included in the examination.

The service auditor must be independent of the service organization, here Bear Co. Independence from a subservice organization depends on how it is presented. Under the inclusive method, its controls are part of what the service auditor examines and reports on, and its management provides an assertion, so the service auditor should be independent of it; testing controls the firm itself designed would mean reviewing its own work. Under the carve-out method, those controls are excluded and listed as complementary subservice organization controls, so independence from Kingfisher is not required. Honeycomb & Hollow can accept only if Kingfisher is carved out.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP has been asked to perform Bear Co.'s SOC 2® Type 2 examination for Year 2. Bear Co. presents its only subservice organization by the carve-out method. Which of the following would impair Honeycomb & Hollow's independence for the engagement?

- A partner on the engagement team owns shares of Grizzly Inc., one of Bear Co.'s user entities
  > The service auditor must be independent of the service organization, not of each user entity, so an interest in Grizzly does not impair independence for Bear Co.'s examination.
- Honeycomb & Hollow also audits the financial statements of Grizzly Inc., a user entity
  > Auditing a user entity does not involve the firm in Bear Co.'s controls, and independence from user entities is not required.
- [o] During Year 2, Honeycomb & Hollow staff monitored Bear Co.'s security alerts as a control
  > Operating or monitoring a control for an attest client is a management responsibility, and the firm would then be testing its own work. Independence is impaired.
- Honeycomb & Hollow told management whether a vendor is a subservice organization
  > Answering management's questions, while management decides and prepares its own description, is not a management responsibility and does not impair independence.

The service auditor must be independent of the service organization, here Bear Co., under the AICPA Code of Professional Conduct. It need not be independent of user entities, so an engagement partner's shares in Grizzly or an audit of Grizzly's financial statements does not impair it, and it needs to be independent of a subservice organization only under the inclusive method. Within Bear Co., operating a control such as monitoring security alerts is a management responsibility: it creates management participation and self-review threats, and performing management responsibilities for an attest client impairs independence whatever the safeguards.

</MultipleChoice>

---

## Materiality {/* #materiality */}

In a SOC engagement, materiality relates to the **subject matter**, meaning the system description and the controls, not to the financial statements of any user entity. The service auditor asks whether a misstatement or omission in the description, or a control deficiency or deviation, would matter to the decisions of the report's users. Because much of a SOC subject matter cannot be measured in dollars, **qualitative** factors carry great weight; the AICPA's guidance on materiality for subject matters that cannot be quantitatively measured is part of the exam References.

| Aspect | SOC 1® | SOC 2® |
|---|---|---|
| **What is evaluated** | Fair presentation of the description and the design and operation of controls to achieve the control objectives | Presentation of the description in accordance with the description criteria and the design and operation of controls to meet the applicable Trust Services Criteria |
| **Whose decisions** | User entities and user auditors assessing ICFR | User entities and other specified users relying on the system's security, availability, and so on |
| **Qualitative factors** | The nature of the control objective, the importance of the transactions processed to user entities' financial reporting, whether a deviation was intentional | The nature of the criterion, the sensitivity of the data, the effect on users, whether a deviation was intentional, whether an omitted item (such as a system incident) would mislead |
| **Quantitative factors** | Tolerable rates of deviation in tests of operating effectiveness; the volume and dollar value of transactions affected | Tolerable rates of deviation in tests of operating effectiveness |

Qualitative judgment can make a small number decisive. A single instance of an administrator account left active after its owner left might be material in a SOC 2® engagement even though no dollar amount is involved.

<MultipleChoice>

Honeycomb & Hollow LLP is planning Bear Co.'s SOC 1® Type 2 examination of its payroll system. Bear Co. processes payroll for 640 employers, the largest of which pays \$90 million in wages each year. In planning and performing the examination, the service auditor considers materiality with respect to which of the following?

- The financial statements of Bear Co.'s largest user entity
  > The report serves all of Bear Co.'s user entities and their auditors, so materiality is not set by reference to any one user entity's financial statements, however large.
- [o] The system description and the controls it states
  > In a SOC engagement, materiality relates to the subject matter: the fair presentation of the description and the design and operating effectiveness of the controls that achieve the control objectives.
- The combined financial statements of all 640 user entities
  > No set of financial statements is the subject matter. Combining user entities' statements would not show whether the description or the controls could mislead users.
- Bear Co.'s own financial statements and its payroll revenue
  > Bear Co.'s financial statements are the subject of its own audit, not of the SOC 1® examination, which reports on the system it uses to serve user entities.

In a SOC engagement, materiality relates to the information being reported on, not to the financial statements of any user entity or of the service organization. The service auditor asks whether a misstatement or omission in the description, or a deficiency or deviation in the controls, would influence the decisions of the report's users. In SOC 1® some quantitative factors apply, such as tolerable rates of deviation and the volume and dollar value of the transactions affected, but qualitative factors carry great weight. The \$90 million of wages shows how much the service matters to one user entity; it is not a base for materiality.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP is planning Polar Inc.'s SOC 2® Type 2 examination, which covers security and confidentiality. Polar's platform holds confidential business data for 1,850 customers. In considering materiality for the engagement, which of the following is a quantitative factor?

- The sensitivity of the data the system processes
  > The sensitivity of the data is a qualitative factor: it bears on how much a deviation would matter to users, but it is not measured in numbers.
- [o] Tolerable rates of deviation in tests of controls
  > Tolerable rates of deviation in tests of operating effectiveness are the quantitative factor in a SOC 2® engagement.
- The volume and dollar value of the transactions affected
  > The volume and dollar value of transactions are quantitative factors in a SOC 1® engagement, which concerns user entities' financial reporting. In SOC 2®, the quantitative factor is tolerable rates of deviation.
- Whether a deviation in a control was intentional
  > Whether a deviation was intentional is a qualitative factor, in both SOC 1® and SOC 2® engagements.

In a SOC engagement, materiality relates to the description and the controls, and because much of the subject matter cannot be measured in dollars, qualitative factors carry great weight. In SOC 2®, those include the nature of the criterion, the sensitivity of the data, the effect on users, whether a deviation was intentional, and whether an omitted item would mislead. The quantitative factor is the tolerable rate of deviation in tests of operating effectiveness. SOC 1® adds the volume and dollar value of the transactions affected, since its subject is controls relevant to financial reporting.

</MultipleChoice>

---

## Risk Assessment {/* #risk-assessment */}

**The service organization's risk assessment.** Management must identify the risks that threaten its objectives (the control objectives in SOC 1®, or the service commitments and system requirements in SOC 2®) and design controls to address them. In SOC 1®, management's identification of those risks is one of the criteria for deciding whether controls are suitably designed. In SOC 2®, the risk assessment is itself evaluated under the common criteria (CC3): specifying objectives, identifying and analyzing risks, considering fraud, and assessing significant changes.

**The service auditor's risk assessment.** The service auditor obtains an understanding of the service organization's system and its environment, then assesses the risks that the description is not presented as required and that controls were not suitably designed or did not operate effectively. Those risks drive the nature, timing, and extent of testing. Among other things, the service auditor considers:

- How complex the system is and how much it relies on IT and automated controls.
- Significant changes to the system or controls during the period.
- Deviations and other problems reported in prior SOC reports.
- The work of the service organization's internal audit function.
- **Fraud risk**, such as the risk that management misstates the description or that personnel override or circumvent controls.

**Example:** In planning **Polar Inc.**'s SOC 2® Type 2 examination, the service auditor learns that Polar moved its customer database to a new platform in May and that Polar's internal audit function tested the backup controls during the year. The platform move raises the risk for the controls it touched, so the service auditor plans more extensive tests of database access and change controls, covering the months before and after the move. Internal audit's testing does not replace the service auditor's own tests of the backup controls, but the service auditor may consider it in deciding how extensive those tests need to be.

<MultipleChoice>

Bear Co.'s SOC 1® Type 2 description states a control objective that changes to the payroll master file are authorized. The service auditor learns that Bear Co.'s management never identified the risks that threaten that objective; its controls were carried over unchanged from a prior system. Which matter does this most directly affect?

- [o] Whether the controls are suitably designed for the objective
  > In a SOC 1® engagement, management's identification of the risks that threaten a control objective is one of the criteria for deciding whether the controls are suitably designed to achieve it.
- Whether criterion CC3.2 on identifying and analyzing risk is met
  > The common criteria, including CC3 on risk assessment, are the criteria in a SOC 2® engagement. They are not the criteria for a SOC 1® engagement.
- Whether the controls operated effectively throughout the period
  > Operating effectiveness asks whether controls operated as designed during the period. Whether they address the right risks is a question of design.
- Whether the control objectives are reasonable in the circumstances
  > Reasonableness asks whether management's objectives cover the services that matter to user entities' financial reporting. The master file objective does; the gap is in identifying the risks to it.

The service organization's risk assessment matters in both kinds of engagement, but it enters the evaluation differently. In SOC 1®, management must identify the risks that threaten the control objectives, and that identification is one of the criteria for suitability of design: the service auditor judges whether the controls, operating as described, would keep those risks from preventing the objectives from being achieved. In SOC 2®, the risk assessment is itself evaluated under the common criteria on risk assessment (CC3). Bear Co.'s gap therefore goes to the design of the master file controls.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP is planning Polar Inc.'s SOC 2® Type 2 examination for Year 2 and assessing the risk that Polar's change management controls did not operate effectively. Which finding would most likely lead the service auditor to increase its testing of those controls?

- Polar's internal audit function tested the controls during Year 2 and found no deviations
  > Competent, objective work by internal audit can help the service auditor plan its own procedures. It does not raise the risk that the controls failed.
- The change management controls are unchanged since Polar's Year 1 examination
  > Stable controls point to lower risk, not higher. They still need testing for the whole period, but stability is no reason to expand that testing.
- The controls are automated, and the general IT controls over them were effective
  > Automated controls protected by effective general IT controls operate consistently, which lowers the risk of deviations.
- [o] Polar's Year 1 SOC 2® report listed several deviations in the same controls
  > Deviations reported in a prior SOC report signal a higher risk that the controls did not operate effectively, so the service auditor responds with more extensive testing.

The service auditor's risk assessment drives the nature, timing, and extent of its tests. Factors that raise the risk that controls did not operate effectively include a complex system that relies heavily on IT, significant changes to the system or controls during the period, deviations and other problems reported in prior SOC reports, and fraud risk. Internal audit's work, automated controls with effective general IT controls, and controls that have not changed point the other way. Deviations in the same controls last year are the clearest signal here.

</MultipleChoice>

---

## Subservice Organizations {/* #subservice-organizations */}

A **subservice organization** is a vendor used by the service organization whose controls are necessary, together with the service organization's own controls, to achieve the control objectives (SOC 1®) or the service commitments and system requirements (SOC 2®). Not every vendor qualifies. A vendor is a subservice organization when:

1. It performs services that are **part of the service organization's system** provided to user entities; and
2. Its **controls are necessary**, in combination with the service organization's controls, for the objectives to be achieved.

If the service organization's own controls over the vendor's work, such as reviewing every output the vendor produces, are enough to achieve the objectives by themselves, the vendor is not a subservice organization.

**Example:** **Bear Co.** processes payroll for hundreds of small businesses. All of its payroll data is stored and processed on servers in **Kingfisher Industries**' data center, and Kingfisher's physical access and environmental controls are needed to protect that data. Kingfisher is a subservice organization. Bear Co.'s office cleaning company is not, because nothing it does is part of the payroll system.

<MultipleChoice>

Bear Co., a payroll processor, is preparing for a SOC 1® Type 2 examination of its payroll system. Which of the following vendors is most likely a subservice organization?

- A cleaning company that services Bear Co.'s offices each night
  > Nothing the cleaning company does is part of the payroll system provided to user entities, so it fails the first condition.
- A law firm that drafts the service agreements Bear Co. signs with clients
  > Drafting contracts supports Bear Co.'s business but is not part of the payroll services it provides to user entities, and no control objective depends on the law firm's controls.
- [o] A data center operator that hosts and secures the payroll servers
  > Hosting is part of the payroll system, and the operator's physical access and environmental controls are needed, together with Bear Co.'s own controls, to protect the system and its data. Both conditions are met.
- A data entry firm whose every batch Bear Co. reconciles to client control totals
  > The firm's work is part of the system, but Bear Co.'s own reconciliation of every batch achieves the input objectives without relying on the firm's controls, so the firm is not a subservice organization.

A vendor is a subservice organization only when both conditions are met: it performs services that are part of the system the service organization provides to user entities, and its controls are necessary, together with the service organization's, to achieve the control objectives (SOC 1®) or the service commitments and system requirements (SOC 2®). The cleaning company and the law firm fail the first condition. The data entry firm meets the first but fails the second, because Bear Co.'s own controls over its output are enough. The data center operator meets both, so Bear Co.'s description must present it by the inclusive or the carve-out method.

</MultipleChoice>

### Inclusive and Carve-Out Methods {/* #inclusive-and-carve-out-methods */}

Management chooses one of two ways to present each subservice organization:

| Feature | Inclusive Method | Carve-Out Method |
|---|---|---|
| **Scope** | The subservice organization's relevant controls are **included** | The subservice organization's controls are **excluded** |
| **System description** | Describes the subservice organization's relevant services, system components, and controls | Describes the nature of the services it provides and lists the **complementary subservice organization controls (CSOCs)** the service organization assumes it performs |
| **Testing** | The service auditor tests the subservice organization's controls | The service auditor does not test them, but does test the service organization's own controls for monitoring the subservice organization |
| **Assertions** | Subservice organization management also provides a written assertion | Only service organization management asserts |
| **Independence** | The service auditor should be independent of the subservice organization | Not required |

The inclusive method gives users one report that covers the whole chain, but it requires the subservice organization to cooperate: to allow testing, to provide an assertion, and to accept the service auditor's access. Large providers such as major cloud hosts rarely agree, so the **carve-out method** is far more common in practice. Users of a carve-out report then obtain assurance about the subservice organization separately, usually from its own SOC report. The inclusive method is most practical when the subservice organization is closely related to the service organization, such as another member of the same corporate group, and agrees to take part.

**Example:** If **Bear Co.** carves out **Kingfisher Industries**, Bear Co.'s description identifies Kingfisher, describes the hosting services it provides, and lists the CSOCs it assumes Kingfisher performs, such as restricting physical access to the data center and protecting servers against fire and power loss. The service auditor does not test those controls. It does test Bear Co.'s own controls over Kingfisher, such as Bear Co.'s annual review of Kingfisher's SOC 2® report.

:::tip[Exam Tip]

**Inclusive = included** in scope and tested. **Carve-out = cut out**: the subservice organization's controls are excluded and listed as CSOCs. Only the inclusive method requires the service auditor to be independent of the subservice organization.

:::

<MultipleChoice>

Bear Co. is preparing for its first SOC 2® Type 2 examination and must decide how to present each of its subservice organizations. Which circumstance would most likely lead Bear Co. to present a subservice organization by the inclusive method?

- The subservice organization is a large cloud host with its own SOC 2® report
  > A large cloud host rarely agrees to be tested in a customer's examination, and its own SOC 2® report gives users separate assurance. That points to the carve-out method.
- The subservice organization's management declines to provide a written assertion
  > The inclusive method requires an assertion from subservice organization management. Without one, Bear Co. must use the carve-out method.
- [o] The subservice organization is Bear Co.'s affiliate and agrees to be tested
  > The inclusive method needs the subservice organization to cooperate: to allow testing and access, and to provide its own assertion. An affiliate in the same group that agrees is the typical case.
- The subservice organization's controls are not necessary to meet the commitments
  > A vendor whose controls are not necessary is not a subservice organization at all, so neither method applies to it.

Management chooses the method for each subservice organization. The inclusive method gives users one report covering the whole chain, but it depends on the subservice organization's cooperation: its controls are described and tested, its management provides a written assertion and representations, and the service auditor must be independent of it. That is most practical with a related company that agrees to take part. The carve-out method fits a vendor that will not participate, such as a large cloud host, whose own SOC report gives users separate assurance.

</MultipleChoice>

<MultipleChoice>

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the carve-out method in its SOC 2® Type 2 examination. Bear Co.'s description lists complementary subservice organization controls (CSOCs) for Kingfisher's physical access and environmental protections. Which of the following will the service auditor test?

- Kingfisher's controls restricting physical access to the data center
  > Under the carve-out method, Kingfisher's controls are excluded from the examination. They are listed as CSOCs but not tested.
- [o] Bear Co.'s review of exceptions in Kingfisher's SOC 2® report
  > The service auditor tests the service organization's own controls for monitoring the subservice organization, such as Bear Co.'s review of Kingfisher's report and follow-up of the exceptions in it.
- Kingfisher's environmental protections against fire and power loss
  > These are CSOCs too. The carve-out method excludes them from testing, and users look to Kingfisher's own report for assurance about them.
- Kingfisher's CSOCs, through inquiry of its data center manager
  > Carved-out controls are not tested at all, by inquiry or by any other procedure. Inquiry alone would not be enough to test a control in any case.

Under the carve-out method, the subservice organization's controls are excluded from the examination. Bear Co.'s description identifies Kingfisher, describes the services it provides, and lists the CSOCs that Bear Co. assumes it performs, but the service auditor does not test them by any means. What it does test are Bear Co.'s own controls for monitoring Kingfisher, such as reviewing Kingfisher's SOC 2® report and following up on its exceptions, because those controls are part of Bear Co.'s system.

</MultipleChoice>

---

## Service Commitments and System Requirements {/* #service-commitments-and-system-requirements */}

In a SOC 2® engagement, the service organization's objectives are expressed as its **service commitments and system requirements**:

- **Service commitments** are declarations service organization management makes to user entities and others about the system: in contracts, service level agreements, or published statements such as a security practices statement. A promise of 99.95% uptime is a service commitment.
- **System requirements** are specifications about how the system should function to meet those commitments, to meet commitments to vendors and business partners, to comply with laws and regulations, and to achieve the organization's other relevant objectives. They are set in policies, procedures, and system designs.

The Trust Services Criteria refer throughout to the "entity's objectives." In a SOC 2® engagement, those objectives are achieving the service commitments and system requirements, so every criterion is evaluated against them.

**Example:** **Polar Inc.** runs a cloud accounting platform and promises customers 99.95% uptime (a service commitment). To meet it, Polar Inc. requires redundant data centers, automatic failover, and round-the-clock monitoring (system requirements). A SOC 2® engagement covering availability evaluates whether Polar Inc.'s controls provide reasonable assurance of achieving that commitment, using criteria A1.1-A1.3 and the common criteria.

<MultipleChoice>

Polar Inc. documents each of the following about its Polar Ledger platform. Which of them is a system requirement rather than a service commitment?

- A promise in the published service level agreement of 99.95% monthly uptime
  > A declaration made to user entities in a service level agreement is a service commitment.
- A statement in Polar's published security practices that customer data is encrypted
  > A published statement to customers about the system, such as a security practices statement, is a service commitment.
- A clause in the subscription agreement to report breaches within 72 hours
  > A promise made to user entities in a contract is a service commitment.
- [o] An internal policy that every database be replicated to a second data center
  > A specification in Polar's own policies of how the system must work in order to meet its commitments is a system requirement.

Service commitments are declarations that management makes to user entities and others about the system, in contracts, service level agreements, or published statements. System requirements are specifications, set in policies, procedures, and system designs, of how the system should function to meet those commitments, to meet commitments to vendors and business partners, to comply with laws and regulations, and to achieve other objectives. In a SOC 2® engagement, achieving both is what the Trust Services Criteria call the entity's objectives. The uptime promise, the encryption statement, and the breach notice clause are commitments; replicating every database is part of how Polar meets them.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 examination covers security and availability. Criterion A1.2 asks whether Polar manages its environmental protections, data backup processes, and recovery infrastructure "to meet its objectives." In this engagement, what are Polar's objectives?

- [o] Achieving its service commitments and system requirements
  > In a SOC 2® engagement, the entity's objectives that the Trust Services Criteria refer to are achieving the service commitments and system requirements, so every criterion is evaluated against them.
- The control objectives management specifies in its description
  > Control objectives specified by management are the criteria in a SOC 1® engagement, which addresses controls relevant to user entities' financial reporting.
- Its objectives for reliable financial reporting
  > Financial reporting objectives belong to SOC 1® engagements and financial statement audits, not to availability in a SOC 2® engagement.
- The objectives each user entity sets for its own internal controls
  > User entities' own objectives are not the measure. The criteria are evaluated against what Polar commits to its users and requires of its own system.

The Trust Services Criteria refer throughout to the "entity's objectives." In a SOC 2® engagement, those objectives are achieving the service commitments (such as Polar's promise of 99.95% uptime) and the system requirements that support them (such as redundant data centers and automatic failover). So the service auditor evaluates whether Polar's backup and recovery controls provide reasonable assurance of achieving those commitments and requirements.

</MultipleChoice>

---

## The System Description {/* #the-system-description */}

The **system description** is management's account of the system: the services, the infrastructure, software, people, procedures, and data that provide them, and the controls over them. Management prepares it, and the service auditor evaluates whether it is fairly presented (SOC 1®, against criteria that must include the elements listed in AT-C section 320) or presented in accordance with the description criteria (SOC 2®, criteria DC1-DC9 in DC section 200). [The System Description](./the-system-description.md) covers its purpose and common sections, each criterion, how the service auditor understands the system and its boundaries, and a worked comparison of a draft description with the criteria.

---

## Complementary User Entity Controls (CUECs) {/* #complementary-user-entity-controls-cuecs */}

**Complementary user entity controls (CUECs)** are controls that management, in designing the service organization's system, assumed **user entities** would implement, and that are necessary, along with the service organization's controls, to achieve the objectives. The service organization lists them in its system description so users know what is expected of them.

| Characteristic | Description |
|---|---|
| **Identified by management** | Service organization management decides which user entity controls its system depends on |
| **Disclosed in the description** | CUECs are listed so user entities and user auditors can see them |
| **Not tested by the service auditor** | They operate at the user entities, outside the scope of the examination |
| **The user entity's responsibility** | Each user entity must actually perform them |
| **Relevant to the user auditor** | A user auditor relying on the SOC report must consider whether the client performs the CUECs |

Typical CUECs include managing the user entity's own user accounts in the service organization's application, notifying the service organization promptly when an authorized user leaves, reviewing and reconciling output reports, and keeping the devices used to reach the system secure.

**Example:** **Illini Entertainment** uses **Polar Inc.**'s cloud accounting platform. Polar Inc.'s SOC 2® report lists a CUEC: user entities are responsible for removing access for their own employees who leave. If Illini Entertainment never removes departed employees' accounts, the resulting gap is Illini Entertainment's, not Polar Inc.'s, and Polar Inc.'s report does not cover it. The [Reporting on SOC Engagements](./reporting-on-soc-engagements.md) chapter describes how CUECs appear in the report.

<MultipleChoice>

Bear Co.'s payroll system is designed on the assumption that each employer reviews its payroll register and approves it in the client portal before Bear Co. releases the direct deposit file. Bear Co.'s own controls cannot detect a wrong pay rate that an employer enters. How should Bear Co.'s SOC 1® Type 2 description handle the employers' review?

- [o] List it as a CUEC, which the service auditor will not test
  > Management assumed, in designing the system, that employers would perform the review, and the control objectives depend on it. That makes it a CUEC: disclosed in the description and not tested, because it operates at the user entities.
- List it as a CUEC, which the service auditor will test at a sample of employers
  > CUECs operate at user entities, outside the scope of the examination. Each employer's auditor, not the service auditor, considers whether the employer performs them.
- List it as a CSOC, since the employers perform it outside Bear Co.
  > CSOCs are controls assumed at a subservice organization, a vendor of Bear Co. The employers are user entities, so their controls are CUECs.
- Leave it out, since the employers rather than Bear Co. perform it
  > The description must disclose CUECs so that employers and their auditors know what they must do. Leaving this one out would hide a control the objectives depend on.

Complementary user entity controls are controls that management, in designing the system, assumed user entities would perform, and that are necessary, together with the service organization's controls, to achieve the control objectives. Management identifies them and lists them in the description. The service auditor does not test them, because they operate at the user entities; each user entity must perform them, and a user auditor relying on the report must consider whether its client does.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. uses Bear Co. to process its payroll. Bear Co.'s SOC 1® Type 2 report, which has an unmodified opinion, lists a complementary user entity control: each employer notifies Bear Co. promptly when an employee authorized to use Bear Co.'s client portal leaves. Grizzly's auditor plans to rely on Bear Co.'s controls to reduce control risk over payroll. What should Grizzly's auditor do about this CUEC?

- Rely on the report without further work, since the CUEC is disclosed
  > Disclosure tells user entities and their auditors what is expected of them. It does not show that Grizzly does it.
- Ask Bear Co.'s service auditor to test the CUEC at Grizzly
  > CUECs operate at user entities, outside the scope of the examination, so the service auditor does not test them.
- Obtain Bear Co.'s written representation that Grizzly performs it
  > Bear Co. cannot speak for what Grizzly does. The CUEC is Grizzly's responsibility, not Bear Co.'s.
- [o] Consider whether Grizzly actually performs the CUEC
  > Bear Co.'s controls achieve the objectives only together with the CUECs, so a user auditor relying on the report must consider whether its client performs them.

CUECs are controls that the service organization's management assumed user entities would perform, and that are needed, along with the service organization's controls, to achieve the objectives. They are listed in the description, not tested by the service auditor, and each user entity is responsible for performing them. The unmodified opinion therefore assumes that employers like Grizzly perform the CUEC. If Grizzly does not tell Bear Co. when portal users leave, the gap is Grizzly's, so its auditor must consider whether Grizzly performs the CUEC before relying on Bear Co.'s controls.

</MultipleChoice>

---

## Reporting Mechanisms for Failures, Incidents, Concerns, and Complaints {/* #reporting-mechanisms-for-failures-incidents-concerns-and-complaints */}

The common criteria on communication (CC2.2 for internal communication and CC2.3 for external communication) expect the service organization to tell its personnel and its external users how to report **system failures, incidents, concerns, and other complaints**. The blueprint asks you to perform procedures to understand how it does so: inspecting policies, training materials, customer contracts, and the service organization's website; asking personnel and examining how reports are received and tracked; and tracing a sample of reported issues to see that they reached the right people and were resolved.

| Mechanism | Description |
|---|---|
| **Service desk or support portal** | A central place for users and staff to report problems |
| **Security incident reporting channel** | A dedicated address, form, or line for suspected security incidents |
| **Ethics or whistleblower hotline** | A channel, often anonymous, for reporting misconduct |
| **Contractual notification procedures** | Procedures in customer agreements for reporting failures in either direction |
| **Published policies and notices** | Documents that tell personnel and customers where and how to report |

<MultipleChoice>

Polar Inc.'s SOC 2® description states that customers report outages and suspected security problems through its help desk portal, which routes each report to the right team for resolution. Which procedure would give the service auditor the best evidence that reports received through the portal reach the right people and are resolved?

- Inspect the support page on Polar's website that tells customers how to report
  > The website shows that external users are told how to report. It says nothing about what happens to a report once it arrives.
- Inquire of the help desk manager about how reports are routed and resolved
  > Inquiry explains the process but is never enough alone. It must be combined with procedures that show reports were handled as described.
- [o] Trace a sample of reports logged in the portal through to their resolution
  > Following actual reports from receipt to resolution shows that they reached the right team and were resolved, which is the matter in question.
- Inspect the security policy that assigns responsibility for reported incidents
  > A policy shows how reports should be handled, not that they were. It supports the design of the process rather than its operation.

The communication criteria (CC2.2 and CC2.3) expect the service organization to tell its personnel and external users how to report failures, incidents, concerns, and complaints, and incident response depends on those reports reaching the right people. To understand the mechanisms, the service auditor inspects the documents that tell people how to report (policies, training materials, contracts, the website), inquires of and observes the staff who receive reports, and traces a sample of reports to their resolution. Each procedure answers a different question; only tracing shows what actually happened to the reports.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s subscription agreement tells customers how to report outages and suspected security problems to Polar and commits Polar to notify customers of any incident that affects their data. Polar's employee handbook tells staff to report security concerns to a security mailbox. Which criterion do the subscription agreement's reporting procedures most directly address?

- CC2.2, internal communication
  > CC2.2 covers communication with the entity's own personnel, such as the handbook's instructions to staff. Customers are external users.
- [o] CC2.3, external communication
  > CC2.3 covers communication with external parties, including telling them how to report failures, incidents, concerns, and complaints. Contractual notification procedures do that for customers.
- CC7.3, evaluation of security events
  > CC7.3 covers evaluating security events to decide whether they are incidents. The agreement addresses how reports pass between Polar and its customers, which is communication.
- CC9.2, vendor and partner risk
  > CC9.2 covers risks from vendors and business partners. Customers are user entities, not vendors.

The common criteria on communication expect the service organization to tell its personnel (CC2.2) and its external users (CC2.3) how to report system failures, incidents, concerns, and complaints. Contractual notification procedures are one such mechanism, and because they run between Polar and its customers, they address external communication. The handbook's instructions to staff address internal communication under CC2.2. The service auditor would inspect the agreement and trace reports received from customers to see that the procedures work.

</MultipleChoice>

---

## Testing Operating Effectiveness {/* #testing-operating-effectiveness */}

In a Type 2 engagement the service auditor has to show that each control in the description operated as designed **throughout the period**, not just on the day of a walkthrough. The exam does not test how a service auditor tests controls over financial reporting in a SOC 1® engagement, but the same approach produces the SOC 2® test results you may be asked to prepare or evaluate.

AT-C 320 states the core requirements, and the SOC 2® guide applies the same approach. Inquiry alone is never enough: the service auditor combines it with inspection, observation, or reperformance to learn how the control was applied, how consistently, and by whom or by what means. Testing covers the whole period, and evidence from prior years' examinations does not reduce it, even when combined with current evidence. If a control was replaced during the period, the service auditor also tests the old (superseded) control where it matters to the objectives. How many items to test depends mainly on how often the control operates and on how many deviations the service auditor can tolerate; firms set sample sizes in their own methodologies, so a daily control calls for a much larger sample than a quarterly one. An automated control can often be tested with a single instance, provided the general IT controls over changes to it operated effectively all period.

A **deviation** is an instance in which a control did not operate as designed. The service auditor investigates the nature and cause of every deviation and then decides whether the deviations are within the expected rate and acceptable, whether more testing of that control or of other controls is needed, or whether the control did not operate effectively. A deviation caused by fraud by service organization personnel also sends the service auditor back to reassess the risks. Whatever the conclusion, every deviation is reported in the description of tests, with the number of items tested and the number and nature of the deviations.

**Example:** **Polar Inc.**'s operations team reviews backup job results every business day. The service auditor tests 25 days spread across the year and finds one day with no evidence of review, a deviation rate of 4% (1 of 25). The cause was a holiday on which no backup reviewer was assigned. The service auditor extends the test to 15 more days and finds no further deviations, so the rate is now 2.5% (1 of 40), and concludes that the control operated effectively. The test results still state: "For 1 of the 40 days sampled, there was no evidence of review."

[Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md) shows how deviations are investigated, classified as design deficiencies or operating deviations, and reported, with a case for each Trust Services category.

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 examination covers January 1 to December 31, Year 2. Through June 30, a change advisory board approved each production change at a weekly meeting. On July 1, Polar replaced the board with an automated pipeline that blocks any change without a second engineer's approval. Polar's description presents both controls. Which testing approach is appropriate?

- Test only the pipeline, since it was the control in place at the end of the period
  > A Type 2 opinion covers the whole period. Testing only the control in place at year-end would leave the first six months without evidence.
- [o] Test each control for the months it was in operation
  > When a control is replaced during the period, the service auditor tests the superseded control for the months it operated, as well as the new one, because both matter to meeting the criterion for the period.
- Test only the board's approvals, since manual controls carry more risk
  > Leaving the pipeline untested would give no evidence about the second half of the year. Each control is tested for the time it operated.
- Test the pipeline once and extend the conclusion back to January 1
  > A single test of an automated control can support its operation only while it existed and general IT controls protected it. It says nothing about the board's approvals before July 1.

A Type 2 opinion covers operating effectiveness throughout the period, so testing must cover the whole period. When a control is replaced during the period, the service auditor tests the superseded control for the time it was in place, here the board's weekly approvals from January to June, as well as the new control from July to December. Polar's description must also present both, with the date of the change and how approval worked before and after it.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP performed Bear Co.'s SOC 2® Type 2 examinations for Year 1 and Year 2 and found that Bear Co.'s quarterly user access review operated without deviations in both years. For the Year 3 examination, a senior on the engagement proposes testing only the fourth-quarter review and relying on the Year 1 and Year 2 results for the rest. Which response is appropriate?

- [o] Reject it, since prior years' evidence cannot reduce Year 3 testing
  > Evidence from prior examinations about how controls operated in prior periods does not provide a basis for reducing testing in the current period, even when combined with current evidence.
- Accept it, since the review operated without deviations in each of the two prior years
  > A clean history does not substitute for evidence about the current period. Each Type 2 report covers its own period.
- Accept it if management represents in writing that the review has not changed since Year 1
  > A representation is not evidence that the control operated, and even with one, prior years' results cannot reduce current testing.
- Accept it if the fourth-quarter review turns out to have no deviations
  > One quarter's result says nothing about the first three quarters of Year 3. The tests must cover the whole period.

A Type 2 report gives an opinion on whether controls operated effectively throughout its own period. Evidence obtained in prior examinations about the operation of controls in prior periods does not provide a basis for reducing testing in the current period, even when it is supplemented with evidence obtained during the current period. Unlike a financial statement audit, which may rely on evidence from earlier audits for some controls that have not changed, a SOC examination tests each control across its period every time. The service auditor draws its sample of Year 3 reviews from the whole year.

</MultipleChoice>

---

## Management's Written Representations {/* #managements-written-representations */}

The service auditor must obtain **written representations** from service organization management in every SOC 1® and SOC 2® engagement, usually in a representation letter. They are dated as of the **date of the service auditor's report**. Typical representations confirm that management:

- Reaffirms its assertion about the description and the controls.
- Accepts responsibility for the description, the assertion, and selecting the criteria.
- Has provided all relevant information and access agreed to.
- Has disclosed any known deviations, design deficiencies, instances of fraud or noncompliance, and (in SOC 2®) system incidents that could affect the description or the controls.
- Has disclosed any events after the period, up to the report date, that could significantly affect its assertion.

Under the inclusive method, the service auditor obtains the same representations from **subservice organization management** as well.

If management refuses to provide requested representations, the service auditor discusses the matter with management, reconsiders management's integrity and the reliability of other evidence, and takes appropriate action. The refusal is a **scope limitation**. It usually rules out an unmodified opinion, and depending on which representations are missing, it can lead to a qualified opinion, a **disclaimer**, or **withdrawal** from the engagement.

<MultipleChoice>

Honeycomb & Hollow LLP is performing Polar Inc.'s SOC 2® Type 2 examination for the year ended December 31, Year 1. Polar's management delivered its description and assertion on February 10, Year 2; the engagement team finished its testing on February 20, Year 2; and the service auditor's report is dated March 3, Year 2. As of what date should management's written representations be made?

- December 31, Year 1, the end of the period
  > The representations address the period, but they must speak as of the end of the service auditor's work, which runs well past the period end. Events up to the report date matter too.
- February 10, Year 2, when management delivered its assertion
  > Management reaffirms its assertion in the representations, but dating them when the assertion was delivered would leave the weeks before the report date uncovered.
- February 20, Year 2, when testing was completed
  > The service auditor's inquiries about subsequent events continue up to the report date, so representations dated when testing ended would leave nearly two weeks uncovered.
- [o] March 3, Year 2, the date of the service auditor's report
  > Written representations are dated as of the date of the service auditor's report, so they cover what management knows up to the day the service auditor's work ends, including events after the period.

In every SOC 1® and SOC 2® engagement, the service auditor obtains written representations from management, usually in a letter. Among other things, management reaffirms its assertion, confirms that it has provided all relevant information and access, and states that it has disclosed known deviations, system incidents, and events after the period that could significantly affect its assertion. Because those representations must reach right up to the end of the service auditor's work, the letter is dated as of the date of the service auditor's report, here March 3, Year 2.

</MultipleChoice>

<MultipleChoice>

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the inclusive method in its SOC 2® Type 2 examination. Honeycomb & Hollow LLP, the service auditor, is independent of both companies. Bear Co. has 640 user entities. From whom should the service auditor obtain written representations?

- Bear Co.'s management only, since Bear Co. engaged the firm
  > Under the inclusive method, Kingfisher's controls are part of what the service auditor reports on, so representations are not limited to the party that engaged the firm.
- Bear Co.'s management and each of Bear Co.'s user entities
  > User entities are not responsible for the description or the controls being examined, so they do not provide representations.
- Bear Co.'s management and Kingfisher's own service auditor
  > Kingfisher's service auditor reports on Kingfisher's own examination. Representations come from the management responsible for the description and controls.
- [o] Bear Co.'s management and Kingfisher's management
  > Under the inclusive method, the service auditor obtains the same written representations from subservice organization management as from service organization management.

Written representations are required in every SOC 1® and SOC 2® engagement and are dated as of the date of the service auditor's report. Under the inclusive method, the subservice organization's relevant controls are included in the description and tested, and its management provides its own assertion, so the service auditor obtains the same representations from Kingfisher's management as from Bear Co.'s. Under the carve-out method, only Bear Co.'s management would provide them.

</MultipleChoice>

---

## Subsequent Events and Subsequently Discovered Facts {/* #subsequent-events-and-subsequently-discovered-facts */}

Two time windows follow the end of the period (or the as-of date of a Type 1 report), and the blueprint tests both.

**Subsequent events** occur between the end of the period and the date of the service auditor's report. The service auditor asks management whether it knows of any events in that window that could significantly affect its assertion, and performs other procedures such as reading internal audit and regulatory reports and minutes. Subsequent events fall into two groups:

| Kind | What It Reveals | Effect |
|---|---|---|
| **Evidence about conditions during the period** | Something that already existed during the period comes to light, such as a deviation or a security breach | It may require changes to the description or affect the opinion on design or operating effectiveness |
| **Conditions arising after the period** | Something new happens after the period ends, such as a major system replacement | It does not affect the opinion on the period, but if it is significant enough that users would be misled without knowing it, it should be disclosed; if management does not disclose it in the description, the service auditor discloses it in the report |

**Subsequently discovered facts** become known to the service auditor **after the report date**: facts that, had they been known at that date, might have caused the auditor to revise the report. The service auditor has no duty to look for them, but if they come to light, the auditor discusses them with management, determines whether the report would have been affected, and, if so, works with management to inform users who may rely on the report. If management will not cooperate, the service auditor takes action (often with legal advice) to keep users from continuing to rely on the report.

**Example:** **Polar Inc.**'s SOC 2® Type 2 report covers calendar year 2025, and the report is dated February 27, 2026. On January 15, 2026, Polar Inc. discovers that a privileged account was compromised in November 2025. This **subsequent event provides evidence about a condition during the period**, so the service auditor evaluates its effect on the description (a system incident under DC4) and on the opinion on access controls. If Polar Inc. instead moved to a new data center on January 20, 2026, that would be a **condition arising after the period**: it does not affect the opinion on 2025, but it may need to be disclosed.

<MultipleChoice>

Honeycomb & Hollow LLP is performing Bear Co.'s SOC 2® Type 2 examination for the year ended December 31, Year 1, and plans to date its report March 6, Year 2. On February 10, Year 2, Bear Co. moves its payroll system to a new hosting provider. The service auditor concludes that users would be misled if they did not know of the move, but Bear Co.'s management declines to mention it in the description. What should the service auditor do?

- [o] Disclose the move in the service auditor's report
  > When management does not disclose a subsequent event that users need to know about to avoid being misled, the service auditor discloses it in its own report.
- Qualify the opinion on operating effectiveness for Year 1
  > The move happened after the period, so it says nothing about how controls operated during Year 1. A condition arising after the period does not affect the opinion on that period.
- Take no action, since the move occurred after the period
  > A condition arising after the period does not change the opinion, but one significant enough that users would be misled without knowing of it must still be disclosed.
- Test the new provider's controls before dating the report
  > The examination covers Year 1, when the new provider played no part in the system. Its controls are outside the period and the subject matter.

Subsequent events occur between the end of the period and the date of the service auditor's report, and they come in two kinds. Evidence about conditions that existed during the period, such as a breach discovered in January that began in November, can change the description or the opinion. Conditions that arise after the period, such as this move, do not affect the opinion on Year 1, but if users would be misled without knowing of them, they must be disclosed. Management normally discloses such an event in its description; when it declines, the service auditor discloses the event in its report.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP dated and issued its report on Polar Inc.'s SOC 2® Type 2 examination for Year 1 on March 3, Year 2. In May, Year 2, a former Polar employee tells the engagement partner that Polar's weekly access reviews in the fourth quarter of Year 1 were never performed and that the sign-offs the service auditor inspected were fabricated. What should the service auditor do first?

- Nothing, since its responsibility ended when the report was dated and issued
  > The service auditor has no duty to search for facts after the report date, but once facts like these come to its attention, it must act on them.
- Notify all users at once that the report should no longer be relied on
  > Notifying users comes later, if the facts would have changed the report and management does not inform users itself. First the service auditor must find out whether the facts are reliable and would have mattered.
- [o] Discuss it with management and determine its effect on the report
  > For facts discovered after the report date, the service auditor discusses the matter with management and determines whether the facts existed at that date and would have changed the report, before deciding what else to do.
- Perform new tests of the access reviews for the first quarter of Year 2
  > Year 2's controls are outside the reported period. The question is whether the Year 1 report would have been different had the facts been known.

Facts that become known after the report date, and that existed at that date, are subsequently discovered facts. The service auditor has no obligation to look for them, but once it learns of them it discusses them with management and determines whether they are reliable, whether they existed at the report date, and whether the report would have been different had they been known. If so, it works with management to inform users who are relying on the report and considers revising it; if management will not cooperate, the service auditor takes its own steps, usually with legal advice, to keep users from continuing to rely on the report.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Report types | SOC 1® (ICFR, restricted), SOC 2® (Trust Services categories, restricted), SOC 3® (general use), SOC for Cybersecurity (entity-wide program, general use) |
| Type 1 vs. Type 2 | Type 1 is as of a date and covers design; Type 2 covers a period and adds operating effectiveness |
| Trust Services Criteria | Common criteria CC1-CC5 (COSO's 17 principles) and CC6-CC9 (supplemental), plus additional criteria for availability, processing integrity, confidentiality, and privacy; security always included |
| Assertions | SOC 1® descriptions "fairly present"; SOC 2® descriptions are "presented in accordance with the description criteria"; Type 2 adds operating effectiveness |
| Independence | Required from the service organization, and from a subservice organization only under the inclusive method |
| Materiality | Relates to the description and controls, not to user entities' financial statements; heavily qualitative |
| Subservice organizations | Inclusive includes and tests their controls; carve-out excludes them and lists CSOCs |
| Service commitments and system requirements | The "entity's objectives" against which SOC 2® controls are evaluated |
| System description | Management's account of the system, evaluated against AT-C 320 (SOC 1®) or DC1-DC9 (SOC 2®); see [The System Description](./the-system-description.md) |
| CUECs | Assumed controls at user entities; disclosed, not tested |
| Testing (Type 2) | Inquiry plus other tests across the whole period; investigate every deviation and report it, even when the control is still judged effective |
| Representations | Written, dated as of the report date; refusal is a scope limitation that can lead to a qualified opinion, a disclaimer, or withdrawal |
| Events after the period | Subsequent events (period end to report date) vs. subsequently discovered facts (after the report date) |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.**, a payroll processor, is having a SOC 2® Type 2 examination for calendar year 2025. Its servers are hosted by **Kingfisher Industries**, and Bear Co. uses the carve-out method. The service auditor notes that Kingfisher's physical access controls are essential to meeting the security criteria. How should the report handle this, and what does it mean for Bear Co.'s customers?

2. **Polar Inc.**'s SOC 2® description says that customers report outages and suspected security problems through its help desk portal and that employees report concerns to a security mailbox. What procedures should the service auditor perform to understand these reporting mechanisms, and why do they matter?

3. **Bear Co.**'s SOC 1® Type 2 report for April 1 to September 30, 2025 was dated and issued on November 14, 2025. On December 5, 2025, the service auditor learns that a key reconciliation control did not operate from July through September; the evidence the auditor examined had been fabricated by an employee who has since left. Is this a subsequent event or a subsequently discovered fact, and what should the service auditor do?

:::tip[Answers]

1. Under the **carve-out method**, Kingfisher's controls are **excluded** and not tested. Bear Co.'s description must identify Kingfisher as a subservice organization, describe the hosting services it provides, and list the **CSOCs** Bear Co. assumes Kingfisher performs, such as restricting physical access to the data center. The service auditor tests Bear Co.'s own controls for monitoring Kingfisher. Bear Co.'s customers cannot rely on Bear Co.'s report for assurance over Kingfisher's physical security; they need separate assurance, usually from Kingfisher's own SOC report.

2. The service auditor should **inspect** the documents that tell people how to report (security and incident policies, training materials for personnel, customer contracts, and the support pages on Polar Inc.'s website), **inquire** of support and security staff and **observe** how reports are received, logged, and routed, and **trace** a sample of reported issues from the portal and the mailbox to their resolution. These mechanisms matter because the communication criteria (CC2.2 and CC2.3) expect the service organization to tell its personnel and external users how to report failures, incidents, concerns, and complaints, and incident response (CC7) depends on those reports reaching the right people. A channel this central also belongs inside the system boundaries; the [Polar Inc. case](./the-system-description.md#case-polar-incs-draft-soc-2-description) in The System Description shows the effect on the report when management leaves its help desk portal outside.

3. A **subsequently discovered fact**. The facts became known on December 5, after the November 14 report date, and they existed at that date. The service auditor should discuss the matter with Bear Co.'s management promptly and determine whether the report would have been different had the facts been known. Here it would: the control failed for half the period, which would likely have led to a modified opinion. The service auditor should then ask management to inform users who are relying on the report, and consider whether to issue a revised report. If management refuses, the service auditor should take its own steps, usually with legal advice, to prevent further reliance on the report.

:::
