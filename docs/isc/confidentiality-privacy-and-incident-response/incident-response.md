---
uid: isc-incident-response
---

# Incident Response

Sooner or later, every organization has a security incident. What separates a contained problem from a disaster is usually the response: how quickly the incident is recognized, who takes charge, what is shut down, who is told, and how fast normal operations resume. **Incident response** is the organized approach to detecting, containing, and recovering from security incidents, and an **incident response plan** is the document that sets that approach out in advance.

This chapter first distinguishes security events from incidents, then covers cyber insurance as a way to mitigate an incident's financial impact. It describes what an incident response plan contains, including the notification deadlines it must track, and the phases of a response. It closes with the procedures a CPA performs to test whether an entity actually followed its plan, which the blueprint tests at the Application level.

---

## Security Events and Security Incidents {/* #security-events-and-security-incidents */}

Security tools record millions of occurrences, and nearly all of them are harmless. The first job is to separate the few that matter.

| Term | Definition | Examples |
|---|---|---|
| **Security event** | Any observable occurrence in a system or network that may be relevant to security | A user logging in, a firewall blocking a port scan, antivirus flagging a file, a single failed login |
| **Security incident** | An event, or series of events, that actually or imminently jeopardizes the confidentiality, integrity, or availability of information or systems, or violates security policy | Ransomware encrypting servers, an outsider logged in to a financial system, customer data copied out of the network |

Every incident begins as one or more events, but few events become incidents. A firewall blocking a port scan is an event: the control worked and nothing was compromised. Malware that runs on a laptop and begins contacting an outside server is an incident.

The AICPA's Trust Services Criteria, which a SOC 2® examination uses, word the distinction a little differently. Their **security event** is narrower: an occurrence, arising from actual or attempted unauthorized access or use, that impairs or could impair the availability, integrity, or confidentiality of information or systems. A **security incident** is "a security event that requires action on the part of an entity in order to protect information assets and resources." Four common criteria trace the path from anomaly to recovery: under **CC7.2** the entity monitors its systems for anomalies and analyzes them to find security events; under **CC7.3** it evaluates security events to find those that could cause, or have caused, it to miss its objectives (its security incidents); under **CC7.4** it responds to them through a defined incident response program that understands, contains, remediates, and communicates them; and under **CC7.5** it recovers from them. Under either vocabulary, the test is the same: an incident is an event that threatens the entity's information or objectives and calls for a response.

Organizations decide whether to escalate an event using defined criteria: its actual or likely **impact** on confidentiality, integrity, or availability; its **scope** (how many systems, users, or records); the **sensitivity** of the data involved; whether it could trigger **legal notification** duties; and its **business impact**. Incidents are then given a severity level that sets the speed of the response. A typical scheme:

| Level | Description | Example | Response |
|---|---|---|---|
| **Critical** | Confirmed compromise of sensitive data or systems with major business impact | Ransomware encrypts production databases | Full response team activated immediately |
| **High** | Likely compromise or active threat that could cause major harm | An attacker controls a privileged account | Response team activated within an hour |
| **Medium** | Suspicious activity needing investigation, no confirmed compromise | Unusual outbound data transfers | Investigated within hours |
| **Low** | Minor events handled by routine operations | Malware caught and quarantined by antivirus | Logged and monitored |

**Example:** **Bear Co.**'s security information and event management (SIEM) system collects about 10,000 events a day and uses correlation rules to find the few that matter. One morning it links a burst of failed logins on the CFO's account, a successful login from an unfamiliar country, and a large download from the finance file share. The combination is escalated automatically as a **high-severity incident**.

<MultipleChoice>

Bear Co.'s security information and event management (SIEM) system logged the following occurrences on the same day. Which of them is a security incident rather than only a security event?

- A firewall blocked a port scan from an outside address
  > The firewall did what it was designed to do, and nothing was compromised. A blocked scan is an event worth logging, not an incident.
- [o] Malware on a laptop began sending files to an outside server
  > Malware sending files out of the network is an actual compromise of confidentiality, so this event has become an incident that calls for a response.
- An administrator signed in at night to apply a scheduled patch
  > Authorized activity at an unusual hour is still authorized. Without signs of misuse, a scheduled administrator sign-in is an ordinary event.
- An employee mistyped a password once and then signed in
  > A single failed login followed by a successful one is a routine event. Thousands of failures followed by a success from an unknown address would be a different matter.

A security event is any observable occurrence that may be relevant to security. A security incident is an event, or series of events, that actually or imminently jeopardizes the confidentiality, integrity, or availability of information or systems. The blocked scan, the scheduled sign-in, and the single mistyped password threaten nothing. Malware sending files to an outside server is an actual compromise, so Bear should escalate it under its severity criteria. In the Trust Services Criteria's words, it is a security event that requires action to protect information assets.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s SOC 2® examination covers the security category. One of Bear's controls reads: "When a security incident is declared, the response team follows the incident response program to isolate the affected systems, remove the cause, and notify affected customers." To which common criterion does this control most directly relate?

- CC7.2, monitoring system components for anomalies
  > CC7.2 covers watching systems for anomalies and analyzing them to find security events. Bear's control starts after an incident has been declared.
- CC7.3, evaluating security events to identify incidents
  > CC7.3 covers deciding which security events are incidents. Here the incident has already been declared, and the control describes what the team does next.
- [o] CC7.4, responding to identified security incidents
  > CC7.4 calls for a defined incident response program to understand, contain, remediate, and communicate incidents. Isolating systems contains, removing the cause remediates, and notifying customers communicates.
- CC7.5, recovering from identified security incidents
  > CC7.5 covers recovery: restoring the affected environment, finding the root cause, and preventing a recurrence. Containment and communication come under CC7.4.

The common criteria trace a path. Under CC7.2 the entity monitors for anomalies and finds security events; under CC7.3 it evaluates those events to identify incidents; under CC7.4 it responds to incidents through a defined program that understands, contains, remediates, and communicates them; and under CC7.5 it recovers. Bear's control describes containment, remediation, and communication once an incident is declared, so it relates most directly to CC7.4. A service auditor testing it would trace declared incidents through those steps.

</MultipleChoice>

---

## Cyber Insurance {/* #cyber-insurance */}

**Cyber insurance** pays for some of the financial consequences of security incidents and data breaches. It does not prevent incidents. As a risk response, it **transfers** part of the financial impact to the insurer, which mitigates the cost to the organization of an incident that does occur.

| Coverage | What It Pays For |
|---|---|
| **First-party coverage** (the insured's own losses) | Forensic investigation, legal advice, notifying affected people, credit monitoring, restoring data, business interruption losses, crisis communications, and in some policies ransom payments where lawful |
| **Third-party coverage** (claims by others) | Defending and settling lawsuits by customers and others, regulatory defense costs, regulatory fines where insurable, and payment card assessments |

Policies commonly **exclude** acts of war (and, in many policies, certain state-backed attacks), incidents that began before the policy started, losses caused by failing to maintain security controls the policy requires, intentional acts by the insured, and failures of infrastructure such as power grids.

Insurance and incident response are tied together in several ways:

- **Required controls.** Insurers often require specific controls, such as multi-factor authentication, endpoint protection, and offline backups, as a condition of coverage, and they ask about them at every renewal.
- **Approved vendors.** Many policies require the insured to use the insurer's approved forensic firms, lawyers, and notification vendors.
- **Prompt notice.** Policies require the insured to notify the insurer quickly; late notice can jeopardize coverage, so the response plan should include it.
- **Limits.** Policies have overall limits and smaller sub-limits for particular costs, which may be far less than an actual incident costs.

**Example:** **Polar Inc.** carries a cyber policy with a \$5 million limit. After ransomware encrypts its accounting systems, the insurer pays for the forensic investigation (\$250,000), business interruption losses (\$800,000), and notification costs (\$150,000). It denies the data recovery claim, however, because Polar Inc. had not kept the offline backups the policy required. Insurance supplements a security program; it does not replace one.

<MultipleChoice>

Kingfisher Industries buys a cyber insurance policy with first-party and third-party coverage. As a condition of coverage, the policy requires multi-factor authentication on all remote access to Kingfisher's network. Which of the following best describes how the policy addresses Kingfisher's cybersecurity risk?

- [o] It transfers part of the financial cost of a covered incident to the insurer
  > Insurance is a risk transfer: the insurer pays some of the costs of a covered incident, such as forensics, notification, business interruption, and lawsuits, up to the policy's limits. That mitigates the financial impact of an incident that does occur.
- It lowers the likelihood that an attacker breaches Kingfisher's network
  > A policy pays for consequences; it does not stop attacks. The multi-factor authentication it requires lowers the likelihood, but that is a control Kingfisher must operate, not something the insurance does.
- It pays for a covered incident whether or not Kingfisher keeps multi-factor authentication
  > Required controls are conditions of coverage. If Kingfisher lets multi-factor authentication lapse, the insurer may deny a claim, and paying premiums on time does not waive the requirement.
- It satisfies Kingfisher's legal duty to notify people whose data is exposed
  > The policy may pay the cost of sending notices, but the legal duty to notify regulators and affected people on time stays with Kingfisher.

Cyber insurance does not prevent incidents. As a risk response, it transfers part of an incident's financial impact to the insurer: first-party coverage pays Kingfisher's own costs, such as forensics, notification, and business interruption, and third-party coverage pays claims by others, such as customer lawsuits. Coverage is capped by limits and sub-limits and conditioned on required controls such as multi-factor authentication, and the insured keeps its legal duties, including notification. That is why the incident response plan should build in the policy's control and notice requirements.

</MultipleChoice>

<MultipleChoice>

Polar Inc. carries a cyber insurance policy with first-party and third-party coverage. A ransomware attack halts Polar's online sales for four days, and the attackers also steal cardholder data, for which the card brands later levy assessments on Polar. Under which coverage would the policy pay Polar's lost income from the outage and the card brands' assessments, respectively?

- First-party; first-party
  > Lost income is a first-party loss, but card brand assessments are demands by others against Polar, which third-party coverage pays.
- [o] First-party; third-party
  > Business interruption is Polar's own loss, paid under first-party coverage. The assessments are demands by others, paid under third-party coverage along with lawsuits and insurable regulatory fines.
- Third-party; first-party
  > This reverses the two. The outage cost Polar its own income, and the assessments come from outside parties.
- Third-party; third-party
  > The card brand assessments are third-party, but lost income from Polar's own outage is a first-party loss.

First-party coverage pays the insured's own losses: forensic investigation, legal advice, notification, credit monitoring, data restoration, business interruption, and crisis communications. Third-party coverage pays claims made by others: lawsuits, regulatory defense costs and insurable fines, and payment card assessments. Polar's lost sales during the outage are its own loss, and the card brands' assessments are claims by others. Both payments remain subject to the policy's limits, sub-limits, exclusions, and conditions, such as any controls the policy requires.

</MultipleChoice>

---

## The Incident Response Plan {/* #the-incident-response-plan */}

An **incident response plan (IRP)** documents how the organization will detect, respond to, contain, and recover from incidents. Senior management should approve it, and it should be tested (for example, through tabletop exercises) and updated after every significant incident. The blueprint lists roles, responsibilities, methods, steps, and timelines as typical contents:

| Component | What It Covers |
|---|---|
| **Purpose and scope** | What counts as an incident, which systems the plan covers, and the plan's objectives |
| **Roles and responsibilities** | Who is on the response team and what each person does |
| **Classification and escalation** | How incidents are rated and when they are escalated |
| **Methods** | The tools and techniques for detecting and analyzing incidents, such as SIEM alerts and log analysis |
| **Response steps** | Containment, eradication, and recovery procedures |
| **Communication** | Who must be told, inside and outside the organization, and how |
| **Timelines** | Target response times for each severity level and the legal deadlines for notifications |
| **Documentation and evidence** | What to record during the incident and how to preserve evidence |
| **Post-incident review** | How lessons learned are captured and the plan is updated |

<MultipleChoice>

Grizzly Inc.'s incident response plan defines what counts as an incident, names the members of the response team, rates incidents by severity, and sets out containment and recovery procedures. A reviewer notes that the plan never says how the team will spot or investigate an incident, such as which SIEM alerts it watches or which logs it analyzes. Which component of the plan is missing?

- Purpose and scope
  > Purpose and scope defines what counts as an incident and which systems the plan covers. Grizzly's plan already does that.
- Classification and escalation
  > This component rates incidents and sets when they are escalated, which Grizzly's severity ratings cover. Rating an incident comes after it has been spotted.
- [o] Methods
  > The methods component sets out the tools and techniques for detecting and analyzing incidents, such as SIEM alerts and log analysis.
- Response steps
  > Response steps are the containment, eradication, and recovery procedures, which the plan already sets out. They begin once an incident has been found.

The blueprint lists roles, responsibilities, methods, steps, and timelines as typical contents of an incident response plan. Grizzly's plan covers scope, roles, classification, and response steps, but without methods the team has no agreed way to detect an incident or analyze its scope, and detection depends on whoever happens to notice something. The plan should name the tools, such as SIEM correlation rules, and the techniques, such as log analysis, that the team relies on.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s senior management approved its incident response plan a year ago, and every member of the response team has read it. Kodiak has had no significant incident since. Before a real incident occurs, which step would best show whether the team can carry out the plan?

- [o] Run a tabletop exercise that walks the team through a scenario
  > A tabletop exercise has the team talk through a realistic incident step by step. It shows whether people know their roles, whether contacts and tools work, and where the plan has gaps, without waiting for a real incident.
- Have senior management approve the plan again at its next meeting
  > Approval gives the plan management's authority, which it already has. It shows nothing about whether the team can carry the plan out.
- Wait to update the plan until after the next significant incident
  > The plan should be updated after every significant incident, but waiting for one makes the first real test of the plan the incident itself.
- Email the plan to every employee and record who opens it
  > Sending the plan out builds awareness, but opening or reading it is not the same as being able to perform it under pressure.

An incident response plan should be approved by senior management, tested, and updated after every significant incident. Testing is what shows that the plan works. A tabletop exercise walks the team through a scenario, such as ransomware on the accounting servers, to see who does what, whether escalation and notification steps work, and what the plan leaves out. Its lessons then feed an update to the plan, just as the lessons from a real incident would.

</MultipleChoice>

### Roles and Responsibilities {/* #roles-and-responsibilities */}

| Role | Responsibilities |
|---|---|
| **Incident commander** | Overall authority during the incident; decides on escalation and resources |
| **Response team lead** | Directs the hands-on technical response |
| **Security and IT analysts** | Investigate, contain, eradicate, and recover |
| **Legal counsel** | Advises on notification duties, evidence preservation, and liability |
| **Communications** | Handles messages to customers, the media, and employees |
| **Executive management** | Receives briefings and makes major decisions, such as shutting down a business system |
| **Human resources** | Joins when an insider is involved or discipline may follow |
| **Outside specialists** | Forensic firms, outside counsel, and notification services, often arranged in advance |

<MultipleChoice>

Kingfisher Industries discovers that an attacker copied files holding customers' personal data. Before anyone contacts customers or regulators, the incident commander wants advice on whether state laws and the GDPR require notice, by when, and how evidence should be preserved in case the incident leads to litigation. Under a typical incident response plan, which role gives this advice?

- [o] Legal counsel, who advises on notice duties and evidence
  > Legal counsel advises on notification duties, evidence preservation, and liability, often with outside counsel arranged in advance.
- Communications, which handles messages to customers and the media
  > The communications team drafts and sends the messages, but whether a law requires notice, and by when, is a legal question.
- Forensic specialists, who collect and analyze the technical evidence
  > Forensic firms gather and analyze evidence, and preserve it as counsel directs, but they do not advise on legal duties.
- Executive management, which makes major decisions for the business
  > Executives are briefed and make major business decisions, such as shutting down a system. They rely on counsel for legal advice.

An incident response plan assigns each role in advance. The incident commander holds overall authority, the response team lead directs the technical work, communications handles messages, executives make major business decisions, and outside specialists such as forensic firms do specialized work. Legal counsel advises on notification duties, evidence preservation, and liability, which is what Kingfisher needs before it notifies anyone. Bringing counsel in early matters, because deadlines such as the GDPR's 72 hours start to run when the entity becomes aware of the breach.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s response team is investigating a leak of its customer price lists. The team already includes the incident commander, security analysts, and legal counsel. Logs now show that a current salesperson copied the lists to a personal cloud storage account, and discipline may follow. Under a typical incident response plan, which role should join the team because of this finding?

- Communications, to handle messages to customers and the media
  > Communications may be needed later if customers must be told, but the finding that an employee is involved does not call for it.
- Executive management, to decide whether to shut down a system
  > Executives make major business decisions, such as shutting down a business system. Nothing here calls for that, and the employee matter belongs to another role.
- Outside forensic specialists, to collect and analyze evidence
  > Forensic specialists may help gather evidence, but the team's analysts are already doing that. What is new is an insider, which brings in another role.
- [o] Human resources, to handle the employee matter
  > Human resources joins when an insider is involved or discipline may follow. It handles the employment side and works with legal counsel on how the employee is interviewed and how evidence is used.

A plan assigns roles in advance so that the right people join at the right time. Human resources joins when an insider is involved or discipline may follow: it holds the employment records and the procedures for interviewing and disciplining an employee, and it works with legal counsel so that the investigation is handled fairly and its evidence holds up. The incident commander, analysts, and counsel stay on the team, and communications joins only if customers or others must be told.

</MultipleChoice>

### Communication and Escalation {/* #communication-and-escalation */}

The communication protocol sets who is told what, and when. A simple version:

```mermaid
graph TD
    A["Incident detected"] --> B["Response team lead notified;<br/>incident classified"]
    B --> C{"Severity?"}
    C -->|"Critical or high"| D["Incident commander activates team;<br/>executives, legal counsel,<br/>and cyber insurer notified"]
    C -->|"Medium or low"| E["Response team handles it<br/>with routine reporting"]
    D --> F["External notices as required:<br/>regulators, affected people,<br/>customers"]
```

<MultipleChoice>

Polar Inc.'s response team lead rates a new incident as high severity: an attacker controls a privileged account, and the team does not yet know whether any customer data was taken. Under a typical communication protocol, which outside party should Polar notify at this stage, before any external notices required by law are decided?

- Affected customers
  > Notices to affected people go out as the law requires, once the team knows whose data, if anyone's, was taken. That has not yet been established.
- [o] Polar's cyber insurer
  > Critical and high incidents are escalated at once to executives, legal counsel, and the cyber insurer, because policies require prompt notice and late notice can jeopardize coverage.
- The state attorney general
  > State breach laws often require notice to the attorney general, but only once a notifiable breach is established, a question for legal counsel.
- Major news outlets
  > Media notice is required only in particular cases, such as a HIPAA breach affecting more than 500 residents of a state. It comes with the external notices, not at escalation.

A communication protocol separates escalation from external notice. When an incident is rated critical or high, the incident commander activates the team, and executives, legal counsel, and the cyber insurer are told right away. The insurer is on that list because policies require prompt notice, and many require the insured to use the insurer's approved forensic firms and lawyers. Notices to regulators, affected people, and customers follow as required, after the team and counsel establish what was compromised and which laws apply.

</MultipleChoice>

### Notification Deadlines the Plan Must Track {/* #notification-deadlines-the-plan-must-track */}

Many incidents trigger legal duties to notify regulators or affected people within fixed periods, so the plan's timelines must reflect every regime that applies to the organization:

| Regime | Who Is Notified | Deadline |
|---|---|---|
| **GDPR** | The supervisory authority; affected individuals when the risk to them is high | Authority within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to individuals; individuals without undue delay |
| **HIPAA Breach Notification Rule** | Affected individuals, HHS, and, when more than 500 residents of a state are affected, the media | Individuals and the media without unreasonable delay and within 60 days of discovery; HHS at the same time if 500 or more people are affected, otherwise within 60 days after the end of the calendar year |
| **SEC rules for public companies** | Investors, through a Form 8-K filing | Within four business days after the company determines the incident is material |
| **SEC Regulation S-P** (broker-dealers, investment advisers, and other covered financial firms) | Affected individuals whose sensitive customer information was involved | As soon as practicable, and within 30 days of becoming aware of the breach |
| **FTC Safeguards Rule** (nonbank financial institutions under the Gramm-Leach-Bliley Act, including tax preparers) | The FTC, when unencrypted information about 500 or more consumers is involved | As soon as possible, and within 30 days of discovery |
| **State breach notification laws** | Affected residents, and often the state attorney general | Varies by state |
| **Cyber insurance policy** | The insurer | As the policy requires, often immediately |

Of these regimes, only the GDPR (whose breach notice rules sit in Articles 33 and 34) and HIPAA (45 CFR 164.400-164.414) fall within the sections of the ISC References. Know their deadlines; treat the rest of the table as background for how a real plan is built.

:::note[SEC Cybersecurity Disclosure Rules]

These SEC rules are not in the ISC References, so treat them as background, but they shape how public companies plan incident response. Since December 2023, a public company that experiences a cybersecurity incident must determine without unreasonable delay whether it is material. If it is, the company reports it under **Form 8-K Item 1.05** within four business days of that determination; the filing can be delayed only if the U.S. Attorney General finds that disclosure would pose a substantial risk to national security or public safety. Separately, **Regulation S-K Item 106** requires each annual report on Form 10-K to describe the company's processes for assessing and managing cybersecurity risk, the board's oversight of that risk, and management's role. Foreign private issuers make similar disclosures on Forms 6-K and 20-F. SEC staff have said that incidents not yet determined to be material, or found immaterial, may be disclosed voluntarily under Item 8.01 instead of Item 1.05.

:::

<MultipleChoice>

On March 3, a health plan that is a covered entity under HIPAA discovers a breach of unsecured protected health information affecting 300 individuals, all residents of one state. Under the HIPAA Breach Notification Rule, by when must the health plan notify the Secretary of Health and Human Services (HHS)?

- Within 72 hours after discovering the breach
  > This is the GDPR's deadline for notifying the supervisory authority. The HIPAA Breach Notification Rule has no 72-hour deadline.
- Within 30 days after discovering the breach
  > Thirty days is the deadline under the FTC Safeguards Rule and SEC Regulation S-P, which apply to certain financial institutions, not to a HIPAA covered entity.
- Within 60 days after discovering the breach
  > Sixty days from discovery is the outer limit for notifying the affected individuals, and for notifying HHS only when 500 or more people are affected. This breach involves 300.
- [o] Within 60 days after the calendar year ends
  > For a breach affecting fewer than 500 people, the covered entity logs the breach and reports it to HHS no later than 60 days after the end of the calendar year in which it was discovered.

HIPAA's deadlines depend on the size of the breach. The affected individuals must be notified without unreasonable delay and within 60 days of discovery, whatever the size, so the health plan must notify the 300 individuals by May 2 at the latest. When 500 or more people are affected, HHS is notified at the same time as the individuals, and when more than 500 residents of one state are affected, prominent media outlets there are notified too. Smaller breaches, like this one, are logged and reported to HHS within 60 days after the end of the calendar year.

</MultipleChoice>

<MultipleChoice>

On the evening of May 8, an attacker copies unencrypted records of 20,000 customers, including passport numbers, from Illini Entertainment, a controller subject to the GDPR. Illini's security team discovers the breach and becomes aware of it at 9 a.m. on May 11. The breach is likely to result in a high risk to the customers. Under the GDPR, by when must Illini notify the supervisory authority, and when must it notify the affected customers, respectively?

- [o] By 9 a.m. on May 14; without undue delay
  > The authority must be notified without undue delay and, where feasible, within 72 hours after the controller becomes aware of the breach, which happened at 9 a.m. on May 11. Because the risk to customers is high, they must be told without undue delay.
- By the evening of May 11; without undue delay
  > This counts 72 hours from when the breach occurred. The GDPR starts the clock when the controller becomes aware of the breach.
- By 9 a.m. on May 14; within 60 days of discovery
  > The authority deadline is right, but 60 days from discovery is HIPAA's outer limit for notifying individuals. The GDPR requires telling them without undue delay.
- Within 60 days of discovery; within 60 days of discovery
  > Sixty days is a HIPAA deadline. The GDPR gives the authority 72 hours and sets no fixed period for individuals beyond "without undue delay."

Under Article 33 of the GDPR, a controller notifies the supervisory authority without undue delay and, where feasible, within 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to individuals; a later notice must give the reasons for the delay. Under Article 34, when a breach is likely to result in a high risk to individuals, the controller also tells them without undue delay. Illini became aware at 9 a.m. on May 11, so its 72 hours run to 9 a.m. on May 14, whenever the attacker actually got in.

</MultipleChoice>

### Encrypted Data and the Duty to Notify {/* #encrypted-data-and-the-duty-to-notify */}

Notification duties generally attach to data that an outsider can read, so encryption can decide whether a loss must be reported at all:

- **HIPAA** requires notice only for a breach of *unsecured* protected health information. Information encrypted as HHS guidance specifies is secured, as long as the key was not compromised too, which is why the guidance says to keep keys apart from the data they protect. An impermissible use or disclosure of unsecured information is presumed to be a breach unless a documented risk assessment shows a low probability that the information was compromised.
- **The GDPR** does not require the controller to tell individuals about a breach of data that was unintelligible to anyone not authorized to see it, such as encrypted data (Article 34), and a breach that is unlikely to result in a risk to individuals need not be reported to the supervisory authority (Article 33). Every breach must still be documented.
- **Most state breach laws** exempt encrypted personal information unless the key was acquired as well.

So a lost laptop with full-disk encryption and its key kept elsewhere may need no notices, while the same laptop with its password taped to the lid is treated as unencrypted. The plan should have the team establish early whether the data was encrypted and whether the key was safe, because the answer can start, or stop, every clock in the table above.

<MultipleChoice>

Polar Clinic, a health care provider that is a covered entity under HIPAA, has three incidents in the same month:

| Incident | Patients affected |
|---|---:|
| A laptop is stolen from an employee's car. Its drive was encrypted as HHS guidance specifies, and the key was not stored on or with the laptop. | 4,000 |
| An employee emails an unencrypted spreadsheet of patient records to the wrong outside address. Polar's risk assessment cannot show a low probability that the information was compromised. | 300 |
| A backup drive is stolen from a storage room. The drive was encrypted, but the password that decrypts it was written on a label attached to the drive. | 1,500 |

How many patients must Polar notify under the HIPAA Breach Notification Rule?

- 300 patients
  > This treats the backup drive as secured because it was encrypted. With the password on the drive, the key was compromised, so the information there is unsecured.
- 1,500 patients
  > This leaves out the misdirected email. Sending records to the wrong outside address is an impermissible disclosure, presumed to be a breach because Polar cannot show a low probability of compromise.
- [o] 1,800 patients
  > The email (300 patients) and the backup drive (1,500) involved unsecured information. The laptop's encryption, with its key kept elsewhere, made its 4,000 records secured.
- 5,800 patients
  > This ignores the rule that notice is required only for unsecured information. The laptop's records were encrypted as HHS specifies, and the key was safe.

The HIPAA Breach Notification Rule applies to unsecured protected health information. Encryption that meets HHS guidance secures information only while the key stays safe, so the laptop needs no notices but the backup drive, with its password attached, does. The misdirected email is an impermissible disclosure of unencrypted information, and without a risk assessment showing a low probability of compromise it is a breach. Polar notifies 300 + 1,500 = 1,800 patients. Because the backup drive affects 500 or more people, Polar also notifies HHS at the same time; the email breach goes in the log Polar reports to HHS after the year ends.

</MultipleChoice>

<MultipleChoice>

Bear Co., a controller subject to the GDPR, loses a USB drive holding the names and addresses of 3,000 customers. The data on the drive was encrypted with AES-256, the key is held only in Bear's key management system, and Bear has a complete copy of the data. Bear's security team concludes that the loss is unlikely to result in a risk to the customers. What does the GDPR require Bear to do?

- Notify the supervisory authority within 72 hours and tell the customers without undue delay
  > This treats the loss as a high-risk breach. Individuals need not be told when the data was unintelligible to anyone not authorized, and the authority need not be told of a breach unlikely to result in a risk.
- Notify the supervisory authority within 72 hours, but not the customers
  > The 72-hour notice applies unless the breach is unlikely to result in a risk to individuals. Bear's assessment found exactly that, so no notice to the authority is due.
- [o] Record the breach in its own records, without notifying anyone
  > Every personal data breach must be documented, with its facts, effects, and the action taken, so that the supervisory authority can check compliance later. No notice is due for a breach unlikely to result in a risk.
- Take no action, because encrypted data falls outside the GDPR
  > Encrypted personal data is still personal data, and losing it is still a breach. Encryption can remove the duties to notify, but not the duty to document the breach.

The GDPR sets three duties after a personal data breach. The controller notifies the supervisory authority within 72 hours unless the breach is unlikely to result in a risk to individuals (Article 33). It tells individuals without undue delay when the risk to them is high, unless, among other exceptions, the data was unintelligible to anyone not authorized to see it, as encrypted data is (Article 34). And it documents every breach, whatever the risk. Strong encryption with the key kept elsewhere, plus a complete copy of the data, supports Bear's conclusion, so Bear owes no notices but must still record the loss and its reasoning.

</MultipleChoice>

---

## Phases of Incident Response {/* #phases-of-incident-response */}

The most widely taught model of the response itself comes from NIST's *Computer Security Incident Handling Guide* (SP 800-61, Revision 2), which describes four phases. In practice the phases loop: new findings during containment often send the team back to analysis.

| Phase | Objective | Key Activities |
|---|---|---|
| **1. Preparation** | Be ready before an incident occurs | Write the plan, assign roles, acquire tools, train the team, run tabletop exercises, arrange outside specialists and insurance |
| **2. Detection and analysis** | Recognize and confirm an incident | Monitor alerts, analyze logs, correlate events, determine scope and severity, document initial findings |
| **3. Containment, eradication, and recovery** | Limit the damage, remove the threat, and restore operations | Isolate affected systems, preserve evidence, remove malware, close the vulnerability, restore from clean backups, verify systems before returning them to service |
| **4. Post-incident activity** | Learn and improve | Hold a lessons-learned review, write the incident report, fix control gaps, update the plan and detection rules |

In April 2025 NIST replaced Revision 2 with Revision 3, *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*. Revision 3 treats incident response as part of everyday cybersecurity risk management rather than a separate cycle, and organizes it around the six functions of the NIST Cybersecurity Framework (CSF) 2.0. Govern, Identify, and Protect are the preparation layer, broader risk management activities that also support incident response. Detect, Respond, and Recover are the incident response itself. Lessons learned from every function feed the Improvement category of Identify, at any time rather than only after an incident closes. NIST maps the old phases to the functions this way:

| Revision 2 Phase | CSF 2.0 Functions in Revision 3 |
|---|---|
| Preparation | Govern, Identify, Protect |
| Detection and analysis | Detect |
| Containment, eradication, and recovery | Respond, Recover |
| Post-incident activity | Identify (its Improvement category) |

The four-phase model remains the standard way textbooks describe the work, so expect either vocabulary in a question.

**Example:** **Illini Entertainment** notices unusual queries against its customer data table (detection and analysis). The team isolates the database server from the network (containment), finds that an attacker exploited an unpatched SQL injection flaw and patches it (eradication), and restores verified clean data from backups (recovery). The lessons-learned review leads to automated patching for all database servers (post-incident activity).

<MultipleChoice>

Two weeks after Illini Security closes a phishing incident, its response team meets to discuss what went wrong, writes the incident report, and adds a SIEM correlation rule that would have flagged the attacker's logins sooner. In the four-phase model of NIST SP 800-61 Revision 2, to which phase do these activities belong?

- Preparation
  > Preparation readies the organization before an incident: the plan, tools, training, and exercises. These activities come out of a specific incident that has just closed.
- Detection and analysis
  > The new SIEM rule will improve detection, but writing it is not detecting or analyzing a live incident. It is a lesson drawn from one that is over.
- Containment, eradication, and recovery
  > That phase limits the damage, removes the threat, and restores operations. Those steps ended when the incident closed.
- [o] Post-incident activity
  > A lessons-learned review, the incident report, and updates to the plan and detection rules make up the post-incident phase.

NIST's four phases are preparation; detection and analysis; containment, eradication, and recovery; and post-incident activity. After an incident closes, the team holds a lessons-learned review, writes the incident report, fixes control gaps, and updates the plan and detection rules, which is what Illini did. The phases loop: these improvements make the team better prepared for the next incident and better able to detect it, but the activities themselves are post-incident work.

</MultipleChoice>

<MultipleChoice>

Bear Co. is rewriting its incident response plan to follow NIST SP 800-61 Revision 3, which organizes incident response around the six functions of the NIST Cybersecurity Framework (CSF) 2.0. Bear wants lessons learned from incidents, exercises, and day-to-day operations to be captured and acted on continually, not only after an incident closes. Under Revision 3, in which CSF 2.0 function does this improvement activity sit?

- Govern, which sets cybersecurity strategy and policy
  > Govern belongs to the preparation layer and sets strategy and expectations, but Revision 3 does not place lessons learned there.
- [o] Identify, through its Improvement category
  > Revision 3 maps the old post-incident phase to the Improvement category of Identify, which takes in lessons learned from every function at any time.
- Respond, which manages a detected incident
  > Respond covers handling an incident once it is detected. Revision 3 moves the learning out of the response cycle and into ongoing risk management.
- Recover, which restores affected assets and operations
  > Recover restores operations after an incident. Improvements identified along the way are captured under Identify, not Recover.

Revision 3 replaced Revision 2's four-phase cycle with the six CSF 2.0 functions. Govern, Identify, and Protect form the preparation layer; Detect, Respond, and Recover are the incident response itself. Lessons learned, which Revision 2 treated as a final phase, now feed the Improvement category of Identify from any function at any time, so improvement becomes part of everyday risk management rather than a step at the end of each incident.

</MultipleChoice>

---

## Testing Whether the Entity Followed Its Plan {/* #testing-whether-the-entity-followed-its-plan */}

The blueprint asks you to perform procedures to test whether an entity responded to cybersecurity incidents in accordance with its incident response plan. The approach is to select actual incidents from the period and compare the response with what the plan required.

| Procedure | Purpose | Evidence |
|---|---|---|
| **Inspect the incident log and tickets** | Confirm incidents were recorded and classified as the plan requires | Tickets, SIEM alerts, severity ratings, timestamps |
| **Trace selected incidents through the plan's steps** | Confirm the response followed the documented steps | Containment, eradication, and recovery records compared with the plan |
| **Compare timing with the plan** | Confirm response times met the plan's targets | Timestamps for detection, escalation, containment, and resolution |
| **Inspect notifications** | Confirm required notices went to regulators, affected people, and the insurer on time | Notification letters, regulatory filings, insurer correspondence |
| **Inspect documentation and evidence handling** | Confirm required records were kept and evidence preserved | Incident reports, chain-of-custody logs, communication records |
| **Inspect post-incident reviews** | Confirm lessons learned were identified and the plan updated | Lessons-learned reports, plan revision history, updated detection rules |
| **Interview response team members** | Confirm people know their roles and followed the escalation path | Interview notes compared with the plan |

Common findings, and why they matter:

| Finding | Implication |
|---|---|
| Incidents not classified using the severity criteria | Response priorities are inconsistent |
| Response times beyond the plan's targets | More damage, and missed commitments to customers |
| Required notifications late or missing | Fines, legal exposure, and possible loss of insurance coverage |
| No post-incident review | The same weakness can be exploited again |
| Team members unaware of their roles | The plan exists on paper only |

**Example:** **Bear Co.**'s plan requires containment within 2 hours after a critical incident is declared. The CPA selects all three critical incidents from the year and traces each one. In one, containment took 8 hours because the on-call analyst could not be reached and the plan named no backup. The CPA reports two things: an **operating deviation** (the 2-hour target was missed for that incident) and a **design deficiency** (the escalation procedure has no backup contact, so the same failure can recur).

<MultipleChoice>

Bear Co.'s incident response plan requires the incident commander to notify Bear's cyber insurer within 24 hours after a critical incident is declared. A CPA is testing whether Bear followed its plan for the four critical incidents of Year 2. Which procedure provides the most persuasive evidence that the insurer was notified on time?

- Inquire of the incident commander about when the insurer was told
  > Inquiry is a useful start, but on its own it is the least persuasive evidence. The CPA needs records that show when notice was actually given.
- Inspect the plan to confirm it assigns insurer notice to a named role
  > This shows the plan gives the task a clear owner, a design question. It says nothing about whether notice was actually given within 24 hours for these four incidents.
- [o] Compare each declaration time with the dated notice to the insurer
  > Matching the time each incident was declared with the dated notice to the insurer tests the actual response against the plan's 24-hour timeline, incident by incident.
- Read the policy to confirm that its notice deadline matches the plan's
  > This checks that the plan's timeline reflects the policy, another design question. It does not show that Bear met the timeline for any incident.

Testing whether an entity followed its plan means selecting actual incidents and comparing what happened with what the plan required. For a timeline, the evidence is timestamps: when each incident was detected and declared, and when each required step was taken. Inspecting the plan and the policy addresses design, and inquiry alone is weak. Comparing the declaration times in the incident tickets with the dated correspondence to the insurer, for all four incidents, shows whether each notice met the 24-hour requirement. A late notice would be an operating deviation, and a serious one, since late notice can jeopardize coverage.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s incident response plan requires every SIEM alert that meets its incident criteria to be recorded as a ticket in the incident log and classified by severity. A CPA testing whether Polar followed its plan in Year 2 wants evidence that no qualifying alert went unrecorded. Which procedure best provides that evidence?

- Select tickets from the incident log and trace each to its SIEM alert
  > Starting from the log shows that recorded incidents came from real alerts. An alert that never became a ticket cannot be selected this way.
- Recompute the severity rating of each ticket in the incident log
  > Recomputing ratings tests whether recorded incidents were classified correctly. It cannot find incidents that were never recorded.
- Ask the response team lead whether any qualifying alerts went unlogged
  > Inquiry alone is weak evidence. The CPA needs records showing that each qualifying alert reached the log.
- [o] Select qualifying alerts from the SIEM and trace each to a ticket
  > Starting from the alerts, the population that should have been recorded, and looking for each one in the log is how to find any that were missed.

The direction of a test decides what it can find. To show that every qualifying event was recorded, the CPA starts from the source population, here the SIEM alerts that met the plan's incident criteria, and traces each to the log. Tracing from the log back to the alerts tests the opposite assertion, that each recorded incident is real. For any alert with no ticket, the CPA asks why, and whether the incident still received the response the plan requires.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Events and incidents | An event is any observable occurrence; an incident actually or imminently compromises confidentiality, integrity, or availability |
| Cyber insurance | Transfers part of an incident's financial impact; first-party and third-party coverage; required controls and exclusions matter |
| Incident response plan | Roles, responsibilities, methods, steps, communication, timelines, documentation, and post-incident review |
| Notification deadlines | GDPR 72 hours; HIPAA within 60 days; SEC Form 8-K four business days after a materiality determination; state laws vary; encrypted data whose key stayed safe is often exempt |
| Response phases | Preparation; detection and analysis; containment, eradication, and recovery; post-incident activity; SP 800-61 Rev. 3 maps them to the CSF 2.0 functions |
| Testing compliance | Trace actual incidents through the plan; check timing, notifications, documentation, and lessons learned |

---

## Practice Questions {/* #practice-questions */}

1. **Kingfisher Industries**' SIEM records 50,000 events a day. An analyst sees 3,000 failed logins to the payroll system within ten minutes, followed by a successful login from an IP address not associated with any employee. Is this an event or an incident, and why?

2. **Bear Co.**'s insurer denies its ransomware claim because Bear Co. had not implemented multi-factor authentication, which the policy required. Bear Co.'s IT director argues that the claim should be paid because every premium was paid on time. Is the denial likely valid? Give **two** lessons for organizations.

3. **Illini Security** had a data breach six months ago. In a SOC 2® engagement, the CPA must evaluate whether the company responded in accordance with its incident response plan. Describe **three** procedures and the evidence each produces.

:::tip[Answers]

1. An **incident**. Thousands of failed attempts followed by a success from an unknown address point to a brute-force or credential-stuffing attack that has likely succeeded, which threatens the confidentiality and integrity of payroll data. Payroll data is sensitive personal and financial information, and a successful login could expose every record in the system. The analyst should escalate immediately under the severity criteria; this is likely high or critical.

2. The denial is **likely valid**. Required security controls are conditions of coverage, and paying premiums does not waive them. **Lesson 1:** Read the policy's control requirements and make sure every one is in place, and stays in place, for the whole policy period. **Lesson 2:** Build the policy into the incident response plan, including the required controls and the insurer's notification requirements, so the organization does not lose coverage through oversight.

3. Any three of these: **(1) Trace the incident through the plan's steps.** Obtain the incident timeline and compare the actual detection, containment, eradication, and recovery steps with the plan; evidence includes tickets, SIEM logs, and containment and recovery records. **(2) Compare timing and notifications with the plan and the law.** Compare timestamps for detection, escalation, containment, and notification with the plan's targets and legal deadlines; evidence includes timestamps, notification letters, and regulatory filings. **(3) Inspect the post-incident review.** Confirm the root cause was identified and the plan updated; evidence includes the lessons-learned report, the plan's revision history, and updated detection rules. **(4) Interview the response team.** Confirm people followed the escalation path and knew their roles; evidence is interview notes compared with the plan.

:::
