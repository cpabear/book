---
uid: aud-business-processes-and-walkthroughs
---

# Business Processes and Walkthroughs

Every number in the financial statements is the end of a process. A sale starts as a customer's order, passes through a credit check, a warehouse, a billing system, and the general ledger, and ends as a line called net sales and a note that breaks it down by product. Misstatements arise at specific points along that path, and controls are placed (or forgotten) at specific points too. To assess risk, the auditor has to see the path: which processes feed each significant account, how data moves between people and systems, what could go wrong at each step, and which controls are there to stop it.

The 2027 AUD blueprint tests this in Area II, Group C, Topic 3, "Business processes and the design of internal controls, including the IT environment":

- **Application:** "Identify and document the significant business processes and data flows that directly or indirectly impact an entity's financial statements."
- **Application:** "Perform a walkthrough of a significant business process and document (e.g., flow charts, process diagrams, narratives) the flow of relevant transactions and data from initiation through financial statement reporting and disclosure."
- **Application:** "Perform tests of the design and implementation of relevant automated and manual transaction-level internal controls (e.g., authorizations and approvals, reconciliations, verifications, physical or logical controls, segregation of duties)."
- **Analysis:** "Identify and document the relevant automated and manual controls within the flow of an entity's transactions for a significant business process and consider the effect of these controls on the completeness, accuracy and reliability of an entity's data."
- **Evaluation:** "Conclude whether relevant automated and manual transaction-level internal controls are effectively designed and placed in operation."

The last task is at the Evaluation level, the highest on the AUD blueprint. Expect a simulation that hands you a process narrative and walkthrough notes and asks you to decide, control by control, whether each one is effectively designed and placed in operation, and why.

This chapter follows the auditor's order of work: identifying significant processes and data flows, documenting a process, performing a walkthrough, finding what could go wrong, recognizing the controls that address it, and organizing both in a risk and control matrix. It then shows how to reach and document a conclusion on design and implementation, works a full case on Bear Co.'s order-to-cash process, and ends with practice questions. The COSO components are covered in [COSO Framework](./coso-framework.md), IT general controls in [Information Technology Controls](./information-technology-controls.md), and tests of operating effectiveness in [Tests of Controls](../audit-evidence-and-procedures/tests-of-controls.md).

---

## What a Business Process Is to the Auditor {/* #what-a-business-process-is-to-the-auditor */}

A **business process** is the set of activities that turns an economic event into recorded information. Every process has the same skeleton. A transaction is **initiated** (a customer places an order), **authorized** (credit is approved), **recorded** (a sales order and an invoice are entered), **processed** (the system prices, posts, and summarizes it, and errors are corrected), and **reported** (it reaches the general ledger, the financial statements, and the disclosures). AU-C 315 (as revised by SAS 145) requires the auditor to understand that flow, and the accounting records and IT that support it, for each significant class of transactions, account balance, and disclosure. PCAOB AS 2110 asks the same of an issuer's auditor.

The controls inside these flows are what the blueprint calls **transaction-level controls**. SAS 145 calls them **information-processing controls**, also known as transaction controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. Entity-level controls such as the tone at the top work differently, by making process controls more reliable (see [Understanding the Entity and Its Environment](../audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment.md#internal-control-and-the-it-environment)).

<MultipleChoice>

Under AU-C 315, as revised by SAS 145, which of the following is an information-processing control at Grizzly Inc.?

- The CEO's quarterly message to all employees on the code of conduct
  > This is part of the control environment, an entity-level control that makes process controls more reliable but does not act on the data of individual transactions.
- The audit committee's oversight of the financial reporting process
  > Board and audit committee oversight belongs to the control environment. It works indirectly, not on individual transactions.
- Internal audit's annual evaluation of the purchasing process controls
  > A periodic evaluation of whether controls work is a monitoring activity, not a control over the processing of transactions.
- [o] An ERP edit check that rejects orders with no valid customer number
  > Information-processing controls are controls in IT applications or manual processes that directly address risks to the completeness, accuracy, and validity of information. An edit check on each order is one.

SAS 145 calls the transaction-level controls inside a business process information-processing controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. Entity-level controls, such as the tone at the top, board oversight, and monitoring, work differently, by making the process controls more reliable.

</MultipleChoice>

<MultipleChoice>

Bear Co.'s ERP rejects any sales order without a valid customer number, and a clerk compares each day's shipping documents with the invoices the ERP created. Under AU-C 315, as revised by SAS 145, both are information-processing controls, which directly address risks to the integrity of information. What does the integrity of information mean in that definition?

- Its confidentiality, integrity, and availability
  > These are the objectives of information security (the CIA triad). They describe whether systems and data are protected, not the qualities of financial data that information-processing controls address.
- [o] Its completeness, accuracy, and validity
  > SAS 145 defines information-processing controls as controls that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. The edit check protects validity, and the comparison of shipping documents with invoices protects completeness.
- Its existence, rights and obligations, and valuation
  > These are assertions about account balances. Information-processing controls help address assertion-level risks, but the definition describes the integrity of the information itself.
- Its relevance, faithful representation, and comparability
  > These are qualitative characteristics of useful financial information in the FASB's conceptual framework, not the auditing standards' description of information integrity.

AU-C 315, as revised by SAS 145, calls transaction-level controls information-processing controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. An edit check that rejects orders with no valid customer number protects validity, and comparing shipping documents with invoices protects completeness. Entity-level controls support these controls but do not act on the data of individual transactions.

</MultipleChoice>

---

## Identifying Significant Processes and Data Flows {/* #identifying-significant-processes-and-data-flows */}

### From Significant Accounts to Processes {/* #from-significant-accounts-to-processes */}

The auditor does not document every process the entity runs. The work starts from the **significant** classes of transactions, account balances, and disclosures and their **relevant assertions** (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md#financial-statement-level-and-assertion-level)). For each one, the auditor asks which process creates the transactions and which IT applications capture, store, and process the data:

| Significant accounts | Process | Typical systems and data |
|---|---|---|
| Revenue, receivables, allowance | Order to cash | ERP order entry and billing, warehouse system, customer master file, bank lockbox file |
| Purchases, payables, expenses | Purchase to pay | ERP purchasing and payables, vendor master file, bank payment file |
| Inventory, cost of sales | Inventory and production | Warehouse system, cost records, count results |
| Payroll expense, accrued payroll | Payroll | HR and timekeeping systems, outsourced payroll provider |
| Every account and disclosure | Financial close and reporting | General ledger, journal entries, disclosure spreadsheets |

When part of a process runs at a service organization, such as a payroll provider, the understanding includes the provider's controls and the user entity controls that complement them (see [SOC Reports](./soc-reports.md#complementary-user-entity-controls)).

<MultipleChoice>

Panda Industries outsources payroll to a service organization that maintains employee pay rates, calculates pay and withholdings, and issues payments. Payroll expense is a significant class of transactions for Panda. What should the auditor's understanding of the payroll process include?

- Only Panda's own controls, because the provider's controls are outside Panda's system
  > Controls at a service organization that processes the entity's transactions are part of the entity's system of internal control for the audit. The auditor cannot ignore them because they sit elsewhere.
- Only the provider's controls, because Panda has outsourced the entire process
  > The provider's controls usually assume that Panda performs complementary controls of its own, such as approving pay rate changes and reviewing payroll registers. Those belong in the understanding too.
- [o] The provider's relevant controls and the Panda controls that complement them
  > When part of a process runs at a service organization, the understanding includes the provider's controls and the user entity controls that complement them.
- Only the provider's security controls described in its SOC 2 report
  > A SOC 2 report addresses the Trust Services Criteria, not financial reporting. The auditor needs the controls over payroll transactions, usually from a SOC 1 report, plus Panda's complementary controls.

The auditor starts from the significant classes of transactions and asks which process creates them and which systems handle the data. When part of that process runs at a service organization, the understanding covers the provider's relevant controls, usually through a SOC 1 report, and the complementary user entity controls the provider assumes Panda performs.

</MultipleChoice>

<MultipleChoice>

Ursa Security runs many business processes, including order to cash, purchase to pay, payroll, an employee training program, and the scheduling of building maintenance. Its auditor is deciding which processes to understand and document as part of risk assessment. Which approach should the auditor take?

- Document every process Ursa runs, so that no possible source of misstatement is missed
  > The auditor does not document every process. A process that creates no significant transactions or data, such as the training program, adds work without addressing a risk of material misstatement.
- Document only the processes whose controls the auditor plans to test for reliance
  > The understanding is part of risk assessment and is required whether or not the auditor plans to rely on controls. A process behind a significant account must be understood even in a fully substantive audit.
- Document the processes that Ursa's internal auditors reviewed during the year
  > Internal audit's plan reflects its own priorities. The auditor's scope comes from its own identification of significant accounts and relevant assertions.
- [o] Start from the significant accounts and disclosures and their relevant assertions
  > For each significant class of transactions, account balance, and disclosure, the auditor asks which process creates the transactions and which IT applications capture, store, and process the data. Those are the processes to understand and document.

The auditor does not document every process the entity runs. The work starts from the significant classes of transactions, account balances, and disclosures and their relevant assertions, and for each one the auditor identifies the process that creates the transactions and the systems that handle the data. At Ursa, that points to order to cash, purchase to pay, payroll, and the financial close, which matters in every audit, but not to the training program or the maintenance schedule.

</MultipleChoice>

### Direct and Indirect Data Flows {/* #direct-and-indirect-data-flows */}

The blueprint asks for the data flows that **directly or indirectly** affect the financial statements. A direct flow carries data that becomes an amount, such as an invoice posting to revenue. An indirect flow supplies data that other steps rely on: the price master file that sets every invoice price, the credit limits that drive the credit check, the aging used to estimate the allowance, or the sales-by-product report behind the revenue disaggregation note. Indirect flows are easy to miss because no journal entry comes from them, yet a wrong credit limit or a stale price file can misstate thousands of transactions. The auditor also maps the **hand-offs**, where data moves between people or systems (a nightly interface, a file upload, a spreadsheet re-keyed into the ledger), because that is where transactions get lost, duplicated, or changed.

<MultipleChoice>

Grizzly Inc.'s auditor is mapping the data flows in Grizzly's order-to-cash process. Which of the following is an indirect data flow?

- The nightly posting of invoices to sales revenue and accounts receivable
  > Invoice postings carry data that becomes recorded amounts, so this is a direct flow.
- [o] The price master file that the ERP uses to price every sales order
  > No entry comes from the price file itself, but it sets the price on every order and invoice. An error there would misstate thousands of sales, which makes it an indirect flow the auditor must map.
- The application of lockbox receipts to customers' open invoices
  > Applying cash to invoices changes recorded receivables, so it is a direct flow.
- The month-end entry that records the estimated sales returns
  > A journal entry becomes an amount in the statements, so it is a direct flow, even though the amount is an estimate.

A direct data flow carries data that becomes an amount in the financial statements, such as an invoice posting or a journal entry. An indirect flow supplies data that other steps rely on: master files such as prices and credit limits, the aging used to estimate the allowance, or the report behind a disclosure. Indirect flows are easy to miss because no entry comes from them, yet an error in one can misstate every transaction that uses it.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s warehouse management system records each shipment. Each evening, a billing clerk exports the day's shipments to a spreadsheet, adds freight charges, and keys the totals into the billing system, which creates the invoices and posts them to the general ledger automatically. The automatic posting has run without error for years. At which point in this flow are shipments most likely to be lost, duplicated, or changed?

- The warehouse system's recording of each shipment
  > This confuses where data originates with where it is most at risk. No data moves between people or systems when the warehouse system records a shipment.
- [o] The clerk's keying of spreadsheet totals into billing
  > Hand-offs, where data moves between people or systems, are where transactions get lost, duplicated, or changed. A spreadsheet re-keyed by hand is the riskiest kind, with nothing automatic to show that every shipment arrived intact.
- The billing system's automatic posting to the ledger
  > An automated posting inside one system works the same way every time, and its record is clean. It is less likely to fail than a manual transfer between systems.
- The ledger's summary of sales for the financial statements
  > Summarizing ledger balances changes no underlying data and involves no transfer between people or systems.

The auditor maps the data flows that directly or indirectly affect the statements, including the hand-offs, where data moves between people or systems through an interface, a file upload, or a spreadsheet re-keyed into another system. Those are the points where transactions get lost, duplicated, or changed. At Kodiak, the evening export and re-keying is a manual hand-off, so the auditor looks there for a control, such as a comparison of shipment counts and totals in the warehouse system with the invoices created.

</MultipleChoice>

### The Financial Close and Journal Entry Process {/* #the-financial-close-and-journal-entry-process */}

One process is significant in every audit: **financial close and reporting**, which covers how transaction totals reach the general ledger, how journal entries are initiated, authorized, recorded, and processed, and how the statements and disclosures are prepared. Under AU-C 315, controls over journal entries are always among the controls the auditor must identify and evaluate, because management override usually works through entries made outside the normal flow (see [Limitations of Controls and Management Override](./limitations-of-controls-and-management-override.md#1-test-the-appropriateness-of-journal-entries-and-other-adjustments)). In an integrated audit, AS 2201 requires the auditor to evaluate the period-end financial reporting process, including its inputs and outputs, the IT involved, who participates, and the types of adjusting and consolidating entries.

<MultipleChoice>

The auditor of Ursa Security, a nonissuer, plans a substantive approach for every account and does not plan to test the operating effectiveness of any control. Under AU-C 315, which of the following controls must the auditor nonetheless identify and evaluate for design and implementation?

- [o] Controls over journal entries, including nonstandard entries
  > AU-C 315 always includes controls over journal entries among the controls the auditor identifies, because management override usually works through entries made outside the normal flow.
- Controls over every relevant assertion for each significant account
  > Evaluating and testing controls over every relevant assertion is the scope of an integrated audit under AS 2201. AU-C 315 requires the auditor to evaluate only the controls it identifies.
- Controls over the safeguarding of the entity's physical assets
  > Safeguarding controls matter when they affect the financial statements, but AU-C 315 does not single them out for evaluation on every audit.
- None, because design and implementation matter only when relying on controls
  > Evaluating the design and implementation of identified controls is required on every audit, whether or not the auditor plans to rely on them, because it informs the risk assessment.

Under AU-C 315, the auditor identifies the controls that address risks of material misstatement at the assertion level: controls over significant risks, controls over journal entries (including nonstandard entries for nonrecurring or unusual transactions), controls whose operating effectiveness the auditor plans to test, and others it judges appropriate. It then evaluates their design and determines whether they are implemented. Controls over journal entries are on the list in every audit, even a fully substantive one, because management override usually works through them.

</MultipleChoice>

<MultipleChoice>

Polar Inc. is an issuer, and its auditor is performing an integrated audit. Polar's controller prepares the consolidated financial statements from the general ledger in a set of spreadsheets and records several topside consolidating entries each quarter. Under AS 2201, what must the auditor evaluate about Polar's period-end financial reporting process?

- The controls over the standard entries that post automatically from the subledgers
  > Routine postings from the subledgers belong to the transaction processes. The period-end evaluation reaches the topside and consolidating entries, which are made outside the normal flow and are where override is most likely.
- The controls over the disclosures, since the amounts are tested through other processes
  > Disclosures are one output of the period-end process, but AS 2201 also requires evaluating its inputs, the entries made at period-end, and how the statements are prepared.
- The controls that internal audit has already tested and found effective this year
  > The auditor may use the work of others in some tests, but the standard, not internal audit's plan, sets what the auditor must evaluate.
- [o] Its inputs, outputs, IT, participants, and adjusting and consolidating entries
  > AS 2201 requires the auditor to evaluate the period-end financial reporting process, including its inputs and outputs, the extent of IT involvement, who from management participates, and the types of adjusting and consolidating entries.

Financial close and reporting is significant in every audit because every account passes through it. In an integrated audit, AS 2201 requires the auditor to evaluate the period-end financial reporting process: its inputs, procedures, and outputs; the extent of IT involvement; who participates from management; the locations involved; the types of adjusting and consolidating entries; and the oversight by management, the board, and the audit committee. Polar's spreadsheets and topside entries are exactly the kind of period-end activity that evaluation covers.

</MultipleChoice>

---

## Documenting a Process {/* #documenting-a-process */}

| Form | What it is | Best for |
|---|---|---|
| **Narrative** | A written description of each step: who does it, with what document or system, and what control applies | Simple processes, judgment-heavy steps, small entities |
| **Flowchart** | Symbols linked by arrows for documents, steps, decisions, and files | Seeing sequence, decisions, and who does what at a glance |
| **Process diagram** | Activities and hand-offs, often in a lane for each department or system, as in Business Process Model and Notation (BPMN) | Processes that cross several departments and systems |

A narrative is easy to write but hard to scan; a gap can hide in its third paragraph. A flowchart makes gaps visible: a document that goes nowhere, a decision with no "no" branch, one person holding both the goods and the records of them. Whatever the form, the documentation should run from initiation to the statements and show the IT applications, the interfaces, and the points where controls operate. (The ISC section covers drawing and reading process models in more depth in [Business Process Models](../../isc/data-management/business-process-models.md).)

Flowcharts use a few standard symbols: a rounded box for the start or end, a rectangle for a processing step, a diamond for a decision, a parallelogram for a document or other input or output, and a cylinder for a file or database. (Traditional audit flowcharts draw a document with a wavy bottom edge; the parallelogram does the same job here.) Grizzly Inc.'s purchasing process:

```mermaid
flowchart TD
    A(Start: need<br/>for goods) --> B[/Purchase<br/>requisition/]
    B --> C{Approved?}
    C -- No --> Z(Returned to<br/>requester)
    C -- Yes --> D[Buyer issues<br/>purchase order]
    D --> E[Dock receives<br/>and counts goods]
    V[/Vendor<br/>invoice/] --> F
    E --> F{"Three-way match:<br/>PO, receipt, invoice"}
    F -- Exception --> H[AP clerk<br/>investigates]
    H --> F
    F -- Match --> I[(AP subledger<br/>and GL)]
    I --> J(End: payment run)
```

Even this small chart raises the right questions. What happens to goods that arrive without a purchase order? Can the AP clerk who investigates an exception simply override the match? How are goods received but not yet invoiced accrued at month-end? A good flowchart is a list of questions for the walkthrough.

<MultipleChoice>

While reviewing the flowchart of Panda Industries' purchasing process before the walkthrough, the auditor notes that the decision "Invoice agrees to PO and receiving report?" has a "Yes" branch leading to the payables subledger but no "No" branch. What should the auditor most likely do next?

- Conclude that the match is effectively designed, because matched invoices post correctly
  > A chart that shows only what happens to matched invoices says nothing about the ones that fail. That is a gap to investigate, not evidence of good design.
- Conclude that the match is a detective control rather than a preventive one
  > The missing branch does not change the type of control. A match before posting is preventive; the open question is what happens to the exceptions.
- [o] Ask in the walkthrough what happens to invoices that fail the match
  > A decision with no "No" branch is the kind of gap a flowchart makes visible. A probing question shows whether failed invoices are investigated or can simply be posted and paid.
- Replace the flowchart with a narrative of the purchasing process
  > A narrative is harder to scan and would make the gap easier to miss. The flowchart has done its job by revealing it.

A flowchart makes gaps visible: a document that goes nowhere, a decision with no "No" branch, or one person holding both the goods and the records of them. Each gap becomes a question for the walkthrough. Here the auditor needs to learn whether invoices that fail the match are routed for investigation or can be posted and paid anyway, which affects the occurrence and accuracy of purchases and payables.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc.'s auditor is drawing a flowchart of the payroll process with the standard symbols. In the process, a payroll clerk enters approved time sheets, the system looks up each employee's pay rate in the employee master file, and the payroll manager decides whether to release the payroll run. Which symbol should represent the employee master file?

- [o] A cylinder
  > A cylinder represents a file or database, such as a master file that the system reads.
- A diamond
  > A diamond represents a decision, such as the payroll manager's choice to release the run.
- A parallelogram
  > A parallelogram represents a document or other input or output, such as the time sheets.
- A rectangle
  > A rectangle represents a processing step, such as the clerk's entry of the time sheets.

Flowcharts use a few standard symbols: a rounded box for the start or end, a rectangle for a processing step, a diamond for a decision, a parallelogram for a document or other input or output, and a cylinder for a file or database. The employee master file is a stored file that the system reads, so it is a cylinder. Drawing each element with the right symbol lets a reader see at a glance where data is stored, where decisions are made, and where a branch is missing.

</MultipleChoice>

---

## Performing a Walkthrough {/* #performing-a-walkthrough */}

### What the Standards Require {/* #what-the-standards-require */}

A **walkthrough** follows a transaction from origination through the entity's processes, including its information systems, until it is reflected in the financial records, using the same documents and IT that the entity's personnel use. Walkthrough procedures usually combine inquiry, observation, inspection of relevant documentation, and reperformance of controls. AU-C 315, AS 2110, and AS 2201 describe a walkthrough in almost the same words.

**Nonissuers (AU-C 315).** Within the control activities component, the auditor identifies the controls that address risks of material misstatement at the assertion level: controls over **significant risks**, controls over **journal entries** and other adjustments, controls whose **operating effectiveness the auditor plans to test** (including controls over risks that substantive procedures alone cannot address), and **others** the auditor judges appropriate. The auditor then identifies the related IT applications and general IT controls. For each identified control, the auditor must **evaluate whether it is designed effectively** and **determine whether it has been implemented by performing procedures in addition to inquiry**. A walkthrough is not required, but a walkthrough that goes beyond inquiry ordinarily is sufficient for both.

**Issuers (AS 2110 and AS 2201).** AS 2110 requires the auditor to evaluate the design of controls relevant to the audit and determine whether they have been implemented, and paragraphs .37-.38 describe walkthroughs as a way to do it. In an integrated audit, AS 2201 paragraph .34 requires the auditor to understand the flow of transactions for each relevant assertion, verify that it has identified the points where a material misstatement (including one due to fraud) could arise, and identify the controls management has implemented over those misstatements and over the safeguarding of assets. The auditor must do this personally or supervise those providing direct assistance (paragraph .35), and walkthroughs will frequently be the most effective way to do it (paragraph .37).

:::tip[Exam Tip]

"Placed in operation" is the older standards' phrase for what today's standards call **implemented**: the control exists and the entity is using it. Under both AICPA and PCAOB standards, inquiry alone never establishes that a control is implemented.

:::

<MultipleChoice>

Polar Inc. is an issuer, and its auditor is performing an integrated audit. Polar's internal audit department has prepared detailed walkthroughs of each significant process. How may the auditor meet AS 2201's requirement to understand the flow of transactions and identify the points at which a material misstatement could arise?

- By relying on internal audit's walkthroughs after evaluating its competence and objectivity
  > AS 2201 lets the auditor use the work of others in some tests of controls, but it requires the auditor to achieve these objectives personally or by supervising those who provide direct assistance.
- [o] By performing the procedures itself or supervising those who provide direct assistance
  > AS 2201 paragraph .35 requires the auditor to perform these procedures personally or to supervise the work of others, such as internal auditors, who provide direct assistance to the auditor.
- By relying on management's documentation, since management is responsible for controls
  > Management's responsibility for internal control does not shift the auditor's responsibility for understanding the flow of transactions. Management's documentation is a starting point, not evidence.
- By obtaining the audit committee's approval to use internal audit's walkthroughs
  > The audit committee cannot waive a requirement of the auditing standards.

In an integrated audit, AS 2201 paragraph .34 requires the auditor to understand the flow of transactions for each relevant assertion, verify the points at which a material misstatement could arise, and identify the controls over them. Paragraph .35 requires the auditor to do this personally or to supervise others who provide direct assistance, so internal auditors may help only in that supervised role. Walkthroughs are frequently the most effective way to meet these objectives.

</MultipleChoice>

<MultipleChoice>

Panda Industries is a nonissuer. Its auditor has identified the controls in Panda's revenue process that address risks of material misstatement at the assertion level, and plans a fully substantive approach with no reliance on any of them. Which of the following is correct about the auditor's work on those controls under AU-C 315?

- A walkthrough of each significant process is required in every audit
  > AU-C 315 does not require a walkthrough. A walkthrough is the usual way to go beyond inquiry, but other procedures, such as inspecting evidence that a control was performed, can serve.
- No work is required on them, because the auditor plans no reliance
  > Evaluating design and determining implementation of identified controls is required in every audit, because it informs the risk assessment, whether or not the auditor plans to rely on the controls.
- Inquiry of the people who perform them is enough to show implementation
  > Inquiry alone never establishes that a control is implemented. The auditor must corroborate it with observation, inspection, or reperformance.
- [o] Procedures beyond inquiry are needed; a walkthrough usually suffices
  > For each identified control, the auditor evaluates design and determines implementation by performing procedures in addition to inquiry. A walkthrough that goes beyond inquiry ordinarily is sufficient for both.

Under AU-C 315, the auditor identifies the controls that address risks of material misstatement at the assertion level, then evaluates whether each is designed effectively and determines whether it has been implemented by performing procedures in addition to inquiry. This is required in every audit, even a fully substantive one, because it shapes the risk assessment. A walkthrough is not required, but a walkthrough that goes beyond inquiry ordinarily is sufficient for both design and implementation.

</MultipleChoice>

### Steps and Probing Questions {/* #steps-and-probing-questions */}

1. **Select a typical transaction** from the current year, such as one sale from the sales journal.
2. **Start at origination**, with the source document (the customer's order), not the ledger.
3. **Follow it step by step** with the people who do the work, through each system and hand-off, to the general ledger, the trial balance, and the line item and disclosure in the statements.
4. **At each control point**, ask what the control requires, then corroborate: inspect the evidence that it was performed for this transaction, observe it, or reperform it. For an automated control, that can mean trying to enter a price change or an order over a credit limit and seeing whether the system stops it.
5. **Compare** what you saw with the entity's documentation and your flowchart, and update them.
6. **Record** the document numbers, the people spoken to, the procedures at each step, and the conclusion on each control.

At each point where important processing occurs, the standards direct the auditor to ask personnel what the prescribed procedures and controls require. These **probing questions** turn a walkthrough from a tour into an evaluation of design: "What do you do if the documents do not match?" "What happens when the nightly interface fails?" "Who does this review when you are on vacation?" "Can anyone change this field after approval?" "What other kinds of orders come through here?" The answers show where a necessary control is missing or poorly designed, and they reveal transaction types that one sample transaction cannot show.

<MultipleChoice>

Kodiak Corp.'s ERP is set to hold any sales order that would take a customer's balance over its credit limit until the credit manager releases it. During the walkthrough, the credit manager describes this automated control. Which procedure would best corroborate her description?

- [o] Having a clerk enter an order over a customer's limit to see whether it is held
  > For an automated control, the auditor can reperform it in the walkthrough: try the transaction the control should stop and see whether the system stops it.
- Asking the credit manager's assistant how the credit limit check works
  > This is more inquiry. A second person's description does not corroborate the first.
- Reading Kodiak's credit policy, which describes the credit limit check
  > A policy shows how the control was designed, not that the system actually enforces it.
- Agreeing a sample of customers' credit limits to the credit manager's written approvals
  > This tests whether the limits in the customer master file were authorized, which is a different control. It does not show whether the ERP holds orders that exceed them.

A walkthrough corroborates inquiry at each control point by inspecting evidence that the control was performed, observing it, or reperforming it. For an automated control, reperformance can mean entering a transaction the control should stop, such as an order over a credit limit, and seeing whether the system stops it. A policy and further inquiries show the design or what people believe, not that the system does what they say.

</MultipleChoice>

<MultipleChoice>

Polar Inc.'s auditor is planning a walkthrough of Polar's sales process. Which approach follows the steps of a walkthrough?

- Select a sale from the revenue account and trace it back to the customer's order
  > This runs the path backward from the ledger. A walkthrough starts at origination, with the source document, and follows the transaction forward through each step.
- Select a sale from the prior year, whose collection and reporting are complete
  > The walkthrough uses a typical transaction from the current year, so that it shows the process and controls as they operate now.
- [o] Select a current-year sale and follow it forward from the customer's order
  > A walkthrough selects a typical current-year transaction, starts with the source document, and follows it step by step through each system and hand-off to the ledger and the statements.
- Review Polar's flowchart with the sales manager instead of tracing an actual sale
  > A flowchart is the auditor's map, not evidence. The walkthrough follows a real transaction using the same documents and IT that Polar's personnel use, and the results are compared with the flowchart.

A walkthrough follows a transaction from origination through the entity's processes and information systems until it is reflected in the financial records. The auditor selects a typical transaction from the current year, starts with the source document (the customer's order), follows it with the people who do the work through each system and hand-off to the general ledger and the statements, corroborates each control point, and then updates the flowchart and documentation for what it found.

</MultipleChoice>

### What a Walkthrough Can and Cannot Show {/* #what-a-walkthrough-can-and-cannot-show */}

A walkthrough can confirm the auditor's understanding of the flow, show what could go wrong and where, and support conclusions that controls are effectively designed and implemented. It cannot, on its own, show that a control operated effectively throughout the period: seeing a manual review performed on October 8 says nothing about March. The two sets of standards draw that line a little differently.

| Point | AICPA (AU-C 315) | PCAOB (AS 2110, AS 2201) |
|---|---|---|
| Controls evaluated | The identified controls listed above, plus related general IT controls | Controls relevant to the audit; in an integrated audit, controls for each relevant assertion |
| Walkthrough required? | No, but usually the practical way to go beyond inquiry | No in a financial statement audit; in an integrated audit the paragraph .34 objectives are required, and walkthroughs are the usual way to meet them |
| Walkthrough as evidence of operating effectiveness | Only for an automated control, if the procedures meet the requirements of a test of controls and general IT controls provide for its consistent operation | Might be enough for a lower-risk control, depending on the procedures performed and their results |

<MultipleChoice>

In a walkthrough, an auditor observes a supervisor perform one month's review of vendor statement reconciliations, a lower-risk manual control, and performs no other procedures on it. Could the walkthrough by itself provide sufficient evidence of the control's operating effectiveness in a nonissuer audit under AICPA standards and in an integrated audit of an issuer under PCAOB standards, respectively?

- No; no
  > This is right for AICPA standards but too strict for the PCAOB's: AS 2201 allows that a walkthrough might be enough for a lower-risk control, depending on the procedures performed and their results.
- [o] No; possibly
  > Under AICPA standards, only an automated control backed by effective general IT controls can have its walkthrough serve as a test of operating effectiveness. Under PCAOB standards, a walkthrough might suffice for a lower-risk control.
- Yes; no
  > This reverses the two frameworks. AICPA standards allow it only for automated controls, while the PCAOB allows a walkthrough to be enough for some lower-risk controls.
- Yes; possibly
  > Under AICPA standards, seeing a manual control performed once says nothing about the other months. The auditor would test a sample of months.

A walkthrough confirms the auditor's understanding and supports conclusions on design and implementation, but seeing a manual control performed once says little about the rest of the period. Under AU-C 315, design and implementation procedures can double as a test of operating effectiveness only for an automated control, when they meet the requirements of a test of controls and general IT controls provide for its consistent operation. AS 2201 allows that a walkthrough might provide sufficient evidence of operating effectiveness for a lower-risk control, depending on the procedures performed and their results.

</MultipleChoice>

<MultipleChoice>

In a walkthrough at Kodiak Corp., a nonissuer, the auditor inspects the ERP's configuration and watches the system reject a sales order entered below the approved price. The auditor wants these procedures to serve also as the test of the control's operating effectiveness for the year, and they meet the requirements of a test of controls. Under AU-C 315, what else must be true?

- [o] General IT controls provide for its consistent operation
  > Under AU-C 315, design and implementation procedures on an automated control can serve as a test of operating effectiveness only if general IT controls, such as those over program changes and access, keep it operating the same way all period.
- The control addresses a risk that the auditor has assessed as lower
  > This borrows the PCAOB's view, under which a walkthrough might be enough for a lower-risk control. AICPA standards tie the exception to automated controls backed by effective general IT controls.
- The walkthrough was performed during the last month of the year
  > Timing near year-end does not show that the control worked the same way earlier in the year. Consistent operation comes from effective general IT controls.
- Internal audit has also tested the control during the same year
  > Internal audit's work can add to the auditor's evidence, but it is not the condition that lets a walkthrough stand as the test of an automated control.

A walkthrough confirms the auditor's understanding and supports conclusions on design and implementation, but it ordinarily does not show that a control operated throughout the period. AU-C 315 makes one exception: for an automated control, design and implementation procedures can also serve as a test of operating effectiveness if they meet the requirements of a test of controls and general IT controls provide for the control's consistent operation. Without effective controls over program changes and access, no one could be sure the price check worked the same way all year.

</MultipleChoice>

---

## What Could Go Wrong {/* #what-could-go-wrong */}

At each step, the auditor asks **what could go wrong** (WCGW) that would misstate the financial statements. The WCGW is the bridge between the process and the assertions ([Financial Statement Assertions](../audit-planning-and-risk-assessment/planning-the-audit.md#financial-statement-assertions)). A misstatement can arise only where data is created, changed, moved, or summarized, so those are the points to look for. In Grizzly's purchasing process:

| Step | What could go wrong | Assertion |
|---|---|---|
| Requisition | Goods are bought without authorization | Occurrence |
| Receiving | Goods are received but never recorded | Completeness |
| Three-way match | An invoice is paid for goods not received, at the wrong price, or twice | Occurrence, accuracy |
| Posting | A purchase is coded to the wrong account or period | Classification, cutoff |
| Month-end | Goods received but not invoiced are not accrued | Completeness |

Each WCGW also affects the **data** the entity produces, which is how the blueprint frames the Analysis task. If receipts can go unrecorded, the "received not invoiced" report that Grizzly uses to accrue payables is incomplete, and so is any search for unrecorded liabilities based on it. If anyone can change the vendor master file, every payment drawn from it is less reliable. This is the link to **information produced by the entity**: before the auditor uses a report as evidence, or relies on a control that uses one, it needs evidence that the report is complete and accurate, and the process controls that produce the data are part of that evidence (see [Reliability of Data and Information](../audit-evidence-and-procedures/reliability-of-data-and-information.md#procedures-to-validate-reliability)).

<MultipleChoice>

At Grizzly Inc.'s warehouse, dock workers sometimes accept deliveries when the receiving clerk is away. Those deliveries are not entered in the receiving system until the clerk returns, sometimes weeks later. At each month-end, Grizzly accrues goods received but not invoiced from a report of receipts in the receiving system. Which assertion about accounts payable is most directly at risk?

- [o] Completeness
  > Deliveries missing from the receiving system are missing from the report Grizzly uses to accrue payables, so liabilities for goods already received can go unrecorded at month-end and at year-end.
- Existence
  > Existence is at risk when recorded payables may not be real, such as an invoice paid for goods never received. Here the problem is real receipts that are not recorded.
- Rights and obligations
  > Grizzly owes the vendors for goods it accepted, so the liabilities are its obligations. The problem is that some of them are not recorded at all.
- Accuracy, valuation, and allocation
  > The amounts of the recorded payables are not in question. The weakness affects whether some liabilities are recorded at all.

A what-could-go-wrong analysis ties a step in the process to an assertion. Receipts that never reach the receiving system make the received-not-invoiced report, and the accrual built from it, incomplete, so accounts payable and inventory are understated. The same weakness makes the report unreliable as audit evidence: a search for unrecorded liabilities based on it would miss exactly these items, so the auditor would rely instead on payments after year-end and vendor statements.

</MultipleChoice>

<MultipleChoice>

At Grizzly Inc., accounts payable clerks choose the general ledger account for each vendor invoice when they enter it, and no one reviews the coding. The auditor finds that a \$90,000 invoice for legal services received, billed, and recorded in November was coded to advertising expense. Which assertion is most directly at risk from this weakness?

- [o] Classification
  > A purchase coded to the wrong account is the posting risk tied to classification: whether transactions are recorded in the proper accounts.
- Cutoff
  > The services were received, billed, and recorded in November. Cutoff is at risk when a purchase is recorded in the wrong period.
- Occurrence
  > The services were received and the invoice is valid. Occurrence is at risk when recorded purchases did not happen, such as an invoice for services never received.
- Rights and obligations
  > Grizzly does owe the law firm, so the liability is its obligation. Only the expense account the invoice was charged to is wrong.

A what-could-go-wrong analysis links each step to an assertion. At posting, a purchase can be coded to the wrong account (classification) or the wrong period (cutoff). Here the amount, the period, and the purchase itself are all right; only the account is wrong, so classification is at risk. A sound design would add a control, such as default account coding by vendor or a review of the coding on invoices over a set amount.

</MultipleChoice>

---

## Automated and Manual Controls in the Flow {/* #automated-and-manual-controls-in-the-flow */}

With the WCGWs listed, the auditor looks for the control that addresses each one. The blueprint names five kinds of transaction-level controls, the same ones described in [COSO Framework](./coso-framework.md#control-activities):

| Control type | Example in Grizzly's purchasing | Usually |
|---|---|---|
| **Authorization and approval** | The ERP issues no purchase order until the budget holder approves the requisition | Preventive |
| **Verification** | The three-way match; edit checks that reject unknown vendors and duplicate invoice numbers | Preventive |
| **Reconciliation** | Monthly reconciliation of the payables subledger to the general ledger and of vendor statements to the subledger | Detective |
| **Physical or logical** | A locked receiving area; ERP roles that let only the vendor master team add vendors | Preventive |
| **Segregation of duties** | Buyers cannot receive goods or add vendors; AP clerks cannot release payments | Preventive |

**Preventive** controls stop an error before it is recorded; **detective** controls find it afterward, in time to correct it. A sound process has both.

An **automated control**, such as the three-way match, works the same way every time, so seeing it work once shows how it works, provided nobody can change its program or configuration or get around it. That proviso is the job of the general IT controls over access and program changes, so an automated control is never more reliable than the ITGCs behind it ([Information Technology Controls](./information-technology-controls.md#general-it-controls-and-application-controls)). Settings matter too: a match that accepts price differences of up to 10% is far less precise than one set at 2%.

A **manual control**, such as a reconciliation or a review, depends on a person doing it on time, with the competence and authority to act. Many manual controls are **IT-dependent**: the reviewer works from a system report, so the control is only as good as the report. The auditor needs evidence that the report is complete and accurate, for example by testing its logic and parameters and agreeing its totals to the ledger. A manager who carefully reviews an aging report that leaves out a tenth of the customers controls nothing about that tenth.

<MultipleChoice>

Each week, Cub Entertainment's credit manager reviews a system-generated report of every customer whose balance exceeds its credit limit, and she follows up on each customer listed. The auditor plans to rely on this review to reduce substantive testing of the valuation of receivables. Besides testing the credit manager's review itself, what evidence does the auditor most likely need?

- No further evidence, because a manual review does not depend on IT
  > The review is IT-dependent: the credit manager can follow up only on customers the report lists. Treating it as purely manual ignores the report it relies on.
- An inquiry of the IT manager about how the report is produced
  > Inquiry helps the auditor understand the report, but inquiry alone does not show that the report is complete and accurate.
- A test of every weekly review, because manual controls cannot be sampled
  > Manual controls are routinely tested by sampling occurrences across the period. Testing all 52 reviews is not required, and it would still not address the report.
- [o] Evidence that the report it uses is complete and accurate
  > A review is only as good as its report. If the report leaves out some over-limit customers, the review controls nothing about them, so the auditor tests the report's logic and parameters and the general IT controls behind it.

Many manual controls are IT-dependent: the person performing them works from a system report. When the auditor relies on such a control, it needs evidence that the information the control uses is complete and accurate, for example by testing the report's logic and parameters, agreeing its totals to the ledger, and testing the general IT controls over the application that produces it.

</MultipleChoice>

<MultipleChoice>

Which of the following controls in Grizzly Inc.'s purchasing process is a detective control?

- The ERP rejects an invoice number already entered for the same vendor
  > The duplicate check stops the invoice before it is recorded, so it is a preventive verification.
- The budget holder approves each requisition before a purchase order is issued
  > Approval before the purchase order is issued stops an unauthorized purchase before it happens, a preventive authorization.
- ERP roles let only the vendor master team add new vendors to the system
  > Restricting who can add vendors keeps fictitious vendors from being set up, a preventive logical access control.
- [o] Accounting reconciles vendor statements to the payables subledger monthly
  > A reconciliation compares recorded balances with an independent source after the fact, so it finds errors already recorded, in time to correct them. That makes it detective.

Preventive controls stop an error before it is recorded; detective controls find it afterward, in time to correct it. Authorizations, verifications such as edit checks and matches, physical and logical access restrictions, and segregation of duties usually work before the fact. Reconciliations work after the fact: the monthly comparison of vendor statements with the subledger would reveal an unrecorded invoice or a payment posted to the wrong vendor. A sound process has both kinds.

</MultipleChoice>

---

## The Risk and Control Matrix {/* #the-risk-and-control-matrix */}

A **risk and control matrix (RCM)** pulls the work together. Each row links a WCGW and its assertion to the control that addresses it, and describes the control well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. For Grizzly, one row would read: "Invoice paid for goods not received or at the wrong price; occurrence and accuracy; the ERP blocks payment until the PO, receiving report, and invoice agree within 2%; automated, preventive, every invoice; evidence in the system settings and block log." The conclusions on design and implementation, and later any tests of operating effectiveness, are recorded against each row. The Bear Co. case below shows a full matrix.

Two habits make a matrix useful. Every relevant assertion should have at least one control mapped to it, or a note that none exists, which is itself a finding. And each control should be described as it actually operates, not as the policy manual says. Finding the difference is what the walkthrough is for.

<MultipleChoice>

While completing the risk and control matrix for Kodiak Corp.'s payroll process, the auditor finds that no control addresses the risk that wages earned but unpaid at month-end are not accrued. Accrued payroll is a significant account, and completeness is a relevant assertion. What should the auditor do?

- Omit the row, because the matrix lists only the controls that exist
  > Every relevant assertion should have a control mapped to it or a note that none exists. Leaving the row out would hide the gap.
- Map the monthly payroll bank reconciliation to the assertion instead
  > A bank reconciliation shows whether payments were recorded correctly, not whether unpaid wages were accrued. Mapping a control that does not address the risk misstates the design.
- [o] Note that no control addresses it and evaluate the gap as a deficiency
  > A missing necessary control is itself a finding: a deficiency in design. Control risk for the assertion stays at the maximum, and the auditor plans substantive procedures for it.
- Assess control risk below the maximum, since other payroll controls work well
  > Controls over other risks do not address the completeness of the accrual. With no control over it, control risk for that assertion is at the maximum.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it. Every relevant assertion should have at least one control mapped to it, or a note that none exists, and a missing necessary control is a deficiency in design. The auditor evaluates its severity, keeps control risk for the assertion at the maximum, and designs substantive procedures, such as recalculating the accrual from the first payroll after month-end.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s policy manual says the controller approves every manual journal entry before it posts. In the walkthrough, the auditor learns that the ERP routes only entries over \$50,000 to the controller; smaller entries post without anyone's review. How should the auditor describe this control in the risk and control matrix?

- [o] As it actually operates, for entries over \$50,000, and evaluate the gap
  > Each control should be described as it actually operates, not as the policy manual says. The entries of \$50,000 or less that no one reviews are a gap to evaluate as a possible deficiency.
- As the policy manual states it, with the walkthrough findings in a separate memo
  > Describing the control as written would overstate its reach in the matrix, the document that the conclusions and tests are recorded against. Finding the difference between policy and practice is what the walkthrough is for.
- As covering all entries, since every large entry is approved by the controller
  > Smaller entries can add up to a material amount, and override often uses entries kept under a review threshold. The matrix must show what the control does not reach.
- Leave it out of the matrix until Kodiak brings practice in line with its policy
  > A control that exists, even with a narrower reach than documented, belongs in the matrix with an accurate description. Leaving it out would hide both the control and the gap.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it, described well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. Each control should be described as it actually operates. Kodiak's approval covers only entries over \$50,000, so the matrix should say so, and the auditor evaluates whether the unreviewed entries leave a risk unaddressed.

</MultipleChoice>

---

## Design and Implementation Versus Operating Effectiveness {/* #design-and-implementation-versus-operating-effectiveness */}

| | Design and implementation | Operating effectiveness |
|---|---|---|
| **Question** | Could the control, as designed, prevent or detect a material misstatement, and is it in use? | Did it operate as designed, consistently, by a competent person, throughout the period of reliance? |
| **When required** | Every audit, for the identified controls | When relying on the control, when substantive procedures alone are not enough, and in an integrated audit |
| **Procedures** | Inquiry plus observation, inspection, or reperformance, usually in a walkthrough | The same procedures, applied across the period |
| **Extent** | One transaction, or one occurrence of a periodic control | A sample of occurrences sized to the control's frequency and the reliance planned; one test for an automated control with effective ITGCs |
| **Timing** | During risk assessment, often at an interim date | Throughout the period of reliance, rolled forward from any interim date |
| **What it supports** | The risk assessment and the design of further procedures; control risk stays at the maximum | Control risk below the maximum and less substantive work; the opinion on internal control in an integrated audit |

Design and implementation come first. As AU-C 315 puts it, there is little point in assessing the implementation of a control that is not designed effectively, and no benefit in testing a control that is not designed or implemented effectively.

<MultipleChoice>

In September, the auditor of Panda Industries, a nonissuer, observes the controller review one month's bank reconciliation and concludes that the review is effectively designed and implemented. The auditor performs no other procedures on the review. How may the auditor use this conclusion?

- To assess control risk for cash below the maximum for the year
  > Assessing control risk below the maximum requires evidence that the control operated effectively throughout the period of reliance, which takes a test of controls across the period.
- To reduce the substantive procedures on cash at year-end
  > Reducing substantive work depends on relying on the control, which requires a test of its operating effectiveness, not only of its design and implementation.
- To support the operating effectiveness of the review through December
  > A manual control observed once in September says nothing about the other months. Rolling forward requires tests of the later period.
- [o] To inform the risk assessment, with control risk at the maximum
  > Design and implementation support the risk assessment and the design of further procedures. Without tests of operating effectiveness, control risk stays at the maximum.

Design and implementation answer whether a control could prevent or detect a material misstatement and whether it is in use. They support the risk assessment and the design of further procedures, but not reliance: control risk stays at the maximum until the auditor tests operating effectiveness across the period of reliance. For a manual control such as a monthly review, that means testing a sample of months.

</MultipleChoice>

<MultipleChoice>

Cub Entertainment sells tickets online. Millions of low-value sales each year are initiated, recorded, and processed entirely by its IT systems, with no paper documents. Cub's auditor concludes that substantive procedures alone cannot provide sufficient appropriate evidence about the occurrence and completeness of these sales. What should the auditor do?

- Evaluate the design and implementation of the controls, with control risk at the maximum
  > Design and implementation support the risk assessment, but not reliance. When substantive procedures alone are not enough, the auditor needs evidence that the controls operated effectively.
- Increase the sample sizes for tests of details until the evidence is sufficient
  > The problem is not the size of the sample but the nature of the evidence: with no paper trail, larger samples of system records still depend on the system having processed them correctly.
- Modify the opinion, because the evidence cannot be obtained through substantive procedures
  > The auditor can still obtain sufficient appropriate evidence by testing the controls. A scope limitation arises only if no procedures can provide it.
- [o] Test the operating effectiveness of the controls over the processing of sales
  > When substantive procedures alone cannot provide sufficient appropriate evidence, the auditor must test the operating effectiveness of the relevant controls, whether or not it would prefer a substantive approach.

Testing operating effectiveness is required when the auditor plans to rely on controls, when substantive procedures alone cannot provide sufficient appropriate evidence, and in an integrated audit. High-volume sales processed electronically with no paper trail are the usual example of the second case: the evidence of occurrence and completeness exists only in the system, so the auditor tests the controls over that processing, including the general IT controls behind them, throughout the period.

</MultipleChoice>

---

## Concluding on Design and Implementation {/* #concluding-on-design-and-implementation */}

### Is the Control Effectively Designed? {/* #is-the-control-effectively-designed */}

A control is effectively designed if, operated as prescribed by people with the necessary authority and competence, it can prevent, or detect and correct, a material misstatement in the assertion it addresses, alone or with other controls. Work through seven questions:

1. **Risk.** Does it address a specific WCGW and assertion, or does it only sound relevant?
2. **Coverage.** Does it reach every customer, location, transaction type, and system, including unusual transactions?
3. **Precision.** Would it catch a misstatement that matters? A review that investigates only variances over \$500,000 will not reliably find a \$300,000 error.
4. **Timing.** Does it operate early and often enough for errors to be corrected before they reach the statements?
5. **Performer.** Is the control assigned to someone independent of the work it checks? A control performed by someone with incompatible duties is not effectively designed. (Whether the person who actually performs it has the necessary authority and competence is a question of operation, as described below.)
6. **Information.** Is the information it uses complete and accurate? For an automated control, do ITGCs protect its logic and settings?
7. **Follow-up.** Are exceptions investigated and resolved, with evidence that they were?

A "no" to any of these is a **design deficiency**: a necessary control is missing, or an existing control would not meet its objective even if it operated exactly as designed.

<MultipleChoice>

Kodiak Corp.'s ERP blocks payment of any invoice that does not agree with a purchase order and a receiving report. Purchases of services, about 35% of Kodiak's purchases, have no receiving report, so the ERP is set to skip the match for them and pay them as soon as the AP clerk enters them. In the walkthrough, the auditor saw the match block a mismatched inventory invoice. What should the auditor conclude about the match?

- Effectively designed, because it blocked the mismatched invoice in the walkthrough
  > Seeing the match work on an inventory invoice shows that it is implemented for those invoices. It does not show that the design reaches every purchase.
- [o] Not effectively designed, because it misses a significant class of purchases
  > A control must cover every transaction type the risk affects. Even operating perfectly, the match leaves 35% of purchases paid with no check that the services were received or approved.
- Effectively designed, but not implemented for purchases of services
  > The ERP works exactly as configured for services: it skips them. The problem is the configuration, a gap in design, not a failure to use the control.
- Not effectively designed, because automated controls need a manual review
  > Automated controls can be effectively designed on their own. The weakness here is what the control leaves out.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement in the assertion it addresses. One test of design is coverage: does the control reach every transaction type, location, and system the risk affects? A match that skips services leaves the occurrence and accuracy of a third of purchases unaddressed, so it is a design deficiency even though it works on the invoices it checks. The auditor would look for another control over service purchases, such as approval of each service invoice by the manager who ordered the service.

</MultipleChoice>

<MultipleChoice>

Sloth Security's ERP pays a vendor invoice without further review if the invoice price is within 15% of the purchase order price. Invoices outside that range go to a buyer who is independent of accounts payable, and she investigates and resolves each one within two days. Sloth buys about \$40 million of goods a year, and materiality is \$300,000. On which design question is the match most clearly deficient?

- Coverage
  > The match applies to every vendor invoice, so it reaches all purchases. Its weakness is what it lets through, not what it skips.
- Follow-up
  > Exceptions go to an independent buyer who investigates and resolves each one promptly, so follow-up is sound.
- [o] Precision
  > A 15% tolerance could let overbilling of up to \$6 million a year (15% of \$40 million) through without review, many times materiality. A control must be precise enough to catch a misstatement that matters.
- Timing
  > The match runs before each invoice is paid, and exceptions are cleared within two days, early enough for errors to be corrected.

A control is effectively designed if, operated as prescribed, it can prevent, or detect and correct, a material misstatement. One of the design questions is precision: would the control catch a misstatement that matters? Sloth's match covers every invoice, runs before payment, and has sound follow-up, but its 15% tolerance could let price differences of up to 15% of \$40 million, or \$6 million, pass without review, against materiality of \$300,000. A much tighter tolerance would make the match far more precise.

</MultipleChoice>

### Has It Been Placed in Operation? {/* #has-it-been-placed-in-operation */}

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting the evidence of performance, observing the control, or reperforming it. Watch for the gap between paper and practice. A policy manual or job description shows that a control was designed, not that anyone performs it. Even signatures can mislead, because a reviewer who initials a reconciliation without reading it leaves the same mark as one who reads every line; probing questions about how the work is done expose the difference.

<MultipleChoice>

Polar Inc., a nonissuer, requires its controller to approve every manual journal entry over \$25,000 in the ERP system before it posts. Polar's policy manual describes the control, and the controller says she reviews the support for each entry before approving it. Which additional procedure would best allow Polar's auditor to conclude that the control has been implemented?

- Asking the assistant controller whether the controller approves the entries
  > This is more inquiry. Asking a second person does not corroborate the first, and inquiry alone never establishes that a control is implemented.
- Obtaining management's written representation that the controller approved every entry
  > A written representation is a form of inquiry, not corroborating evidence. Representations complement other evidence; they never substitute for it.
- [o] Inspecting a recent entry over \$25,000 for the controller's approval before posting
  > Inspecting evidence of performance on a current transaction corroborates the inquiry and shows that the control exists and is being used, which is what implementation means.
- Rereading the policy manual to confirm that the \$25,000 threshold is appropriate
  > The manual shows how the control was designed, not that anyone performs it. Judging the threshold is part of evaluating design, not implementation.

AU-C 315 requires the auditor to determine whether each identified control has been implemented by performing procedures in addition to inquiry. One current transaction is usually enough: inspecting evidence that the control was performed, observing it, or reperforming it, as in a walkthrough. That shows the control is in place; it does not show that it operated effectively all year, which takes a test of controls across the period.

</MultipleChoice>

<MultipleChoice>

At Panda Industries, a dock supervisor compares each outgoing load with its bill of lading before the truck is allowed to leave. The comparison leaves no signature or other record. Which procedure would best allow Panda's auditor to determine that the control has been implemented?

- Asking the dock supervisor to describe how she compares each load
  > This is inquiry alone, which never establishes that a control is implemented.
- [o] Observing the supervisor compare a current load with its bill of lading
  > When a control leaves no documentary evidence, the auditor corroborates inquiry by observing the control performed on a current transaction. That shows the control exists and is being used.
- Inspecting a sample of bills of lading for the supervisor's initials
  > The comparison leaves no initials or other record, so there is nothing to inspect, and unmarked bills of lading would show nothing either way.
- Reading the job description that assigns the comparison to the supervisor
  > A job description shows that the control was designed, not that anyone performs it.

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting evidence of performance, observing the control, or reperforming it. A control that leaves no record cannot be inspected, so observation is the natural procedure. One observation shows implementation, not that the comparison happened for every load all year; that would take a test of operating effectiveness.

</MultipleChoice>

### Documenting the Conclusion {/* #documenting-the-conclusion */}

AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control. A good conclusion names the control and the risk and assertion it addresses, states the procedures and documents examined, gives the result and the conclusion on design and on implementation, and says what it means for the audit plan. For control C4 in the Bear Co. case below:

> C4. The ERP creates each invoice from a confirmed shipment, at shipped quantities and sales-order prices, dated with the ship date (occurrence, accuracy, cutoff). We inspected the invoicing configuration and agreed invoice INV-301562 to shipment SH-90417 and sales order SO-48213. Effectively designed and implemented. Automated; if the ERP general IT controls are tested and effective, this procedure also supports operating effectiveness for the year.

<MultipleChoice>

A senior's workpaper on one of Polar Inc.'s controls reads in full: "Bank reconciliation not prepared or differences not resolved (existence and completeness of cash). The controller reviews and signs the monthly bank reconciliations. Effectively designed and implemented." Which of the following is the workpaper most clearly missing?

- [o] The procedures performed and the items examined
  > Without the procedures and the specific reconciliation examined, an experienced auditor could not tell what was done or what supports the conclusion.
- A conclusion on operating effectiveness throughout the year
  > Design and implementation are separate from operating effectiveness. A conclusion on operation is needed only if the auditor tests the control to rely on it.
- Management's written representation that the control operated
  > A representation is not required for each control and would not support the conclusion. What is missing is the auditor's own evidence.
- The names of all employees with access to the bank accounts
  > Access to the accounts may matter when evaluating segregation of duties, but a list of names is not what the conclusion lacks.

AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control, and AU-C 230 requires enough detail for an experienced auditor to understand the procedures, the evidence, and the conclusions. A good conclusion names the control and the risk and assertion it addresses, states the procedures performed and the documents examined (for example, the September reconciliation and the controller's dated signature), and gives the result and its effect on the audit plan.

</MultipleChoice>

<MultipleChoice>

Ursa Security is a nonissuer. Its auditor identified 14 controls that address risks of material misstatement at the assertion level: 4 address significant risks, 3 are controls over journal entries, 5 are controls whose operating effectiveness the auditor plans to test, and the other 2 the auditor identified on its own judgment. For how many of these controls must the auditor document its evaluation of design and its determination of implementation?

- 5
  > This limits the documentation to the controls the auditor will rely on. Design and implementation are evaluated, and documented, for every identified control, relied on or not.
- 7
  > This counts only the controls over significant risks and journal entries, which AU-C 315 requires the auditor to identify in every audit. Once a control is identified for any reason, its evaluation is documented.
- 12
  > This leaves out the controls identified on the auditor's judgment. They are identified controls too, so the same requirement applies.
- [o] 14
  > AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control.

AU-C 315 requires the auditor to identify controls over significant risks, controls over journal entries, controls whose operating effectiveness it plans to test, and others it judges appropriate, and then to evaluate the design of each and determine whether it has been implemented. The documentation requirement follows the same list: the evaluation and the determination are documented for each identified control, here all 14, in enough detail for an experienced auditor to understand the procedures performed and the conclusions reached.

</MultipleChoice>

### When the Answer Is No {/* #when-the-answer-is-no */}

A design gap is a **deficiency in design**. A **deficiency in operation** is a properly designed control that does not operate as designed, or one performed by someone who lacks the authority or competence to perform it effectively (AU-C 265). Either way, the auditor:

1. **Does not rely on or test the control.** Control risk for the affected assertions is at the maximum (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md#control-risk)).
2. **Looks for other controls** that address the same risk, and evaluates their design and implementation.
3. **Changes the nature, timing, and extent of substantive procedures**: more persuasive procedures, at or near year-end, over larger samples or whole populations, aimed at the points where the process breaks.
4. **Considers fraud**, since a missing segregation of duties or an unreviewed override is an opportunity.
5. **Evaluates severity**, alone and in combination with other deficiencies affecting the same assertions, and communicates significant deficiencies and material weaknesses in writing to those charged with governance ([Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#evaluating-severity)).

In an integrated audit of an issuer, AS 2201 also requires tests of operating effectiveness for controls over all relevant assertions, and a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. A control that management fixes before year-end can support that opinion if it operates long enough to be tested, but the financial statement audit still has to deal with the months when it was missing ([Reporting on Internal Control](../completing-the-audit-and-reporting/reporting-on-internal-control.md#the-top-down-risk-based-approach)).

<MultipleChoice>

During walkthroughs at Sloth Security, the auditor makes the following findings. Which finding is a deficiency in design rather than a deficiency in operation?

- The warehouse manager skipped the monthly comparison of counts to records in two months
  > The comparison is properly designed; it was not performed as designed in two months. That is a deficiency in operation.
- [o] The cash receipts clerk also reconciles the bank account, and no one reviews it
  > Even performed perfectly, a reconciliation by the person who records the receipts is not independent: the clerk could hide a diversion of cash in it. The control would not meet its objective as designed.
- The sales manager approves credit memos by initialing them without reading the support
  > Approval of credit memos is a sound design. Signing without reviewing means the control is not operating as designed, a deficiency in operation.
- The ERP's duplicate-invoice check was switched off for a week during a system upgrade
  > The check is properly designed but did not operate for a week. That is a deficiency in operation, and the auditor would look at the invoices processed that week.

A deficiency in design exists when a necessary control is missing or an existing control would not meet its objective even if it operated exactly as designed. A deficiency in operation exists when a properly designed control does not operate as designed, or when the person performing it lacks the authority or competence to do it effectively. Giving a reconciliation to someone with incompatible duties fails the design test, so the clerk's reconciliation is a design deficiency whatever the quality of the work.

</MultipleChoice>

<MultipleChoice>

In an integrated audit of Polar Inc., an issuer with a December 31 year-end, the auditor finds that a material weakness in controls over revenue existed from January through July. On August 1, management put a properly designed replacement control in place, and the auditor's tests show that it operated effectively from then through December 31, long enough to support a conclusion. What opinion on internal control over financial reporting should the auditor most likely express?

- An adverse opinion, because the weakness existed for seven months of the year
  > The opinion on internal control speaks as of year-end. A weakness corrected and tested before December 31 does not exist at the date the opinion covers.
- A qualified opinion, limited to the months in which the weakness existed
  > AS 2201 does not provide for a qualified opinion because of a material weakness, and this weakness no longer exists at year-end anyway.
- [o] An unmodified opinion, because the opinion is as of December 31
  > The opinion on internal control over financial reporting is as of the end of the year. A replacement control that operated long enough to be tested supports it, although the financial statement audit must still deal with January through July.
- A disclaimer of opinion, because the controls in effect early in the year cannot be tested
  > The auditor does not need to test controls that were replaced before year-end to give an opinion as of December 31, so there is no scope limitation.

In an integrated audit, a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. Because that opinion is as of December 31, a control that management fixes before year-end can support an unmodified opinion if it operates long enough to be tested. The financial statement audit is a different matter: control risk for revenue stays at the maximum for January through July, and the auditor designs substantive procedures that cover those months.

</MultipleChoice>

---

## Case: Bear Co. Order to Cash {/* #case-bear-co-order-to-cash */}

**Bear Co.**, an outdoor gear manufacturer, is a nonissuer audited by **Honeycomb & Hollow LLP** for the year ending December 31, 2026. It sells to about 600 retailers on credit. Revenue for January through October was \$66,000,000, and overall materiality is \$400,000. Revenue (occurrence, completeness, accuracy, cutoff) and receivables (existence, valuation) are significant, and revenue recognition is a presumed fraud risk ([Fraud Risk](../audit-planning-and-risk-assessment/fraud-risk.md#revenue-recognition-a-presumed-fraud-risk)). Bear Co. uses a packaged ERP system for orders, billing, receivables, and the general ledger, and a separate warehouse management system (WMS) for shipping.

### The Client's Process Narrative {/* #the-clients-process-narrative */}

Bear Co.'s process documentation says, in summary:

1. **Order entry.** Customer service clerks enter customer orders in the ERP at prices from the price master file, which only the pricing manager can change.
2. **Credit.** For customers in the "New" credit class (their first 12 months), the ERP holds any order that would take the balance over the credit limit until the credit manager releases or rejects it. She reviews established customers' limits once a year.
3. **Customer records and credits.** So customers get answers in one call, clerks update customer records, including billing addresses and the credit limits the credit manager sets. Clerks also issue credit memos for returns and disputes; those over \$2,500 need the sales manager's approval in the ERP.
4. **Shipping and billing.** The warehouse records each shipment in the WMS. A nightly interface sends shipments to the ERP, which invoices them at shipped quantities and order prices, dated with the ship date (terms are FOB shipping point), and posts the invoices.
5. **Unbilled shipments.** Each morning the ERP emails the billing supervisor a report of WMS shipments with no matching invoice. The supervisor clears each item and initials the report in a review log.
6. **Cash receipts.** The ERP matches lockbox payments to invoices. (Cash receipts controls have their own matrix.)
7. **Month-end close.** A staff accountant reconciles the receivables subledger to the general ledger, and the controller reviews and signs it. Manual journal entries to revenue need the controller's approval in the ERP. The revenue disaggregation note comes from the ERP's sales-by-product-line report.

```mermaid
flowchart TD
    A[/Customer<br/>purchase order/] --> B[Clerk enters<br/>sales order]
    M[(Price and<br/>customer master)] --> B
    B --> C{"Credit check<br/>(New class only)"}
    C -- Over limit --> D[Credit manager<br/>releases or rejects]
    C -- Passed or<br/>not checked --> E[Warehouse ships;<br/>WMS records it]
    D --> E
    E -- Nightly<br/>interface --> F[ERP creates invoice<br/>from shipment]
    F -.-> R[/Shipments not<br/>invoiced report/]
    F --> G[(AR subledger<br/>and GL)]
    CM[Clerk posts<br/>credit memo] --> G
    G --> H[Cash receipts<br/>matched to invoices]
    H --> K[Month-end close:<br/>reconciliation, entries]
    K --> L(Financial statements<br/>and disclosures)
```

<MultipleChoice>

Under Ursa Security's sales terms, title and control of goods pass to the customer when the goods leave Ursa's warehouse (FOB shipping point). Ursa's ERP creates each invoice from a confirmed shipment record, dates it with the ship date, and posts invoices to the ledger nightly. Which assertion about revenue does dating each invoice with the ship date most directly address?

- Classification
  > Classification concerns whether a sale is recorded in the proper account. The invoice date decides the period, not the account.
- Completeness
  > Completeness is addressed by controls that make sure every shipment is invoiced, such as a review of a report of shipments with no matching invoice.
- [o] Cutoff
  > Under FOB shipping point terms, control passes at shipment, so a sale belongs in the period in which the goods ship. Dating the invoice with the ship date records it in that period.
- Occurrence
  > Occurrence is addressed by creating invoices only from confirmed shipments, so that every recorded sale happened. The date determines when it is recorded.

Each feature of an automated invoicing control maps to an assertion. Invoicing only confirmed shipments addresses occurrence, billing shipped quantities at sales order prices addresses accuracy, and dating each invoice with the ship date addresses cutoff. Under FOB shipping point terms the sale belongs in the period the goods leave the warehouse, so a shipment on December 31 must be recorded as a December sale, whenever the invoice reaches the ledger.

</MultipleChoice>

<MultipleChoice>

At Grizzly Inc., customer service clerks enter sales orders. So that customers get answers in one call, the clerks also update customers' credit limits in the ERP when the credit manager emails an instruction, and no one compares the changes with her instructions. Which incompatible functions does the clerks' role combine?

- Custody of assets and recordkeeping
  > The clerks handle neither cash nor goods. Custody combined with recordkeeping is the classic theft risk, but it is not what this role combines.
- [o] Authorization and recordkeeping
  > A credit limit is authorization data: it decides which orders may be accepted. Clerks who can set limits and also enter orders can, in effect, authorize their own transactions.
- Authorization and custody of assets
  > The clerks do not handle the goods or the cash collected, so custody is not part of their role.
- None, since both duties are recordkeeping
  > Updating a credit limit looks like data entry, but the limit is what authorizes sales on credit. With no comparison to the credit manager's instructions, the clerks effectively hold that authority.

Segregation of duties separates authorization, recordkeeping, and custody of assets. Master data such as credit limits, prices, and vendor bank accounts carries authorization: whoever can change it decides which transactions the system accepts. Grizzly's clerks could raise a limit to push through an order the credit manager would refuse, so the role breaks the separation of authorization and recordkeeping. Restricting limit changes to the credit department, or having someone independent compare the change log with approved instructions, would fix the design.

</MultipleChoice>

### Walkthrough Notes: Sales Order SO-48213 {/* #walkthrough-notes-sales-order-so-48213 */}

On November 12, 2026, a senior on the engagement team walked one October sale through the process with the people who perform each step: an order from **Sun Bear Sporting**, a customer since 2019 in the "Established" credit class.

1. **Order.** Inspected purchase order SB-7731 (October 5) for 120 tents at \$185 (\$22,200) and 200 sleeping bags at \$64 (\$12,800), a total of \$35,000, and agreed it to sales order SO-48213 (October 6) and the prices to the price master. Asked a clerk to change the price on a new order before saving it; the field was locked. Inspected the ERP roles: only the pricing manager can change the price master.
2. **Credit.** Sun Bear's limit is \$150,000. Its open balance on October 6 was \$128,400, so the order raised its exposure to \$163,400, \$13,400 over the limit, yet the order was not held. Asked the credit manager what stops an established customer from exceeding its limit: nothing in the system, she said; she looks at the aging monthly and resets limits yearly. Inspected the ERP setting: the credit check is active for the "New" class only. Established customers made up \$61,750,000 of the \$66,000,000 of sales (93.6%).
3. **Customer records and credits.** Inspected the ERP role held by all customer service clerks: it allows maintaining customer master records (credit limits, billing addresses, terms) and creating credit memos that post without approval up to \$2,500. The change log shows a clerk raised Sun Bear's limit from \$120,000 to \$150,000 in March, supported by the credit manager's email. No one reviews the change log. Clerks issued 1,140 credit memos totaling \$1,236,000 from January through October; 1,052 of them, totaling \$842,300, were \$2,500 or less and posted without approval.
4. **Shipment and invoice.** Inspected WMS shipment SH-90417 and bill of lading BOL-77105 (October 8): 120 tents and 190 sleeping bags, with 10 bags backordered. Agreed them to invoice INV-301562 (October 8) for \$34,360: 120 × \$185 = \$22,200 plus 190 × \$64 = \$12,160, billed at the shipped quantity and the order prices. The other 10 bags shipped October 20 on invoice INV-301977 for \$640. Inspected the posting:

```journal
Oct 8, 2026
Dr. Accounts Receivable[a] 34,360
Cr. Sales Revenue[r] 34,360
```

5. **Unbilled shipments.** Asked for the October 8 shipments-not-invoiced report with the supervisor's initials. The review log's last entry is August 21, the former billing supervisor's last day. The report still goes each morning to her old email address, which no one reads, and her replacement (who started September 14) did not know it existed. It has gone unreviewed for 59 weekdays (August 24 through November 12). Ran the report as of November 12:

| Days since shipment | Shipments | Amount |
|---|---:|---:|
| 0-30 | 15 | \$63,550 |
| 31-60 | 19 | \$88,100 |
| Over 60 | 12 | \$60,800 |
| **Total** | **46** | **\$212,450** |

6. **Cash.** Inspected the lockbox file: Sun Bear paid \$34,360 on November 6, and the ERP matched it to INV-301562 automatically.
7. **Close and reporting.** Inspected the October receivables reconciliation: no difference; prepared November 4, signed by the controller November 7. Inspected the three October manual entries to revenue; each shows the controller's approval before posting. Traced the revenue account to net sales in the financial statement mapping, and the invoice to the sales-by-product-line report behind the disaggregation note; the report's October total agreed to the general ledger.

<MultipleChoice>

Polar Inc.'s ERP is designed to invoice each shipment at the quantity shipped and the price on the sales order. In a walkthrough, the auditor traces a sales order for 150 jackets at \$90 and 80 helmets at \$45. The warehouse shipped all 150 jackets and 60 helmets; the other 20 helmets are backordered. The customer's purchase order listed helmets at \$40, an outdated price that Polar's sales order corrected. If the control works as designed, what amount should the invoice for this shipment show?

- \$13,500
  > This bills only the jackets, as if a partly shipped line waited for the backorder. The control bills each shipment at the quantity actually shipped, including the 60 helmets.
- \$15,900
  > This prices the helmets at \$40 from the customer's purchase order. The control uses the sales order price, \$45.
- [o] \$16,200
  > The invoice bills the quantities shipped at the sales order prices: 150 × \$90 = \$13,500 plus 60 × \$45 = \$2,700.
- \$17,100
  > This bills all 80 helmets ordered. The 20 on backorder have not shipped, so billing them now would record a sale that has not occurred.

Reperforming an invoice in a walkthrough shows whether an automated billing control works as designed. Polar's control should bill the quantities that left the warehouse at the prices on the sales order: 150 × \$90 = \$13,500 for the jackets and 60 × \$45 = \$2,700 for the helmets, or \$16,200. The 20 backordered helmets are billed on a separate invoice when they ship. Billing shipped quantities addresses occurrence and accuracy, and billing at sales order prices addresses accuracy.

</MultipleChoice>

<MultipleChoice>

Kodiak Corp.'s ERP requires the sales manager's approval for any credit memo over \$1,000; smaller credit memos post as soon as a clerk enters them. From January through September, clerks issued 900 credit memos totaling \$1,000,000. Of these, 810, totaling \$450,000, were \$1,000 or less. Every credit memo over \$1,000 shows the sales manager's approval. Materiality is \$300,000. What should the auditor conclude about the approval control?

- [o] It is not effectively designed, since unapproved credits exceed materiality
  > Credits that need no approval have already reached \$450,000, one and a half times materiality, in nine months. Even operating exactly as configured, the control leaves a material amount of credits unauthorized.
- It is effectively designed, because each unapproved credit memo is immaterial
  > Small items add up. Whether a control is precise enough is judged against what it could let through in total, not one credit memo at a time.
- It is effectively designed but has not operated as designed during the year
  > The ERP enforces the threshold exactly as configured, and every credit memo over \$1,000 was approved. The weakness is the design, not a failure to operate.
- It has not been implemented, because most credit memos were never approved
  > The approval step exists and is used for every credit memo over \$1,000, so it is implemented. Implementing a deficient design does not cure it.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement. Kodiak's threshold leaves 810 of 900 credit memos (90%) and \$450,000 of \$1,000,000 (45%) approved by no one, and \$450,000 is 1.5 times materiality of \$300,000. That is a design deficiency affecting the occurrence and accuracy of credit memos, and so of net revenue, with an opportunity for fraud through a stream of small credits. Control risk stays at the maximum, and the auditor analyzes credit memos by clerk, customer, and amount, looking for clusters just under \$1,000.

</MultipleChoice>

### Risk and Control Matrix {/* #risk-and-control-matrix */}

| Ref | What could go wrong | Assertions | Control as documented |
|---|---|---|---|
| C1 | Orders billed at wrong prices | Accuracy | The ERP prices orders from the price master; clerks cannot change prices |
| C2 | Sales to customers who cannot pay | Valuation | The ERP holds New-class customers' orders over the limit for the credit manager |
| C3 | Unauthorized changes to customer records or unauthorized credits | Occurrence and accuracy (credit memos); valuation (receivables) | Clerks maintain customer records on the credit manager's instructions; credits over \$2,500 need sales manager approval |
| C4 | Billing for goods not shipped, at wrong quantities, or in the wrong period | Occurrence, accuracy, cutoff | The ERP invoices only confirmed shipments, at shipped quantities, dated at shipment |
| C5 | Shipments never billed | Completeness, cutoff | The billing supervisor reviews the daily shipments-not-invoiced report and clears every item |
| C6 | Subledger and ledger disagree | Completeness, accuracy | Monthly receivables reconciliation, reviewed by the controller |
| C7 | Unauthorized or wrong manual entries to revenue | Occurrence, accuracy, cutoff | The controller approves manual revenue entries in the ERP before they post |

| Ref | Automated or manual | Preventive or detective | Frequency | Evidence |
|---|---|---|---|---|
| C1 | Automated | Preventive | Each order | Configuration and roles |
| C2 | Automated, manual release | Preventive | Each order | Setting; release log |
| C3 | Manual, ERP workflow | Preventive | As needed | Change log; approvals |
| C4 | Automated | Preventive | Each shipment | Configuration; invoices agree to shipments |
| C5 | Manual, uses an ERP report | Detective | Daily | Initialed report in the log |
| C6 | Manual | Detective | Monthly | Signed reconciliation |
| C7 | Manual, ERP workflow | Preventive | Each entry | Approval record |

Before reading on, decide for each control whether it is effectively designed and whether it is placed in operation.

<MultipleChoice>

Honey Entertainment's ERP prices each sales order from a price master file, and customer service clerks cannot change the price on an order. Only the pricing manager can update the price master. Which evidence would the auditor most likely examine to evaluate the design and implementation of this control?

- The pricing manager's signature on each month's sales invoice register
  > The control is automated and leaves no signature. A signed register would be evidence of a different, manual control.
- [o] The ERP's pricing setup and the roles allowed to change prices
  > An automated control's evidence is in the system: the configuration that prices orders from the master file and the user roles that limit who can change prices, together with a test entry in the walkthrough.
- Written statements from the clerks that they do not change prices
  > Written statements are a form of inquiry. They do not show that the system actually prevents price changes.
- The controller's monthly review of gross margin by product line
  > A margin review is a separate, less precise detective control. It is not evidence about how the ERP sets prices.

The evidence an auditor examines depends on the kind of control. A manual control often leaves a signature, initials, or a log; an automated control's evidence is in the system, in its configuration and its user roles, and can be confirmed in a walkthrough by trying a transaction the control should stop, such as a price change on a new order. Because an automated control is only as reliable as the general IT controls that protect its settings, the auditor also considers who can change the price master and the configuration.

</MultipleChoice>

<MultipleChoice>

Each month at Panda Industries, a staff accountant reconciles the accounts receivable subledger to the general ledger control account, and the controller reviews and signs the reconciliation. Which error would this control most likely detect?

- A shipment that the interface never sent to the ERP for invoicing
  > A shipment that was never invoiced is in neither the subledger nor the ledger, so the two still agree.
- An invoice billed to a customer at an outdated price
  > The wrong price flows into both the subledger and the ledger, so the reconciliation shows no difference.
- [o] A batch of invoices posted to the subledger but not to the ledger
  > A reconciliation finds differences between two records of the same balance. Invoices that reached the subledger but not the ledger create exactly such a difference.
- A sale approved for a customer that had exceeded its credit limit
  > The sale is recorded in both records at the same amount. Whether the customer can pay is a valuation question that credit controls address.

A subledger-to-ledger reconciliation compares two records of the same balance, so it detects errors that make them disagree, such as a batch posted to one and not the other or a manual entry to the control account with no subledger detail. It cannot detect errors that reach both records the same way, such as a wrong price, or transactions that reach neither, such as an unbilled shipment. That is why a sound order-to-cash process pairs it with controls over pricing, credit, and the completeness of billing.

</MultipleChoice>

### Solution {/* #solution */}

| Ref | Effectively designed? | Placed in operation? | Conclusion |
|---|---|---|---|
| C1 | Yes | Yes | Effectively designed and implemented |
| C2 | No | Yes, as designed | Design deficiency |
| C3 | No | Yes, as designed | Design deficiency |
| C4 | Yes | Yes | Effectively designed and implemented |
| C5 | Yes | No, not since August 21 | Deficiency in operation |
| C6 | Yes | Yes | Effectively designed and implemented |
| C7 | Yes | Yes | Effectively designed and implemented |

**C1 and C4: automated pricing and invoicing.** Both address their risks directly, cover every order and shipment, and leave no room for a clerk's judgment, so they are effectively designed. The walkthrough saw both work on a current transaction (the locked price field, and an invoice for the 190 bags shipped rather than the 200 ordered), so they are placed in operation. Their reliability for the rest of the year depends on the ERP's general IT controls, especially over who can change the price master and the invoicing setup. If those ITGCs are tested and effective, the walkthrough can also serve as the test of operating effectiveness of these automated controls, and the team can reduce its testing of invoice prices and quantities. Note C4's limit: it can bill only shipments that reach the ERP.

**C2: credit check, a design gap.** The check works as configured, so it is implemented, but implementing a deficient design does not help. It covers only New-class customers, 6.4% of sales; even operating perfectly, it leaves 93.6% of sales unchecked, as the walkthrough order showed by going \$13,400 over its limit without a hold. The monthly look at the aging is no substitute: it comes after the goods ship and does not compare balances with limits. Sales to customers who cannot pay affect the **valuation** of receivables and the allowance (and, since ASC 606 requires collection to be probable for a contract to exist, can raise occurrence questions). For the data, the credit limits in the master file go unused for most customers, so no one knows who is over the limit. Response: control risk at the maximum for valuation; at year-end, compare every customer's balance with its limit using data analytics (after agreeing the limits to the credit manager's approvals, because of C3), examine cash received after year-end from over-limit and past-due customers, and expand the work on the [allowance](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#the-allowance-for-credit-losses).

**C3: customer records and credit memos, a design gap.** The clerks' role combines recording transactions (orders and credits) with control over the data that authorizes them (credit limits) and over where each customer's statement goes (billing addresses), and no one reviews the change log. That breaks the separation of authorization and recordkeeping ([Segregation of Duties](./coso-framework.md#segregation-of-duties)). Small credits are approved by no one: 92.3% of credit memos by count and 68.1% by amount, \$842,300 so far, more than twice materiality. A clerk could raise a limit to push through an order the credit manager would refuse, or give a cooperating customer a stream of small credits and change its billing address so its statements never show them. The role works as designed, so it is implemented; the design is the problem. It affects the occurrence and accuracy of credit memos (and so of net revenue) and the valuation of receivables, with a fraud risk on top, and it makes the customer master file (which feeds the credit check, customer statements, and the auditor's own confirmations) unreliable as a record of what was authorized. Response: control risk at the maximum; analyze all credit memos by clerk, customer, and amount, looking for clusters just under \$2,500 and credits after year-end; vouch a sample to return receipts and dispute files; review the change log for address or limit changes followed by credits; and verify [confirmation](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#confirming-receivables) addresses independently of the master file.

**C5: unbilled shipments review, an implementation failure.** The design is sound: a daily comparison of every WMS shipment with the ERP's invoices, reviewed by someone outside the warehouse, with every item cleared, would catch shipments lost in the interface (provided the report itself is complete and accurate, which the team would test before relying on it). But it has not been placed in operation since August 21, and 46 shipments totaling \$212,450, 53.1% of materiality, are unbilled, 31 of them (\$148,900) for more than 30 days. This deficiency in operation affects the **completeness** and **cutoff** of revenue and receivables, and the monthly reconciliation (C6) cannot catch it, because an unbilled sale is in neither the subledger nor the ledger. The potential misstatement is larger than what was found: Bear Co. ships about \$304,000 on an average weekday (76% of materiality), so an interface failure in late December could understate revenue materially. Response: ask management to bill the 46 shipments and assign the review; at year-end, match the full year's WMS shipments to ERP invoices with data analytics (after testing the completeness of the WMS data), expand [cutoff](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#cutoff) testing, and accumulate any shipments still unbilled as misstatements. Even if the review resumes in November, it cannot be relied on for the year.

**C6 and C7: reconciliation and journal entry approval.** Both are effectively designed and were seen operating on October items; C7 is one of the journal entry controls AU-C 315 requires the auditor to evaluate in every audit. Because both are manual and the team saw one month, reliance would require testing a sample of months and entries.

**Severity and communication.** The deficiencies are evaluated alone and in combination, since C2 and C3 both affect the valuation of receivables and C3 also undermines C2. The final evaluation waits for the year-end results, but the facts already point well beyond minor deficiencies: C5 has let \$212,450 of revenue go unrecorded and could let a material amount through near year-end, and C3 leaves more than twice materiality in credits unapproved, with an opportunity for fraud. Significant deficiencies and material weaknesses are communicated in writing to those charged with governance ([Communicating Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#communicating-deficiencies)). Were Bear Co. an issuer in an integrated audit, the team would also test operating effectiveness over all relevant assertions, and C2, C3, and C5 would count against the opinion on internal control unless fixed and tested before December 31.

<MultipleChoice>

Cub Entertainment's warehouse system sends each day's shipments to the ERP in a nightly interface, and the ERP invoices them and posts the invoices to the receivables subledger and the general ledger. In March, the interface failed on two nights, and those shipments were never invoiced. Which of the following controls would most likely detect the problem?

- The monthly reconciliation of the receivables subledger to the general ledger
  > An unbilled shipment is in neither the subledger nor the ledger, so the two still agree. The reconciliation cannot find a sale that was never recorded.
- The controller's approval of manual journal entries to revenue before posting
  > This control addresses entries that someone makes, not transactions that never reach the system.
- The ERP's automatic matching of customer payments to open invoices
  > Customers rarely pay invoices they never received, and payment matching works only on invoices that exist.
- [o] A daily review of a report of shipments that have no matching invoice
  > Comparing every shipment in the warehouse system with the ERP's invoices finds shipments lost in the interface, which addresses the completeness of revenue and receivables.

A completeness risk needs a control that starts from the population that should have been recorded. A report of shipments with no matching invoice compares the warehouse system, where every shipment is recorded, with the ERP's invoices, so a failed interface shows up as unmatched shipments. Controls that work only on recorded data, such as a subledger-to-ledger reconciliation, cannot detect transactions that never reached the ledger, as the Bear Co. case shows with its unbilled shipments.

</MultipleChoice>

<MultipleChoice>

At Kodiak Corp., customer service clerks can change customers' billing addresses in the ERP and can issue credit memos of up to \$2,000 without approval, and no one reviews the change log. The auditor plans to confirm accounts receivable at year-end. Which procedure is most important in carrying out the confirmations?

- [o] Verifying addresses independently of the customer master file
  > Clerks who can change billing addresses could redirect a confirmation to a cooperating party, so the auditor checks addresses against independent sources, such as the customer's website or other public records.
- Sending the confirmations to the addresses in Kodiak's customer master file
  > The master file is exactly what the clerks can change without review, so its addresses cannot be trusted for this purpose.
- Using negative confirmations, which customers return only when they disagree
  > Negative confirmations give less persuasive evidence and suit only low-risk balances. A clerk-altered address would also mean the customer never sees the request.
- Having Kodiak's clerks mail the confirmations and collect the customers' replies
  > The auditor must keep control of confirmation requests and replies. Letting the clerks handle them would give the people who could conceal a misstatement the chance to intercept them.

When clerks can both change customer records and issue credits, a clerk could give a cooperating customer a stream of small credits and change its billing address so that its statements never show them. The same weakness makes the customer master file unreliable as a source of confirmation addresses. The auditor responds by verifying addresses independently of the master file and keeping control of the requests and replies, alongside an analysis of credit memos by clerk, customer, and amount.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Business process** | Initiate, authorize, record, process, report; transaction-level (information-processing) controls operate inside it |
| **Significant processes** | Start from significant accounts and relevant assertions; include indirect data flows, hand-offs, and the financial close |
| **Documentation** | Narratives, flowcharts, and process diagrams that show systems, hand-offs, and control points |
| **Walkthrough** | One transaction from origination to the statements with the entity's own documents and IT; inquiry plus observation, inspection, and reperformance; probing questions |
| **Standards** | AU-C 315: evaluate design and determine implementation of identified controls with more than inquiry; AS 2110.37-.38; AS 2201.34-.38 in an integrated audit |
| **Placed in operation** | The same as implemented: the control exists and is in use |
| **What could go wrong** | Ties each step to an assertion and to the completeness, accuracy, and reliability of data |
| **Controls** | Authorization, verification, reconciliation, physical and logical, segregation of duties; automated controls rely on ITGCs; report-based controls need reliable reports |
| **Conclusion** | Design first (risk, coverage, precision, timing, performer, information, follow-up), then implementation; a "no" is a deficiency, with control risk at the maximum and more substantive work |
| **Limit** | Design and implementation are not operating effectiveness, except for automated controls with effective ITGCs (AICPA) or possibly lower-risk controls (PCAOB) |

---

## Practice Questions {/* #practice-questions */}

1. **Panda Industries**' AP supervisor explains in detail how she investigates every invoice the three-way match rejects, and the auditor records her explanation in a narrative. Has the auditor determined that the control is implemented?

2. **Grizzly Inc.**'s ERP blocks invoices that fail the three-way match, but an AP clerk can release a blocked invoice by entering a reason code, and no one reviews the releases. What could go wrong, which assertions are affected, and what does it mean for the data?

3. **Polar Inc.**'s controller reviews monthly revenue by region against budget and investigates any variance over \$500,000. Materiality is \$300,000. Is this control effectively designed to detect material misstatements of revenue? Why?

4. At **Sloth Security**, every change to a vendor's bank account must be approved in the ERP by the AP manager, who cannot make changes herself and approves only after calling the vendor at the phone number on file. The auditor inspected the most recent change, which showed her approval and callback note before the change took effect, and watched a pending change stay inactive until approved. Is the control effectively designed and implemented? What does the conclusion not tell the auditor?

5. **Cub Entertainment**'s documented control requires the warehouse manager to compare monthly counts of high-value items with the perpetual records and sign the count sheets. The last three months' sheets are signed. Asked how she does it, the manager says the stock clerk, who also maintains the perpetual records, counts and prepares the sheets, and she signs without checking. Is the control effectively designed and placed in operation?

6. **Honey Entertainment** is a nonissuer. In the walkthrough, the auditor inspected the ERP's setup and watched the system reject a duplicate invoice the AP clerk entered. The ERP's ITGCs have been tested and are effective for the year. Can the walkthrough serve as the test of operating effectiveness of the duplicate check for the year? Would the answer be the same for the AP supervisor's monthly review of vendor statement reconciliations, also seen in the walkthrough?

7. In the Bear Co. case, management reconfigures the credit check on December 1 so that it covers every customer. Can the auditor conclude that C2 is effectively designed and implemented, and rely on it for the valuation of receivables at December 31?

:::tip[Answers]

1. **No.** Inquiry alone does not establish implementation under AICPA or PCAOB standards. The auditor must corroborate it, for example by inspecting a recently investigated rejection or observing her clear the exception queue.

2. A clerk could release payment for goods never received, at the wrong price, or twice, affecting the **occurrence** and **accuracy** of purchases and payables and opening a door to theft. Because an unreviewed override can bypass the automated match, the control as a whole is **not effectively designed**, and an invoice's "matched" status no longer means it matched. A sound design limits overrides to a supervisor and has someone independent review an override report.

3. **No.** The threshold is above materiality, so a misstatement of \$300,000 to \$500,000 in a region need not trigger any investigation, and a budget is an imprecise expectation anyway. The review is not precise enough to address an assertion-level risk, though it may still be useful entity-level monitoring.

4. **Yes, on both counts.** The control is preventive, covers every change because the system enforces it, uses an approver who cannot make changes, and includes a callback that would expose a fraudulent request. Inspection and observation of current items show it is implemented. The conclusion does not show that the control **operated effectively throughout the year**: it is a manual approval, so reliance requires testing a sample of changes across the period, and it rests on ITGCs that keep anyone from bypassing the workflow.

5. **The documented design is reasonable, but the control is not placed in operation.** The comparison is meant to be an independent check of the records against the goods. In practice the person who keeps the records does the counting and the manager's signature is not a review, so the control is not performed as designed (a deficiency in operation). The signatures suggested it worked; the probing question exposed the gap. Control risk for inventory existence goes to the maximum, and the auditor does more substantive work at the year-end count.

6. **Yes for the duplicate check.** Under AU-C 315, design and implementation procedures on an automated control can serve as its test of operating effectiveness for the period if they meet the requirements of a test of controls and the ITGCs provide for its consistent operation, as they do here. **No for the monthly review.** Seeing a manual control performed once says nothing about the other months, so the auditor would test a sample of months. (Under PCAOB standards, a walkthrough might suffice for a lower-risk control.)

7. **Not on its own.** The auditor can evaluate the new setting's design and implementation, for example by inspecting it and walking an established customer's over-limit order through, and relying on it would also take a test of its operation in December. But a check that started on December 1 does nothing about balances customers had already run up, including amounts past due from earlier in the year. And the design stays weak while clerks can change the limits it checks against (C3): a check against a limit the clerk can raise is not independent. Control risk for valuation stays at the maximum, and the planned substantive work on the balances and the allowance goes ahead.

:::
