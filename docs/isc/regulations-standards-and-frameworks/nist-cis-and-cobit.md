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

### Organizational Profiles {/* #organizational-profiles */}

A **Current Profile** describes the Core outcomes an organization is achieving now. A **Target Profile** describes the outcomes it wants to achieve. The gap between them becomes the action plan. CSF 2.0 also describes **Community Profiles**, shared baselines that a sector or other group develops for organizations with similar needs.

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

---

## COBIT 2019 {/* #cobit-2019 */}

**COBIT 2019** is ISACA's framework for the governance and management of enterprise information and technology (I&T). The References cover *COBIT 2019 Framework: Introduction and Methodology*, Chapters 1 through 5. COBIT's starting point is that **governance** and **management** are different activities. Governance, usually the board's job, **evaluates** stakeholder needs, **directs** the enterprise by setting priorities, and **monitors** performance. Management **plans, builds, runs, and monitors** activities in line with that direction. COBIT organizes its 40 governance and management objectives into five domains on that basis: Evaluate, Direct and Monitor (EDM) for governance, and Align, Plan and Organize (APO); Build, Acquire and Implement (BAI); Deliver, Service and Support (DSS); and Monitor, Evaluate and Assess (MEA) for management.

### Governance System Principles (Six) {/* #governance-system-principles-six */}

| # | Principle | Meaning |
|---|---|---|
| 1 | **Provide stakeholder value** | The governance system satisfies stakeholder needs and creates value from I&T |
| 2 | **Holistic approach** | The system is built from components of different types that work together |
| 3 | **Dynamic governance system** | The system adapts when design factors, such as strategy or technology, change |
| 4 | **Governance distinct from management** | Governance and management are separate activities with separate structures |
| 5 | **Tailored to enterprise needs** | The system is customized to the enterprise using design factors |
| 6 | **End-to-end governance system** | The system covers all of the enterprise's technology and information, not just the IT function |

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
