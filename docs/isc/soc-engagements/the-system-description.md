---
uid: isc-the-system-description
---

# The System Description

Every SOC 1® and SOC 2® report contains a long section written by the service organization, not the service auditor: the **description of the system**. It is the part of the report most users read. It tells a customer what the service is, what the provider promises, who can reach the data, which vendors take part, and which controls the customer must perform itself. It also sets the scope of the engagement, because the opinion on controls covers the controls the description states. A description that leaves out a vendor or a component quietly shrinks what the report covers, so the description is itself a subject of the opinion, and the service auditor compares it with its criteria one criterion at a time.

The ISC blueprint tests the description at two skill levels:

- **Remembering and Understanding:** "Explain the purpose and common sections of a system description subject to SOC 1® or SOC 2® engagements."
- **Application:** "Obtain an understanding of the system addressed by a SOC 2® engagement, including the clear identification of the boundaries of the system as defined by the service organization."
- **Application:** "Prepare a comparison of management's system description to suitable criteria in a SOC 1® engagement or to the description criteria in a SOC 2® engagement."

This chapter covers what the description is and who relies on it, its common sections, the SOC 1® criteria in AT-C section 320, and the nine SOC 2® description criteria. It then shows how the service auditor understands the system and its boundaries, with a worked example for **Bear Co.**, and how the comparison is prepared and judged. The centerpiece is a case comparing **Polar Inc.**'s draft SOC 2® description with the criteria, followed by a shorter SOC 1® comparison. The parties and subservice organizations are introduced in [Planning and Performing SOC Engagements](./planning-and-performing-soc-engagements.md), and the report wording is in [Reporting on SOC Engagements](./reporting-on-soc-engagements.md).

---

## What the Description Is and Who Relies on It {/* #what-the-description-is-and-who-relies-on-it */}

The description is management's account of the system: the services, the infrastructure, software, people, procedures, and data that provide them, and the controls over them. **Service organization management** prepares it as the responsible party, and the **service auditor** evaluates it. The service auditor may answer management's questions, such as whether a vendor is a subservice organization, but should not draft the description: that would mean assuming a management responsibility and then evaluating its own work, which threatens independence.

**User entities** read the description to understand the service, the risks it creates for them, and the complementary user entity controls (CUECs) they must perform. **User auditors** use a SOC 1® description to understand the part of a client's information system that runs at the service organization, as AU-C section 402 requires. **Other specified parties** of a SOC 2® report, such as business partners, prospective customers, and regulators, use it to judge the risks of dealing with the service organization. For all of them the description sets the scope, since the opinions on design and operating effectiveness cover the controls it states. It is also a subject matter of its own: an unmodified opinion on the description says nothing about whether the controls work.

| Feature | SOC 1® | SOC 2® |
|---|---|---|
| **Criteria for the description** | The criteria in management's assertion, which must include at least the elements listed in AT-C section 320 | DC section 200, the 2018 description criteria (DC1-DC9), with implementation guidance revised in 2022 |
| **Opinion wording** | The description is **fairly presented** | The description is **presented in accordance with the description criteria** |
| **Built around** | Control objectives that management specifies | Service commitments and system requirements, measured with the Trust Services Criteria |
| **Content only it requires** | Classes of transactions, the records behind them, and the reports prepared for user entities | Principal commitments and requirements, the five system components, system incidents, and criteria that are not relevant |

The 2022 revision of DC section 200 changed only the implementation guidance, not the nine criteria. The AICPA's late-2026 proposals to revise the criteria are not in effect, so study the 2018 criteria.

<MultipleChoice>

Polar Inc. is having its first SOC 2® Type 2 examination. Which of the following statements about the description of Polar Inc.'s system in the report is accurate?

- The service auditor prepares it as part of its examination report
  > The description is management's account of its own system. A service auditor that drafted it would be assuming a management responsibility and then evaluating its own work.
- [o] Management prepares it, and the service auditor's opinion covers it
  > Management prepares the description as the responsible party, and the service auditor gives an opinion on whether it is presented in accordance with the description criteria, alongside the opinions on the controls.
- It is other information that the service auditor's opinion does not cover
  > Other information, such as management's responses to exceptions, sits in an optional separate section. The description is a subject matter of the opinion.
- It is limited to the controls that the service auditor chose to test
  > The description sets out the whole system: services, commitments, components, incidents, controls, CUECs, and subservice organizations. The service auditor tests the controls the description states, not the other way around.

The description is written by service organization management, not the service auditor, and has its own section of the report. It tells users about the service and what they must do themselves, and it sets the scope of the opinions on design and operating effectiveness, which cover the controls it states. It is also a subject matter of the opinion in its own right: in a SOC 2® report, the service auditor reports on whether it is presented in accordance with the description criteria in DC section 200. The service auditor may answer management's questions but should not draft it.

</MultipleChoice>

<MultipleChoice>

Bear Co. is preparing two descriptions of its payroll system for the same period: one for a SOC 1® Type 2 examination and one for a SOC 2® Type 2 examination covering security. Which disclosure must the SOC 2® description include that the minimum SOC 1® criteria in AT-C section 320 do not require?

- The complementary user entity controls the system's design assumes
  > Both kinds of description list CUECs: AT-C 320 includes them with the control objectives and controls, and the SOC 2® description criteria in DC6.
- The subservice organizations used and the method used to present them
  > Both require it: AT-C 320 asks for the services a subservice organization performs and whether the carve-out or inclusive method is used, and DC7 does the same for SOC 2®.
- [o] System incidents that occurred during the period
  > Disclosure of system incidents is a SOC 2® requirement (DC4) with no counterpart in the minimum SOC 1® criteria, which are built around control objectives rather than commitments.
- Relevant details of significant changes to the system during the period
  > A Type 2 description must include relevant details of changes during the period under both AT-C 320 and DC9.

The two sets of criteria overlap: both ask for the services, the procedures, the controls, CUECs, subservice organizations and the method used to present them, and, in a Type 2 description, changes during the period. Some content only a SOC 2® description requires, because it is built around service commitments and system requirements: the principal commitments and requirements (DC2), the five system components (DC3), system incidents (DC4), and criteria that are not relevant (DC8). A SOC 1® description instead covers classes of transactions, the records behind them, and the reports prepared for user entities.

</MultipleChoice>

---

## Common Sections of a Description {/* #common-sections-of-a-description */}

No format is prescribed. Management may organize the description by the components of internal control, by the components of the system, or by a framework, as long as every required disclosure appears somewhere. In practice it is Section III of the report (see [Form and Content of SOC 1® and SOC 2® Reports](./reporting-on-soc-engagements.md#form-and-content-of-soc-1-and-soc-2-reports)) and follows a familiar order:

| Typical Section | SOC 1® (AT-C 320.15, items below) | SOC 2® (DC 200) |
|---|---|---|
| Overview of the services in scope | Item 1 | DC1 |
| Service commitments and system requirements | None; control objectives play this role | DC2 |
| System components and boundaries | Not named; items 2 and 3 cover procedures and records | DC3 |
| How transactions or service activities flow | Items 2 to 5 | DC3 (procedures) |
| Control environment, risk assessment, information and communication, monitoring | Item 8 | DC5 and the introduction to DC 200 |
| Control objectives or criteria, and the related controls | Item 7 | DC5 |
| Subservice organizations | Items 6 and 7 | DC7 |
| Complementary user entity controls | Item 7 | DC6 |
| System incidents | None | DC4 |
| Criteria that are not relevant | None | DC8 |
| Changes during the period (Type 2) | Required | DC9 |

The controls are often listed in a table in Section IV, beside the service auditor's tests; when the description refers to that table, the table is part of the description. The detail must explain the risks without handing an attacker a map, and a process that does not matter to users, such as invoicing them, can be left out.

<MultipleChoice>

Polar Inc.'s SOC 2® description states, in its section on controls, that "the controls that address each applicable criterion are listed in Section IV." Section IV is a table showing each criterion, Polar's related control, and the service auditor's tests and results. How should the list of Polar's controls in Section IV be treated?

- [o] As part of the description, which the opinion on the description covers
  > When the description refers to controls presented in Section IV, that presentation of the controls is part of the description, and the service auditor evaluates it against the description criteria.
- As the service auditor's information, since it appears beside the tests
  > The tests and results are the service auditor's, but the controls are management's. Placing them in the same table does not change who is responsible for them.
- As other information that the service auditor reads but does not opine on
  > Other information is management's information outside the description, such as responses to exceptions. Controls that the description refers to are part of it.
- As part of management's assertion, since management prepared the list
  > The assertion is a separate statement about the description and the controls. The controls themselves are presented in the description.

No format is prescribed for the description, and the controls are often listed in a table in Section IV beside the service auditor's tests, so that they are not repeated. When the description refers to that table, the controls in it are part of the description: management is responsible for them, and they are subject to the opinion on the description. The tests and results in the same table remain the service auditor's.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s prior SOC 2® descriptions followed the order of the description criteria, DC1 through DC9. This year management wants to organize the description by the components of internal control instead, placing the commitments, incidents, CUECs, and subservice organization disclosures where they fit. How should the service auditor view this change?

- As a misstatement, since the order of DC1 to DC9 is required
  > DC section 200 does not prescribe a format or an order. The criteria say what the description must disclose, not where.
- As acceptable only if the service auditor reorganizes the final draft
  > The service auditor does not draft or rearrange the description; doing so would make it the author of what it reports on.
- As a change in presentation that requires a qualified opinion
  > A new format is not a misstatement. The opinion depends on whether the content meets the criteria.
- [o] As acceptable if every required disclosure still appears
  > Management may organize the description by the components of internal control, by the components of the system, or by a framework, provided it includes everything the criteria require.

The description criteria say what a description must disclose, not how it is organized. Management may follow the order of the criteria, the components of internal control, the components of the system, or a framework, as long as every required disclosure appears somewhere and the description is otherwise presented in accordance with the criteria. The service auditor's comparison simply maps each criterion to the passage that answers it, wherever that passage sits.

</MultipleChoice>

---

## The SOC 1® Criteria in AT-C Section 320 {/* #the-soc-1-criteria-in-at-c-section-320 */}

In SOC 1® management chooses the criteria for its description and states them in its assertion, but AT-C 320.15 sets a floor. The criteria are suitable only if they include, at a minimum, whether the description presents how the system was designed and implemented, including, if applicable:

1. The types of services provided, including, as appropriate, the classes of transactions processed.
2. The procedures, automated and manual, by which services are provided, including how transactions are initiated, authorized, recorded, processed, corrected as necessary, and transferred to the reports prepared for user entities.
3. The information used in performing those procedures, including the related accounting records and supporting information.
4. How the system captures and addresses significant events and conditions other than transactions.
5. The process used to prepare reports and other information for user entities.
6. Services performed by a subservice organization, if any, and whether the carve-out or the inclusive method is used.
7. The specified control objectives and the controls designed to achieve them, including, as applicable, CUECs and complementary subservice organization controls (CSOCs).
8. Other aspects of the control environment, risk assessment process, information and communications, control activities, and monitoring activities relevant to the services.

A Type 2 description must also include relevant details of changes during the period, and every description must not omit or distort information relevant to the system, though it serves the common needs of a broad range of users and need not include every detail one user might want.

In evaluating fair presentation, AT-C 320.25 points the service auditor to four matters: whether the **control objectives are reasonable** in the circumstances, whether the **controls were implemented**, whether CUECs and CSOCs are **adequately described**, and whether a subservice organization's services and the method used are adequately described. The first has no SOC 2® counterpart: because management writes its own control objectives, the service auditor asks whether they cover the services that affect user entities' financial statements, while in SOC 2® the criteria are fixed.

<MultipleChoice>

In a SOC 1® examination, AT-C section 320 directs the service auditor to evaluate several matters in deciding whether management's description is fairly presented. Which of those matters has no counterpart in a SOC 2® examination?

- Whether the controls stated in the description were implemented
  > A SOC 2® description must also present only controls actually implemented. A description that presents a control nobody performs is not presented in accordance with the description criteria.
- Whether complementary user entity controls are adequately described
  > SOC 2® has the same requirement in description criterion DC6, which asks for the CUECs the system's design assumes.
- Whether a subservice organization's services are adequately described
  > SOC 2® has the same requirement in description criterion DC7, under either the inclusive or the carve-out method.
- [o] Whether the control objectives are reasonable in the circumstances
  > In SOC 1® management writes its own control objectives, so the service auditor must judge whether they cover the services that matter to user entities' financial reporting. In SOC 2® the trust services criteria are set by the AICPA.

AT-C 320 points the service auditor to four matters in evaluating fair presentation: whether the control objectives are reasonable in the circumstances, whether the controls were implemented, whether CUECs and CSOCs are adequately described, and whether a subservice organization's services and the method used to present it are adequately described. The last three have direct counterparts in the SOC 2® description criteria. The first exists only because SOC 1® criteria are built on objectives management writes itself: a payroll processor that also files its clients' payroll taxes but states no objective for that service has an incomplete set.

</MultipleChoice>

<MultipleChoice>

Bear Co. processes payroll for 640 employers. During Bear Co.'s SOC 1® Type 2 examination, the auditor of Grizzly Inc., Bear Co.'s largest client, asks Bear Co. to add to its description a detailed explanation of a custom labor-cost report that Bear Co. prepares only for Grizzly. The description already describes the standard reports Bear Co. prepares for all clients. Must the description include the custom report?

- Yes, because the description must cover every report prepared for user entities
  > AT-C 320 asks for the process used to prepare reports for user entities, described for the common needs of users. It does not require every report prepared for a single client.
- [o] No, because it serves the common needs of a broad range of users
  > A SOC 1® description is prepared for the common needs of a broad range of user entities and their auditors, so it need not include every aspect that one user entity or its auditor may consider important.
- Yes, because Grizzly Inc.'s auditor is one of the report's intended users
  > User auditors are intended users, but the description serves all of them together. One user auditor's request does not set its content.
- No, because a SOC 1® description never describes reports for user entities
  > The process used to prepare reports and other information for user entities is one of the minimum elements in AT-C 320, so Bear Co.'s standard reports belong in the description.

AT-C 320 requires the description to include the elements it lists, among them the process used to prepare reports for user entities, and not to omit or distort information relevant to the system. It also recognizes that the description is prepared to meet the common needs of a broad range of user entities and their auditors, and so may not include every aspect of the system that each user entity and its auditor may consider important in its own environment. Grizzly's auditor can learn more about the custom report in other ways, such as through Grizzly itself.

</MultipleChoice>

---

## The SOC 2® Description Criteria, One by One {/* #the-soc-2-description-criteria-one-by-one */}

Under DC section 200, a description is ordinarily presented in accordance with the description criteria when it (a) describes the system actually implemented, (b) includes information about each criterion, to the extent relevant, and (c) does not inadvertently or intentionally omit or distort information likely to be relevant to users' decisions. It is **not** in accordance if it states or implies that IT components exist when they do not, states or implies that processes and controls have been implemented when they are not being performed, or contains statements that cannot be objectively evaluated, such as advertising claims. The nine criteria follow, grouped where they work together.

<MultipleChoice>

Bear Co.'s draft SOC 2® description includes each of the following statements. Which statement, by its nature, would keep the description from being presented in accordance with the description criteria?

- Payroll data is encrypted at rest using keys managed by the security team
  > A specific statement about a control can be checked against evidence. If it is accurate, it belongs in the description.
- The billing system that invoices clients is outside the system boundaries
  > Saying clearly that a function users might assume is covered lies outside the boundaries is what DC3 asks for.
- Client user accounts are locked after five failed sign-in attempts
  > This is a precise, testable description of a control, the kind DC5 asks for.
- [o] Bear Co.'s payroll platform is the most secure in the industry
  > A claim like this cannot be objectively evaluated against any criterion, and a description that contains statements that cannot be objectively evaluated, such as advertising claims, is not presented in accordance with the criteria.

DC section 200 says that a description is not presented in accordance with the description criteria if it states or implies that IT components exist when they do not, states or implies that controls have been implemented when they are not being performed, or contains statements that cannot be objectively evaluated, such as advertising claims. A specific statement about encryption, account lockout, or the boundaries can be checked against evidence; "the most secure in the industry" cannot, so it should come out of the description.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s draft SOC 2® Type 2 description, covering security and availability, states: "Payroll data is replicated each night to a standby site in Denver, which takes over if the primary data center fails." The service auditor learns that Bear Co. has signed a lease for the Denver site but has not installed any equipment there; replication is planned to begin next year. How should the service auditor view the statement?

- As acceptable, since the lease for the Denver site is signed
  > A signed lease is not a standby site. The description must present the system actually implemented, and nothing is replicated to Denver.
- As acceptable if the description gives the planned start date
  > Plans for the future are not part of the system during the period. Management could describe them in a separate section of other information, but the statement must come out of the description.
- [o] As implying a component that does not exist
  > A description that states or implies that IT components exist when they do not is not presented in accordance with the description criteria. Nothing in Denver exists yet.
- As an operating deviation in the replication control
  > A deviation is an instance in which an implemented control did not operate as designed. Replication to Denver was never implemented, so the problem is in the description.

A description is presented in accordance with the description criteria when it describes the system actually implemented. It is not if it states or implies that IT components exist when they do not, states or implies that controls are performed when they are not, or contains claims that cannot be objectively evaluated. The Denver site is a plan, not a component, so Bear Co. should remove the statement. The service auditor then evaluates whether the availability criteria are met without a standby site; if management refused to remove it, the opinion on the description would be modified.

</MultipleChoice>

### DC1 and DC2: Services, Commitments, and Requirements {/* #dc1-and-dc2-services-commitments-and-requirements */}

**DC1** asks for the types of services, clearly enough that a reader knows which services the examination covers. When privacy is in scope, it includes whether the service organization acts as a data processor, a data controller, or both.

**DC2** asks for the **principal** service commitments and system requirements, those that help a broad range of users understand the service and the controls. A 99.95% availability commitment made to every customer is principal; a special promise in one customer's contract is not. The commitments must actually be stated: referring readers to the contracts does not meet DC2. Both terms are defined in [Service Commitments and System Requirements](./planning-and-performing-soc-engagements.md#service-commitments-and-system-requirements).

<MultipleChoice>

Polar Inc.'s standard subscription agreement, signed by all 1,850 of its customers, commits Polar to notify customers within 72 hours of a security breach affecting their data. A contract negotiated with one customer also requires Polar to store that customer's data only in Canada. Under description criterion DC2, is Polar's SOC 2® description required to present the breach notification commitment and the Canadian data commitment, respectively?

- Required; required
  > DC2 asks for principal commitments, those that help a broad range of users understand the service. A special promise made to one customer is not principal.
- [o] Required; not required
  > The breach notification commitment is made to every customer, so it is principal. The Canadian data promise applies to one customer only, so DC2 does not require it.
- Not required; required
  > This reverses the test. A commitment made to every customer is principal; a promise in one negotiated contract is not.
- Not required; not required
  > The breach notification commitment is made to all customers and helps every user understand the service, so it is a principal commitment that DC2 requires.

DC2 asks for the principal service commitments and system requirements: those that help a broad range of users understand the service and the controls. A commitment in the standard agreement that every customer signs, such as notifying customers of breaches within 72 hours, is principal and must be presented. A special promise negotiated by a single customer, such as keeping its data in Canada, is not principal, so DC2 does not require it.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s draft SOC 2® description says: "Polar's service commitments to its customers are set out in each customer's subscription agreement, which is available on request." Every customer signs the same standard agreement, which commits Polar to 99.95% monthly availability and to notify customers of breaches within 72 hours. How should the service auditor evaluate the draft against DC2?

- [o] Not met, since the principal commitments are not stated
  > DC2 asks for the principal service commitments and system requirements, and they must actually be stated in the description. Referring readers to the contracts does not meet it.
- Met, since the agreement is available to every customer
  > Making the agreement available does not put the commitments in the description, and readers of the report may never see the agreement.
- Met, since the commitments apply to every customer alike
  > Applying to every customer is what makes these commitments principal, which is why DC2 requires them to be stated. It does not excuse leaving them out.
- Not met unless every contract's terms are summarized
  > DC2 asks only for principal commitments. Special promises in individual contracts need not be described.

DC2 asks for the principal service commitments and system requirements, those that help a broad range of users understand the service and the controls, and the commitments must actually be stated: referring readers to the contracts does not meet the criterion. Polar's availability and breach notification commitments appear in the agreement every customer signs, so they are principal, and the description should state them. Promises negotiated by individual customers can stay out.

</MultipleChoice>

### DC3: System Components and Boundaries {/* #dc3-system-components-and-boundaries */}

| Component | Description | Examples |
|---|---|---|
| **Infrastructure** | Physical and virtual resources | Data centers, servers, storage, networks, cloud environments |
| **Software** | Application programs and system software | The application, operating systems, databases, utilities |
| **People** | Personnel in governance, operations, security, and use of the system | Developers, operators, security and support staff |
| **Procedures** | Automated and manual procedures | Change management, incident response, access provisioning |
| **Data** | Information used and supported by the system | Transaction streams, files, databases, output |

The components also mark the system's **boundaries**: in DC section 200's words, the specific aspects of the infrastructure, software, people, procedures, and data necessary to provide the services. When users might be confused about whether a function belongs to the system, the description must say clearly that it does not. The criteria's own examples of functions that may lie outside are invoicing user entities, converting new customers when a separate system does that, and receiving data in ready-to-process form. Tools that help operate controls, such as firewalls and security information and event management (SIEM) tools, are likely inside. When confidentiality or privacy is in scope, the boundaries cover the information's whole life cycle.

<MultipleChoice>

Kodiak Corp. provides managed hosting and is having a SOC 2® examination covering security. When a new customer signs up, a separate migration team uses its own tools, outside the hosting system, to convert the customer's data before it is loaded. Kodiak's customers may assume the examination covered the migration. How should Kodiak's description treat the migration?

- Describe it as part of the system, since customers' data passes through it
  > A function performed by a separate team with separate tools can lie outside the system. Data passing through it does not by itself make it a component of the hosting system.
- Present the migration team by the carve-out method, with its CSOCs
  > The carve-out method is for a subservice organization, a vendor whose controls are needed. Kodiak's own migration team is not a vendor.
- [o] State clearly that the migration is outside the boundaries of the system
  > Converting new customers' data with a separate system is one of the criteria's own examples of a function that may lie outside. Because users might assume it is covered, the description says clearly that it is not.
- Leave it out entirely, since it is outside the boundaries of the system
  > Silence would let customers assume the examination covered the migration. When users might be confused, the description must say the function is outside.

The boundaries of a system are the specific aspects of its infrastructure, software, people, procedures, and data needed to provide the services. DC section 200 gives examples of functions that may lie outside: invoicing user entities, converting new customers' data when a separate system does it, and receiving data in ready-to-process form. When users might be confused about whether such a function is part of the system, the description must say clearly that it is not. Leaving the migration out entirely would let customers believe the report covered it.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s SOC 2® examination covers security and confidentiality. Its draft description sets the system's boundaries as the Polar Ledger application and its production databases. Each night, customer data is also copied to backup storage, and when a contract ends, the data operations team runs a script that deletes the customer's data from the production databases and the backups. How should the service auditor evaluate the boundaries?

- Appropriate, since customers use only the application and production databases
  > With confidentiality in scope, the boundaries are not limited to where customers work. The backups and the deletion process handle the same confidential data.
- Appropriate, if the description says clearly that backups are outside
  > Stating clearly that a function is outside suits functions not needed to provide the services, such as invoicing. Backups and deletion of confidential data are needed to meet the confidentiality commitments.
- [o] Too narrow, since they must cover the data's whole life cycle
  > When confidentiality or privacy is in scope, the boundaries cover the information's whole life cycle, including its backups and its disposal.
- Too narrow, since every system Polar operates must be inside
  > Not every system belongs inside. Billing, marketing, and Polar's own HR records can lie outside; the test is whether a component is needed to provide the services and meet the commitments.

The boundaries of a system are the specific aspects of its infrastructure, software, people, procedures, and data needed to provide the services. When confidentiality or privacy is in scope, they cover the information's whole life cycle, so the backup storage and the deletion script belong inside along with the application and production databases. Leaving them out would let the report appear to cover the confidentiality commitments while omitting where the data is kept and how it is destroyed.

</MultipleChoice>

### DC4: System Incidents {/* #dc4-system-incidents */}

DC section 200 defines a **system event** as an occurrence that could disrupt operations and lead to a failure to achieve the commitments or requirements, and a **system incident** as an event that requires action by management to prevent or reduce that impact. ([Incident Response](../confidentiality-privacy-and-incident-response/incident-response.md#security-events-and-security-incidents) compares these terms with the usual security vocabulary.)

**DC4** requires disclosure of incidents that (a) resulted from controls that were not suitably designed or operating effectively or (b) otherwise caused a significant failure to achieve a commitment or requirement, during the period (Type 2) or as of the date (Type 1). For each, the description gives its **nature**, its **timing**, and its **extent (or effect) and disposition**, without detail that would help an attacker. Signs that point toward disclosure include public disclosure required by law, fines, theft of sensitive information, and public knowledge of the incident. Incidents are not limited to breaches: an outage that caused a significant failure to meet an availability commitment is a system incident.

Disclosing an incident makes the description right but does not cure the control failure behind it. The service auditor still evaluates whether the related criteria were met, and a disclosed incident often leads to a modified opinion on design or operating effectiveness.

<MultipleChoice>

Bear Co. commits to its clients that its payroll system will be available at least 99.9% of each month, excluding maintenance announced 48 hours in advance. The following occurred during Bear Co.'s SOC 2® Type 2 period. Which must the description disclose as a system incident under description criterion DC4?

- A phishing email that the mail filter quarantined before delivery
  > The mail filter worked as designed and nothing was compromised. This is an event the controls handled, not an incident.
- A port scan of the payroll servers that the firewall blocked
  > A blocked scan is a routine security event. No control failed and no commitment was missed.
- A 6-hour maintenance window announced to clients five days ahead
  > Announced maintenance is excluded from the availability commitment, so the downtime caused no failure to meet it.
- [o] A 14-hour outage after an untested configuration change
  > The outage resulted from a control that did not operate (the change was not tested) and caused a significant failure of the availability commitment, which allows only about 45 minutes of downtime in a 31-day month. It meets both DC4 conditions.

DC4 requires disclosure of system incidents that resulted from controls that were not suitably designed or not operating effectively, or that otherwise caused a significant failure to achieve a service commitment or system requirement. For each, the description gives the nature, the timing, and the extent (or effect) and disposition. Incidents are not limited to security breaches: an outage that breaks an availability commitment qualifies. The phishing email and the port scan were stopped by controls working as designed, and announced maintenance falls outside the commitment, so none of them is a system incident.

</MultipleChoice>

<MultipleChoice>

During Year 2, an attacker used a flaw in an unpatched web server to read 1,200 client records at Bear Co. Bear Co.'s SOC 2® Type 2 description for Year 2 will disclose the breach as a system incident under DC4. Which detail should the disclosure leave out?

- [o] The server's software version and the flaw exploited
  > Technical detail that would help an attacker exploit the same or a similar weakness stays out. The disclosure gives the nature, timing, extent, and disposition without it.
- The dates on which the breach began and was discovered
  > Timing is one of the elements every incident disclosure gives.
- The number of client records that the attacker read
  > The extent, or effect, of the incident is one of the elements every incident disclosure gives.
- The steps Bear Co. took to contain the breach and fix the flaw
  > The disposition, how the incident was resolved, is one of the elements every incident disclosure gives.

For each system incident DC4 requires, the description gives its nature, its timing, and its extent (or effect) and disposition. The disclosure should be detailed enough for users to understand the incident and how it affects them, but not so detailed that it helps an attacker, so software versions, configurations, and the exact weakness exploited stay out. A suitable disclosure might say that in a given month an unauthorized party exploited a vulnerability in an internet-facing server and read 1,200 client records, and that Bear Co. contained the incident, notified the affected clients, and patched the server.

</MultipleChoice>

### DC5 and DC6: Controls and CUECs {/* #dc5-and-dc6-controls-and-cuecs */}

**DC5** asks for the applicable Trust Services Criteria (the common criteria plus the criteria for any other category in scope) and the controls designed to meet them. Only controls actually implemented belong in the description, each described well enough to show **who** performs it, **what** it is applied to, **how** it works, and **when**.

**DC6** asks for the **CUECs**: controls management assumed, in designing the system, that user entities would implement, and that are necessary with the service organization's controls to meet the commitments and requirements. DC6 is met if the CUECs are complete, accurately described, and relevant. CUECs are narrower than **user entity responsibilities**, such as supplying accurate data, which are usually communicated in contracts and manuals; the description ordinarily says only how they are communicated. [Complementary User Entity Controls](./planning-and-performing-soc-engagements.md#complementary-user-entity-controls-cuecs) gives typical examples.

<MultipleChoice>

Polar Inc.'s draft SOC 2® description includes four statements about its logical access controls. Which statement describes a control in a way the service auditor can evaluate and test?

- Access to customer data is restricted using industry best practices and strong tools
  > "Industry best practices" and "strong tools" say nothing about who does what, or when. The statement cannot be objectively evaluated.
- [o] Each quarter, the security manager disables accounts not on HR's staff list
  > The statement says who performs the control, what it is applied to, how it works, and when, so the service auditor can determine whether it was implemented and test it.
- Polar is committed to ensuring that only authorized users can access its systems
  > A statement of commitment or intent is not a control. It does not say what is done to restrict access.
- Access is reviewed periodically by appropriate personnel to confirm it is needed
  > "Periodically" and "appropriate personnel" leave out when the control operates and who performs it, so the statement does not show how the control works.

DC5 asks for the controls designed to meet the applicable criteria. Only controls actually implemented belong in the description, and each should be described specifically enough that a reader understands it and the service auditor can evaluate it: who performs it, what it is applied to, how it works, and when. Vague language such as "periodically", "appropriate personnel", or "industry best practices", and statements of intent, describe no control that can be tested.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s payroll servers are hosted by Kingfisher Industries, which Bear Co. presents by the carve-out method. Bear Co.'s draft SOC 2® description lists four items as complementary user entity controls (CUECs). Which item belongs on that list?

- Bear Co.'s IT team removes access of Bear Co. staff who leave
  > This is Bear Co.'s own control, described under DC5. CUECs are controls the design assumes user entities perform.
- Kingfisher restricts physical access to the data center it runs
  > A control assumed at a carved-out subservice organization is a complementary subservice organization control (CSOC), presented under DC7, not a CUEC.
- User entities pay Bear Co.'s invoices within 30 days of receipt
  > Paying fees is a contractual obligation with no bearing on whether the commitments and requirements are met. It is not a control.
- [o] User entities disable portal access of their staff who leave
  > Bear Co. cannot know when a client's payroll clerk leaves, so its access controls depend on each client disabling that clerk's portal account. That is a control the system's design assumes user entities perform.

DC6 asks for the complementary user entity controls: controls that management, in designing the system, assumed user entities would implement, and that are necessary, with Bear Co.'s controls, to meet the commitments and requirements. DC6 is met if the list is complete, accurately described, and relevant. Bear Co.'s own controls belong under DC5, controls assumed at a carved-out subservice organization are CSOCs under DC7, and contractual duties such as paying fees are not controls at all. A client disabling its departed staff's portal access is a typical CUEC.

</MultipleChoice>

### DC7: Subservice Organizations {/* #dc7-subservice-organizations */}

**DC7** applies when a subservice organization's controls are necessary, with the service organization's, to meet the commitments and requirements. Under the **inclusive method**, the description gives the nature of the subservice organization's services, its relevant controls, the relevant aspects of its infrastructure, software, people, procedures, and data, and the portions of the system attributable to it, separately identified. Under the **carve-out method**, it gives the nature of the services, each applicable criterion intended to be met by controls at the subservice organization, and the types of controls assumed to operate there (the CSOCs), but not its detailed processing or controls. Either way, the description covers the service organization's own **monitoring** of the subservice organization, such as reviewing its SOC 2® report (see [Inclusive and Carve-Out Methods](./planning-and-performing-soc-engagements.md#inclusive-and-carve-out-methods)).

<MultipleChoice>

Bear Co.'s payroll servers are hosted by Kingfisher Industries, whose physical access controls are necessary to meet Bear Co.'s security commitments. Bear Co. presents Kingfisher using the carve-out method. Under description criterion DC7, what must Bear Co.'s description include about Kingfisher?

- Nothing about Kingfisher, since its controls are excluded from the examination
  > Carving out a subservice organization excludes its controls from testing, not from the description. Users need to know the vendor exists and what it is assumed to do.
- Kingfisher's relevant controls and the portions of the system it operates
  > This is what DC7 asks for under the inclusive method, when Kingfisher's controls are part of the examination.
- [o] The criteria Kingfisher's controls are meant to meet and the CSOCs assumed
  > Under the carve-out method, the description gives the nature of Kingfisher's services, each applicable criterion intended to be met by its controls, and the types of controls Bear Co. assumes it performs.
- Kingfisher management's written assertion about the design of its controls
  > Subservice organization management provides an assertion only under the inclusive method, and an assertion is not part of the description in either case.

Under the carve-out method, the description identifies the subservice organization and gives the nature of the services it provides, each applicable trust services criterion intended to be met by its controls, and the types of controls that Bear Co. assumed, in designing its system, Kingfisher would implement: the complementary subservice organization controls (CSOCs). It does not describe Kingfisher's detailed processing or controls, which are not tested. Under either method, the description also covers Bear Co.'s own monitoring of the subservice organization, such as its annual review of Kingfisher's SOC 2® report.

</MultipleChoice>

<MultipleChoice>

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the inclusive method in its SOC 2® Type 2 examination. Bear Co.'s draft description gives the nature of Kingfisher's services, Kingfisher's relevant controls, the relevant aspects of its infrastructure, software, people, procedures, and data, and the portions of the system attributable to Kingfisher, separately identified. What else does DC7 require the description to cover?

- The CSOCs Bear Co. assumes Kingfisher performs
  > CSOCs are listed under the carve-out method, in place of the subservice organization's controls. Under the inclusive method, Kingfisher's controls themselves are described.
- [o] Bear Co.'s own monitoring of Kingfisher
  > Under either method, the description covers the service organization's own monitoring of the subservice organization, such as reviewing its reports and following up on problems.
- The service auditor's tests of Kingfisher's controls
  > The tests and results are the service auditor's, presented in their own section of the report. The description is management's account of the system.
- Kingfisher management's written assertion
  > Under the inclusive method, Kingfisher's management provides its own assertion, but an assertion is not part of the description.

DC7 applies when a subservice organization's controls are necessary, with the service organization's, to meet the commitments and requirements. Under the inclusive method, the description presents the subservice organization's services, relevant controls, and components, and the portions of the system attributable to it, separately identified; under the carve-out method, it gives the services, the criteria its controls are meant to meet, and the CSOCs. Under either method, it also covers the service organization's own monitoring of the subservice organization, which Bear Co.'s draft leaves out.

</MultipleChoice>

### DC8 and DC9: Criteria Not Relevant and Significant Changes {/* #dc8-and-dc9-criteria-not-relevant-and-significant-changes */}

**DC8** asks the description to identify any applicable criterion that is not relevant to the system, and why. If user entities, not the service organization, collect personal information and give individuals their choices, the privacy criterion on choice and consent (P2.1) may not be relevant. Two reasons do **not** make a criterion irrelevant. Outsourcing does not: if a cloud provider wipes retired storage devices, criterion CC6.5 still applies, met through CSOCs. And a policy forbidding an activity does not: a service organization whose policy prohibits disclosing personal information to third parties must still describe the controls that prevent or detect such disclosures.

**DC9** applies to Type 2 reports. It asks for the relevant details of significant changes to the system and controls during the period, including the **date** of each and how the system differed **before and after**. Examples include changes to the services, to IT and security personnel, to processes, architecture, and applications, to laws that affect the system requirements, and to the organizational structure. A Type 1 description has no DC9 disclosures: it presents the system as designed and implemented as of a specified date, so a change made before that date simply appears as part of the system.

<MultipleChoice>

Bear Co. processes payroll for employers, and its SOC 2® examination includes privacy. The employers collect their employees' personal information, give the employees notice, and obtain their consent before sending the data to Bear Co. Bear Co.'s draft description lists criteria it considers not relevant to its system. Which stated reason, if accurate, supports treating a criterion as not relevant?

- [o] Employers, not Bear Co., obtain the individuals' consent
  > When user entities collect the personal information and obtain consent, the choice and consent criterion (P2.1) can be identified as not relevant to Bear Co.'s system, with that reason.
- A carved-out vendor, not Bear Co., performs the activity
  > Outsourcing an activity does not make its criterion irrelevant. The criterion is met through the vendor's controls, which the description presents as CSOCs.
- Bear Co.'s written policy prohibits the activity
  > A policy forbidding an activity does not remove the risk that it happens. Bear Co. must describe the controls that prevent or detect it.
- Some of the criterion's points of focus do not apply to the system
  > Points of focus are guidance, not requirements. A criterion is still relevant, and can still be met, when some of its points of focus do not fit the system.

DC8 asks the description to identify any applicable criterion that is not relevant to the system and to explain why. A criterion is not relevant when the activity it addresses is not part of the service organization's system, as when user entities, not Bear Co., give individuals their choices and obtain consent. Two tempting reasons do not work: an activity performed by a carved-out vendor is still part of the system, met through CSOCs, and a policy prohibiting an activity calls for controls that enforce it. Points of focus never decide relevance, because management need not address every one for a criterion to be met.

</MultipleChoice>

<MultipleChoice>

Bear Co. is preparing a SOC 2® Type 1 description of its payroll system as of June 30, Year 2. On March 1, Year 2, it replaced its backup software, and the new software was in operation on June 30. Which statement about how the description should handle the change is accurate?

- It gives the date of the change and how backups worked before and after
  > This is what DC9 asks for in a Type 2 description, which covers a period. A Type 1 description covers a single date.
- [o] It presents the new software, with no DC9 disclosure of the change
  > A Type 1 description presents the system as designed and implemented as of June 30, which includes the new backup software. DC9 applies only to the period a Type 2 description covers.
- It discloses the change as a system incident under DC4
  > Replacing software is a change, not an incident. A system incident is an event that required management's action and either resulted from a control failure or caused a significant failure to meet a commitment.
- It presents the old software, which operated for most of the half year
  > A Type 1 description presents the system as of its date, June 30, when the new software was in operation.

DC9 asks for the relevant details of significant changes to the system and controls during the period, including the date of each and how the system differed before and after. It applies only to a Type 2 description, which covers a period. A Type 1 description presents the system as designed and implemented as of a specified date, here June 30, Year 2, so it describes the new backup software as part of the system and need not describe how backups worked before March 1.

</MultipleChoice>

---

## Understanding the System and Its Boundaries {/* #understanding-the-system-and-its-boundaries */}

Before judging a description, the service auditor builds its own understanding of the system: the services, the components that provide them, how the system connects to other systems, where its boundaries lie, and how management prepared the description. That understanding is the yardstick: if the vendor list shows a provider the system depends on, the service auditor expects DC7 disclosures; if the change log shows a new platform, it expects DC9 disclosures.

| Procedure | What It Shows |
|---|---|
| **Inquiry** of management, IT, security, operations, and support staff | How the system works, who does what, recent incidents and changes; never enough alone |
| **Inspection** of contracts and service level agreements | The services and commitments (DC1, DC2) |
| **Inspection** of network diagrams, asset inventories, the vendor list, and the incident and change logs | Components, interfaces, possible subservice organizations, incidents (DC4), and changes (DC9) |
| **Reading** subservice organizations' SOC reports | Whether the assumed CSOCs operate there, and any CUECs that fall on the service organization |
| **Observation** and **walkthroughs** | Whether the system and controls the description presents have been implemented |

A subservice organization's own SOC report usually lists CUECs of its own. The service organization is that provider's user entity, so those controls fall on it: if it does not perform them, the provider's controls may not work as the service organization assumes. The service auditor looks for them among the service organization's controls for monitoring the provider.

A **walkthrough** follows one transaction or event from origination to final disposition through the same people, systems, and documents the staff use, asking at each step what happens and inspecting the evidence. The technique is the one in [Business Process Models](../data-management/business-process-models.md#the-walkthrough), with the same limit: it shows that a control exists, not that it operated all period (see [What a Walkthrough Does Not Show](../data-management/business-process-models.md#what-a-walkthrough-does-not-show)).

<MultipleChoice>

Polar Inc.'s draft SOC 2® Type 2 description states that no significant system incidents occurred during the period. Which procedure would give the service auditor the best basis for its own expectation of the incidents the description should disclose under DC4?

- Inquire of the chief information officer whether any incidents occurred
  > Inquiry is a useful start, but it is never enough alone, and here it would simply repeat management's view, which the draft already states.
- Inspect Polar's subscription agreements and service level agreements
  > Contracts and service level agreements show the services and commitments (DC1 and DC2). They do not show what happened during the period.
- [o] Inspect the incident log and help desk event records
  > The incident log and help desk records show the events that occurred during the period and how Polar classified them, so the service auditor can judge which were incidents that DC4 requires to be disclosed.
- Walk through one customer's support request from receipt to resolution
  > A walkthrough shows that the system and controls have been implemented. One request says little about which incidents occurred during the period.

Before judging the description, the service auditor builds its own understanding of the system and uses it to set an expectation for each criterion. For DC4, the incident log and the help desk or ticketing records show the system events that occurred during the period and how management classified them. The service auditor reevaluates that classification and expects the description to disclose the incidents that resulted from control failures or caused a significant failure to meet a commitment or requirement. Inquiry, contracts, and walkthroughs support other parts of the understanding.

</MultipleChoice>

<MultipleChoice>

In planning Bear Co.'s SOC 2® Type 2 examination, the service auditor reads the SOC 2® report of Kingfisher Industries, which hosts Bear Co.'s servers and is presented by the carve-out method. Kingfisher's report lists a CUEC: each month, customers review the list of their own staff authorized to enter the data center and ask Kingfisher to remove anyone who no longer needs access. What should the service auditor expect to find?

- Bear Co.'s description listing the review as a CUEC for Bear Co.'s own clients
  > Bear Co.'s clients have no role at Kingfisher's data center. The CUEC falls on Kingfisher's customer, which is Bear Co.
- [o] Bear Co. performing the review as one of its controls over Kingfisher
  > Bear Co. is Kingfisher's user entity, so Kingfisher's CUEC is a control Bear Co. must perform for the physical access controls it relies on to work. It belongs among Bear Co.'s controls for monitoring Kingfisher.
- Evidence that Kingfisher's own staff perform the monthly review
  > The review is not Kingfisher's control; Kingfisher's design assumes its customers perform it. And under the carve-out method, Kingfisher's controls are not tested.
- Nothing, since Kingfisher's report is outside Bear Co.'s examination
  > Kingfisher's controls are carved out, but Bear Co.'s own controls, including those Kingfisher's design assumes Bear Co. performs, are part of Bear Co.'s system.

Reading a subservice organization's SOC report helps the service auditor understand the system in two ways: it shows whether the controls the service organization assumes the provider performs (the CSOCs) are covered there, and it lists the provider's own CUECs. Because Bear Co. is Kingfisher's customer, Kingfisher's CUECs are controls Bear Co. itself must perform, or Kingfisher's controls may not work as Bear Co. assumes. The service auditor therefore expects to find the monthly review of who may enter the data center among Bear Co.'s controls over Kingfisher.

</MultipleChoice>

### Worked Example: Bear Co.'s Payroll System {/* #worked-example-bear-cos-payroll-system */}

**Bear Co.** processes payroll for 640 small businesses and is having a SOC 2® Type 2 examination of its payroll system for 2026, covering security and availability. Employers upload hours through a client portal. The payroll application, on servers in **Kingfisher Industries**' data center (carved out), calculates pay, sends a direct deposit file to Bear Co.'s bank, and posts payroll registers to the portal. From inquiries, the network diagram, the vendor list, and a walkthrough of one client's payroll run, the service auditor tests management's proposed boundaries:

| Item | Inside or Outside? |
|---|---|
| 1. Client portal, payroll application, and databases | Inside |
| 2. Kingfisher's data center and servers | Inside, presented by the carve-out method |
| 3. Employers' own timekeeping systems | Outside |
| 4. Direct deposit file sent to the bank | Inside through transmission; the bank's processing is outside |
| 5. SIEM tool and vulnerability scanner | Inside |
| 6. Client service line and email box for reporting problems | Inside |
| 7. Billing system that invoices clients | Outside, and the description says so |
| 8. New-client data conversion by a separate team and toolset | Outside, and the description says so |
| 9. Bear Co.'s human resources system | Outside, but the termination notice it sends to IT is inside |
| 10. Office cleaning company | Outside |

One question decides each item: is it needed to provide the payroll service or to meet Bear Co.'s commitments? Items 1 and 2 are the software, data, and infrastructure of the service; Kingfisher's controls are not tested under the carve-out method, but its services are part of the system, so the description discloses them and lists the CSOCs. Items 3 and 4 mark the edges, where data arrives ready to process and leaves for the bank. Item 5 operates Bear Co.'s security controls, and item 6 is how clients report errors and security concerns, which criterion CC2.3 and the incident criteria depend on. Items 7 and 8 are legitimately out, but a reader could assume the examination covered them, so the description names them. Item 9 is split: the HR system is not part of the service, but its termination notice starts the procedure for removing a departing employee's access. Item 10 has nothing to do with the service.

<MultipleChoice>

Grizzly Inc. provides a cloud document storage service and is having a SOC 2® examination covering security. Management is deciding which items fall inside the boundaries of the system. Which of the following is most likely inside the boundaries?

- The website Grizzly uses to market the service to prospects
  > Marketing the service is not needed to provide it or to meet Grizzly's security commitments, so the website can stay outside.
- The billing system that invoices customers each month
  > Invoicing user entities is the description criteria's own example of a function that may lie outside the system. The description should say it is outside if users might assume otherwise.
- The general ledger system Grizzly uses for its own books
  > Grizzly's own accounting is not part of the service it provides to customers, so its general ledger is outside the system.
- [o] The key management service that encrypts stored documents
  > Encryption protects the stored documents, so the service that manages the keys operates security controls and is needed to meet the commitments. Tools that help operate controls are inside.

The boundaries of a system are the specific aspects of the infrastructure, software, people, procedures, and data needed to provide the services and meet the commitments. One question decides each item: is it needed to provide the service or to meet the commitments? Tools that operate controls, such as encryption key management, firewalls, and SIEM tools, are inside. Marketing, billing, and the company's own accounting are not needed to provide the service, so they can lie outside; when users might be confused, the description says clearly that a function is outside.

</MultipleChoice>

<MultipleChoice>

Polar Inc. is having a SOC 2® examination of Polar Ledger covering security. Polar's human resources system keeps the records of Polar's own 400 employees. Each day it sends Polar's identity management tool a file of departures and job changes, and the tool then disables or adjusts those employees' access to the Polar Ledger production environment. How should Polar's description treat the human resources system?

- [o] Outside, except for the daily file that triggers access changes
  > The HR system is not part of the service, but the file it sends starts the procedure that removes or adjusts access to production, which the security commitments depend on. That part is inside.
- Entirely inside the boundaries, since it holds records about the system's people
  > Personnel records for Polar's own staff are not needed to provide Polar Ledger. Only the part of the HR system that starts access changes is.
- Entirely outside, since it serves only Polar's own employees
  > Most of the HR system is outside, but the daily file is part of the access procedure. Treating it as outside would remove the trigger for a key security control from the system.
- As a subservice organization presented by the carve-out method
  > A subservice organization is a vendor. Polar's own HR system is not a vendor; the question is only where the boundaries lie.

One question decides each item: is it needed to provide the service or to meet the commitments? An HR system that keeps records for the service organization's own employees is not part of the service, so most of it lies outside. The daily file of departures and job changes is different: it starts the procedure that removes or adjusts access to the production environment, which Polar's commitment to restrict access to authorized users depends on. The boundary therefore splits the system, as it does for item 9 in the Bear Co. example.

</MultipleChoice>

---

## Comparing the Description to the Criteria {/* #comparing-the-description-to-the-criteria */}

The comparison is a worksheet with one row for each criterion: DC1 to DC9 for SOC 2®, or the AT-C 320.15 elements and .25 matters for SOC 1®. Work it in this order:

1. **Set expectations** from your understanding: the vendors that belong under DC7, the incidents under DC4, the changes under DC9.
2. **Map the draft**, noting which passage answers each criterion. A criterion with no passage is already a finding.
3. **Corroborate** each statement of fact: does the component exist, is the control performed, is the vendor's role as described?
4. **Look for omissions** by comparing the draft with your expectations.
5. **Look for overstatements**: controls never implemented, components that do not exist, claims that cannot be evaluated, and criteria declared not relevant without a valid reason.
6. **Conclude** on each row, ask management to correct each misstatement, and accumulate those not corrected, other than clearly trivial ones, to evaluate together.

A **description misstatement** is a difference between the description and the criteria, including an omission. The SOC 2® guide gives four kinds:

| Kind | Example |
|---|---|
| **Inappropriate information** | "World-class security," or controls for a category not in scope |
| **Omission of necessary information** | A missing commitment, CUEC, CSOC, incident, change, or subsequent event |
| **Change without reasonable justification** | Switching a subservice organization from the inclusive to the carve-out method partway through the engagement without good reason |
| **Misstatement of fact** | A control described that has not been implemented |

<MultipleChoice>

Bear Co.'s draft SOC 2® description states that a security analyst reviews all privileged accounts every week and removes any that are no longer needed. The service auditor learns that the review was added to Bear Co.'s security policy at the start of the period but has never been performed. How should the service auditor treat this finding?

- As an operating deviation to report in the results of tests
  > A deviation is an instance in which an implemented control did not operate as designed. A control that was never put in place cannot deviate; the description itself is wrong.
- [o] As a misstatement of fact in the description
  > The description states that a control is performed when it is not. That is a misstatement of fact, which management should correct by removing the control.
- As inappropriate information that cannot be evaluated
  > Puffery such as "world-class security" cannot be evaluated. A weekly review is a specific, testable claim; the problem is that it is false.
- As an omission of necessary information
  > Nothing required was left out. The problem is a statement that is in the description and should not be.

A description is not presented in accordance with the description criteria if it states or implies that controls have been implemented when they are not being performed. Here the description presents a control that exists only in policy, a misstatement of fact. Management should remove it, and the service auditor then evaluates whether the related criteria are met without it, which may reveal a design deficiency. If management refused, the service auditor would modify the opinion on the description. Either way, the finding is not reported as a deviation, because there was never a control to deviate from.

</MultipleChoice>

<MultipleChoice>

Honeycomb & Hollow LLP has compared Bear Co.'s draft SOC 2® description with the description criteria. Bear Co. corrected most of the misstatements the comparison found but declines to correct the three that remain. The service auditor judges each of the three immaterial by itself, and none is clearly trivial. What should the service auditor do with the three?

- Disregard them, since none of them is material by itself
  > Misstatements that are immaterial one by one can be material together. They are not set aside until the service auditor has evaluated them in the aggregate.
- Qualify the opinion on the description, since management refused to correct them
  > A refusal to correct leads to a modified opinion only if the uncorrected misstatements are material. The service auditor must first decide whether they are, taken together.
- List them in the results of tests, alongside any control deviations
  > The results describe the service auditor's tests of controls. Description misstatements are evaluated for their effect on the opinion on the description.
- [o] Evaluate them together to decide whether they are material in total
  > Uncorrected misstatements, other than clearly trivial ones, are accumulated and evaluated together. If, alone or together, they would influence users' judgments, the opinion on the description is modified.

The service auditor asks management to correct each description misstatement it finds and accumulates those not corrected, other than clearly trivial ones, to evaluate together. Materiality asks whether there is a substantial likelihood that a misstatement, alone or with others, would influence the judgments of the report's users. If the three together are material, the service auditor modifies the opinion on the description; if not, the opinion on the description can be unmodified despite them.

</MultipleChoice>

### Materiality and the Effect on the Report {/* #materiality-and-the-effect-on-the-report */}

Because the description is mostly narrative, materiality is mostly qualitative: is there a substantial likelihood that a misstatement, alone or with others, would influence the judgments of the report's specified parties? Factors include the importance of the disclosure, whether the wording omits or distorts, whether deficiencies found in the controls contradict the description, whether laws are involved, and whether the misstatement was intentional. The SOC 2® guide's examples show the range: omitting the CSOCs for a carved-out vendor that runs the back office is material, while omitting physical controls over a site storing encrypted backup tapes is not, because the encryption protects the data. ([Materiality](./planning-and-performing-soc-engagements.md#materiality) covers the controls.)

Most misstatements end with an amended description. If management refuses to amend a material misstatement, the service auditor modifies the **opinion on the description** and describes the matter in a paragraph before the opinion:

| Situation | Likely Effect |
|---|---|
| Material misstatement confined to a specific part of the description | Qualified opinion on the description ("except for") |
| Material and pervasive: not confined, a substantial part, or fundamental to users' understanding | Adverse opinion on the description |
| A subservice organization omitted altogether | Often pervasive, because it distorts DC3, DC5, and DC7 at once |
| An applicable Trust Services criterion omitted | Disclaimer of opinion, or withdrawal |

The opinion on the description is separate from the opinions on design and operating effectiveness, so one can be qualified while the others are not, but the SOC 2® guide says that if any of the three is adverse, the others should be adverse too. A SOC 1® report works the same way, with "fairly presented" in place of "in accordance with the description criteria"; AT-C 320 also requires the service auditor to describe in its report any significant changes the description leaves out. The wording is in [Types of Opinions and Report Modifications](./reporting-on-soc-engagements.md#types-of-opinions-and-report-modifications).

<MultipleChoice>

During the period of Bear Co.'s SOC 2® Type 2 examination, Bear Co. replaced its backup software on June 1. Its description presents only the new software and does not mention the change, and management refuses to add it. The service auditor tested the backup controls before and after June 1 and found that both operated effectively. It concludes that the omission is material but confined to the description of backups. What should the service auditor's report contain?

- An unmodified opinion, since both backup tools operated effectively
  > The opinion on the description is separate from the opinions on the controls. Controls that worked do not cure a description that omits required information.
- A qualified opinion on operating effectiveness for backups
  > The backup controls operated effectively before and after the change. The misstatement is in the description, so that is the opinion to modify.
- [o] A qualified opinion on the description, explaining the omission
  > A material misstatement confined to one part of the description leads to a qualified opinion on the description, with a paragraph before the opinion that explains it.
- An adverse opinion on the description and on the controls
  > An adverse opinion requires effects that are material and pervasive. This omission is confined to backups, and the controls themselves met the criteria.

DC9 requires a Type 2 description to give the relevant details of significant changes during the period, including the date of each and how the system worked before and after it. The opinion on the description is separate from the opinions on design and operating effectiveness. A material misstatement in the description that management will not correct leads to a modified opinion on the description: qualified when the misstatement is confined to a specific part, and adverse when it is pervasive. Here the omission is material but confined, and the backup controls passed their tests, so only the opinion on the description is qualified.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s draft SOC 2® Type 2 description, which covers security, omits each of the following. Which omission would the service auditor most likely judge not material?

- The CSOCs for a carved-out vendor that runs Polar's customer support
  > When a carved-out vendor performs an important function, users need the CSOCs to know what Polar assumes the vendor does. Omitting them is material.
- A breach in which an attacker read 2,000 customers' records
  > A breach that exposed customer records is a system incident DC4 requires, and users of a security report would weigh it heavily.
- The replacement of its change approval board by a pipeline in July
  > A change in how changes were approved for much of the year is a significant change under DC9, and users would want to know how controls worked before and after it.
- [o] Physical controls over a site storing encrypted backups
  > Because the backups are encrypted, someone who reached them could not read customer data, so omitting these controls is unlikely to influence users' judgments.

Materiality for the description is mostly qualitative: is there a substantial likelihood that the omission, alone or with others, would influence the judgments of the report's users? Factors include the importance of the information, whether the omission distorts the picture of the system, and whether it hides deficiencies or incidents. Omitting the CSOCs for a vendor that runs a key function, a breach, or a significant change to change management would mislead users of a security report. Physical controls at a site that stores only encrypted backups matter little, because the encryption protects the data even if someone gets to the backups.

</MultipleChoice>

---

## Case: Polar Inc.'s Draft SOC 2® Description {/* #case-polar-incs-draft-soc-2-description */}

**Polar Inc.** sells Polar Ledger, a cloud accounting platform used by 1,850 small and midsize businesses, **Illini Entertainment** among them. **Honeycomb & Hollow LLP** is performing Polar's SOC 2® Type 2 examination of Polar Ledger for January 1 to December 31, 2026, covering security and availability. Polar's systems run in two data centers operated by **Kingfisher Industries**, presented by the carve-out method. In January 2027 the engagement team compares management's draft description with the criteria. Try the comparison before reading the solution.

### Excerpts From the Draft {/* #excerpts-from-the-draft */}

> 1. **Services (Section III.A).** Polar Inc. provides Polar Ledger, a cloud accounting platform that small and midsize businesses use to keep their general ledger, bill their customers, and pay their vendors.
> 2. **Commitments and requirements (III.B).** Polar commits to (a) make Polar Ledger available at least 99.95% of each calendar month, excluding maintenance announced 72 hours in advance; (b) encrypt customer data in transit and at rest and restrict access to it to authorized users; and (c) notify customers within 72 hours of a security breach affecting their data. To meet these commitments, Polar requires redundant data centers with automatic failover and round-the-clock monitoring of security and system health alerts.
> 3. **Infrastructure (III.C).** Polar Ledger runs in two Kingfisher Industries data centers, with automatic failover between them, and is protected by industry-leading, bank-grade security.
> 4. **People (III.D).** Polar's security operations team monitors security and system health alerts 24 hours a day, 7 days a week.
> 5. **Boundaries (III.E).** The system consists of the Polar Ledger application, its production databases, and the supporting infrastructure. Polar's billing system, marketing website, and customer support tools are outside the boundaries.
> 6. **Controls (III.F, excerpt).** Every change to production is approved by a second engineer in the code repository and deployed through an automated pipeline that runs the required tests. The network team reviews firewall rules each quarter and removes rules no longer needed.
> 7. **Subservice organizations (III.G).** Kingfisher Industries provides data center facilities, servers, and storage (carve-out method). Polar assumes that Kingfisher restricts physical access to its data centers to authorized personnel (CC6.4) and protects them against fire, flooding, and power loss (A1.2). Polar reviews Kingfisher's SOC 2® Type 2 report each year.
> 8. **CUECs (III.H).** User entities are responsible for removing access for their own employees who leave.
> 9. **System incidents (III.I).** No significant system incidents occurred during the period.
> 10. **Criteria not relevant (III.J).** Criterion CC6.4 is not relevant because Polar operates no data centers of its own.
> 11. **Changes (III.K).** There were no significant changes to the system during the period.

### What the Engagement Team Found {/* #what-the-engagement-team-found */}

1. **Monitoring.** Since 2024 **Sun Bear Security**, a managed security provider, has monitored Polar's alerts outside business hours. Polar's team covers weekdays from 8 a.m. to 6 p.m., 50 of the 168 hours in a week; Sun Bear covers the other 118 (70.2%), triaging alerts and escalating incidents to Polar's on-call engineer within 30 minutes. Polar reviews Sun Bear's SOC 2® report each year and a monthly escalation report.
2. **Incidents.** The help desk portal logged 214 security and availability events in 2026; Polar classified 9 as incidents, and the team's reevaluation found eight of them minor. The ninth began at 2:10 a.m. on Tuesday, March 10, 2026, when a failed database update took Polar Ledger down. Sun Bear escalated at 2:25 a.m. Failover to the second data center did not work, because its configuration had not been updated after a February database upgrade, and service returned at 11:10 a.m., 9 hours later. No maintenance was scheduled in March. Polar paid service credits and, since April, tests failover after every database change. Management says the outage "was not a security incident."
3. **Changes.** The automated pipeline went live on July 1, 2026. Before that, a Change Advisory Board (CAB) approved changes weekly; it last met on June 26. Of 456 production changes in 2026, 146 (32.0%) went through the CAB and 310 (68.0%) through the pipeline.
4. **Firewall rules.** No firewall rule review was performed in any quarter of 2026. The review was written into policy in 2025 but never started.
5. **Support.** A walkthrough of a support request showed that Polar's 24 support agents use a support console to view a customer's ledger once the customer grants permission, 3,100 times in 2026. Customers report outages and suspected security problems through the help desk portal, licensed software where the 214 events were logged.
6. **Sign-in and integrations.** 420 of the 1,850 customers (22.7%) have users sign in through the customer's own identity provider; for them Polar Ledger skips its own password and multi-factor authentication settings. 610 customers (33.0%) have created API keys that let other systems, such as bank feeds, read and post to their ledgers.
7. **Physical access.** Kingfisher's SOC 2® report covers physical access to both data centers.
8. **Services and commitments.** Excerpts 1 and 2 agree with the subscription agreement, the published service level agreement, and the website.

### The Comparison Worksheet {/* #the-comparison-worksheet */}

| Criterion | The Draft Says | The Team Found | Conclusion |
|---|---|---|---|
| **DC1** | Cloud accounting platform (1) | Agrees (note 8) | Met |
| **DC2** | 99.95% monthly availability and other commitments (2) | Agrees (note 8) | Met |
| **DC3** | Support tools outside; Polar staff monitor 24/7 (4, 5) | Support console and portal deliver the service; Sun Bear covers 70.2% of hours (1, 5) | Not met |
| **DC4** | No incidents (9) | March 10 outage (2) | Not met |
| **DC5** | Pipeline for all changes; quarterly firewall review (6) | Pipeline only from July 1; review never performed (3, 4) | Not met |
| **DC6** | One CUEC (8) | Sign-in and API keys depend on customers (6) | Not met |
| **DC7** | Kingfisher (7) | Kingfisher adequate; Sun Bear omitted (1) | Not met |
| **DC8** | CC6.4 not relevant (10) | CC6.4 met through Kingfisher (7) | Not met |
| **DC9** | No changes (11) | CAB replaced on July 1 (3) | Not met |
| **Overall** | "Industry-leading, bank-grade" (3) | Cannot be evaluated | Misstatement |

### Solution {/* #solution */}

**DC1 and DC2: met.** The services and commitments agree with what customers actually receive. The March outage shows the availability commitment was missed, but DC2 asks only that it be disclosed.

**DC3: components left outside the boundaries.** The support console is software that reaches customer data, the 24 agents are people with that access, and the help desk portal is how customers report outages and security problems. All are needed to provide the service and to meet the commitment to restrict access to authorized users, so they belong inside, with the controls over support access described; that the portal is another company's software does not move it outside. The billing system and website can stay out.

**DC4: an incident is missing.** The outage qualifies on both grounds: a control failed (the failover configuration was not updated when the database changed), and a principal commitment was significantly missed. A 99.95% commitment allows about 22 minutes of downtime in a 31-day month; 9 hours is more than 24 times that, and March availability was 98.79%. That it was not a security incident is irrelevant, because DC4 covers availability failures. A suitable disclosure: "On March 10, 2026, a failed database update made Polar Ledger unavailable for nine hours because automatic failover did not occur. Availability for March was 98.79%, below the 99.95% commitment, and affected customers received service credits. Since April, Polar tests failover after every database change."

**DC5: three statements about controls are wrong.** The pipeline governed changes only from July 1, so the CAB approval that operated before then must be described too, and the team will test both. The firewall review does not exist, so it comes out, and the team then judges whether criterion CC6.6 (protection against threats from outside the system's boundaries) is met without it. And the monitoring controls under CC7.2 must say who performs them.

**DC6: CUECs are missing.** Polar's access controls assume that customers using their own identity provider enforce strong authentication there, including multi-factor authentication, and that customers keep API keys to authorized integrations and revoke unneeded ones. Both are necessary, and they affect 22.7% and 33.0% of customers. Two CUECs must be added.

**DC7: an undisclosed subservice organization.** Sun Bear's triage and escalation are necessary, with Polar's controls, to meet the monitoring and incident criteria (CC7.2 and CC7.3) and the availability commitment; on March 10 it was Sun Bear that raised the alarm. Under the carve-out method the description gives Sun Bear's services, the criteria its controls are intended to meet, the CSOCs (such as escalating incidents within 30 minutes), and Polar's monitoring of Sun Bear. The Kingfisher disclosures already meet DC7.

**DC8: CC6.4 is relevant.** Outsourcing does not make a criterion irrelevant, and excerpt 7 itself relies on Kingfisher for physical access. Excerpt 10 comes out, replaced by a note that CC6.4 is met through Kingfisher's CSOC.

**DC9: a significant change is missing.** Replacing the CAB with a pipeline changed how 68.0% of the year's changes were approved. The description must give the date and how approval worked before and after it. [Change Management](../information-systems/change-management.md#continuous-integration-and-continuous-deployment-cicd) explains how controls move into a pipeline.

**Overall: puffery.** "Industry-leading, bank-grade security" cannot be measured against any criterion and should be removed.

<MultipleChoice>

Polar Inc.'s SOC 2® description covers security. For 420 of its 1,850 customers, users sign in through the customer's own identity provider, and Polar Ledger then skips its own password and multi-factor authentication settings. Polar's draft lists one complementary user entity control (CUEC): customers remove access for their own employees who leave. Which CUEC does the sign-in arrangement require Polar to add?

- Customers remove access for their own employees who leave
  > This CUEC is already listed. It covers departed users, not how the remaining users prove who they are.
- [o] Customers enforce MFA at their own identity provider
  > For these customers, the customer's identity provider authenticates users in place of Polar Ledger, so Polar's access controls assume the customer enforces strong authentication, including multi-factor authentication, there.
- Customers limit API keys to integrations they authorize
  > Polar does need a CUEC over API keys, but it addresses other systems that read and post to ledgers, not users signing in.
- Polar requires MFA for every customer's users at sign-in
  > A control Polar performs would be described under DC5, not as a CUEC. And for these customers, Polar skips its own settings, so the statement would not describe the system.

DC6 asks for the controls that management, in designing the system, assumed user entities would perform and that are necessary with the service organization's controls to meet the commitments. When a customer's own identity provider authenticates its users, Polar's commitment to restrict access to authorized users depends on that customer enforcing strong authentication, including multi-factor authentication. Because 22.7% of customers sign in this way, the CUEC is necessary and must be added, along with a second CUEC for API keys.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s SOC 2® description presents its principal service commitments, including 99.95% monthly availability, exactly as they appear in its subscription agreement and published service level agreement. During the period, a nine-hour outage brought March availability down to 98.79%. How does the missed commitment affect the evaluation of the description against DC2?

- [o] It does not; DC2 asks only that the commitments be presented
  > DC2 asks for the principal commitments and requirements the service organization made. Whether they were achieved is a matter for DC4, which requires the outage to be disclosed, and for the evaluation of the controls.
- DC2 is not met, since the commitment was not achieved in March
  > DC2 is about presenting the commitments, not achieving them. Missing one does not make its presentation wrong.
- DC2 is not met, since the stated 99.95% could mislead users
  > The figure is what Polar promised, and users need it to judge the service. What keeps them from being misled about March is the disclosure of the outage under DC4.
- DC2 is not met unless March's availability is disclosed under it
  > The outage is disclosed as a system incident under DC4, with its nature, timing, extent, and disposition. DC2 needs no addition.

DC2 asks only that the principal service commitments and system requirements be presented, and Polar's agree with its contracts and published service level agreement, so DC2 is met. The missed commitment matters elsewhere: the outage is a system incident that DC4 requires the description to disclose, and the control failure behind it bears on whether the related criteria were met. Keeping these questions apart avoids treating a control failure as a description problem, or the reverse.

</MultipleChoice>

### Conclusions and Report Effect {/* #conclusions-and-report-effect */}

Polar's management accepts every change but one. It adds Sun Bear with its CSOCs, corrects the monitoring description, adds the two CUECs, discloses the March incident, describes the CAB and the July 1 change, deletes the firewall review and the advertising claim, and replaces excerpt 10. It refuses to bring the support console and help desk portal inside the boundaries, saying support "is not part of the product."

The remaining misstatement is **material**: 24 people can view customer ledgers through a path the report would not cover, which bears directly on the access commitment users of a security report rely on. It is **not pervasive**: it is confined to the support function, and the rest of the description now meets the criteria. The result is a **qualified opinion on the description**, with a paragraph before the opinion such as:

> The accompanying description states that Polar Inc.'s customer support tools are outside the boundaries of the system. Based on inquiries of personnel, observation, and inspection of records, we determined that Polar Inc.'s support agents use a support console to view customer data in Polar Ledger and that customers report outages and suspected security incidents through a help desk portal. Description criterion DC3 requires disclosure of the components of the system used to provide the services.

The opinions on design and operating effectiveness rest on separate evaluations that the comparison set up: whether the failed failover means criteria A1.2 (recovery infrastructure) and CC8.1 (changes) were not met, whether CC6.6 is met without a firewall review, and whether the access criteria are met with support access left out. Had management refused more, the outcome would have been worse:

| If Management Had Refused To... | Likely Effect |
|---|---|
| Disclose Sun Bear | Likely pervasive (DC3, DC5, and DC7 all misstated), so an adverse opinion on the description, and then on design and operating effectiveness too |
| Treat CC6.4 as relevant | An applicable criterion omitted: disclaim an opinion or withdraw |
| Delete the firewall review | A paragraph stating the control was not implemented, a modified opinion on the description, and a likely design deficiency |
| Delete the advertising claim | A paragraph stating the claim cannot be objectively evaluated, and a modified opinion on the description |

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 examination covers security and availability. During the period, automatic failover did not work because its configuration had not been updated after a database upgrade, and Polar Ledger was unavailable for nine hours, far beyond Polar's availability commitment. At the service auditor's request, Polar adds a disclosure of the outage under DC4, with its nature, timing, extent, and disposition. What remains for the service auditor regarding the outage?

- [o] Evaluating whether the related criteria were met despite the failure
  > Disclosure makes the description right but does not cure the control failure. The service auditor still evaluates whether criteria such as A1.2 (recovery infrastructure) and CC8.1 (changes) were met, which may lead to modified opinions on design or operating effectiveness.
- Nothing, since the disclosure corrects both the description and the controls
  > Disclosure corrects the description only. The failure behind the outage still bears on the opinions on the controls.
- Qualifying the opinion on the description because of the outage
  > Once the incident is properly disclosed, the description meets DC4, so the outage no longer gives a reason to modify the opinion on the description.
- Requiring Polar to lower the availability commitment it describes
  > DC2 asks for the commitments Polar actually made. Rewriting them to fit what happened would misstate them; the incident disclosure shows that the commitment was missed.

Disclosure and evaluation are separate. DC4 requires the description to disclose the incident, and once it does, the description is right on that point. But the failure behind the outage, a failover configuration not updated when the database changed, still bears on whether the controls were suitably designed and operated effectively. The service auditor evaluates whether criteria such as A1.2 and CC8.1 were met; if they were not, the opinions on design or operating effectiveness are modified even though the opinion on the description is not.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s SOC 2® Type 2 examination covers security and availability. Polar's servers are in data centers operated by Kingfisher Industries, presented by the carve-out method, and the description lists a CSOC for Kingfisher's physical access controls. The draft also states that criterion CC6.4 (restricting physical access) is not relevant because Polar operates no data centers of its own. If Polar's management refuses to treat CC6.4 as relevant, what is the likely effect on the service auditor's report?

- No effect, since Kingfisher's own report covers physical access
  > Kingfisher's report gives users separate assurance about Kingfisher's controls, but CC6.4 still applies to Polar's system, met through the CSOC. Declaring it not relevant omits an applicable criterion.
- A qualified opinion on the description only
  > A qualified opinion on the description answers a material misstatement confined to one part of it. The omission of an applicable criterion leads to a more severe result.
- An adverse opinion on the description only
  > An adverse opinion on the description answers a material and pervasive misstatement. The omission of an applicable criterion leads instead to a disclaimer or withdrawal.
- [o] A disclaimer of opinion, or withdrawal from the engagement
  > When an applicable Trust Services criterion is omitted, the service auditor disclaims an opinion or withdraws from the engagement.

Outsourcing an activity does not make its criterion irrelevant: Polar's description itself relies on Kingfisher for physical access, so CC6.4 is met through Kingfisher's CSOC and should be described that way. Most uncorrected description misstatements lead to a qualified or adverse opinion on the description, depending on pervasiveness. Omitting an applicable criterion is treated more severely: the service auditor disclaims an opinion or withdraws. That is far worse for Polar than the qualified opinion that resulted from leaving its support tools outside the boundaries.

</MultipleChoice>

---

## A Shorter SOC 1® Comparison: Bear Co. {/* #a-shorter-soc-1-comparison-bear-co */}

**Bear Co.** is having a SOC 1® Type 2 examination for October 1, 2025 to September 30, 2026. Besides processing payroll for 640 clients, it calculates, deposits, and files payroll taxes for 544 of them (85.0%). Its draft description states six control objectives (client input, master file changes, payroll calculation, direct deposits and output reports, logical access, and program changes), carves out Kingfisher Industries with CSOCs, and lists one CUEC: user entities reconcile payroll registers to their general ledger each pay period. The service auditor finds that Bear Co. reviews Kingfisher's SOC report each year and that the change log shows no significant changes.

| AT-C 320 Criterion | The Draft Says | Finding | Conclusion |
|---|---|---|---|
| Item 1: Services | Payroll processing | Tax service for 85.0% of clients not described | Not met |
| Item 7 and .25a: Control objectives | Six, none for taxes | Taxes affect clients' payroll tax liabilities and expense | Not reasonable in the circumstances |
| Item 6 and .25d: Subservice organization | Kingfisher, carve-out, CSOCs | Bear Co.'s monitoring of Kingfisher not described | Not met |
| Item 7 and .25c: CUECs | Reconcile payroll registers | Agrees with the design | Met |
| Changes (Type 2) | None | Agrees with the change log | Met |

The tax service is the serious finding: it produces amounts in most clients' financial statements, so leaving it out omits information user auditors need and leaves the control objectives incomplete. Bear Co. adds the service and an objective such as "Controls provide reasonable assurance that payroll taxes are calculated, deposited, and filed accurately and on time," with the related controls for the service auditor to evaluate and test, and it describes its monitoring of Kingfisher. Had it refused, the service auditor would have modified the opinion on fair presentation. Notice what the SOC 1® comparison did not need (incidents, commitments, criteria declared not relevant) and what it needed instead: a judgment on whether management's own control objectives fit the services.

The same judgment works in the other direction. A SOC 1® examination addresses controls likely to be relevant to user entities' internal control over financial reporting, so the description must cover the services that feed clients' financial statements and the records behind them, but it need not cover a service that produces nothing for them. The tax service had to come in because it creates liabilities and expense that clients record; an advisory service with no effect on clients' accounting could stay out without making the description unfair or the control objectives incomplete.

<MultipleChoice>

Kodiak Corp. processes medical claims for employers' self-insured health plans and is having a SOC 1® Type 2 examination. Its draft description covers claims adjudication and payment and the monthly claims reports employers use to record plan costs. It omits a wellness newsletter service, bought by 30% of Kodiak's clients, that sends health tips to the clients' employees. How should the service auditor view the omission?

- As an omitted service, so the description is not fairly presented
  > A SOC 1® description need not cover every service. It must cover the services likely to be relevant to user entities' internal control over financial reporting.
- As a sign that the control objectives are not reasonable in the circumstances
  > Control objectives must cover the services that affect user entities' financial statements. A newsletter does not, so no objective is missing.
- [o] As acceptable, since it does not affect clients' financial reporting
  > The newsletter produces nothing that reaches clients' financial statements or the records behind them, so leaving it out of a SOC 1® description is appropriate.
- As acceptable only if the description lists it as a criterion not relevant
  > Identifying criteria that are not relevant is a SOC 2® requirement (DC8). A SOC 1® description simply covers the services relevant to user entities' financial reporting.

A SOC 1® examination addresses controls at a service organization that are likely to be relevant to user entities' internal control over financial reporting, so the description covers those services. Kodiak's claims processing and claims reports feed the plan costs employers record, so they must be described, with control objectives that cover them. A wellness newsletter, however many clients buy it, produces nothing for their financial statements, so leaving it out is neither a misstatement nor a gap in the control objectives. Declaring criteria not relevant is a SOC 2® device with no SOC 1® counterpart.

</MultipleChoice>

<MultipleChoice>

Panda Industries is having a SOC 1® Type 2 examination of its payroll system. Its draft description covers payroll processing for its 900 clients, with five control objectives. Panda also calculates, deposits, and files payroll taxes for 720 of those clients, but the description does not mention the tax service, and no control objective covers it. Management says taxes are "a separate service line." What should the service auditor conclude?

- [o] The objectives are incomplete; a tax objective must be added
  > The tax service produces payroll tax liabilities and expense in most clients' financial statements, so leaving it out makes the description incomplete and the control objectives not reasonable in the circumstances.
- The omission is acceptable, since taxes are a separate service line
  > How management organizes its service lines does not decide the scope. A SOC 1® description covers the services likely to be relevant to user entities' internal control over financial reporting, and payroll taxes are.
- The tax service belongs in a separate SOC 2® examination
  > Payroll taxes affect user entities' financial statements, the subject of a SOC 1® report. A SOC 2® report addresses the Trust Services categories, not controls over financial reporting.
- The omission is acceptable if the clients' auditors are told of it
  > Telling user auditors privately does not fix the report. The description itself must cover the service, or the opinion on fair presentation is modified.

A SOC 1® description must cover the services likely to be relevant to user entities' internal control over financial reporting, and management's control objectives must be reasonable in the circumstances. Calculating, depositing, and filing payroll taxes for 80% of clients creates liabilities and expense those clients record, so the description must describe the service and add an objective, such as "Controls provide reasonable assurance that payroll taxes are calculated, deposited, and filed accurately and on time," with related controls for the service auditor to evaluate and test. If Panda refused, the opinion on fair presentation would be modified.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Purpose | Informs users, sets the scope of the opinion on controls, and is itself a subject matter of the opinion |
| Preparer | Service organization management; the service auditor evaluates it and should not draft it |
| SOC 1® criteria | Management's criteria, which must include the AT-C 320.15 elements; opinion on **fair presentation** |
| SOC 2® criteria | DC1-DC9 in DC section 200; opinion on presentation **in accordance with the description criteria** |
| Boundaries | The components needed to provide the services; say what is outside when users might be confused |
| Understanding | Inquiry, inspection, observation, subservice organizations' reports, and walkthroughs set the expectations the draft is compared with |
| Not in accordance | States or implies components or controls that do not exist, omits or distorts relevant information, or makes claims that cannot be evaluated |
| Materiality | Mostly qualitative: would the misstatement influence specified parties' judgments? |
| Report effect | Amend; otherwise a qualified (material) or adverse (material and pervasive) opinion on the description; an omitted applicable criterion leads to a disclaimer or withdrawal |

---

## Common Traps {/* #common-traps */}

- **DC4 is not only about breaches.** An outage that causes a significant failure to meet an availability commitment is a system incident.
- **Carved out does not mean not relevant.** A criterion met through a subservice organization's controls is still relevant; the description points to the CSOCs.
- **A vendor is a subservice organization when its controls are necessary**, not because its contract is large.
- **CUECs are not every customer duty.** They are the controls the system's design assumes customers perform.
- **The description covers the whole period.** A year-end description hides a mid-year change; DC9 asks for the date and the before and after.
- **Disclosure does not cure.** A disclosed incident can still come with a modified opinion on the controls, and an unmodified opinion on the description says nothing about whether controls work.
- **"Outside the boundaries" needs a reason.** A component that reaches customer data or receives incident reports is almost never outside.

<MultipleChoice>

Polar Inc.'s SOC 2® examination covers security and availability, and Polar is listing its vendors for the description. Its largest vendor contract, \$2 million a year, is with an advertising agency that runs its marketing campaigns. One of its smallest, \$40,000 a year, is with a firm that runs and secures the nightly backups of customer data. Which vendor is most likely a subservice organization that DC7 requires the description to present?

- The advertising agency that runs Polar's campaigns
  > Contract size does not matter. Marketing is not part of the system that provides the service, and no commitment depends on the agency's controls.
- The law firm that drafts Polar's customer contracts
  > Drafting contracts supports Polar's business but is not part of the system, and the law firm's controls are not needed to meet the commitments.
- [o] The firm that runs and secures the nightly backups
  > Backups are part of the system, and the firm's controls over them are needed, with Polar's, to meet the availability commitments and protect customer data. A small contract does not change that.
- The company that hosts Polar's marketing website
  > The marketing website can lie outside the boundaries, so the company hosting it is not needed to provide the service or meet the commitments.

A vendor is a subservice organization when it performs services that are part of the system and its controls are necessary, together with the service organization's, to meet the commitments and requirements, not because its contract is large. The backup firm meets both conditions, so DC7 requires the description to present it by the inclusive or carve-out method and to cover Polar's monitoring of it. The advertising agency, the law firm, and the website host, whatever they cost, do nothing the system's commitments depend on.

</MultipleChoice>

<MultipleChoice>

Panda Industries' SOC 2® description covers security and availability. Customers report outages and suspected security problems through a help desk portal, which routes each report to Panda's incident response team. The portal is software Panda licenses from another company. Management proposes to place the portal outside the system's boundaries, because Panda did not write it and it "is not part of the product." How should the portal be treated?

- Outside, since the portal is software licensed from another company
  > Who wrote the software does not decide the boundaries. Licensed software that is needed to provide the service or meet the commitments is a component of the system.
- Outside, since it is not part of the product customers buy
  > The boundaries cover what is needed to provide the services and meet the commitments, not just the product customers see. Incident response depends on the portal.
- Outside, as long as the description says so clearly
  > Saying clearly that a function is outside suits functions that really are outside, such as invoicing. A component needed to meet the commitments cannot be moved outside by saying so.
- [o] Inside, since incident reports from customers arrive through it
  > The portal is how customers report outages and security problems, which the communication and incident response criteria depend on, so it is needed to meet the commitments.

A component that receives incident reports or reaches customer data is almost never outside the boundaries. The help desk portal is the channel through which customers tell Panda about failures and security problems, which criterion CC2.3 and the incident response criteria depend on, so it belongs inside whoever wrote it. If management insisted on placing it outside, the service auditor would evaluate the misstatement under DC3 and, if it were material, modify the opinion on the description.

</MultipleChoice>

---

## Practice Questions {/* #practice-questions */}

1. Which SOC 2® description criterion does a Type 1 description never address, and which three SOC 2® criteria have no counterpart in the minimum SOC 1® criteria of AT-C 320.15?

2. **Kodiak Hosting**'s SOC 2® description says three things are outside the boundaries of its managed hosting system: the system that bills customers, the migration of new customers' data (done by a separate team with separate tools), and the vulnerability scanner the security team runs weekly. Evaluate each.

3. During its SOC 2® Type 2 period, **Panda Industries** had two events. A denial-of-service attack was absorbed by its traffic filtering with no downtime. Later, an engineer whose production access should have been removed after a change of jobs deleted a customer database by mistake, and six hours of transactions were lost before it was restored. Which must the description disclose under DC4, and what must the disclosure include?

4. Panda Industries processes health claims for employers, and its SOC 2® examination includes privacy. The employers collect their employees' personal information and give them notice and choices. Panda's draft says P2.1 (choice and consent) is not relevant because the employers handle consent, and that the criteria on disclosure to third parties are not relevant because Panda's policy forbids such disclosures. Evaluate both statements.

5. Polar Inc.'s draft says that "all customer data is backed up hourly to a third data center." Backups actually run every 24 hours, and management will not change the wording because "hourly sounds better to customers." What kind of misstatement is this, and how might it affect the report?

:::tip[Answers]

1. **DC9**, significant changes during the period, applies only to a Type 2 description, which covers a period. **DC2** (service commitments and system requirements), **DC4** (system incidents), and **DC8** (criteria not relevant) have no counterpart in AT-C 320.15; SOC 1® relies instead on management's control objectives, which the service auditor judges for reasonableness.

2. The **billing system** can be outside: invoicing user entities is the description criteria's own example of a function that may be outside the system. The **migration** can be outside if it really is a separate system, but the description should say so clearly, since readers might assume the examination covered it. The **vulnerability scanner** belongs inside: tools that help operate controls are likely part of the system, and the controls that rely on it cannot be evaluated without it.

3. The **database deletion**. It resulted from a control that did not operate effectively (access was not removed when the engineer changed jobs), and losing six hours of transactions is likely a significant failure to meet commitments. The disclosure gives its **nature**, **timing**, and **extent (or effect) and disposition**, without detail that would help an attacker. The denial-of-service attack is a system event the controls handled as designed, with no failure to meet a commitment, so it ordinarily need not be disclosed.

4. The **P2.1 statement is acceptable** with its reason: when user entities collect the information and provide choice and consent, P2.1 can be disclosed as not relevant to Panda's system. The **third-party statement is not**: a policy prohibiting an activity does not make a criterion irrelevant, so Panda must describe the policies and the controls that prevent or detect such disclosures.

5. A **misstatement of fact**: the description states that a control operates in a way it does not. Because backup frequency determines how much data customers could lose, it is likely **material**. If management will not correct it, the service auditor modifies the **opinion on the description**, usually a qualified opinion because the problem is confined to backups, and separately evaluates whether daily backups meet the availability commitments.

:::
