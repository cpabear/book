---
uid: isc-nist-cis-and-cobit
---

# NIST, CIS, and COBIT Frameworks

Laws such as HIPAA and the GDPR say what an organization must protect, but they say little about how to organize the work. That is the job of frameworks: published structures that an organization adopts to decide what its security and privacy program should achieve, which controls to put in place, and how its board and management should govern technology. Most are voluntary, yet they are everywhere in practice. A CISO's report to the board, a company's security policies, and the control lists that auditors test all tend to speak their language, so a CPA who advises on or tests a security program needs to recognize them.

This chapter covers the five frameworks in the ISC References. It continues [HIPAA, GDPR, and PCI DSS](./regulations-standards-and-frameworks.md), which covers the two laws and the industry standard and has an overview table of all eight sources. Like those three, the frameworks are tested only from the sections of each source listed in the blueprint References, and the chapter serves five blueprint tasks, each at the **Remembering and Understanding** level:

- "Recall the three parts of the NIST CSF (Core, Tiers, Organizational Profiles)."
- "Recall the three parts of the NIST Privacy Framework (Framework Core, Framework Profiles, Framework Implementation Tiers)."
- "Recall the purpose, applicability, target audience and organizational responsibilities of NIST SP 800-53."
- "Recall the overview of each CIS Control."
- "Recall the governance system principles, governance framework principles and the components of a governance system according to COBIT 2019."

The chapter takes the three NIST publications first: the Cybersecurity Framework, the Privacy Framework, and the SP 800-53 control catalog. It then covers the CIS Controls and COBIT 2019, shows how the five fit together, and closes with a summary and practice questions. The controls these frameworks call for come back in [Mitigation](../security/mitigation.md), which explains how they prevent, detect, and correct attacks.

---

## NIST Cybersecurity Framework (CSF) {/* #nist-cybersecurity-framework-csf */}

The **NIST Cybersecurity Framework (CSF)**, published by the National Institute of Standards and Technology, is a voluntary, risk-based framework for managing cybersecurity risk. The current version, **CSF 2.0**, was released in February 2024. It broadened the framework's audience from critical infrastructure to organizations of every size and sector, and it added a sixth function, Govern. The framework has three parts:

| Part | What It Is |
|---|---|
| **CSF Core** | A taxonomy of cybersecurity outcomes, organized into Functions, then Categories, then Subcategories |
| **CSF Tiers** | Four levels describing how rigorous an organization's cybersecurity risk governance and management practices are |
| **CSF Organizational Profiles** | Descriptions of an organization's current or target cybersecurity posture in terms of Core outcomes |

<MultipleChoice>

Grizzly Inc. manages its cybersecurity risk with NIST CSF 2.0, and it uses the CIS Controls to choose specific safeguards. Its audit committee asks the CISO to describe how the CSF itself is put together, and the CISO says the framework has three parts. Which list names the three parts of NIST CSF 2.0?

- Core, Implementation Groups, and Organizational Profiles
  > Implementation Groups (IG1, IG2, and IG3) belong to the CIS Controls, which Grizzly also uses. The CSF's middle part is its Tiers.
- [o] Core, Tiers, and Organizational Profiles
  > The CSF has three parts: the Core of cybersecurity outcomes, the Tiers that describe how rigorous an organization's practices are, and the Organizational Profiles that describe its current or target posture.
- Functions, Categories, and Subcategories
  > These are the three levels into which the Core organizes its outcomes. They describe one part of the framework, the Core, not the three parts.
- Control families, controls, and control enhancements
  > This is how NIST SP 800-53 organizes its control catalog. The CSF describes outcomes rather than listing controls.

NIST CSF 2.0 has three parts. The CSF Core is a taxonomy of cybersecurity outcomes, organized into Functions, then Categories, then Subcategories. The CSF Tiers are four levels describing how rigorous an organization's cybersecurity risk governance and management practices are. The CSF Organizational Profiles describe an organization's current or target posture in terms of the Core's outcomes. Implementation Groups come from the CIS Controls, and control families and enhancements come from SP 800-53.

</MultipleChoice>

### The Core: Six Functions {/* #the-core-six-functions */}

| Function | Outcome | Example Categories |
|---|---|---|
| **Govern (GV)** | The organization's cybersecurity risk management strategy, expectations, and policy are established, communicated, and monitored | Organizational context, risk management strategy, roles and responsibilities, policy, oversight, supply chain risk management |
| **Identify (ID)** | The organization's current cybersecurity risks are understood | Asset management, risk assessment, improvement |
| **Protect (PR)** | Safeguards to manage cybersecurity risks are used | Identity management, authentication, and access control; awareness and training; data security; platform security; infrastructure resilience |
| **Detect (DE)** | Possible attacks and compromises are found and analyzed | Continuous monitoring, adverse event analysis |
| **Respond (RS)** | Actions regarding a detected incident are taken | Incident management, analysis, reporting and communication, mitigation |
| **Recover (RC)** | Assets and operations affected by an incident are restored | Recovery plan execution, recovery communication |

The functions are meant to operate at the same time and continuously, not in sequence. Govern sits at the center, informing how the organization carries out the other five. Govern also took over activities that CSF 1.1 had placed under Identify, including risk management strategy and **cybersecurity supply chain risk management**: setting the cybersecurity requirements suppliers must meet, assessing suppliers before entering into a relationship, and monitoring them for as long as it lasts.

CSF 2.0 also gathered improvement into one place. Identify now includes an **Improvement** Category: improvements to the organization's cybersecurity risk management processes, procedures, and activities are identified across all six Functions, from evaluations, from security tests and exercises, and from lessons learned after incidents. CSF 1.1 had listed improvements separately under Respond and under Recover.

:::tip[Exam Tip]

**Govern** is new in CSF 2.0; earlier versions had five functions. A simple way to remember the six is **G-I-P-D-R-R**: Govern, Identify, Protect, Detect, Respond, Recover.

:::

<MultipleChoice>

Polar Inc. uses NIST CSF 2.0. Its board sets the cybersecurity requirements that suppliers must meet, and management builds a program that assesses each supplier before Polar signs a contract and monitors the supplier's cybersecurity for as long as the contract lasts. Under CSF 2.0, which Function includes these cybersecurity supply chain risk management activities?

- [o] Govern
  > CSF 2.0 places cybersecurity supply chain risk management in Govern, alongside organizational context, risk management strategy, roles, policy, and oversight.
- Identify
  > CSF 1.1 put supply chain risk management under Identify. CSF 2.0 moved it to the new Govern Function, so this answer reflects the earlier version.
- Protect
  > Protect covers safeguards such as access control, awareness and training, and data security. Setting requirements for suppliers and overseeing their risk is a governance activity.
- Detect
  > Detect covers finding and analyzing possible attacks, as through continuous monitoring of networks and systems. Monitoring a supplier's cybersecurity over a contract is part of supply chain risk management, which sits in Govern.

CSF 2.0 added Govern as a sixth Function and gathered into it the activities that set direction for the cybersecurity program: organizational context, risk management strategy, roles and responsibilities, policy, oversight, and cybersecurity supply chain risk management. Setting supplier requirements, assessing suppliers before contracting, and monitoring them over the relationship all belong to that last Category.

</MultipleChoice>

<MultipleChoice>

Bear Co. uses NIST CSF 2.0. When ransomware is found on two file servers, Bear's team disconnects them from the network to stop it from spreading. After restoring its systems from backups, Bear holds a lessons-learned review, which identifies changes to its processes for tracking assets, granting access, and handling incidents, and assigns an owner and a deadline to each change. Which Functions include the Categories for identifying the review's improvements and for disconnecting the servers, respectively?

- Govern; Respond
  > Disconnecting the servers is incident mitigation, under Respond. But identifying improvements across all Functions is the Improvement Category, which sits in Identify, not in Govern's strategy, policy, and oversight.
- [o] Identify; Respond
  > CSF 2.0 places the Improvement Category in Identify, and containing an incident to stop its spread is incident mitigation, under Respond.
- Identify; Recover
  > The improvements belong in Identify, but disconnecting infected servers contains the incident, which is Respond. Recover covers executing the recovery plan, such as the restore from backups, and communicating during recovery.
- Respond; Respond
  > Containment is Respond, but improvement is not. CSF 1.1 listed improvements under Respond and Recover; CSF 2.0 moved them into a single Category in Identify.

CSF 2.0 gathered improvement into one Category under Identify, alongside asset management and risk assessment. Bear's lessons reach beyond incident handling to asset tracking and access control, which is why the framework places improvement where the organization understands its risks rather than inside Respond or Recover, as CSF 1.1 did. Containing the attack is a Respond activity (incident mitigation), and restoring from backups is Recover.

</MultipleChoice>

### Tiers {/* #tiers */}

| Tier | Name | Characteristics |
|---|---|---|
| **1** | Partial | Ad hoc and reactive; limited awareness of cybersecurity risk |
| **2** | Risk Informed | Practices are approved by management but may not be set as organization-wide policy |
| **3** | Repeatable | Practices are formally approved, expressed as policy, and updated regularly |
| **4** | Adaptive | Practices adapt based on lessons learned and predictive indicators; continuous improvement |

Tiers describe the maturity of the organization's approach, not a score to maximize; an organization picks the Tier that fits its risks and resources.

<MultipleChoice>

Kodiak Partners' cybersecurity risk management practices are formally approved and expressed as organization-wide policy. Each year, Kodiak reviews and updates them to reflect changes in its business, the threats it faces, and its technology. Its board would like the company to reach the highest Tier within three years. Which NIST CSF 2.0 Tier best describes Kodiak's current practices?

- Tier 1, Partial
  > Tier 1 describes ad hoc, reactive practices with limited awareness of cybersecurity risk. Kodiak's practices are formal, approved policy.
- Tier 2, Risk Informed
  > At Tier 2, practices are approved by management but may not be established as organization-wide policy. Kodiak's practices are organization-wide policy.
- [o] Tier 3, Repeatable
  > At Tier 3, practices are formally approved, expressed as policy, and updated regularly as business needs, threats, and technology change, which matches Kodiak.
- Tier 4, Adaptive
  > Tier 4 is the board's goal, not the current state. It calls for practices that adapt continuously based on lessons learned and predictive indicators, not an annual update.

The CSF Tiers describe how rigorous an organization's cybersecurity risk governance and management practices are. Formal approval, organization-wide policy, and regular updates mark Tier 3, Repeatable. Tier 4, Adaptive, goes further: the organization continuously improves its practices using lessons learned and predictive indicators. Tiers are not scores to maximize, so the board's goal says nothing about where Kodiak stands today.

</MultipleChoice>

<MultipleChoice>

Panda Industries, a regional distributor with a small IT staff and a modest budget, uses NIST CSF 2.0 to manage its cybersecurity risk. Its practices are at Tier 2, Risk Informed: management approves them, but they are not yet set as organization-wide policy. A consultant tells Panda's board that any organization using the CSF that has not reached Tier 4, Adaptive, is failing to meet the framework. Which is the best response to the consultant?

- The consultant is right: the CSF requires every organization to reach Tier 4
  > The CSF is voluntary, and its Tiers are not a compliance level. Reading Tier 4 as a requirement treats the Tiers as a score to maximize.
- Tier 4 would mean Panda achieves every outcome in the CSF Core
  > Which Core outcomes Panda achieves is what its Organizational Profiles describe. Tiers describe how rigorous its risk governance and management practices are.
- Tiers apply only to critical infrastructure, so Panda need not pick one
  > CSF 2.0 broadened the framework's audience from critical infrastructure to organizations of every size and sector, so its Tiers apply to Panda too.
- [o] Panda should pick the Tier that fits its risks and resources
  > Tiers describe the maturity of an organization's approach, not a score to maximize, and each organization picks the Tier that suits its risks and resources.

The CSF Tiers run from Tier 1, Partial, to Tier 4, Adaptive, and describe how rigorous an organization's cybersecurity risk governance and management practices are. They are not grades. A small distributor may reasonably aim for Tier 3, Repeatable, if formal, regularly updated policies match its risks and budget, while an organization facing greater risks may need the continuous, predictive practices of Tier 4. The Tier says nothing about which Core outcomes Panda achieves; that is the job of its Profiles.

</MultipleChoice>

### Organizational Profiles {/* #organizational-profiles */}

A **Current Profile** describes the Core outcomes an organization is achieving now. A **Target Profile** describes the outcomes it wants to achieve. The gap between them becomes the action plan. CSF 2.0 also describes **Community Profiles**, shared baselines that a sector or other group develops for organizations with similar needs.

<MultipleChoice>

Kodiak Partners has used NIST CSF 2.0 to describe the cybersecurity outcomes it achieves today, and its practices are at Tier 2, Risk Informed. Its board now wants a description of the outcomes Kodiak should achieve within two years, so that management can compare it with today's outcomes and plan the work to close the gaps. Kodiak's industry association publishes a baseline of outcomes for firms in its sector. What should Kodiak prepare to meet the board's request?

- A Current Profile
  > A Current Profile describes the outcomes Kodiak achieves now, which it has already done. The board wants the outcomes Kodiak should achieve.
- A Community Profile
  > A Community Profile is a shared baseline that a sector group develops, like the association's. Kodiak can draw on it, but the board wants Kodiak's own goals.
- A Tier 4, Adaptive, rating
  > Tiers describe how rigorous Kodiak's risk management practices are, not which outcomes it achieves. A higher Tier would not show which gaps to close.
- [o] A Target Profile
  > A Target Profile describes the outcomes an organization wants to achieve. Comparing it with the Current Profile shows the gaps, which become the action plan.

Organizational Profiles describe an organization's cybersecurity posture in terms of the Core's outcomes: the Current Profile shows what it achieves now and the Target Profile what it wants to achieve. The gap between them drives the action plan. Tiers answer a different question, how rigorous the organization's practices are, so a Tier rating cannot stand in for a Profile. A Community Profile can be a useful starting point for the Target Profile, but it is a sector's shared baseline, not Kodiak's own goal.

</MultipleChoice>

---

## NIST Privacy Framework {/* #nist-privacy-framework */}

The **NIST Privacy Framework** is a voluntary tool for managing privacy risk as part of enterprise risk management. Version 1.0, issued in January 2020, is the current final version; a draft version 1.1 released for comment in April 2025 is not final.

The framework's starting point is the overlap between privacy and cybersecurity. Cybersecurity risk comes from threats to the confidentiality, integrity, or availability of systems and data. Privacy risk comes from **data processing** that causes problems for individuals, such as surveillance, discrimination, or loss of trust. The two overlap in **cybersecurity-related privacy events**, such as a breach exposing personal data. But privacy risk can arise without any security failure: data processed exactly as designed can still harm the people it describes.

The framework mirrors the CSF's structure with three parts:

| Part | What It Is |
|---|---|
| **Framework Core** | Privacy activities and outcomes organized into Functions, Categories, and Subcategories |
| **Framework Profiles** | An organization's current or target privacy activities, selected from the Core |
| **Framework Implementation Tiers** | Four levels (Partial, Risk Informed, Repeatable, Adaptive) describing how mature the organization's privacy risk management is |

The Core has five functions:

| Function | Purpose |
|---|---|
| **Identify-P** | Understand the privacy risks to individuals that arise from data processing |
| **Govern-P** | Build the governance structure for ongoing privacy risk management |
| **Control-P** | Manage data with enough granularity to manage privacy risks, such as honoring individuals' preferences, letting them view or delete their data, and destroying data under policy |
| **Communicate-P** | Give organizations and individuals a reliable understanding of how data is processed and the related privacy risks, such as through privacy notices and ways for individuals to give feedback |
| **Protect-P** | Put data processing safeguards in place to prevent cybersecurity-related privacy events |

Protect-P covers the security safeguards that protect privacy. For detecting, responding to, and recovering from cybersecurity-related privacy events, the Privacy Framework points organizations to the CSF's Detect, Respond, and Recover functions, which is one reason the two frameworks are designed to be used together.

<MultipleChoice>

Polar Inc. is launching a loyalty app that records shoppers' locations while they are in its stores. Using the NIST Privacy Framework, its privacy officer has the app built so that each shopper can turn location tracking off and view or delete his or her location history, and so that all location history is destroyed automatically after 90 days. Polar also posts a notice explaining what the app collects. Which Function of the Privacy Framework Core do the settings and the automatic deletion support most directly?

- Govern-P
  > Govern-P builds the governance structure for privacy risk management, such as policies, roles, and the risk strategy. The settings and deletion work at the level of the data itself.
- [o] Control-P
  > Control-P covers managing data with enough granularity to manage privacy risk, including honoring individuals' preferences and requests and destroying data under policy.
- Communicate-P
  > Communicate-P covers telling individuals how data is processed, as Polar's notice does. Giving shoppers the means to stop and delete the processing is Control-P.
- Protect-P
  > Protect-P covers safeguards against cybersecurity-related privacy events, such as access controls and encryption. Turning tracking off and deleting history manage the processing itself, not its security.

The Privacy Framework Core has five Functions. Control-P is about managing data with enough granularity to manage privacy risk: letting individuals choose what is processed, letting them see and delete their data, and disposing of data under policy. The location settings and the 90-day deletion are Control-P activities. The notice is a Communicate-P activity, and safeguards against breaches belong to Protect-P.

</MultipleChoice>

<MultipleChoice>

Panda Industries' privacy officer is sorting four recent events using the NIST Privacy Framework. Which of them is a cybersecurity-related privacy event?

- [o] An attacker copies a file of customers' names and home addresses
  > A security failure, the loss of confidentiality, exposed personal data. That is where cybersecurity risk and privacy risk overlap.
- A flood of traffic takes Panda's product catalog website offline
  > This is a cybersecurity event, a loss of availability, but the catalog holds no personal data, so no individual's privacy is affected.
- Panda's app, working as designed, shares shoppers' locations with advertisers
  > This is a privacy problem, but it arises from data processing that works as designed, with no security failure, so it is not cybersecurity-related.
- A software bug corrupts the quantities in Panda's inventory database
  > This is an integrity failure, a cybersecurity event, but inventory quantities are not personal data.

The Privacy Framework separates two kinds of risk. Cybersecurity risk comes from threats to the confidentiality, integrity, or availability of systems and data; privacy risk comes from data processing that causes problems for individuals. They overlap in cybersecurity-related privacy events, where a security failure affects personal data, as when an attacker steals customer records. A security failure with no personal data is a cybersecurity matter only, and data processing that works as designed but still harms people is a privacy matter only.

</MultipleChoice>

---

## NIST SP 800-53 {/* #nist-sp-800-53 */}

**NIST Special Publication 800-53, Revision 5**, *Security and Privacy Controls for Information Systems and Organizations*, is a catalog of security and privacy controls. The References limit the exam to its first two chapters, which explain the catalog's purpose, audience, and structure, so focus on those rather than on individual controls. (NIST has issued minor updates to the catalog itself since Rev. 5, most recently release 5.2.0 in August 2025, but those changes fall outside the tested chapters.)

**Purpose.** The catalog gives organizations controls to protect their operations and assets, individuals, other organizations, and the nation from a wide range of threats and risks, including hostile attacks, human errors, natural disasters, structural failures, foreign intelligence entities, and privacy risks.

**Applicability.** The controls are required for U.S. federal information systems under the Federal Information Security Modernization Act (FISMA) and related federal standards. Revision 5 wrote the controls as outcomes, without naming who must implement them, so that any organization (state and local governments, private companies, and others) can use them voluntarily.

**Target audience.** The publication is written for people with responsibilities across the system life cycle: system owners, developers, and security and privacy engineers; those who manage and oversee security and privacy, such as authorizing officials, chief information officers, and senior privacy officials; those who implement and operate controls; and those who assess and monitor them, such as auditors and assessors.

**Organizational responsibilities.** Each organization decides which controls it needs. It manages risk through a defined process (NIST's Risk Management Framework, SP 800-37), selects and tailors controls to its systems and risk tolerance, implements them, assesses whether they work, and monitors them over time.

<MultipleChoice>

Kodiak Partners, a private company with no government contracts, is choosing a source for its security and privacy controls, and its consultant recommends NIST SP 800-53, Revision 5. Which of the following best describes the publication's applicability?

- Voluntary for every organization, federal agencies included
  > Federal agencies have no choice: the controls are required for federal information systems under FISMA and related federal standards.
- Required for federal systems and closed to all other organizations
  > Revision 5 wrote the controls as outcomes, without naming who must carry them out, precisely so that state and local governments, private companies, and others can use them.
- Required for every organization that stores personal data about U.S. residents
  > No law makes SP 800-53 mandatory for a private organization because of the data it holds. The catalog includes privacy controls, but outside federal systems adopting it is voluntary.
- [o] Required for federal systems and open to voluntary use by others
  > SP 800-53 is mandatory for U.S. federal information systems, and any other organization, such as Kodiak, may adopt and tailor its controls.

NIST SP 800-53 is a catalog of security and privacy controls. Its controls are required for federal information systems under FISMA, and Revision 5 made them outcome-based so that any organization can use them. Kodiak may adopt the catalog voluntarily. As with any user, it decides which controls it needs by managing risk, then selects and tailors controls to its systems, implements them, assesses them, and monitors them.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners decides to use NIST SP 800-53, Revision 5, as the source of its security and privacy controls. Its IT director proposes four ways to proceed. Which approach is consistent with the organizational responsibilities the publication describes?

- Implement all of the catalog's controls on every one of Kodiak's systems
  > The catalog is a menu, not a checklist. An organization selects the controls its systems need based on risk rather than implementing every one.
- Assign each control to the job title the catalog names as responsible
  > Revision 5 wrote the controls as outcomes and removed references to who carries them out, so the catalog names no job title for a control.
- [o] Select and tailor controls based on risk, then assess and monitor them
  > Each organization manages risk through a defined process, selects and tailors controls to its systems and risk tolerance, implements them, and assesses and monitors them over time.
- Implement the controls, then ask NIST to certify Kodiak's compliance
  > NIST publishes the catalog but does not certify organizations. Kodiak assesses its own controls or engages an assessor.

SP 800-53 gives organizations a catalog to draw from; it leaves the decisions to them. Each organization manages risk through a defined process (NIST's Risk Management Framework), selects the controls its systems need and tailors them to its risk tolerance, implements them, assesses whether they work, and monitors them over time. Because Revision 5 states controls as outcomes without naming who performs them, Kodiak also decides who in its organization carries out each one.

</MultipleChoice>

### How the Catalog Is Organized {/* #how-the-catalog-is-organized */}

The controls fall into **20 families**:

| ID | Family | ID | Family |
|---|---|---|---|
| AC | Access Control | PE | Physical and Environmental Protection |
| AT | Awareness and Training | PL | Planning |
| AU | Audit and Accountability | PM | Program Management |
| CA | Assessment, Authorization, and Monitoring | PS | Personnel Security |
| CM | Configuration Management | PT | PII Processing and Transparency |
| CP | Contingency Planning | RA | Risk Assessment |
| IA | Identification and Authentication | SA | System and Services Acquisition |
| IR | Incident Response | SC | System and Communications Protection |
| MA | Maintenance | SI | System and Information Integrity |
| MP | Media Protection | SR | Supply Chain Risk Management |

Each control has a base statement, optional **control enhancements** that strengthen it, a discussion, and a list of related controls. Controls can be implemented as **common controls** (provided once and inherited by many systems, such as a data center's physical security), **system-specific controls**, or **hybrid controls** that are partly each. Revision 5 also integrated privacy controls into the catalog and moved the control baselines to a separate publication (SP 800-53B).

<MultipleChoice>

Polar Inc. applies NIST SP 800-53 to its systems. Its security operations center provides one incident response capability that every Polar system relies on: the incident response policy, a trained response team, and its monitoring tools. The owner of each system adds a written procedure for handling incidents on that particular system. How is the incident response control implemented for each of Polar's systems?

- As a common control
  > A common control is provided once and inherited in full by the systems that rely on it. Here each system adds a part of its own.
- As a system-specific control
  > A system-specific control is implemented entirely for one system. Here most of the capability is provided centrally and inherited.
- As a control enhancement
  > A control enhancement adds strength or function to a base control. It describes what the control does, not how it is implemented across systems.
- [o] As a hybrid control
  > A hybrid control is implemented partly as a common control and partly as a system-specific control: the shared capability is inherited, and each system adds its own procedure.

SP 800-53 distinguishes three ways to implement a control. A common control is provided once and inherited by many systems, such as a data center's physical security. A system-specific control is implemented for one system alone. A hybrid control is partly each: here the central policy, team, and tools are inherited by every system, and each system owner supplies a procedure for that system. Control enhancements are a different idea: optional additions that strengthen a control.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners applies NIST SP 800-53, Revision 5, to its billing system. It is looking for the controls that call for backing up the system's data, arranging an alternate site where the system can run if its data center is unavailable, and testing its plan for restoring operations after a disruption. Kodiak's security team already handles malware alerts under separate incident procedures. In which control family will Kodiak find these controls?

- [o] Contingency Planning (CP)
  > Contingency planning covers keeping a system running or restoring it after a disruption, including system backups, alternate processing sites, and testing the plan.
- Incident Response (IR)
  > Incident response covers handling security incidents, such as the malware alerts. Planning for any disruption, including the loss of a data center, is contingency planning.
- Media Protection (MP)
  > Media protection covers access to, marking, storage, transport, and sanitization of media such as drives and tapes. Making backups and arranging an alternate site are contingency planning.
- System and Information Integrity (SI)
  > This family covers controls such as fixing flaws, protecting against malicious code, and monitoring systems, which keep systems and data correct. It does not cover recovering from a disruption.

SP 800-53 groups its controls into 20 families, each named for the job its controls do. Backups, an alternate processing site, and testing the plan all serve one purpose, keeping the billing system available or getting it back after a disruption, which is the Contingency Planning family. Incident Response handles security incidents such as malware, Media Protection protects physical and digital media, and System and Information Integrity keeps systems and data correct.

</MultipleChoice>

---

## CIS Controls v8.1 {/* #cis-controls-v81 */}

The **CIS Controls**, published by the Center for Internet Security, are a prioritized set of security actions that defend against the most common attacks. Version 8.1, released in 2024, kept the 18 Controls of version 8 and added a **Govern** security function to align with NIST CSF 2.0. Each Control contains specific actions called safeguards. The References cover each Control's overview and its "Why is this Control critical?" explanation.

| # | Control | Overview |
|---|---|---|
| 1 | **Inventory and Control of Enterprise Assets** | Know every device connected to the environment, so unmanaged ones can be found and removed |
| 2 | **Inventory and Control of Software Assets** | Know all software, so only authorized software is installed and runs |
| 3 | **Data Protection** | Identify, classify, securely handle, retain, and dispose of data |
| 4 | **Secure Configuration of Enterprise Assets and Software** | Set and maintain secure configurations for devices and software |
| 5 | **Account Management** | Manage the life cycle of user, administrator, and service accounts |
| 6 | **Access Control Management** | Create, assign, manage, and revoke access rights and privileges |
| 7 | **Continuous Vulnerability Management** | Continuously assess and remediate vulnerabilities |
| 8 | **Audit Log Management** | Collect, review, and retain logs that help detect and recover from attacks |
| 9 | **Email and Web Browser Protections** | Defend the email and web channels attackers use most |
| 10 | **Malware Defenses** | Prevent or control the installation and execution of malicious software |
| 11 | **Data Recovery** | Maintain backup and recovery practices to restore assets to a trusted state |
| 12 | **Network Infrastructure Management** | Securely manage network devices |
| 13 | **Network Monitoring and Defense** | Monitor and defend the network against threats |
| 14 | **Security Awareness and Skills Training** | Train the workforce to reduce human-driven risk |
| 15 | **Service Provider Management** | Evaluate service providers that hold sensitive data or run critical platforms |
| 16 | **Application Software Security** | Manage the security of software developed, hosted, or acquired |
| 17 | **Incident Response Management** | Build and maintain the capability to prepare for, detect, and respond to attacks |
| 18 | **Penetration Testing** | Test defenses by simulating an attacker's methods to find and exploit weaknesses |

The safeguards are grouped into three **Implementation Groups (IGs)** so an organization can start with what matters most:

| Group | Typical Organization | What It Includes |
|---|---|---|
| **IG1** | Small organizations with limited IT and security expertise | Essential cyber hygiene: the minimum every organization should do |
| **IG2** | Organizations with more complex IT and more sensitive data | IG1 plus safeguards for greater risk exposure |
| **IG3** | Organizations with security specialists and data subject to regulatory oversight | IG1 and IG2 plus advanced safeguards |

Each group builds on the one before it, so think of IG1 as essential hygiene, IG2 as intermediate, and IG3 as advanced.

<MultipleChoice>

Grizzly Inc.'s IT team finds that employees have installed unapproved file-sharing and screen-recording programs on their workstations, and no one can produce a list of the software running in the company. None of the programs contains malicious code. Which of the CIS Controls v8.1 most directly addresses this problem?

- Control 1, Inventory and Control of Enterprise Assets
  > Control 1 covers the devices connected to the environment, such as laptops and servers. The problem here is the software on those devices.
- [o] Control 2, Inventory and Control of Software Assets
  > Control 2 calls for an inventory of all software so that only authorized software is installed and runs, and unauthorized software is found and removed.
- Control 10, Malware Defenses
  > Malware defenses stop malicious software. These programs are unapproved but not malicious, and the missing software inventory is a separate gap.
- Control 16, Application Software Security
  > Control 16 manages the security of software the enterprise develops, hosts, or acquires, through practices such as secure coding and testing. It does not decide which programs employees may install.

The CIS Controls begin with two inventories: Control 1 for enterprise assets (the devices) and Control 2 for software. Control 2 asks the enterprise to know all of its software so that only authorized software is installed and can run, which addresses both the unapproved programs and the missing list. Allowlisting authorized software is one of its safeguards.

</MultipleChoice>

<MultipleChoice>

Each month, Grizzly Inc.'s IT team runs automated scans of all servers and workstations for missing patches and known software flaws, ranks the findings by severity, and fixes each within a deadline set by its severity. Once a year, Grizzly also hires an outside firm to try to break into its network using an attacker's methods. Which of the CIS Controls v8.1 do the monthly scanning and remediation most directly carry out?

- Control 4, Secure Configuration of Enterprise Assets and Software
  > Control 4 sets and maintains secure configurations for devices and software. Finding and fixing missing patches and known flaws is vulnerability management.
- [o] Control 7, Continuous Vulnerability Management
  > Control 7 calls for continuously assessing assets for vulnerabilities and remediating them, which is what the monthly scans, severity rankings, and deadlines do.
- Control 13, Network Monitoring and Defense
  > Control 13 monitors network traffic and defends against threats as they occur. It does not scan systems for missing patches.
- Control 18, Penetration Testing
  > Control 18 describes the annual test by the outside firm, which simulates an attacker to find and exploit weaknesses. The question asks about the monthly scans.

The CIS Controls separate finding known weaknesses from testing defenses the way an attacker would. Control 7, Continuous Vulnerability Management, assesses assets for known vulnerabilities on a regular cycle and tracks each to remediation. Control 18, Penetration Testing, goes further: testers try to exploit weaknesses in people, processes, and technology to see whether an attack would succeed. Grizzly does both, but the monthly scanning and remediation is Control 7.

</MultipleChoice>

---

## COBIT 2019 {/* #cobit-2019 */}

**COBIT 2019** is ISACA's framework for the governance and management of enterprise information and technology (I&T). The References cover *COBIT 2019 Framework: Introduction and Methodology*, Chapters 1 through 5. COBIT's starting point is that **governance** and **management** are different activities. Governance, usually the board's job, **evaluates** stakeholder needs, **directs** the enterprise by setting priorities, and **monitors** performance. Management **plans, builds, runs, and monitors** activities in line with that direction. COBIT organizes its 40 governance and management objectives into five domains on that basis: Evaluate, Direct and Monitor (EDM) for governance, and Align, Plan and Organize (APO); Build, Acquire and Implement (BAI); Deliver, Service and Support (DSS); and Monitor, Evaluate and Assess (MEA) for management.

<MultipleChoice>

Each year, Polar Inc.'s board reviews the options for the company's technology strategy, sets priorities for management, including how much I&T risk Polar will accept, and checks whether results meet that direction. Separately, Polar's IT compliance team monitors whether IT controls comply with policy and reports its results to management. Under COBIT 2019, in which domain do the board's activities fall?

- [o] Evaluate, Direct and Monitor (EDM)
  > EDM is COBIT's governance domain. The board evaluates the options, directs management by setting priorities and risk appetite, and monitors results against that direction.
- Align, Plan and Organize (APO)
  > APO is a management domain in which management plans and organizes I&T in line with the direction it receives. Setting that direction is governance.
- Deliver, Service and Support (DSS)
  > DSS is a management domain covering the delivery and operation of I&T services. The board does not run day-to-day operations.
- Monitor, Evaluate and Assess (MEA)
  > MEA is management's monitoring, such as the IT compliance team's work. The board's monitoring of results against its own direction is part of EDM.

COBIT separates governance from management. Governance, usually the board's job, evaluates stakeholder needs, directs the enterprise, and monitors performance, and its objectives sit in the EDM domain. Management plans, builds, runs, and monitors in the four management domains (APO, BAI, DSS, and MEA). Both include monitoring, which is the trap: the board's monitoring is EDM, while management's monitoring of performance and compliance is MEA.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s board has directed management to replace its aging accounting system. Management's IT team selects a new ERP system, buys it, runs the project to configure and install it, and controls the changes as the system goes live. After go-live, the IT service desk will handle users' problems with the new system. Under COBIT 2019, in which domain do the IT team's activities fall?

- Evaluate, Direct and Monitor (EDM)
  > EDM is the governance domain. The board's decision to replace the system is governance, but selecting, buying, and installing the new one is management's work.
- Align, Plan and Organize (APO)
  > APO is where management plans and organizes I&T in line with the board's direction. The IT team has moved past planning to acquiring and implementing a solution.
- [o] Build, Acquire and Implement (BAI)
  > BAI is the management domain for building or acquiring solutions and putting them in place, including running the project and controlling the changes it brings.
- Deliver, Service and Support (DSS)
  > DSS covers delivering and operating I&T services, such as the service desk's support after go-live. The question asks about acquiring and implementing the system.

COBIT 2019 sorts its objectives by who does the work and what kind of work it is. The board's governance (evaluate, direct, and monitor) is EDM. Management's work follows a cycle: plan (APO), build (BAI), run (DSS), and monitor (MEA). Selecting, buying, and implementing a new ERP system and managing the changes as it goes live is building, so it falls in BAI. The service desk's support afterward is running, in DSS.

</MultipleChoice>

### Governance System Principles (Six) {/* #governance-system-principles-six */}

| # | Principle | Meaning |
|---|---|---|
| 1 | **Provide stakeholder value** | The governance system satisfies stakeholder needs and creates value from I&T |
| 2 | **Holistic approach** | The system is built from components of different types that work together |
| 3 | **Dynamic governance system** | The system adapts when design factors, such as strategy or technology, change |
| 4 | **Governance distinct from management** | Governance and management are separate activities with separate structures |
| 5 | **Tailored to enterprise needs** | The system is customized to the enterprise using design factors |
| 6 | **End-to-end governance system** | The system covers all of the enterprise's technology and information, not just the IT function |

<MultipleChoice>

Polar Inc. shifts its strategy from cutting costs to growing through acquisitions, and it begins moving its systems to the cloud. Its CIO tells the board that each time a factor such as strategy or technology changes, Polar must consider how the change affects each component of its governance system for I&T and adjust the system to match. Which COBIT 2019 governance system principle does the CIO describe?

- Provide stakeholder value
  > This principle says the governance system exists to meet stakeholder needs and create value from I&T. It does not speak to adapting the system when circumstances change.
- Tailored to enterprise needs
  > This principle uses design factors to customize the governance system when it is designed. Adjusting it each time a design factor changes is the dynamic principle.
- [o] Dynamic governance system
  > A dynamic governance system is reconsidered and adapted whenever one or more design factors, such as strategy or technology, change.
- Holistic approach
  > The holistic principle says the governance system is built from components of different types that work together. It does not address change over time.

Two of COBIT's six governance system principles involve design factors, which is what makes them easy to confuse. Tailored to enterprise needs uses design factors, such as strategy, risk profile, and the role of technology, to customize the governance system in the first place. Dynamic governance system means that when a design factor changes, as Polar's strategy and technology have, the enterprise considers the effect on its governance system and adapts it.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. has written thorough policies for its information and technology. Yet its technology projects keep failing: no committee decides among competing project requests, staff lack the skills to apply the policies, and the reports managers would need to track projects do not exist. Grizzly's consultant tells the board that policies alone cannot govern I&T, and that the decision-making bodies, people's skills, information, and technology must be designed to work together with the policies. Which COBIT 2019 governance system principle does the consultant describe?

- End-to-end governance system
  > This principle is about scope: the governance system covers all of the enterprise's information and technology, not only the IT function. The consultant's point is about combining different kinds of components.
- [o] Holistic approach
  > The holistic approach says a governance system is built from components of different types, such as structures, skills, information, and policies, that work together.
- Tailored to enterprise needs
  > This principle customizes the governance system using design factors such as strategy and risk profile. The consultant is not saying Grizzly's system fits it poorly, but that it relies on one kind of component.
- Governance distinct from management
  > This principle separates the board's governance from management's work, with separate structures for each. The consultant is describing how components work together, not who does which job.

COBIT's governance system principles describe what an enterprise's governance system should be. The holistic approach recognizes that no single component, however well written, can govern I&T alone. Grizzly's policies need decision-making bodies to apply them, people with the skills to carry them out, information to show how projects are doing, and technology to produce that information. Missing any of these, the policies fail, which is what the consultant has diagnosed.

</MultipleChoice>

### Governance Framework Principles (Three) {/* #governance-framework-principles-three */}

These describe the COBIT framework itself, rather than the governance system an enterprise builds with it:

| # | Principle | Meaning |
|---|---|---|
| 1 | **Based on a conceptual model** | The framework rests on a consistent model of key components and relationships |
| 2 | **Open and flexible** | The framework can take in new content and adapt to new issues |
| 3 | **Aligned to major standards** | The framework aligns with related standards, frameworks, and regulations |

<MultipleChoice>

COBIT 2019 sets out six principles for an enterprise's governance system and three principles for the governance framework itself. Which of the following is one of the governance framework principles?

- Dynamic governance system
  > This is a governance system principle: the enterprise's governance system adapts when design factors, such as strategy or technology, change.
- End-to-end governance system
  > This is a governance system principle: the governance system covers all of the enterprise's information and technology, not only the IT function.
- [o] Open and flexible
  > This governance framework principle says the COBIT framework itself can take in new content and adapt to new issues.
- Tailored to enterprise needs
  > This is a governance system principle: the enterprise customizes its governance system using design factors.

COBIT's governance system principles describe what an enterprise's governance system should be: provide stakeholder value, holistic approach, dynamic governance system, governance distinct from management, tailored to enterprise needs, and end-to-end governance system. Its governance framework principles describe how the framework itself is built: based on a conceptual model, open and flexible, and aligned to major standards. Only "open and flexible" belongs to the second group.

</MultipleChoice>

### Components of a Governance System (Seven) {/* #components-of-a-governance-system-seven */}

| Component | Description |
|---|---|
| **Processes** | Organized practices and activities that achieve objectives and produce outputs |
| **Organizational structures** | The key decision-making bodies, such as the board and its committees |
| **Principles, policies, and procedures** | Guidance that turns desired behavior into practical day-to-day rules |
| **Information** | The information the enterprise produces and uses, including governance information such as reports and plans |
| **Culture, ethics, and behavior** | The behavior of individuals and of the enterprise, which is often underestimated as a success factor |
| **People, skills, and competencies** | The human capabilities needed to make good decisions and carry them out |
| **Services, infrastructure, and applications** | The technology and services that support governance and management |

:::warning

Do not confuse COBIT's **six governance system principles**, which describe what an enterprise's governance system should be, with its **three governance framework principles**, which describe how the COBIT framework itself is built.

:::

ISACA released COBIT 7 in November 2026. The 2027 Blueprint still cites COBIT 2019, and new versions are tested only once the References list them, so study COBIT 2019.

<MultipleChoice>

Polar Inc.'s security policy requires employees to report suspected security incidents at once, its incident procedures are clear and current, and every employee has been trained to recognize and report phishing. Yet an internal survey finds that most employees keep quiet after clicking a suspicious link, because managers have publicly criticized staff who reported such mistakes. Which COBIT 2019 component of a governance system is weakest at Polar?

- [o] Culture, ethics, and behavior
  > Employees know the rule and how to follow it but choose not to, because reporting is punished. That is a problem of behavior and culture, the component COBIT says is often underestimated.
- Principles, policies, and procedures
  > Polar's policy and procedures already require prompt reporting and are clear and current. The rules are not the problem.
- People, skills, and competencies
  > Every employee has been trained to recognize and report phishing, so the skill is there. The problem is the willingness to use it.
- Organizational structures
  > Organizational structures are decision-making bodies such as the board and its committees. Nothing in the facts points to a missing or failing body.

COBIT's seven components of a governance system work together, and a weakness in one can undo the others. Polar's policies, procedures, and training are sound, but managers who blame people for reporting mistakes create a culture in which incidents go unreported. Culture, ethics, and behavior is the component COBIT singles out as often underestimated, and fixing it takes leadership action, such as thanking people who report incidents, rather than another policy.

</MultipleChoice>

<MultipleChoice>

Kodiak Partners' policy requires its IT steering committee to approve every technology project over \$250,000 and every extension of such a project. The committee meets monthly, and its members have the experience to judge technology projects. But the committee receives no reports on project costs, schedules, or risks, so it approves budgets and extensions without knowing how projects are performing. Which COBIT 2019 component of a governance system is weakest at Kodiak?

- Organizational structures
  > The steering committee is the decision-making body, and it exists and meets monthly. The body is in place; it lacks what it needs to decide well.
- People, skills, and competencies
  > The committee's members have the experience to judge projects. Their skills cannot make up for the reports they never receive.
- Principles, policies, and procedures
  > Kodiak's policy already requires the committee to approve large projects and extensions. The rule exists; the committee lacks the facts to apply it.
- [o] Information
  > COBIT treats the information the enterprise produces and uses, including governance information such as reports, as a component of its own. The committee has none on project performance.

COBIT 2019 builds a governance system from seven components that must work together. Kodiak has the structure (the committee), the people (experienced members), and the policy (approval of large projects), but no information about how projects are doing, so its approvals are uninformed. Information, including the reports and plans that governance bodies rely on, is the component that is missing here, and fixing it means regular reports on cost, schedule, and risk to the committee.

</MultipleChoice>

---

## How the Frameworks Fit Together {/* #how-the-frameworks-fit-together */}

The five frameworks do not compete. Each answers a different question, and many organizations use several at once. It helps to sort them by level. **COBIT 2019** works at the level of enterprise **governance**: how the board and management govern and manage information and technology as a whole, of which cybersecurity is one part. The **NIST CSF** works at the level of **outcomes**: it describes what a cybersecurity program should achieve, and the **Privacy Framework** does the same for privacy, but neither says exactly which controls to use. **SP 800-53** and the **CIS Controls** work at the level of **controls**: they supply the specific safeguards that produce those outcomes, SP 800-53 as a comprehensive catalog to select from and the CIS Controls as a short, prioritized list.

| Framework | Main Question It Answers | Level | How It Scales |
|---|---|---|---|
| **NIST CSF 2.0** | What cybersecurity outcomes should we achieve? | Outcomes | Tiers 1-4; Current and Target Profiles |
| **NIST Privacy Framework** | What privacy outcomes should we achieve? | Outcomes | Implementation Tiers; Profiles |
| **NIST SP 800-53 Rev. 5** | Which security and privacy controls protect our systems? | Controls | Baselines (in SP 800-53B) and tailoring |
| **CIS Controls v8.1** | Which safeguards should we put in place first? | Controls | Implementation Groups IG1-IG3 |
| **COBIT 2019** | How should the enterprise govern and manage I&T? | Governance | Design factors tailor the governance system |

The frameworks are built to connect. The CSF calls its links to other documents **Informative References**, and NIST publishes mappings from CSF outcomes to SP 800-53 controls, among others. The CIS Controls assign each safeguard to one of the CSF's security functions, which is why version 8.1 added Govern, and CIS publishes a mapping of v8.1 to CSF 2.0. The Privacy Framework shares the CSF's structure and relies on the CSF's Detect, Respond, and Recover functions for privacy events caused by security failures. COBIT's principle that a framework should be **aligned to major standards** means it is designed to sit alongside the others, and its governance objectives meet the CSF where the CSF's Govern function sets strategy, roles, policy, and oversight.

**Example:** **Polar Inc.**'s board uses COBIT 2019's governance domain to evaluate the company's technology needs, direct its priorities (including how much cybersecurity risk it will accept), and monitor results. The CISO turns that direction into a CSF Target Profile, compares it with the Current Profile, and finds gaps in Protect and Recover. To close them, Polar adopts the CIS Controls' IG2 safeguards, such as multifactor authentication and tested data recovery. For one payroll system that Polar runs on behalf of a federal agency, the agency requires SP 800-53 controls, so Polar selects and tailors them for that system. When the marketing team plans a loyalty app that tracks shoppers' locations, the privacy officer uses the Privacy Framework to assess the risk to the shoppers. Each framework does a different job in the same program.

<MultipleChoice>

Bear Co.'s CISO has compared the company's NIST CSF Current Profile with its Target Profile and found gaps in the Protect Function. Bear's IT team is small and has no security specialists, so the CISO wants a short, prioritized list of specific safeguards, with a clear starting point for an organization of Bear's size. Which framework best meets this need?

- COBIT 2019
  > COBIT works at the level of enterprise governance of information and technology. It does not supply a prioritized list of security safeguards.
- NIST Privacy Framework
  > The Privacy Framework describes privacy outcomes, at the same level as the CSF. It does not supply specific security safeguards.
- NIST SP 800-53, Revision 5
  > SP 800-53 supplies controls, but as a comprehensive catalog from which an organization selects and tailors. It is not a short, prioritized list.
- [o] CIS Controls v8.1
  > The CIS Controls are a short, prioritized set of safeguards, and Implementation Group 1 gives a small team with limited expertise a clear place to start.

The frameworks work at different levels. COBIT governs I&T at the enterprise level, the CSF and the Privacy Framework describe outcomes, and SP 800-53 and the CIS Controls supply the controls that produce those outcomes. Between the two control sources, SP 800-53 is a comprehensive catalog to select and tailor from, while the CIS Controls are a short, prioritized list grouped into Implementation Groups, which suits a small team closing gaps in Protect.

</MultipleChoice>

---

## Summary {/* #summary */}

| Source | Key Takeaway |
|---|---|
| NIST CSF 2.0 | Core (six functions, G-I-P-D-R-R), Tiers (1-4), and Organizational Profiles (current and target) |
| NIST Privacy Framework | Core (Identify-P, Govern-P, Control-P, Communicate-P, Protect-P), Profiles, and Implementation Tiers |
| NIST SP 800-53 Rev. 5 | Control catalog; required for federal systems, usable by anyone; 20 families |
| CIS Controls v8.1 | 18 prioritized Controls; Implementation Groups IG1, IG2, and IG3 |
| COBIT 2019 | Governance distinct from management; 6 system principles, 3 framework principles, 7 components |
| How they fit | COBIT for governance, the CSF and Privacy Framework for outcomes, SP 800-53 and the CIS Controls for controls that map to those outcomes |

---

## Practice Questions {/* #practice-questions */}

1. **Polar Inc.** has completed a Current Profile under the NIST CSF, and its CISO recommends building a Target Profile. A board member asks how a Profile differs from a Tier. How should the CISO answer?

2. **Grizzly Inc.** is building its CSF Current Profile. Assign each activity to one of the six CSF 2.0 Functions: (a) the board approves a cybersecurity risk management strategy and sets expectations for suppliers' cybersecurity; (b) IT keeps an inventory of the company's hardware, software, and data; (c) employees sign in with multifactor authentication; (d) a security team monitors network traffic for unusual activity; (e) after ransomware is found, the team contains it and reports it to law enforcement; (f) the team restores systems from backups and tells customers when service is back.

3. **Panda Industries** gives its warehouse workers an app that tracks their locations to plan shifts. The app works exactly as designed and has never been breached, but it keeps recording workers' locations after they clock out. (a) Is this a privacy risk, a cybersecurity risk, or both? (b) Name the three parts of the NIST Privacy Framework and the five Functions of its Core. (c) If attackers later steal the location data, where does the Privacy Framework point Panda for detecting, responding to, and recovering from the event?

4. A consultant tells **Kodiak Partners**, a private company, three things about NIST SP 800-53: (a) it applies only to federal agencies, so private companies cannot use it; (b) each control names the job title responsible for it; (c) the physical security of the data center that 30 of Kodiak's systems rely on must be implemented separately for each system. Evaluate each statement. Who decides which controls Kodiak needs?

5. **Cub Accounting**, a 20-person firm with no security staff, wants to start with the CIS Controls. (a) Which Implementation Group fits it? (b) Which Control addresses each problem: (i) unknown laptops appear on the office network; (ii) the accounts of employees who left months ago are still active; (iii) after a ransomware attack, the firm could not restore its files; (iv) no one has ever evaluated the cloud payroll provider that holds employees' data; (v) staff keep clicking links in phishing emails?

6. Classify each statement as a COBIT 2019 governance system principle, a governance framework principle, or a component of a governance system: (a) the board evaluates, directs, and monitors, while management plans, builds, runs, and monitors; (b) the framework is kept in line with related standards and frameworks so it can be used alongside them; (c) culture, ethics, and behavior; (d) the governance system covers information and technology used throughout the enterprise, not only in the IT department; (e) the framework can take in new content to address new issues; (f) an IT steering committee that oversees major technology projects.

7. **Sun Bear Co.**'s CFO asks which of the five frameworks fits each need: (a) a short, prioritized list of safeguards for a small IT team; (b) a common language for telling the board which cybersecurity outcomes the company achieves now and which it wants to achieve; (c) the detailed control catalog required for a system the company operates on behalf of a federal agency; (d) a structure for how the board governs information and technology across the enterprise; (e) a way to manage the risks that individuals face from the company's use of their data.

:::tip[Answers]

1. **Tiers** (Partial, Risk Informed, Repeatable, Adaptive) describe how rigorous and mature the organization's cybersecurity risk governance and management **practices** are. **Profiles** describe the specific cybersecurity **outcomes** from the CSF Core that the organization achieves now (Current Profile) or wants to achieve (Target Profile). An organization at Tier 2 might have a Current Profile that is strong in Protect but weak in Respond and Recover. The Tier speaks to how the organization manages risk; the Profile speaks to what it accomplishes.

2. (a) **Govern**, which covers risk management strategy, policy, oversight, and supply chain risk management. (b) **Identify** (asset management). (c) **Protect** (identity management, authentication, and access control). (d) **Detect** (continuous monitoring). (e) **Respond** (incident mitigation and reporting). (f) **Recover** (recovery plan execution and recovery communication).

3. (a) A **privacy risk**, but not a cybersecurity risk. Nothing has threatened the confidentiality, integrity, or availability of the data; the problem comes from the data processing itself, which can harm workers even though the system works as designed. (b) The **Framework Core**, **Framework Profiles**, and **Framework Implementation Tiers**; the Core's Functions are **Identify-P, Govern-P, Control-P, Communicate-P, and Protect-P**. (c) A theft would be a cybersecurity-related privacy event. Protect-P covers the safeguards meant to prevent it, and for detecting, responding, and recovering, the Privacy Framework points Panda to the **CSF's Detect, Respond, and Recover** Functions.

4. (a) **Wrong.** The controls are required for federal information systems, but Revision 5 wrote them as outcomes so that any organization, including a private company, can adopt them voluntarily. (b) **Wrong.** Revision 5 removed references to who carries out each control, for the same reason. (c) **Wrong.** The data center's physical security can be a **common control**, implemented once and inherited by all 30 systems. Kodiak itself decides which controls it needs, by managing risk through a defined process, then selecting and tailoring controls to its systems and risk tolerance, implementing them, assessing them, and monitoring them over time.

5. (a) **IG1**, essential cyber hygiene for small organizations with limited IT and security expertise. (b) (i) Control 1, **Inventory and Control of Enterprise Assets**; (ii) Control 5, **Account Management**; (iii) Control 11, **Data Recovery**; (iv) Control 15, **Service Provider Management**; (v) Control 14, **Security Awareness and Skills Training**, with Control 9, **Email and Web Browser Protections**, as the technical defense.

6. (a) Governance system principle: **governance distinct from management**. (b) Governance framework principle: **aligned to major standards**. (c) Component: **culture, ethics, and behavior**. (d) Governance system principle: **end-to-end governance system**. (e) Governance framework principle: **open and flexible**. (f) Component: **organizational structures**.

7. (a) The **CIS Controls**, starting with IG1. (b) The **NIST CSF**, through its Current and Target Profiles. (c) **NIST SP 800-53**. (d) **COBIT 2019**. (e) The **NIST Privacy Framework**.

:::
