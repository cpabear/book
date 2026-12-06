---
uid: aud-information-technology-controls
---

# Information Technology Controls

Almost every transaction an auditor tests today was initiated, recorded, or processed by a computer system. That is good news for consistency (a system performs the same calculation the same way every time) and a source of risk (a single unauthorized change can corrupt thousands of transactions without anyone noticing). The auditor therefore has to understand the entity's **IT environment** and the **controls** over it, both to assess risk and to decide whether the system's output can be trusted. This chapter explains the IT environment, the difference between general IT controls and application controls, the main categories of each, automated and manual controls, spreadsheets and other end-user tools, artificial intelligence, cybersecurity, and how all of this shapes the audit approach.

For nonissuers, AU-C 315 (as revised by **SAS 145**) sets the requirements; for issuers, AS 2110 and AS 2201. SAS 145 expanded the guidance on IT and requires the auditor to identify the risks arising from the entity's use of IT and the general IT controls that address them.

---

## The IT Environment {/* #the-it-environment */}

The **IT environment** consists of the entity's IT applications and the supporting IT infrastructure, together with the IT processes and personnel involved in managing them. In practice that includes:

- **IT applications**: the programs that process transactions and data, such as an ERP system, a payroll package, or a custom billing system;
- **IT infrastructure**: the network, operating systems, databases, and hardware, whether on-site or provided through **cloud computing or hosting arrangements**; and
- **IT processes**: the processes for managing access, managing program and other changes, and managing IT operations.

The auditor obtains an understanding of how the entity uses IT to capture, store, and process information, and identifies the **IT applications** that are relevant to the audit: for example, applications whose automated controls the auditor plans to rely on, or that produce reports or data the auditor will use as evidence. For those applications, the auditor identifies the **risks arising from the use of IT**, such as unauthorized access to data or unauthorized changes to programs, and the general IT controls that address them. The auditor then evaluates the **design** of each of those general IT controls and determines whether it has been **implemented**, as it does for other identified controls. This is not yet a test of operating effectiveness; that comes only if the auditor plans to rely on the controls.

The kind of software matters. A **packaged** application bought from a vendor, whose source code the entity cannot change, carries little risk of unauthorized program changes, so the auditor's work focuses on access and on how the entity configures it. A **custom** or heavily modified application, or an ERP system that the entity's own programmers can change, calls for more attention to program change controls.

When an application or its infrastructure is run by an outside provider, such as a cloud-based accounting system, the provider is a service organization. The auditor's understanding then often relies on a SOC 1 report, covered in [SOC Reports](/aud/internal-control/soc-reports).

<MultipleChoice>

Kodiak Corp. runs its general ledger and payables on a packaged accounting application licensed from a software vendor. Kodiak cannot change the application's source code, but its controller can change settings such as approval limits and the tolerance for matching invoices to purchase orders. Which general IT controls will the auditor most likely focus on for this application?

- Controls over changes to the application's program source code
  > With a packaged application whose code the entity cannot change, the risk of unauthorized program changes is low, so controls over the code are not the focus.
- Controls over the vendor's development of new versions
  > The vendor's software development is outside Kodiak's IT environment. Kodiak's risks lie in who can use the application and how it is set up.
- Backup and recovery controls for the server hardware
  > Backup and recovery matter for availability, but they do not address the main risks in a packaged application: who has access and who can change its settings.
- [o] Access controls and controls over configuration changes
  > For packaged software, the auditor's work focuses on access and on how the entity configures the application. Changing a setting such as a matching tolerance changes how every transaction is processed.

The kind of software affects which risks arising from IT matter. A packaged application whose source code the entity cannot modify carries little risk of unauthorized program changes, so the auditor focuses on logical access (who can use and administer it) and on configuration (who can change settings such as matching tolerances and approval limits, and how those changes are controlled). A custom or modifiable application calls for more attention to program change controls.

</MultipleChoice>

---

## General IT Controls and Application Controls {/* #general-it-controls-and-application-controls */}

IT controls fall into two broad categories. General IT controls are also called **IT general controls (ITGCs)**, the term the blueprint uses; the two names mean the same thing.

| Category | What it does | Scope |
|---|---|---|
| **General IT controls (GITCs)** | Support the continued proper operation of the IT environment, including the effective functioning of application controls and the integrity of data | Apply across many applications and the infrastructure beneath them |
| **Application controls** | Controls within a specific application (often automated) that address the completeness, accuracy, validity, and authorization of transactions | Apply to a particular business process or class of transactions |

GITCs are the foundation for application controls. An automated control can be trusted only if nobody could have changed the program that runs it or bypassed it through unauthorized access.

**Example:** Polar Inc.'s ERP system performs an automated three-way match of purchase orders, receiving reports, and vendor invoices before releasing payments. If Polar Inc. has no effective control over program changes, a programmer could alter the matching logic without anyone knowing, so the auditor could not rely on the three-way match even though it appears well designed.

<MultipleChoice>

Kodiak Corp.'s auditor plans to rely on several automated controls in Kodiak's ERP system. Which of the following is a general IT control that the auditor would test to support that reliance?

- [o] Managers review each user's ERP access every quarter
  > Periodic access reviews are part of managing access, one of the three IT processes that general IT controls address. They support every application on the system rather than one class of transactions.
- The ERP rejects any vendor invoice that lacks a valid vendor number
  > A validity check on vendor invoices works inside one application on one class of transactions, so it is an application control.
- The ERP matches each invoice to its purchase order and receiving report
  > The three-way match operates on purchases in a specific application. It is an application control, one of the controls the general IT controls must support.
- The billing system calculates the sales tax on each customer invoice
  > An automated calculation on each invoice is a processing control within one application, not a general IT control.

General IT controls support the continued proper operation of the IT environment, including the effective functioning of application controls and the integrity of data, and they apply across many applications and the infrastructure beneath them. They are organized around managing access, managing program and other changes, and managing IT operations. Application controls work within a specific application on a particular class of transactions, such as edit checks, matches, and automated calculations, and they can be trusted only if the general IT controls behind them are effective.

</MultipleChoice>

---

## General IT Controls {/* #general-it-controls */}

GITCs are organized around the three IT processes.

### Managing Access {/* #managing-access */}

Access controls restrict who can use systems and data and what they can do. **Logical access** controls protect software and data through user authentication (passwords, multi-factor authentication), role-based permissions, and restrictions on direct access to databases. **Physical access** controls protect the hardware through locked server rooms, badge readers, and cameras.

Effective access management rests on a few principles: **least privilege** (users receive only the access their job requires), **segregation of incompatible access** (the same user cannot, for example, both create vendors and approve payments), careful control of **privileged** or administrator access, prompt **removal of access** when employees leave or change jobs, and **periodic reviews** in which managers confirm that each user's access is still appropriate.

<MultipleChoice>

Polar Inc.'s IT department disables a user's ERP account only when the user's manager submits a request. The auditor finds 14 active accounts belonging to people who left Polar during the year, including two former accounts payable clerks. Which control would best address this risk?

- Requiring all users to change their ERP passwords every 90 days
  > A former employee who still has an active account can change the password too. Password rotation does not remove access that should not exist.
- [o] Using HR's termination records to trigger prompt removal of ERP access
  > Prompt removal of access when employees leave is a basic access principle. Driving removal from HR's records means it no longer depends on a manager remembering to ask.
- Restricting entry to the server room to IT staff with badge access
  > Badge access is a physical control over the hardware. Former employees can reach the ERP from any device with their credentials, so logical access is the issue.
- Requiring multi-factor authentication for system administrator accounts
  > Stronger authentication for administrators does nothing about ordinary user accounts that should have been disabled.

Access management rests on least privilege, segregation of incompatible access, control over privileged access, prompt removal of access when people leave or change jobs, and periodic access reviews. Polar's weakness is removal, which depends on managers remembering to ask. Driving removal from HR's termination records, backed by periodic reviews of user lists, closes the gap. Meanwhile, the auditor considers whether any former employee's account was used after the employee left.

</MultipleChoice>

### Managing Program and Other Changes {/* #managing-program-and-other-changes */}

Change management controls make sure that changes to applications, databases, and infrastructure are authorized, tested, approved, and documented before they reach the live (production) environment. Key elements are formal change requests, testing in a separate environment, approval by both IT and the business owner, separation of the development, testing, and production environments, and a rule that the person who wrote a change is not the person who moves it into production. The same discipline applies to developing or acquiring a new system and to converting data from an old system to a new one.

**Example:** Grizzly Industries requires every change to its revenue module to go through a written change request, testing in a separate environment, sign-off by the IT manager and the controller, and migration to production by a different IT staff member, with each step recorded in a change log.

<MultipleChoice>

Ursa Security's change process for its billing system requires a written change request, testing in a separate environment, and approval by the IT manager and the controller. After approval, the programmer who wrote each change moves it into the live system herself; apart from that step, programmers have no access to the live system. Which feature of this process should concern the auditor most?

- Changes are tested in an environment separate from the live system
  > Testing in a separate environment is one of the key elements of change management, not a weakness.
- [o] The programmer who wrote a change also moves it into production
  > The person who writes a change should not be the one who moves it into production. Otherwise the programmer could move code other than what was tested and approved, and no one would know.
- The controller, a business user, approves changes along with IT
  > Approval by both IT and the business owner is a key element of change management. The controller knows whether a change to billing does what the business needs.
- Programmers have no other access to the live billing system
  > Restricting programmers' access to production supports the separation of development and production. The gap is the migration step they still perform.

Change management controls make sure that changes to applications, databases, and infrastructure are authorized, tested, approved, and documented before they reach production. Key elements are formal change requests, testing in a separate environment, approval by IT and the business owner, separation of the development, testing, and production environments, and a rule that the person who wrote a change is not the person who moves it into production. Ursa's process has every element but the last, so the code that runs in production may not be the code that was tested and approved.

</MultipleChoice>

### Managing IT Operations {/* #managing-it-operations */}

IT operations controls keep systems running as intended day to day: **job scheduling** so that batch processes run on time and in the right order, **monitoring** that alerts staff to failures, **backup and recovery** procedures that are periodically tested, and **incident management** for identifying and resolving problems.

**Example:** Bear Co. runs a nightly job that posts all subledger activity to the general ledger. Operations controls make sure the job runs every night, send an automated alert to IT if it fails, and require IT to confirm that a failed job was rerun completely before the next business day.

<MultipleChoice>

Panda Industries runs a nightly batch job that posts the day's subledger activity to the general ledger. Last year the job failed on three nights, and no one noticed until the month-end close, when the ledger did not agree with the subledgers. Which control would best address this risk?

- Restricting the job scheduler to authorized IT operations staff
  > Restricting who can change the schedule is an access control. It does nothing to detect a job that fails while running as scheduled.
- Requiring approval and testing of changes to the posting program
  > Change management keeps the program from being altered without authorization. The failures here occurred in an unchanged program.
- [o] Alerting IT to failed jobs and confirming each complete rerun
  > IT operations controls include monitoring that alerts staff to failures and procedures to make sure a failed job is rerun completely, so the ledger is current before the next business day.
- Backing up the general ledger database to a second site each night
  > Backups let Panda recover lost data. They do not reveal that a posting job never ran.

IT operations controls keep systems running as intended day to day: job scheduling, so batch processes run on time and in order; monitoring that alerts staff to failures; backup and recovery procedures that are periodically tested; and incident management for identifying and resolving problems. An alert on each failed job, with confirmation that it was rerun completely, would have caught Panda's failures the next day instead of at month-end, protecting the completeness of the ledger.

</MultipleChoice>

---

## Application Controls {/* #application-controls */}

Application controls operate at the transaction level and are usually grouped by the stage of processing they address.

**Input controls** make sure data entered into the system is complete, accurate, and authorized.

| Control | What it does |
|---|---|
| **Validity check** | Accepts only values on an approved list, such as existing customer numbers or account codes |
| **Limit or range check** | Rejects amounts outside reasonable bounds |
| **Check digit** | Detects transposition errors in identification numbers |
| **Completeness check** | Requires all mandatory fields before a transaction is accepted |
| **Batch totals** | Compare record counts, dollar totals, or hash totals of a batch before and after entry |

The checks complement each other. A validity check accepts any value on the approved list, so it cannot catch a customer number keyed with two digits swapped if the result happens to be another customer's number. A check digit can: it is computed from the other digits and stored as part of each number, and a swap leaves digits that no longer fit the formula.

**Processing controls** make sure transactions are processed completely and accurately once entered, for example through run-to-run totals, sequence checks that flag missing or duplicate document numbers, and automated calculations of amounts such as sales tax or discounts.

**Output controls** make sure results are complete and accurate and reach only authorized people, for example by reconciling output totals to input totals, restricting the distribution of sensitive reports, and having management review exception reports.

**Example:** Honey Entertainment's billing system accepts an invoice only if it has a valid customer number (validity check), an amount between \$1 and \$1,000,000 (range check), and a due date (completeness check). Rejected invoices go to an exception report that the billing supervisor reviews and clears daily.

<MultipleChoice>

A clerk at Bear Co. keyed an \$8,400 order for customer account 40271 as account 40217. Account 40217 belongs to another active customer, so the order was billed to the wrong customer's account. Which input control would most likely have prevented this error?

- [o] Check digit
  > A check digit is computed from the other digits and stored as part of each account number. Swapping two digits produces a number that no longer fits the formula, so the system would have rejected the entry even though 40217 is a real customer.
- Completeness check
  > A completeness check rejects a transaction with a required field left blank. The account number field was filled in, just with the wrong number.
- Limit check
  > A limit or range check rejects amounts outside set bounds. The error was in the account number, and an \$8,400 order is an ordinary amount.
- Validity check
  > A validity check accepts any number on the approved customer list. Account 40217 is on that list, so the transposed number passes.

Transposition errors in identification numbers are what a check digit is designed to catch. A validity check is still useful, because it stops numbers that belong to no customer, but it cannot tell one valid number from another. That is why systems with large customer or vendor files often use both.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s payroll clerk enters each week's time cards in a batch. Before entry, a supervisor computes three control totals for the batch, and the system computes the same totals after entry:

| Control total | Before entry | After entry |
|---|---:|---:|
| Number of time cards | 40 | 40 |
| Total hours | 1,620 | 1,620 |
| Sum of employee numbers | 186,402 | 186,429 |

What does the difference most likely indicate?

- A time card was left out of the batch
  > A missing time card would reduce the number of time cards and, almost certainly, the total hours. Both agree.
- A time card was entered twice
  > A duplicate would raise the number of time cards and the total hours. Both agree.
- [o] An employee number was keyed wrong
  > Only the sum of employee numbers, a hash total, differs. The count and the hours agree, so the error is in an employee number, such as 1047 keyed as 1074, a transposition that adds 27.
- The hours on a time card were keyed wrong
  > A keying error in hours would change the total hours, which agree.

Batch totals compare record counts, dollar or quantity totals, and hash totals of a batch before and after entry. A hash total is the sum of a field that has no meaning of its own, such as employee numbers; it exists only to show that the identifying data was entered exactly. Here the count and the hours agree and the hash total is off by 27, so an employee number was keyed wrong. A difference divisible by 9, like 27, often points to transposed digits. Left uncorrected, the error would pay one employee's hours to another employee.

</MultipleChoice>

---

## Automated and Manual Controls {/* #automated-and-manual-controls */}

| Characteristic | Automated controls | Manual controls |
|---|---|---|
| **Consistency** | Perform the same way every time | Subject to error, fatigue, and inconsistency |
| **Volume** | Handle large volumes efficiently | Become less reliable as volume grows |
| **Judgment** | Cannot handle situations they were not programmed for | Can deal with unusual or complex items |
| **Evidence** | Leave an electronic trail | Often leave a signature or sign-off |
| **Dependence on GITCs** | Directly depend on effective GITCs | Often depend on system-generated reports |

Because an automated control performs consistently, an auditor who tests it once can rely on it for the whole period, but only if GITCs show that the program was not changed and the control was not bypassed. If GITCs are weak, the auditor cannot simply rely on the automated control and must either test it more extensively or obtain the evidence some other way.

Manual controls depend on IT more often than they seem to. A manager who reviews an aging report for unusual balances is performing a manual control, but the review is only as good as the report. When a control or a substantive procedure uses **information produced by the entity**, the auditor obtains evidence that the information is complete and accurate, for example by testing the report's logic and the GITCs over the application that produces it. [Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md) shows how the auditor finds automated and manual controls in the flow of a process, records them in a risk and control matrix, and concludes on their design and implementation.

<MultipleChoice>

Kodiak Corp. is deciding whether to use an automated or a manual control for several risks. For which of the following would a manual control be better suited than an automated one?

- [o] Evaluating whether a nonroutine contract changes the accounting
  > Automated controls cannot handle situations they were not programmed for. Judging an unusual or complex item calls for a person with the right knowledge.
- Applying the approved price to each of 200,000 sales orders a month
  > Large volumes of routine transactions are where automated controls excel: they perform the same way every time, while manual controls become less reliable as volume grows.
- Rejecting any invoice whose number duplicates one already entered
  > A duplicate check is a simple, programmable rule that an automated control applies consistently to every invoice.
- Recalculating the sales tax on each invoice the billing system creates
  > An automated calculation applies the same formula to every invoice without fatigue or error, which suits a control over routine calculations.

Automated controls perform the same way every time, handle large volumes efficiently, and leave an electronic trail, but they cannot handle situations they were not programmed for, and they depend directly on effective general IT controls. Manual controls are subject to error, fatigue, and inconsistency and become less reliable as volume grows, but a person can deal with unusual or complex items. Routine, high-volume checks suit automation; judgments about nonroutine transactions suit people.

</MultipleChoice>

---

## Spreadsheets and Other End-User Computing {/* #spreadsheets-and-other-end-user-computing */}

**End-user computing** refers to spreadsheets, small databases, scripts, and similar tools that business users build and maintain outside the formal IT environment. They are common in exactly the places auditors care about, such as calculating reserves, allocations, and fair values. Because they usually sit outside IT's change management and access controls, they carry familiar risks: formulas changed without review, files on shared drives that anyone can edit, several versions in circulation, logic that was never tested, and no record of who changed what.

**Example:** Honey Entertainment calculates its allowance for credit losses in a spreadsheet that one accountant maintains, using data exported from the ERP system. No one else reviews the formulas, and the file is not protected. The auditor treats the calculation as higher risk, tests the completeness of the exported data, and recalculates the allowance independently rather than relying on the spreadsheet.

<MultipleChoice>

Bear Co. calculates its warranty reserve in a spreadsheet that a staff accountant maintains on a shared drive, using claims data exported from the ERP. Which of the following controls would best address the risks that the spreadsheet creates?

- Saving a copy of the spreadsheet at each month-end in a separate folder
  > Keeping copies preserves past versions, but it neither prevents nor detects unauthorized or mistaken formula changes.
- Having the staff accountant recheck the formulas each quarter
  > A preparer reviewing his or her own work is not an independent check, and errors in logic the preparer built are the hardest for that person to see.
- Giving every accountant edit access so errors can be fixed quickly
  > Broad edit access increases the risk of unauthorized or untracked changes, one of the main risks of end-user computing.
- [o] Locking formulas and having a second person review any change to them
  > Protecting the formulas and requiring an independent review of changes brings the spreadsheet under the kind of access and change controls that IT applies to its systems.

Spreadsheets and other end-user tools usually sit outside IT's access and change management controls, so formulas can be changed without review, anyone with access can edit them, and no one tracks who changed what. Effective controls apply the same discipline: restricted access, protected formulas, independent review of changes, and checks that the data imported from the ERP is complete. Without such controls, the auditor recalculates the reserve or tests the spreadsheet's logic and inputs itself.

</MultipleChoice>

---

## Artificial Intelligence and Other Emerging Technologies {/* #artificial-intelligence-and-other-emerging-technologies */}

The blueprint lists an entity's **adoption and use of technologies, including artificial intelligence**, among the factors that affect the risk of material misstatement. An entity might use AI to code vendor invoices to accounts, match customer payments to open invoices, flag unusual transactions, or help develop estimates. For the auditor, an AI tool is another IT application, and the same questions apply: What does it do in the financial reporting process? What could go wrong? Which controls address it?

The risks have some distinctive features. Outputs depend on the **quality and completeness of the data** the tool uses. A model can be **changed or retrained** without the formal change management that applies to ordinary programs. Some outputs are **hard to explain**, and some are simply **wrong** while looking authoritative. And a model can carry **bias** from the data it learned from. The controls follow the general IT control pattern (restricted access to models and data, change management over models, and monitoring of performance), plus management review of the tool's outputs before they are recorded. When the auditor uses information generated by such a tool as evidence, the auditor evaluates its reliability, as discussed in [Reliability of Data and Information](/aud/audit-evidence-and-procedures/reliability-of-data-and-information).

<MultipleChoice>

Panda Industries uses an AI tool to code vendor invoices to general ledger accounts. Each month its data science team retrains the model on recent invoices and puts the new version into use the same day, outside the IT change management process. Which control would best address the risk that a retrained model starts miscoding invoices?

- Encrypting the invoice data that the model reads and stores
  > Encryption protects the confidentiality of data. It does nothing to show that a new version of the model codes invoices correctly.
- Backing up the model and its training data to a second site nightly
  > Backups let Panda recover a lost model, an IT operations control. They do not stop an inaccurate model from being put into use.
- [o] Testing and approving each new model version before it is used
  > A retrained model is a change to the program. Testing and approving it before it goes into use applies change management to the model, the control the retraining now skips.
- Giving the data scientists direct access to the production system
  > Direct access to production for the people who build the changes is the opposite of a control: it removes the separation between development and production.

An AI tool is another IT application, and one of its distinctive risks is a model that can be changed or retrained without the formal change management that applies to other programs. The general IT control pattern still applies: restricted access to models and data, change management over models (testing and approval before use), and monitoring of performance, together with management review of the tool's outputs. A model that miscodes invoices would misstate the classification of expenses and assets.

</MultipleChoice>

---

## Cybersecurity {/* #cybersecurity */}

Cyber incidents such as data breaches, ransomware, and unauthorized access can affect the financial statements directly. Financial data can be lost or corrupted, unauthorized transactions can be processed, operations can be disrupted (affecting the completeness of recorded transactions), and the entity may face losses, contingent liabilities, and disclosure obligations. The auditor considers whether the entity has assessed its cybersecurity risks, how its access and network controls protect financial systems, whether any significant incidents occurred during the period, and how they were reflected in the financial statements.

**Example:** Panda Records suffers a ransomware attack in November that locks its billing system for two weeks. The auditor asks how transactions were recorded during the outage and how the data was restored, tests the completeness of billings for that period, and evaluates whether the company has properly accounted for and disclosed the costs, any customer claims, and any insurance recoveries.

<MultipleChoice>

In November, a ransomware attack locks Bear Co.'s billing system for two weeks. Sales staff keep taking orders and shipping goods, recording each sale on paper forms to be entered once the system is restored. The system is restored in early December, well before Bear's December 31 year-end. Which assertion about revenue is most directly at risk because of the attack?

- Classification
  > Sales entered from the paper forms still post to the revenue accounts. Nothing about the outage makes misclassification the main risk.
- [o] Completeness
  > When transactions are recorded by hand during an outage and entered later, some can be lost or never entered, so recorded revenue may be incomplete. The auditor tests the completeness of billings for the outage period.
- Cutoff
  > The outage and the recovery both fall well within the year, so sales entered late are still recorded in the right year.
- Occurrence
  > The attack did not create fictitious sales. The risk is that real sales recorded on paper never reach the system.

Cyber incidents can affect the financial statements directly: data can be lost or corrupted, unauthorized transactions can be processed, and operations can be disrupted, which affects the completeness of recorded transactions. After an outage like Bear's, the auditor asks how transactions were recorded while the system was down and how the data was restored, tests the completeness of billings for that period, for example by matching shipping records with invoices, and evaluates the accounting for and disclosure of the incident's costs, any customer claims, and any insurance recoveries.

</MultipleChoice>

---

## How IT Controls Affect the Audit {/* #how-it-controls-affect-the-audit */}

| IT control environment | Effect on the audit |
|---|---|
| **Effective GITCs and application controls** | The auditor may test and rely on automated controls, assess control risk below the maximum, and reduce substantive testing |
| **Ineffective GITCs** | The auditor cannot simply rely on automated controls or system reports in the affected applications; more substantive testing, or testing of the data itself, is needed |
| **Heavy reliance on spreadsheets** | The auditor evaluates controls over key spreadsheets or reperforms the calculations |
| **Recent cyber incident** | The auditor considers whether data integrity was compromised and expands procedures |

When IT controls are effective, the auditor can use a **combined approach**: tests of controls plus reduced substantive procedures. When they are not, the auditor generally moves toward a **substantive approach**. There is one important limit to that fallback. When an entity processes large volumes of transactions electronically with little or no paper trail, substantive procedures alone may not provide sufficient appropriate evidence, and the auditor must test the controls over that processing.

:::tip[Exam Tip]

A weakness in a GITC is **pervasive** within the applications it covers. If program change controls over the ERP system are ineffective, every automated control and every system-generated report in that system is in question, not just one control.

:::

<MultipleChoice>

During risk assessment for Polar Inc., a nonissuer, the auditor learns that programmers can move their own changes to the ERP system into production without testing or approval, and no one reviews the change log. Polar's access and IT operations controls are effectively designed and implemented. The auditor had planned to rely on two automated controls in the ERP system, the three-way match and an edit check that rejects duplicate vendor invoices, by testing each one once. What is the most likely effect on the audit?

- Each automated control can still be tested once, because the access and operations controls are effective
  > A single test of an automated control covers the whole period only if program change controls show that its logic stayed the same. Effective access and operations controls do not fill that gap.
- Only programs that were changed during the year are affected, so extra work is limited to those changes
  > With no review of the change log, the auditor cannot even rely on the log to show which programs changed. A program change weakness is pervasive within the application.
- The auditor must modify the opinion, because the deficiency limits the scope of the audit
  > A control deficiency is not a scope limitation. The auditor can still obtain sufficient evidence by testing more extensively or substantively, so the opinion is not modified for this reason.
- [o] Neither automated control can be relied on from a single test, so more substantive work is likely
  > Without effective program change controls, no one can be sure the matching logic and the edit check worked the same way all year, so one test no longer covers the period.

Automated controls perform consistently only if their programs cannot be changed without authorization. A weakness in program change controls therefore undermines every automated control and system-generated report in the affected application, not just one. The auditor either obtains other evidence that the controls operated throughout the period or, more often, moves toward a substantive approach, and evaluates the weakness as a control deficiency.

</MultipleChoice>
