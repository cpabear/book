---
uid: isc-regulations-standards-and-frameworks
---

# HIPAA, GDPR, and PCI DSS

A hospital system that takes credit card payments and offers telehealth visits to patients in Europe can be bound by HIPAA, the GDPR, and PCI DSS all at once. Two of these are laws and the third is an industry standard enforced by contract, and each one reaches a different kind of data: health information, the personal data of people in the EU, and payment card data. CPAs who advise on or test a security program need to know what each source requires and who it applies to. These sources also supply the vocabulary for the rest of Area II: when a later chapter talks about breach notification, a business associate, or data minimization, it is drawing on the material here.

Area II of the blueprint begins with eight regulations, standards, and frameworks. All eight are tested at the Remembering and Understanding level, and only from the sections of each source listed in the blueprint References. This chapter covers the two laws and the industry standard, and it serves three blueprint tasks, each at the **Remembering and Understanding** level:

- "Recall the covered entities and permitted uses and disclosures of the HIPAA Security and Privacy Rules."
- "Recall the scope of the GDPR and the six principles and key concepts for personal data."
- "Recall the requirements of the PCI DSS."

The other five sources are frameworks that an organization uses to organize its security and privacy program: the NIST Cybersecurity Framework, the NIST Privacy Framework, NIST SP 800-53, the CIS Controls, and COBIT 2019. They are in the next chapter, [NIST, CIS, and COBIT Frameworks](./nist-cis-and-cobit.md). The table below sets all eight side by side.

| Source | Type | Applies To | Mandatory? |
|---|---|---|---|
| **HIPAA** | U.S. federal law and HHS regulations | Covered entities and their business associates | Yes |
| **GDPR** | European Union regulation | Controllers and processors within its scope | Yes |
| **PCI DSS** | Industry standard | Entities that store, process, or transmit payment card data | Required by the card brands through contracts |
| **NIST CSF** | Framework | Any organization | No (voluntary) |
| **NIST Privacy Framework** | Framework | Any organization | No (voluntary) |
| **NIST SP 800-53** | Control catalog | Federal information systems; any organization may adopt it | Yes for federal systems |
| **CIS Controls** | Prioritized set of security controls | Any organization | No (voluntary) |
| **COBIT 2019** | Governance framework | Any enterprise | No (voluntary) |

This chapter takes HIPAA, the GDPR, and PCI DSS in turn, then follows one organization that is subject to all three through a data breach, and closes with a summary and practice questions.

---

## HIPAA {/* #hipaa */}

The **Health Insurance Portability and Accountability Act of 1996 (HIPAA)** led to national rules, issued by the Department of Health and Human Services (HHS), that protect individually identifiable health information, called **protected health information (PHI)**. PHI held or sent in electronic form is **electronic PHI (ePHI)**.

### Who HIPAA Covers {/* #who-hipaa-covers */}

HIPAA applies to three kinds of **covered entities**:

| Covered Entity | Description | Examples |
|---|---|---|
| **Health plans** | Entities that provide or pay the cost of medical care | Health insurers, HMOs, employer group health plans, Medicare, Medicaid |
| **Health care clearinghouses** | Entities that convert nonstandard health information into standard formats, or the reverse | Billing services, repricing companies |
| **Health care providers** | Providers that transmit health information electronically in standard transactions, such as claims | Hospitals, physicians, dentists, pharmacies |

A **business associate** is a person or organization that performs services for a covered entity involving the use or disclosure of PHI, such as a cloud host, a billing company, or an IT consultant. The covered entity must have a **business associate agreement (BAA)** with each one, and business associates are directly subject to parts of the HIPAA rules. The chain continues downstream: a **subcontractor** that creates, receives, maintains, or transmits PHI on behalf of a business associate is itself a business associate. The business associate, not the covered entity, must have a business associate agreement with that subcontractor.

<MultipleChoice>

Each of the following organizations holds health information about individuals in the United States. Which of them is a covered entity under HIPAA?

- [o] A billing service that converts physicians' nonstandard claim data into standard formats
  > This is a health care clearinghouse, one of the three kinds of covered entities, along with health plans and health care providers that conduct standard electronic transactions.
- A cloud company that stores a hospital's patient records under a business associate agreement
  > The cloud company performs a service for a covered entity that involves PHI, so it is a business associate. Business associates are directly subject to parts of the HIPAA rules, but they are not covered entities.
- A fitness app maker that stores users' heart rates and sleep data for its own service
  > The app maker is not a health plan, a clearinghouse, or a provider that bills electronically, and it is not working for one. HIPAA does not reach it, even though the data is about health.
- A physician practice that is paid only in cash and bills no one electronically
  > A health care provider is a covered entity only if it transmits health information electronically in a standard transaction, such as a claim. A practice that never does is outside HIPAA.

HIPAA applies to three kinds of covered entities: health plans, health care clearinghouses, and health care providers that transmit health information electronically in standard transactions. A billing service that turns nonstandard data into standard claim formats is a clearinghouse. A vendor that handles PHI for a covered entity is a business associate, a separate category with its own obligations, and a company that collects health data for its own consumer service is neither.

</MultipleChoice>

<MultipleChoice>

Grizzly Health, a hospital that bills insurers electronically, stores its electronic patient records with Ursa Cloud under a business associate agreement. Ursa hires Den Backup Services to keep copies of all of its customers' data, including Grizzly Health's patient records, at an offsite facility. Grizzly Health has no contract with Den and did not know Ursa had hired it. Under HIPAA, which of the following is correct?

- Den is outside HIPAA, because it has no contract with Grizzly Health
  > A subcontractor that maintains PHI for a business associate is itself a business associate. HIPAA reaches Den through Ursa, not through a contract with the hospital.
- [o] Den is a business associate, and Ursa must have an agreement with it
  > Den maintains PHI on behalf of Ursa, a business associate, so Den is a business associate too. Ursa, not Grizzly Health, must obtain a business associate agreement from it.
- Den is a business associate, and Grizzly Health must sign an agreement with it
  > Den is a business associate, but the agreement runs between Ursa and Den. A covered entity does not need agreements with its business associates' subcontractors.
- Den is a covered entity, because it maintains patient records
  > Covered entities are health plans, clearinghouses, and providers that bill electronically. Storing records for others makes Den a business associate, not a covered entity.

HIPAA's obligations follow PHI down the chain of vendors. A covered entity needs a business associate agreement with each business associate, and each business associate needs one with any subcontractor that creates, receives, maintains, or transmits PHI on its behalf. The subcontractor is itself a business associate, directly subject to parts of the HIPAA rules, even though it has no contract with the covered entity.

</MultipleChoice>

### Permitted Uses and Disclosures {/* #permitted-uses-and-disclosures */}

The **Privacy Rule** starts from a simple position: a covered entity may not use or disclose PHI unless the rule permits or requires it, or the individual gives written **authorization**. Two disclosures are **required**: to the individual (when the individual asks for his or her own information) and to HHS (when it investigates compliance). The rule then **permits** use and disclosure without authorization in six situations:

1. **To the individual** who is the subject of the information.
2. **For treatment, payment, and health care operations**, such as quality review, training, and auditing.
3. **With an opportunity to agree or object**, such as listing a patient in a hospital directory or talking with family members involved in the patient's care.
4. **Incident to** an otherwise permitted use, such as being overheard despite reasonable safeguards.
5. **For public interest and benefit activities**, such as uses required by law, public health activities, reporting abuse, judicial proceedings, law enforcement, and preventing a serious threat to health or safety.
6. **As a limited data set** (PHI with direct identifiers removed) for research, public health, or health care operations, under a data use agreement.

Most other uses, such as marketing, require the individual's written authorization. When PHI is used or disclosed, the **minimum necessary** standard generally limits it to the least information needed for the purpose. The standard has exceptions, including disclosures to a health care provider for treatment, disclosures to the individual, uses or disclosures the individual has authorized, disclosures to HHS, and uses or disclosures required by law. It does apply to the routine uses and disclosures for payment and health care operations, including disclosures to business associates, so a physician practice sends its billing company only the data needed to bill a claim.

:::tip[Exam Tip]

Remember **TPO**: treatment, payment, and health care operations. These are the everyday uses that need no authorization. Note also the vocabulary: HIPAA speaks of an individual's "authorization," not "consent."

:::

<MultipleChoice>

Panda Medical Group, a physician practice that bills insurers electronically, made the following disclosures of a patient's protected health information during one week. To which of these disclosures does HIPAA's minimum necessary standard apply?

- Records sent to a cardiologist who has taken over the patient's treatment
  > Disclosures to a health care provider for treatment are an exception to the standard, so the treating cardiologist can receive whatever the treatment calls for.
- [o] Claim data sent to the billing company that bills its insurers
  > This is a disclosure for payment, made to a business associate, and no exception covers it. The standard applies, so Panda should send only the data the billing company needs to bill the claim.
- A copy of the patient's records given to the patient at her request
  > Disclosures to the individual who is the subject of the information are an exception to the standard. The patient is entitled to her own records.
- Records sent to a life insurer under an authorization the patient signed
  > Uses and disclosures that the individual has authorized are an exception to the standard; the authorization itself defines what may be disclosed.

The minimum necessary standard limits a use or disclosure of PHI to the least information needed for its purpose. It does not apply to disclosures to a health care provider for treatment, disclosures to the individual, or uses and disclosures under the individual's authorization, among a few other exceptions. It does apply to the routine disclosures for payment and health care operations, including those made to business associates, so the claim data sent to the billing company is the only disclosure here that it limits.

</MultipleChoice>

<MultipleChoice>

Panda Medical Group, a physician practice that bills insurers electronically, receives four requests for a patient's protected health information. The patient has signed no authorization. Which disclosure does the HIPAA Privacy Rule require Panda to make, rather than merely permit it to make?

- [o] Records HHS asks for while investigating a complaint about Panda
  > The Privacy Rule requires only two disclosures: to the individual who asks for his or her own information, and to HHS when it investigates compliance.
- Records a specialist asks for in order to treat the patient
  > Disclosure for treatment is permitted without authorization, but the Privacy Rule does not require it.
- Claim details the patient's insurer needs in order to pay a claim
  > Disclosure for payment is permitted without authorization, but the Privacy Rule does not require it.
- Information the patient's daughter asks for while helping with his care
  > Disclosure to a family member involved in the patient's care is permitted if the patient has had a chance to agree or object. It is never required.

The Privacy Rule bars a covered entity from using or disclosing PHI unless the rule permits or requires it or the individual authorizes it. Most disclosures, including those for treatment, payment, and health care operations and those made with an opportunity to agree or object, are permitted: the covered entity may make them but need not. Only two are required: to the individual on request, and to HHS when it investigates or reviews the covered entity's compliance.

</MultipleChoice>

### The Three HIPAA Rules {/* #the-three-hipaa-rules */}

| Rule | What It Does | Key Requirements |
|---|---|---|
| **Privacy Rule** | Sets standards for when PHI may be used and disclosed | Permitted uses and disclosures, minimum necessary, individual rights (access, amendment, an accounting of disclosures), notice of privacy practices |
| **Security Rule** | Sets standards for protecting ePHI | Administrative, physical, and technical safeguards that protect the confidentiality, integrity, and availability of ePHI |
| **Breach Notification Rule** | Requires notice after a breach of unsecured PHI | Notify affected individuals without unreasonable delay and within 60 days of discovery; notify HHS; notify the media when a breach affects more than 500 residents of a state or jurisdiction |

The Breach Notification Rule's timing depends on size. A breach affecting **500 or more** individuals must be reported to HHS at the same time as the individual notices. Smaller breaches may be logged and reported to HHS within 60 days after the end of the calendar year. A business associate that discovers a breach must notify the covered entity without unreasonable delay and within 60 days.

The Security Rule is flexible and risk-based: each covered entity chooses safeguards suited to its size and risks, starting from a risk analysis.

| Safeguard Category | Examples |
|---|---|
| **Administrative** | Security management process and risk analysis, workforce training, contingency planning, business associate agreements |
| **Physical** | Facility access controls, workstation use and security, device and media controls |
| **Technical** | Access controls, audit controls, integrity controls, authentication, transmission security |

The two rules reach different information. The Security Rule's safeguards apply only to ePHI. The Privacy Rule covers PHI in every form, on paper and spoken as well as electronic, and it carries its own, more general requirement that a covered entity keep appropriate administrative, technical, and physical safeguards to protect the privacy of that information.

HHS proposed a major overhaul of the Security Rule in January 2025. It is still not final (HHS's regulatory agenda now projects final action in July 2027), and the exam tests the rule as currently in force. In November 2026 HHS did finalize narrower changes to the Privacy Rule, such as cutting the time a covered entity has to act on an individual's request for access to his or her PHI from 30 days to 15. Those changes take effect in January 2027. Under the AICPA's policy, a change in federal law becomes eligible for testing in the calendar quarter that begins six months after its effective date, so they are not tested before October 2027.

<MultipleChoice>

On June 10, Year 1, Bear Co., a health insurer, discovers a breach of unsecured protected health information that affects 350 of its members, all of whom live in one state. Under the HIPAA Breach Notification Rule, which of the following must Bear do?

- Notify the members within 72 hours, and notify HHS at the same time
  > The 72-hour deadline comes from the GDPR, which requires a controller to notify the supervisory authority within 72 hours. HIPAA gives a covered entity up to 60 days to notify individuals.
- Notify the members within 60 days, and notify HHS at the same time
  > Notice to HHS at the same time as the individuals is required only when a breach affects 500 or more people. This breach affects 350.
- [o] Notify the members within 60 days, and report to HHS within 60 days after the year ends
  > Individuals must be notified without unreasonable delay and within 60 days of discovery. A breach affecting fewer than 500 people may be logged and reported to HHS within 60 days after the end of the calendar year.
- Notify the members, HHS, and prominent media outlets in the members' state within 60 days
  > Media notice is required only when a breach affects more than 500 residents of a state or jurisdiction. Only 350 members are affected, so no media notice is needed, and HHS can wait for the annual report.

Every breach of unsecured PHI requires notice to the affected individuals without unreasonable delay and no later than 60 days after discovery. What else is required depends on size. A breach affecting 500 or more individuals is reported to HHS at the same time, and one affecting more than 500 residents of a state also requires notice to prominent media outlets there. Smaller breaches, like this one, go in a log that the covered entity reports to HHS within 60 days after the end of the calendar year in which they were discovered.

</MultipleChoice>

<MultipleChoice>

Bear Co., a health insurer, keeps its members' printed claim files in an unlocked storage room that any employee or visitor can walk into. The files have never been scanned or stored electronically, and no one is known to have looked at them without permission. Which statement best describes how HIPAA applies to this practice?

- The Security Rule applies, because its physical safeguards include facility access controls
  > Facility access controls are a Security Rule safeguard, but the Security Rule protects only ePHI. These records exist only on paper.
- The Breach Notification Rule applies, because the files were exposed to visitors
  > Notice is required after a breach of unsecured PHI, an impermissible use or disclosure. No one is known to have viewed the files, so there is no breach to report yet.
- No HIPAA rule applies, because the files hold no electronic PHI
  > HIPAA is not limited to electronic records. The Privacy Rule covers PHI in every form, including paper.
- [o] The Privacy Rule applies, because it requires safeguards for PHI in any form
  > The Privacy Rule covers paper and spoken PHI as well as electronic, and it requires a covered entity to keep reasonable safeguards to protect it. An unlocked room open to visitors falls short.

The Privacy Rule and the Security Rule reach different information. The Security Rule's administrative, physical, and technical safeguards apply only to ePHI, while the Privacy Rule covers PHI in any form and requires appropriate safeguards to protect its privacy. Paper claim files left where any visitor can reach them are a Privacy Rule problem. If someone did view them without permission, the Breach Notification Rule could then apply as well.

</MultipleChoice>

---

## GDPR {/* #gdpr */}

The **General Data Protection Regulation (GDPR)** is the European Union's law governing the processing of personal data. The References limit the exam to Articles 4 through 34, which cover definitions, principles, the rights of data subjects, the duties of controllers and processors, and breach notification.

### Scope {/* #scope */}

The GDPR applies to processing of personal data by:

- An organization **established in the EU**, wherever the processing takes place.
- An organization **outside the EU** that **offers goods or services** to people who are in the EU, or that **monitors their behavior** there.

**Example:** **Cub Entertainment**, a U.S. streaming service with no European office, sells subscriptions priced in euros to people living in Spain. Because it offers services to people in the EU, the GDPR applies to its processing of those subscribers' data.

Two points about this reach are often tested. First, for an organization outside the EU, what matters is where the people are when the organization offers them goods or services or monitors them, not their citizenship. A U.S. bank that serves French citizens living in Chicago is not brought under the GDPR by those customers, while a U.S. app that tracks users while they are in Italy is. Second, a website that people in the EU can visit does not by itself mean the organization offers goods or services to them. Signs that it does include prices in euros, a site in German or French with the option to order in that language, and delivery to EU addresses. **Monitoring** includes tracking people's behavior online, such as profiling them to target ads or predict their preferences.

<MultipleChoice>

Each of the following companies is established only in the United States and has no office, employees, or agents in the European Union. Which company's processing of personal data is subject to the GDPR?

- A retailer whose English-language website can be viewed from the EU but that ships only to U.S. addresses
  > Merely having a website that people in the EU can visit is not offering goods or services to them. Nothing here, such as an EU currency, language, or delivery address, shows that the retailer targets people in the EU.
- A bank that holds checking accounts for French citizens who live and work in Chicago
  > The GDPR's reach to organizations outside the EU turns on where the people are, not on their citizenship. These customers are in the United States, so serving them does not bring the bank under the GDPR.
- A hospital that treats a German tourist who is injured while visiting Illinois
  > The patient was in the United States when the hospital treated her, and the hospital does not offer its services to people in the EU or monitor them there. Her nationality does not change that.
- [o] An app maker that tracks the browsing of users in Italy to build profiles for targeted ads
  > Tracking people's behavior online and profiling them is monitoring their behavior. Because these users are in the EU, the GDPR applies to that processing even though the app maker has no presence there.

The GDPR applies to an organization established in the EU wherever it processes data, and to an organization outside the EU that offers goods or services to people who are in the EU or monitors their behavior there. Online tracking and profiling of users in Italy is monitoring, so the app maker is covered. The other three companies neither target people in the EU nor monitor them: an accessible website is not enough, and the nationality of the customers and the patient does not matter.

</MultipleChoice>

<MultipleChoice>

Sun Bear Analytics is established in Dublin, and it runs its whole business from there. It sells subscriptions only to people who live in the United States, offers nothing to anyone in the EU, and processes its subscribers' personal data entirely on servers in Virginia. Does the GDPR apply to this processing?

- No, because the people whose data it processes are in the United States
  > Where the people are matters for an organization outside the EU. For one established in the EU, the GDPR applies to processing in the context of that establishment, whoever and wherever the data subjects are.
- No, because the processing takes place outside the EU
  > The GDPR applies to an EU establishment's processing wherever the processing takes place, so servers in Virginia do not take it outside the regulation.
- [o] Yes, because Sun Bear is established in the EU
  > An organization established in the EU is subject to the GDPR for processing in the context of that establishment, wherever the processing takes place.
- Yes, but only for the data of people who are EU citizens
  > The GDPR does not turn on citizenship. For an EU establishment, it covers all the personal data processed in the context of its activities.

The GDPR's reach has two branches. An organization established in the EU is covered for processing in the context of that establishment, wherever the processing happens and wherever the people are. An organization outside the EU is covered only when it offers goods or services to people in the EU or monitors their behavior there. Sun Bear falls under the first branch, so the U.S. location of its servers and of the data subjects does not matter.

</MultipleChoice>

### Principles of Processing {/* #principles-of-processing */}

Article 5(1) sets out the six principles the blueprint refers to:

| # | Principle | Meaning |
|---|---|---|
| 1 | **Lawfulness, fairness, and transparency** | Process data lawfully, fairly, and openly with the data subject |
| 2 | **Purpose limitation** | Collect data for specified, explicit, legitimate purposes and do not use it in ways incompatible with them |
| 3 | **Data minimization** | Collect only data that is adequate, relevant, and limited to what the purpose needs |
| 4 | **Accuracy** | Keep data accurate and up to date; correct or erase inaccurate data without delay |
| 5 | **Storage limitation** | Keep data in identifiable form no longer than the purpose needs |
| 6 | **Integrity and confidentiality** | Protect data with appropriate security against unauthorized processing, loss, destruction, or damage |

Article 5(2) adds **accountability**: the controller is responsible for complying with these principles and must be able to demonstrate it. Some sources therefore count seven principles; the blueprint counts the six in Article 5(1).

Processing is lawful only on one of six bases in Article 6: the data subject's consent, performance of a contract, a legal obligation, the vital interests of a person, a task in the public interest, or the legitimate interests of the controller or a third party (unless overridden by the data subject's rights).

<MultipleChoice>

Sun Bear Analytics, based in Dublin, collected its customers' names, email addresses, and purchase histories to fill their orders. It still keeps, with names attached, the records of customers who closed their accounts five years ago, although it has no further use for them and no law requires it to keep them. The records are encrypted. Which GDPR principle does this practice most directly violate?

- Accuracy
  > Accuracy requires keeping data correct and up to date. The problem is not that the records are wrong but that they are still kept at all.
- Data minimization
  > Data minimization limits how much data is collected and processed for a purpose. Sun Bear collected only what it needed to fill orders; the problem is how long it kept the data.
- Purpose limitation
  > Purpose limitation forbids using data in ways incompatible with the purpose it was collected for. Sun Bear is not using the old records for anything new.
- [o] Storage limitation
  > Storage limitation allows personal data to be kept in identifiable form only as long as the purpose needs. That purpose ended when the accounts closed.

Storage limitation, one of the six principles in Article 5(1), requires a controller to keep personal data in a form that identifies people no longer than its purpose requires. Once the accounts closed and Sun Bear had no further use for the records, it should have deleted or anonymized them. Encryption serves the integrity and confidentiality principle, but it does not cure keeping data too long.

</MultipleChoice>

<MultipleChoice>

Sun Bear Analytics, based in Dublin, uses its employees' bank account details to pay the salaries their employment contracts promise. It also reports each employee's salary to the Irish tax authority, as Irish tax law requires. Under Article 6 of the GDPR, what is the lawful basis for paying the salaries and for reporting them to the tax authority, respectively?

- Consent; legal obligation
  > Consent is not needed when processing is necessary to perform a contract with the data subject, and an employee's consent is rarely freely given because the employer holds power over the job.
- [o] Performance of a contract; legal obligation
  > Paying salary is necessary to perform the employment contracts, and the tax report is necessary to comply with a legal obligation under Irish law.
- Performance of a contract; legitimate interests
  > Paying salary is performance of a contract, but the tax report is required by law, so it rests on a legal obligation rather than on Sun Bear's legitimate interests.
- Legal obligation; public interest
  > Paying salary performs the contracts Sun Bear signed. The public interest basis covers tasks a controller carries out in the public interest or under official authority, such as the tax authority's own work, not an employer's report.

Article 6 lists six lawful bases: consent, performance of a contract, legal obligation, vital interests, public interest, and legitimate interests. Each processing purpose needs its own basis. Paying employees is necessary to perform their contracts, and the tax report is necessary to comply with a legal obligation. Consent and legitimate interests are not needed for either, and consent is a poor fit in employment, where it is rarely freely given.

</MultipleChoice>

### Key Concepts {/* #key-concepts */}

| Concept | Meaning |
|---|---|
| **Personal data** | Any information relating to an identified or identifiable natural person (the **data subject**), such as a name, an ID number, location data, or an online identifier |
| **Special categories** | Sensitive personal data, such as health, genetic, biometric, racial or ethnic origin, religious beliefs, and sexual orientation, which may be processed only under narrow conditions |
| **Processing** | Any operation on personal data: collecting, recording, storing, using, disclosing, or erasing it |
| **Controller** | The organization that decides the purposes and means of processing |
| **Processor** | An organization that processes personal data on the controller's behalf |
| **Consent** | Freely given, specific, informed, and unambiguous agreement, as easy to withdraw as to give |
| **Pseudonymization** | Processing data so it cannot be linked to a person without separately held additional information; pseudonymized data is still personal data |
| **Data subject rights** | Rights of access, rectification, erasure ("right to be forgotten"), restriction of processing, data portability, and objection, plus the right not to be subject to a decision based solely on automated processing that significantly affects the person |
| **Data protection by design and by default** | Building data protection into systems from the start, and processing only the data needed by default |
| **Breach notification** | The controller notifies the supervisory authority within **72 hours** of becoming aware of a breach, unless the breach is unlikely to result in a risk to individuals; it notifies affected individuals without undue delay when the risk is high; a processor notifies the controller without undue delay |

:::tip[Exam Tip]

**Data minimization** is tested often. It does not mean collecting no data. It means collecting only what is adequate, relevant, and limited to what the stated purpose needs.

:::

In November 2025 the European Commission proposed amendments to the GDPR as part of its "Digital Omnibus" package, including a longer, 96-hour deadline for notifying the supervisory authority of a breach. As of late 2026 they are still working through the EU legislative process and are not law, so the exam tests the GDPR as currently in force, with the 72-hour deadline.

<MultipleChoice>

Ursa Cloud hosts customer data for Sun Bear Analytics, a Dublin company, under a contract that meets Article 28 of the GDPR. Ursa processes the data only on Sun Bear's instructions. On Tuesday morning, Ursa discovers that an attacker has accessed Sun Bear's customer records. Under the GDPR, what must Ursa do?

- [o] Notify Sun Bear without undue delay
  > Ursa is a processor, and a processor that becomes aware of a personal data breach must notify the controller without undue delay. The controller then decides on the other notices.
- Notify the supervisory authority within 72 hours
  > The 72-hour notice to the supervisory authority is the controller's duty, so it falls on Sun Bear, not on Ursa.
- Notify the affected customers without undue delay
  > Telling the data subjects when the risk to them is high is also the controller's duty, not the processor's.
- Notify Sun Bear within 60 days of discovery
  > Sixty days is HIPAA's outer limit for a business associate to notify a covered entity. The GDPR requires a processor to notify the controller without undue delay.

The GDPR assigns breach duties by role. The processor tells the controller without undue delay. The controller notifies the supervisory authority within 72 hours of becoming aware of the breach, unless it is unlikely to result in a risk to individuals, and tells the affected individuals without undue delay when the risk to them is high. Sun Bear, as controller, owes those notices; Ursa's job is to tell Sun Bear at once.

</MultipleChoice>

<MultipleChoice>

A bank established in Dublin uses software that scores each online loan application and rejects low-scoring ones automatically, with no person involved in the decision. An applicant whose loan was rejected this way asks the bank to have a person look at her application and reconsider. Which data subject right most directly supports her request?

- The right to rectification, to correct inaccurate personal data about her
  > Rectification corrects inaccurate data. She is not saying her data is wrong; she objects to a decision that no person made.
- The right to restriction, to limit how the bank processes her data
  > Restriction pauses processing, for example while the accuracy of data is disputed. It does not give her a human review of a decision.
- The right to data portability, to move her data to another lender
  > Portability lets her receive her data in a machine-readable format and move it elsewhere. It has nothing to do with how the decision was made.
- [o] The right not to be subject to a solely automated decision
  > This right protects people from decisions made only by automated processing that significantly affect them, such as a loan refusal. Where such decisions are allowed, the person can ask for human intervention.

Among the GDPR's data subject rights is the right not to be subject to a decision based solely on automated processing that produces legal effects or similarly significant effects, such as refusing credit. Where an automated decision is allowed, for example because it is necessary for a contract, the controller must still let the person obtain human intervention, express her view, and contest the decision. The other rights deal with the data itself: correcting it, restricting its processing, or moving it.

</MultipleChoice>

---

## PCI DSS {/* #pci-dss */}

The **Payment Card Industry Data Security Standard (PCI DSS)** is a set of security requirements published by the PCI Security Standards Council, which the major card brands founded. It is not a law. The card brands and the banks that process card payments make compliance a condition of accepting or processing cards, so it is enforced by contract.

The current version is **PCI DSS v4.0.1**, published in June 2024 as a limited revision of v4.0 with clarifications and no new requirements. Version 4.0 was retired at the end of 2024, so v4.0.1 is the only active version, and the requirements that v4.0 had marked as future-dated became effective on March 31, 2025. The exam References cite "PCI DSS v4.x."

<MultipleChoice>

Kodiak Outfitters built its card security program on PCI DSS v4.0 and completes a Self-Assessment Questionnaire each year. When Kodiak adopted v4.0, a number of its requirements were marked as future-dated, and Kodiak treated them as best practices and has not put them in place. Kodiak's IT manager says it may keep treating them as best practices until it next revises its program. Which statement about Kodiak's position is correct?

- [o] The future-dated requirements are now effective and must be met
  > The requirements v4.0 marked as future-dated were best practices only until their effective date, which has passed. They now apply in full.
- Version 4.0 remains active, so Kodiak may keep following it as written
  > Version 4.0 has been retired. PCI DSS v4.0.1 is now the only active version of the standard.
- Version 4.0.1 dropped the future-dated requirements from the standard
  > Version 4.0.1 was a limited revision that clarified wording and added no new requirements. It did not remove the future-dated ones, which are now in effect.
- PCI DSS is not a law, so Kodiak need not meet any of its requirements
  > PCI DSS is not a law, but the card brands and the banks that process card payments make compliance a condition of accepting cards, so it binds Kodiak by contract.

The current version of PCI DSS is v4.0.1, a limited revision of v4.0 with clarifications and no new requirements. Version 4.0 has been retired, and the requirements it marked as future-dated are now effective. Kodiak must put them in place to be compliant, whether it validates with a Self-Assessment Questionnaire or a Report on Compliance, because its acquiring bank makes compliance a condition of its contract.

</MultipleChoice>

### Scope {/* #scope-1 */}

PCI DSS protects **account data**, which has two parts:

- **Cardholder data**: the primary account number (PAN), the cardholder's name, the expiration date, and the service code.
- **Sensitive authentication data**: the full magnetic-stripe or chip data, the card verification code, and PINs. Sensitive authentication data may not be stored after a transaction is authorized, even in encrypted form.

The standard applies to every entity that stores, processes, or transmits account data (merchants, processors, acquirers, issuers, and service providers) and to any system that could affect the security of that data.

That last phrase reaches further than many entities expect. The systems that store, process, or transmit account data make up the **cardholder data environment**, and any system connected to it is in scope too. PCI DSS does not require **network segmentation**, isolating the cardholder data environment from the rest of the network with firewalls or similar controls, but segmentation is how an entity shrinks its scope. On a flat, unsegmented network, every system is in scope.

<MultipleChoice>

Kodiak Outfitters, a retailer with stores and a website, wants to keep card data after each transaction is authorized so that repeat customers can check out faster. It will encrypt anything it keeps with strong cryptography and manage the keys securely. Under PCI DSS v4.0.1, which of the following may Kodiak keep after authorization?

- The card verification code
  > The card verification code is sensitive authentication data, which may not be stored after authorization, even encrypted.
- The full magnetic-stripe or chip data
  > Full track data from the stripe or chip is sensitive authentication data, which may not be kept after authorization, however well it is encrypted.
- [o] The primary account number
  > The PAN is cardholder data. Kodiak may store it after authorization if it protects it as Requirement 3 demands, which includes rendering it unreadable wherever it is stored, for example with strong cryptography.
- The PIN entered at the store's terminal
  > A PIN (or the encrypted PIN block) is sensitive authentication data, which may not be stored after authorization, even encrypted.

PCI DSS divides account data into cardholder data (the PAN, the cardholder's name, the expiration date, and the service code) and sensitive authentication data (full track data, the card verification code, and PINs). Cardholder data may be stored when there is a business need and it is protected under Requirement 3. Sensitive authentication data may not be kept after authorization at all, and encryption does not change that. Of the four items, only the PAN may be kept.

</MultipleChoice>

<MultipleChoice>

Kodiak Outfitters' store network connects its card payment terminals, its point-of-sale server, the store managers' office computers, and a time clock that records employee hours. No firewall or other control separates any of these devices from the others. The office computers and the time clock never store, process, or transmit card data. Which devices are within the scope of PCI DSS?

- Only the payment terminals, because they read the cards
  > The terminals are in scope, but so is every system that stores, processes, or transmits card data or is connected to one, starting with the point-of-sale server.
- [o] All of the devices, because the network is not segmented
  > On a flat network, every device could be used to reach the systems that handle card data, so every device is in scope, including the office computers and the time clock.
- The payment terminals and the point-of-sale server only
  > These two handle card data, but without segmentation the office computers and time clock sit on the same network and could affect its security.
- Only the devices that store card data after authorization
  > Scope covers systems that process or transmit card data, not only those that store it, and any system connected to them.

PCI DSS applies to the cardholder data environment, the systems that store, process, or transmit account data, and to every system that could affect its security. Without segmentation, that is every system on the network, because an attacker who compromises the time clock or an office computer can reach the payment systems from there. Segmentation is not required, but isolating the payment terminals and point-of-sale server behind a firewall would take the office computers and time clock out of scope.

</MultipleChoice>

### The 12 Requirements, Grouped by Six Goals {/* #the-12-requirements-grouped-by-six-goals */}

| Goal | Requirement |
|---|---|
| **Build and maintain a secure network and systems** | 1. Install and maintain network security controls |
| | 2. Apply secure configurations to all system components |
| **Protect account data** | 3. Protect stored account data |
| | 4. Protect cardholder data with strong cryptography during transmission over open, public networks |
| **Maintain a vulnerability management program** | 5. Protect all systems and networks from malicious software |
| | 6. Develop and maintain secure systems and software |
| **Implement strong access control measures** | 7. Restrict access to system components and cardholder data by business need to know |
| | 8. Identify users and authenticate access to system components |
| | 9. Restrict physical access to cardholder data |
| **Regularly monitor and test networks** | 10. Log and monitor all access to system components and cardholder data |
| | 11. Test security of systems and networks regularly |
| **Maintain an information security policy** | 12. Support information security with organizational policies and programs |

How an entity proves compliance is set by the card brands and acquiring banks, not by PCI DSS. In general, the largest merchants and service providers need an annual Report on Compliance prepared by a Qualified Security Assessor (QSA), while smaller merchants complete a Self-Assessment Questionnaire (SAQ). The transaction thresholds for these "merchant levels" are card-brand programs outside the exam References.

<MultipleChoice>

Kodiak Outfitters encrypts the card numbers stored in its customer database with strong cryptography and manages the keys securely. Its online checkout page, however, sends each card number to Kodiak's payment processor over the public internet without encryption. Which PCI DSS requirement does the checkout page fail?

- Requirement 1, install and maintain network security controls
  > Network security controls, such as firewalls, control which traffic may pass between networks. They do not make the card number unreadable while it travels.
- Requirement 3, protect stored account data
  > Requirement 3 covers card data at rest, and Kodiak already encrypts the stored card numbers. The weakness is data in transit.
- [o] Requirement 4, protect cardholder data in transmission
  > Requirement 4 calls for strong cryptography whenever cardholder data travels over open, public networks such as the internet, which the checkout page does not use.
- Requirement 6, develop and maintain secure systems and software
  > Requirement 6 covers secure development and patching of systems and software. Sending card data unencrypted over the internet is the specific failure Requirement 4 addresses.

PCI DSS protects account data at rest and in transit under two separate requirements. Requirement 3 protects stored account data, for example by rendering stored card numbers unreadable, which Kodiak does. Requirement 4 requires strong cryptography whenever cardholder data is sent over open, public networks. A checkout page that sends card numbers to the processor in plain text fails Requirement 4, however well the database is protected.

</MultipleChoice>

<MultipleChoice>

Kodiak Outfitters processes about 400,000 card transactions a year. Its CFO asks whether Kodiak must hire a Qualified Security Assessor to prepare an annual Report on Compliance or may instead complete a Self-Assessment Questionnaire. Who sets the rules that answer the CFO's question?

- The PCI Security Standards Council, in PCI DSS itself
  > The Council publishes PCI DSS and the assessment forms, but the standard does not say which merchants must use a QSA. The card brands decide that.
- The Qualified Security Assessor that Kodiak hires
  > A QSA performs the assessment and prepares the report. It does not decide whether Kodiak needs one.
- The Federal Trade Commission, under federal law
  > PCI DSS is not a law, and no federal agency sets its validation rules. It is enforced by contract.
- [o] The card brands and Kodiak's acquiring bank
  > Each card brand runs its own compliance program, which sets merchant levels and the validation each level needs, and the acquiring bank enforces it through its contract with Kodiak.

PCI DSS sets the security requirements; it does not say how a particular entity proves it meets them. The card brands and the acquiring banks decide that, generally requiring the largest merchants and service providers to have an annual Report on Compliance by a Qualified Security Assessor and letting smaller merchants complete a Self-Assessment Questionnaire. The transaction count in the stem matters only under the brands' programs, whose thresholds are outside the exam References.

</MultipleChoice>

---

## One Organization Under All Three {/* #one-organization-under-all-three */}

The three sources come from different places (a U.S. statute, an EU regulation, and a contract with the card brands), but they often land on the same organization. **Grizzly Health** is a U.S. hospital system based in Illinois. It bills insurers electronically, so it is a covered health care provider under HIPAA. Its telehealth service offers second-opinion consultations to patients in Ireland, marketed there and priced in euros, so the GDPR applies to those patients' data even though Grizzly Health has no office in the EU. It accepts credit cards for copays and telehealth fees, so its acquiring bank requires PCI DSS compliance. Its patient portal and payment page are hosted by **Ursa Cloud**.

| Question | HIPAA | GDPR | PCI DSS |
|---|---|---|---|
| **Why it applies** | A health care provider that bills electronically | Offers services to people in the EU | Accepts payment cards |
| **Grizzly Health is a** | Covered entity | Controller | Merchant |
| **Ursa Cloud is a** | Business associate | Processor | Service provider |
| **Required agreement** | Business associate agreement | Contract under Article 28 | Written agreement under Requirement 12.8 |
| **Data protected** | PHI | Personal data, with health data as a special category | Account data |
| **Enforced by** | HHS | EU supervisory authorities | Card brands and the acquiring bank, by contract |

One vendor carries three labels, each with its own required contract. An exam question may describe a cloud host or billing company and ask what it is called under one of the three sources.

**The breach.** On Monday, March 1, 2027, at 10:00 a.m., Grizzly Health confirms that an attacker could read the unencrypted portal records of 2,600 patients (2,100 Illinois residents, 380 Indiana residents, and 120 telehealth patients in Ireland) and had planted a script on the payment page that copied card numbers as patients typed them. Each source starts its own clock.

**HIPAA.** This is a breach of unsecured PHI. Grizzly Health must notify each affected patient without unreasonable delay and no later than 60 days after discovery, which is Friday, April 30, 2027. Because 500 or more individuals are affected, it notifies HHS at the same time. More than 500 Illinois residents are affected, so it also notifies prominent media outlets in Illinois; the 380 Indiana residents fall below that threshold.

**GDPR.** For the 120 patients in Ireland, Grizzly Health is the controller. It must notify the supervisory authority, Ireland's Data Protection Commission, within 72 hours of becoming aware of the breach: by 10:00 a.m. on Thursday, March 4, 2027. Because exposed health records put the patients at high risk, it must also tell them without undue delay.

**PCI DSS.** PCI DSS sets no deadline for telling cardholders. Requirement 12.10.1 instead requires an incident response plan that includes notifying the payment brands and the acquirer, so Grizzly Health activates its plan and reports to its acquiring bank. The planted script also points to a gap under Requirement 6, which in v4.0.1 includes managing the scripts that run on payment pages.

Each source sets its own scope and its own clock, but one good control can count under more than one. Had the records been encrypted, with the key out of the attacker's reach, they would not have been "unsecured" PHI, so HIPAA's breach notices would not apply. Article 34 of the GDPR would not require notice to the patients either, though Grizzly Health would still document the breach and judge whether the authority must be told. PCI DSS takes the same view of stored card numbers, which Requirement 3 says must be rendered unreadable.

<MultipleChoice>

A laptop belonging to Bear Co., a health insurer, is stolen from an employee's car. It holds the protected health information of 2,000 members, encrypted in a way that meets HHS's guidance for rendering PHI unreadable. The decryption key was not stored on the laptop and has not been compromised. Under the HIPAA Breach Notification Rule, what notice must Bear give?

- [o] No notice, because the PHI was not unsecured
  > The Breach Notification Rule applies only to unsecured PHI. Encryption that meets HHS's guidance, with the key kept safe, makes the PHI secured, so no notice is required.
- Notice to the members within 60 days of discovery
  > This would be the minimum if the PHI were unsecured. Encrypted PHI whose key is safe is not unsecured, so the rule's notices do not apply.
- Notice to the members and HHS within 60 days of discovery
  > If the PHI were unsecured, a breach affecting 500 or more people would require notice to the members and, at the same time, to HHS. Encryption removes that duty.
- Notice to the members and HHS within 72 hours of discovery
  > Seventy-two hours is the GDPR's deadline for notifying the supervisory authority. HIPAA has no 72-hour rule, and here no notice is due at all.

HIPAA's breach notices apply to unsecured PHI, meaning PHI not rendered unusable, unreadable, or indecipherable to unauthorized people under HHS's guidance. Encryption that meets that guidance, with the key kept separate and uncompromised, secures the PHI, so the theft of the laptop does not trigger notice to members, HHS, or the media. Had the data been unencrypted, the 2,000 members would have been notified within 60 days, with notice to HHS at the same time.

</MultipleChoice>

<MultipleChoice>

Cub Billing Services handles patient payments for Grizzly Health, a U.S. hospital that offers telehealth consultations to patients in Ireland. Cub receives the patients' names, contact details, and visit information, and it processes their card payments, all under contracts with Grizzly Health and only on Grizzly Health's instructions. Under the GDPR and PCI DSS, what is Cub, respectively?

- Controller; merchant
  > Grizzly Health decides why and how the patients' data is processed and sells the services the cards pay for, so it is the controller and the merchant. Cub acts on its behalf.
- Business associate; service provider
  > Business associate is HIPAA's term for a vendor that handles PHI for a covered entity, and Cub may well be one. The GDPR's term for a vendor that processes data on a controller's behalf is processor.
- [o] Processor; service provider
  > Cub processes personal data on Grizzly Health's behalf, which makes it a processor, and it processes card payments for another business, which makes it a service provider under PCI DSS.
- Processor; merchant
  > Cub is a processor under the GDPR, but a merchant is the business that accepts cards for its own goods or services. Cub processes payments for Grizzly Health, so it is a service provider.

One vendor can carry a different label under each source. Under the GDPR, the organization that decides the purposes and means of processing is the controller, and a vendor that processes data on its behalf is a processor. Under PCI DSS, the business that accepts cards is the merchant, and a business that stores, processes, or transmits card data for it is a service provider. Under HIPAA, the same vendor would be a business associate of the hospital.

</MultipleChoice>

---

## Summary {/* #summary */}

| Source | Key Takeaway |
|---|---|
| HIPAA | Covered entities and business associates; TPO uses need no authorization; administrative, physical, and technical safeguards; breach notice within 60 days |
| GDPR | Reaches non-EU organizations that offer goods or services to, or monitor, people in the EU; six principles plus accountability; 72-hour breach notification |
| PCI DSS | v4.0.1; 12 requirements under 6 goals; protects cardholder data and sensitive authentication data; enforced by contract, not law |
| All three | One organization can be subject to all three, and one vendor can be a business associate, a processor, and a service provider at once |

The five frameworks in the blueprint (the NIST CSF and Privacy Framework, NIST SP 800-53, the CIS Controls, and COBIT 2019) are covered in [NIST, CIS, and COBIT Frameworks](./nist-cis-and-cobit.md).

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.** is a health insurer. It contracts with a cloud provider to store member records, and the provider suffers a breach of unsecured PHI affecting 1,200 members. Which HIPAA rule applies, what notices are required, and what must the cloud provider do?

2. **Kingfisher Industries**, a U.S. manufacturer with no European offices, sells products through its website to customers in France and Germany. It stores customer data with **Sloth Security**, a U.S. hosting company. Kingfisher's CEO says the GDPR cannot apply because the company has no presence in Europe. Is the CEO right? Which company is the controller and which is the processor? Which principle would stop Kingfisher from requiring customers' dates of birth to complete a purchase?

3. **Panda Medical Group**, a physician practice that bills insurers electronically, receives four requests for patient information: (a) a specialist asks for a patient's records to treat the patient; (b) a drug maker offers to pay for a list of patients with diabetes so it can market a new drug to them; (c) the state health department asks for the reports of a communicable disease that state law requires; (d) the practice's billing company needs claim data to bill insurers. Which of these needs the patient's written authorization? Does the minimum necessary standard apply to (a)? Separately, **Cub Fitness** sells an app that records its users' heart rates for Cub Fitness's own service. Does HIPAA apply to Cub Fitness?

4. **Bear Co.**'s HIPAA compliance officer lists five Security Rule measures: (a) an annual risk analysis; (b) badge readers on the server room door; (c) automatic logoff on workstations that display ePHI; (d) security training for all staff; (e) encryption of ePHI sent over the internet. Classify each as an administrative, physical, or technical safeguard.

5. **Sun Bear Analytics**, based in Dublin, replaces customer names in its data with random codes and keeps the key that links codes to names in a separate system. (a) Is the coded data still personal data under the GDPR? (b) A customer asks for her data in a structured, machine-readable format so she can move it to a competitor. Which right is she using? (c) Another customer asks Sun Bear to delete his data because it is no longer needed for the purpose it was collected for. Which right is he using?

6. **Kodiak Outfitters**, an online and in-store retailer, receives five findings from its PCI DSS assessor: (a) the database keeps each customer's card verification code, encrypted, to speed up repeat purchases; (b) the store's point-of-sale terminals still use the vendor's default passwords; (c) cashiers share one administrator account; (d) no one keeps or reviews logs of access to cardholder data; (e) no penetration test has been run in two years. Which of the 12 requirements does each finding relate to? Is (a) acceptable because the codes are encrypted? Kodiak's CFO adds that PCI DSS cannot be enforced because it is not a law. Is the CFO right?

7. For each organization, state which of HIPAA, the GDPR, and PCI DSS apply: (a) a U.S. dental practice that bills insurers electronically, has no patients outside the United States, and accepts only cash and checks; (b) a U.S. online bookstore that accepts credit cards and does not sell to or monitor anyone in the EU; (c) a retailer established in Germany that accepts credit cards; (d) a U.S. company that hosts electronic health records for U.S. hospitals and has no EU customers or card payments.

:::tip[Answers]

1. The **Breach Notification Rule**. Bear Co. (a health plan, so a covered entity) must notify the affected members without unreasonable delay and no later than 60 days after discovery. Because the breach affects 500 or more individuals, it must notify HHS at the same time, and if more than 500 of the affected members live in one state or jurisdiction, it must also notify prominent media outlets there. The cloud provider is a **business associate**, so it must notify Bear Co. without unreasonable delay and within 60 days of discovering the breach.

2. The CEO is **wrong**. The GDPR applies to an organization outside the EU that offers goods or services to people in the EU, which Kingfisher does through its website. Kingfisher decides why and how the customer data is processed, so it is the **controller**; Sloth Security processes the data on Kingfisher's behalf, so it is a **processor**. The **data minimization** principle limits Kingfisher to data that is adequate, relevant, and necessary for the purpose. A shipping address is needed to deliver a product; a date of birth usually is not.

3. Only **(b)** needs written authorization: marketing, and especially marketing a third party pays for, is not a permitted use without it. Request (a) is **treatment**, (c) is a public health activity required by law, one of the **public interest and benefit** disclosures, and (d) is **payment**, made to a business associate under a business associate agreement. The minimum necessary standard does **not** apply to (a), because disclosures to a health care provider for treatment are an exception. HIPAA does **not** apply to Cub Fitness: it is not a health plan, a clearinghouse, or a provider that conducts standard electronic transactions, and it is not acting for one, so it is neither a covered entity nor a business associate. Other laws may still apply to the data it holds.

4. (a) **Administrative**: risk analysis is part of the security management process. (b) **Physical**: a facility access control. (c) **Technical**: automatic logoff is an access control on the system itself, even though it runs on a workstation. (d) **Administrative**: workforce training. (e) **Technical**: transmission security.

5. (a) **Yes.** Pseudonymized data is still personal data, because Sun Bear holds the additional information that links each code to a person. Pseudonymization reduces risk but does not take data outside the GDPR. (b) The right to **data portability**. (c) The right to **erasure**, often called the right to be forgotten. Sun Bear is established in the EU, so the GDPR applies to its processing wherever the processing takes place.

6. (a) **Requirement 3**, protect stored account data. It is **not** acceptable: the card verification code is sensitive authentication data, which may not be stored after the transaction is authorized, even encrypted. (b) **Requirement 2**, apply secure configurations to all system components. (c) **Requirement 8**, identify users and authenticate access, because a shared account means no one can tell which cashier did what. (d) **Requirement 10**, log and monitor all access to system components and cardholder data. (e) **Requirement 11**, test security of systems and networks regularly. The CFO is right that PCI DSS is not a law but **wrong** that it cannot be enforced: the card brands and the acquiring bank make compliance a condition of accepting cards, so it is enforced by contract.

7. (a) **HIPAA only**: the practice is a covered health care provider, but it has no EU patients and takes no cards. (b) **PCI DSS only**: it accepts cards, it is not a covered entity, and it neither offers goods or services to nor monitors people in the EU. (c) **The GDPR and PCI DSS**: it is established in the EU and accepts cards, and HIPAA does not reach a retailer. (d) **HIPAA**, as a **business associate**: it handles PHI on behalf of covered entities, so it must sign business associate agreements and is directly subject to parts of the HIPAA rules.

:::
