---
uid: isc-business-process-models
---

# Business Process Models

Every accounting process exists in two versions: the one in the documentation and the one people actually run. The flowchart says the accounts payable clerk matches every invoice to a purchase order and a receiving report; the clerk, short on time, matches only the large ones. A **business process model** is a picture of how a process is supposed to work: its steps, decisions, documents, data, and the people or systems that perform each step. Process owners read models to find waste, internal auditors and IT auditors to find missing controls, and external auditors to confirm their understanding of the processes that feed the financial statements.

The ISC blueprint tests this from three directions, two at the **Analysis** skill level and one at **Application**:

- **Analysis** (data management): "Investigate a business process model (e.g., flowchart, data flow diagram, business process model and notation (BPMN) diagram) to identify potential improvements."
- **Analysis** (enterprise and accounting information systems): "Reconcile the actual sequence of steps and the information, documents, tools and technology used in a key business process of an accounting information system (e.g., sales, cash collections, purchasing, disbursements, human resources, payroll, production, treasury, fixed assets, general ledger, reporting) to the documented process (e.g., flowchart, business process diagram, narrative)."
- **Application** (enterprise and accounting information systems): "Determine potential changes to business processes to improve the performance of an accounting information system (e.g., robotic process automation, outsourcing, system changes)."

This chapter follows one running case, the purchase-to-pay process at **Polar Inc.** It draws a piece of that process in each of the three notations, gives a checklist for reading a model, explains how a walkthrough reconciles the observed process to the documented one, and compares the ways to improve a process, with their costs and controls. It closes with the full case, a summary, and practice questions. The business processes an AIS supports, and the controls over its processing, are in [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md).

---

## The Running Case {/* #the-running-case */}

**Polar Inc.** runs its accounting in an ERP system. **Purchasing** sets up vendors in the vendor master file and issues purchase orders (POs), and **Receiving** records a receipt against the PO when goods arrive. **Accounts payable (AP)** records each vendor invoice and performs the **three-way match**, comparing the invoice with the PO and the receipt so that Polar pays only for goods it ordered and received, at the agreed price. AP handles about 1,500 invoices a month (18,000 a year), worth about \$7.8 million a month, and clerk time costs \$40 an hour. The next section draws one small piece of this process three ways: recording a vendor invoice and matching it before payment.

---

## Three Ways to Draw a Process {/* #three-ways-to-draw-a-process */}

Each notation answers a different question, compared in a table at the end of this section. Mermaid, which draws this book's diagrams, has no BPMN and lacks a few flowchart symbols, so each key below says where a diagram approximates the standard.

### Flowcharts {/* #flowcharts */}

A **flowchart** shows a process as steps connected by arrows, with the documents, records, and decisions along the way. A **document flowchart** follows documents as they move among departments, usually drawn with one column per department. A **system flowchart** shows inputs, computer processing, files, and outputs. Most flowcharts in audit files mix the two, as this one does.

| Symbol | Meaning | Drawn here as |
|---|---|---|
| **Document** | An invoice, report, or other document | A shape with a wavy bottom |
| **Manual input** | Data keyed in by a person | A shape with a sloped top |
| **Process** | A step performed by a computer | Rectangle |
| **Manual operation** | A step performed by hand | Trapezoid, wide side up |
| **Decision** | A question that splits the flow | Diamond |
| **Database** | Data kept in a database or on disk | Cylinder |
| **Offline file** | Paper filed away, marked A, N, or D (alphabetical, numerical, or by date) | Inverted triangle (not used below) |
| **Terminal** | The start or end of the process | Rounded-end box (not used below) |
| **On-page connector** | The flow continues elsewhere on the page | Small circle with a letter |
| **Off-page connector** | The flow continues on another page | A pentagon shaped like home plate, which Mermaid lacks; here, the small circle |

```mermaid
flowchart TB
    A@{ shape: doc, label: "Vendor<br/>invoice" } --> B@{ shape: sl-rect, label: "Clerk keys<br/>invoice" }
    B --> C["ERP compares<br/>invoice, PO,<br/>and receipt"]
    D[("PO and<br/>receipt data")] --> C
    C --> E{"Match?"}
    E -->|Yes| F[("Open<br/>payables")]
    E -->|No| G@{ shape: doc, label: "Exception<br/>report" }
    G --> H[/"Buyer<br/>resolves"\]
    H --> C
    F --> I(("A"))
    classDef plain fill:transparent
    class A,B,G plain
```

The clerk keys each invoice (manual input), and the ERP system compares it with the PO and receipt data in its database (a process). Matched invoices go to the open payables file; mismatches print on an exception report, which the buyer resolves by hand before the invoice is matched again. Connector A continues on the cash disbursements flowchart. Every manual step is a chance for error and delay, and every arrow pointing back up the page is rework.

### Data Flow Diagrams {/* #data-flow-diagrams */}

A **data flow diagram (DFD)** shows how data moves, not the order in which things happen. It has only four elements:

| Element | What it is | Drawn here as |
|---|---|---|
| **External entity** | A person, organization, or system outside the process that sends or receives data | Rectangle |
| **Process** | Work that transforms data, numbered 1, 2, 3 | Rounded rectangle |
| **Data store** | Data at rest: a file, table, or database | Two parallel lines |
| **Data flow** | Data moving between the other elements | Arrow labeled with what moves |

Drawing styles differ only in shapes (Gane and Sarson draw processes as rounded rectangles, Yourdon and DeMarco as circles). A **context diagram** shows the whole process as one process, numbered 0, with the external entities around it. It marks the system's boundary: what comes in and what goes out.

```mermaid
flowchart LR
    V["Vendor"] -->|Invoice| P("0<br/>Approve vendor<br/>invoices")
    U["Purchasing"] -->|PO and receipt| P
    P -->|Exception| U
```

A **level 0** diagram opens that process into its main processes and adds the data stores. (Some texts call these two levels 0 and 1 instead.) Its inputs and outputs must match the context diagram's, a rule called **balancing**: the invoice still comes from the vendor, and the exception still goes to Purchasing.

```mermaid
flowchart LR
    V["Vendor"] -->|Invoice| P1("1<br/>Record<br/>invoice")
    D1@{ shape: datastore, label: "D1 Vendor master" } -->|Vendor<br/>data| P1
    P1 -->|Invoice<br/>data| P2("2<br/>Match<br/>invoice")
    U["Purchasing"] -->|PO and<br/>receipt| P2
    P2 -->|Exception| U
    P2 -->|Approved<br/>invoice| D2@{ shape: datastore, label: "D2 Open payables" }
```

Every data flow starts or ends at a process, so data never moves directly between two entities, two data stores, or an entity and a data store. A process with inputs but no output is a **black hole**, and one with outputs but no inputs is a **miracle**; either is an error in the diagram or a sign of a pointless step. Because a DFD shows no sequence or decisions, it cannot show whether the match comes before payment or whether anyone approves anything. Use a flowchart or BPMN diagram for control questions, and a DFD to see what data each process uses and where it is kept.

### BPMN Diagrams {/* #bpmn-diagrams */}

**Business Process Model and Notation (BPMN)** is a standard maintained by the Object Management Group and also published as an ISO standard. Many process-mapping and workflow tools use it.

| Element | Meaning | Standard symbol |
|---|---|---|
| **Pool** | A participant, such as a company or a vendor | A large rectangle with the participant's name |
| **Lane** | A role or system within a pool | A band across the pool |
| **Event** | Something that happens, such as a start or an end | A circle: thin border to start, thick border to end |
| **Activity** | Work performed | A rounded rectangle |
| **Gateway** | A point where the flow splits or merges | A diamond, marked X for an either-or choice |
| **Sequence flow** | The order of activities within a pool | A solid arrow |
| **Message flow** | Communication between pools | A dashed arrow starting from a small circle |

```mermaid
flowchart LR
    V["Vendor"]
    subgraph POLAR["Polar Inc."]
        subgraph CLERK["AP clerk"]
            S((" ")) --> T1("Enter<br/>invoice")
        end
        subgraph ERP["ERP system"]
            T2("Match to PO<br/>and receipt") --> G{"Match?"}
            G -->|Yes| T3("Post to<br/>payables") --> E((" "))
        end
        subgraph BUYER["Buyer"]
            T4("Resolve<br/>exception")
        end
    end
    V -.->|Invoice| S
    T1 --> T2
    G -->|No| T4
    T4 --> T2
    classDef endEvent stroke-width:3px
    class E endEvent
    style POLAR fill:transparent
    style CLERK fill:transparent
    style ERP fill:transparent
    style BUYER fill:transparent
```

The vendor is its own pool, so its invoice arrives by a message flow that triggers the start event, and sequence flows carry the work between lanes to the end event. Lanes are what make BPMN useful to an auditor: each activity sits in the lane of the role that performs it, so who does what, and whether one role does too much, is visible at a glance. Because Mermaid has no BPMN, this diagram is an approximation: the pool and lanes are boxes Mermaid arranges as it likes rather than parallel bands, the message flow is dotted without its starting circle, and the gateway's question sits inside the diamond instead of beside an X.

### Which Notation Answers Which Question {/* #which-notation-answers-which-question */}

| Question | Best notation |
|---|---|
| In what order do the steps happen, and where are the decisions? | Flowchart or BPMN |
| Who performs each step, and are incompatible duties separated? | BPMN lanes, or a flowchart in department columns |
| Which documents are created, and where do they go? | Document flowchart |
| What data does each process read and write, and where is it kept? | DFD |
| What crosses the boundary between the company and outsiders? | DFD context diagram, or BPMN message flows |

---

## Reading a Model for Improvements {/* #reading-a-model-for-improvements */}

To investigate a model, ask of each step whether it adds value, whether it is controlled, and whether it could be done faster, cheaper, or with less risk. The middle column of this checklist says how each problem shows on the page, because on the exam the diagram may be all you have.

| Look for | How it shows on the diagram | Typical improvement |
|---|---|---|
| **Bottlenecks and waiting** | Many flows converge on one step or person; a queue or batch step | Add capacity, automate, or route work by rules |
| **Manual re-keying** | Manual input of data that already exists electronically | Capture the data once |
| **Duplicate data entry** | The same data keyed into two places | Eliminate the second entry |
| **Loops and rework** | Arrows back to an earlier step | Fix the cause upstream; measure the loop |
| **Missing controls** | No approval before a commitment or payment, no reconciliation between systems, no input check | Add the control |
| **Segregation of duties** | One lane holds authorization, recording, and custody for the same asset | Move a duty; restrict system access to match |
| **Single points of failure** | One person or system on the only path | Cross-train, document, add a backup |
| **Documents never used** | A document or report with no arrow leaving it | Stop producing it |
| **Steps with no output** | A process with no arrow out | Remove it, or connect it to its user |
| **Data stores with no owner** | A file several roles use, with no one responsible | Assign a [data owner](./data-management.md#the-data-life-cycle), or move the data into the system |

The checklist already raises two questions about the diagrams above. The flowchart's loop from the buyer back to the match is rework: if 225 of the 1,500 invoices a month (15%) fail the first match, someone should ask why (out-of-date PO prices? partial shipments?) instead of simply staffing the exception queue. And the DFD shows that recording an invoice reads the vendor master file, so whoever can change that file can change whom Polar pays. No diagram shows who that is. The walkthrough must find out, judged against [segregation of duties](../../aud/internal-control/coso-framework.md#segregation-of-duties): authorization, recording, and custody kept apart.

---

## Reconciling the Observed Process to the Documented Process {/* #reconciling-the-observed-process-to-the-documented-process */}

Documentation drifts: people leave, systems change, volume grows, and shortcuts become habits. The reconciliation task compares the process as it really runs (its steps, information, documents, tools, and technology) with the documented process, whether that is a flowchart, a business process diagram (often in BPMN), or a **narrative** that describes the steps, controls, and people in words.

### The Walkthrough {/* #the-walkthrough */}

The tool is a **walkthrough**, following a transaction through the process from start to finish. The reviewer:

1. Lists each step, document, system, and control the documentation describes.
2. Selects a real transaction, or one for each significant variation (such as a small and a large invoice), and traces it from initiation through processing, recording, and reporting.
3. At each step, asks the person who performs it what they do and what they do when something is wrong, and inspects the evidence: the document, the screen, the log, the approval.
4. Compares each observed step, document, person, and tool with the documentation, and records every difference and its cause.

Inquiry alone is not enough, because people describe a process the way it is supposed to work; observation and inspection show what actually happens. Auditors use the same technique in a financial statement audit, as [Business Processes and Walkthroughs](../../aud/internal-control/business-processes-and-walkthroughs.md#performing-a-walkthrough) explains, and ISC applies it to [change management](../information-systems/change-management.md#walking-through-the-change-management-process).

Record each difference as a row of a **reconciliation table**: the documented step (with a reference), the observed step and the evidence seen, the difference, its cause (ask; do not guess), the risk it creates, its classification, and a recommendation with an owner. When the table gets too wide, keep cause, risk, and recommendation in notes numbered to match the rows, as the case below does.

### Deciding What Each Difference Means {/* #deciding-what-each-difference-means */}

Not every difference is a problem, and problems differ in kind. Two questions sort them. Does the difference affect a control, a step that prevents or detects an error or fraud? If it does, would the control as documented address the risk if people performed it?

| Classification | Test | Response |
|---|---|---|
| **Documentation update** | The process changed for an acceptable reason, and the risk is still covered | Update the documentation; assess and test any new control |
| **Inefficiency** | A step that adds cost or delay but no control | Eliminate, combine, or automate it |
| **Control gap** | No control addresses a risk: none was designed, the documented one was never put in place, or it would fail even if performed perfectly | Add or redesign a control |
| **Deviation** | A well-designed control is not performed, or not as designed | Enforce it; find out why and how often it was skipped |

A control gap is a deficiency in **design** and a deviation a failure in **operation**, the distinction drawn in [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md#telling-them-apart). One difference can be both: an approval given by email instead of in the system is a deviation, and if the system lets the invoice be released without it, that is a control gap too.

**Example:** Polar Inc.'s internal auditors walk through purchasing and find three differences. The flowchart requires a purchasing manager's approval for POs over \$20,000, but a buyer issued a \$24,000 PO on her own authority while the manager was on leave: a **deviation**. Neither the flowchart nor the buyers look for a large purchase split into several POs under \$20,000: a **control gap**, which a monthly report of same-day POs to one vendor would close. And the flowchart shows paper requisitions, but since 2025 requisitions have been approved in ERP workflow, a stronger control: a **documentation update**.

### What a Walkthrough Does Not Show {/* #what-a-walkthrough-does-not-show */}

A walkthrough shows how a process works and whether a control has been implemented. It does not show that the control operated throughout a period: one invoice matched correctly in November says nothing about the other 17,999 that year. That takes testing a sample over the period, or testing an automated control along with the IT general controls that keep it from changing. A walkthrough that finds a deviation, though, already shows the control failed at least once; the next question is how often.

---

## Choosing Improvements {/* #choosing-improvements */}

Once the problems are known, the Application task asks what to change. Consider the options roughly in this order:

- **Eliminate steps.** Remove what adds nothing: a report nobody reads, a spreadsheet that duplicates the system. Confirm first that the step is not a control, and eliminate before you automate, since automating a useless step only makes it faster.
- **Configure the system you have.** Most ERP systems can capture invoice data from electronic invoices and scans, run the three-way match within a tolerance, route approvals through workflow (on a phone too), block payment until approval is recorded, and enforce segregation of duties through roles. The control then lives in the system of record, with an audit trail, under the same IT general controls as the rest of the ERP.
- **Robotic process automation (RPA).** Software bots perform repetitive, rule-based tasks through screens and files the way a person would. RPA suits stable, high-volume work between systems that cannot be connected directly, but a bot breaks when the screens it reads change, and it repeats a flawed process faithfully.
- **Outsourcing and shared services.** A service organization, or an internal shared-service center serving several business units, can cut cost through scale. The company keeps responsibility for the process.
- **System changes.** A new system, module, or interface can remove whole categories of manual work, at the price of project and [conversion](../information-systems/change-management.md#system-conversion-approaches) risk.

| Change | Controls it needs |
|---|---|
| Eliminate a step | Confirm the step was not a control; update the documentation |
| Configure the ERP | [Change management](../information-systems/change-management.md#configuration-parameters) over the configuration; roles that separate duties; tests of each automated control |
| RPA | A bot account of its own with [least privilege](../security/mitigation.md#least-privilege-zero-trust-allowlisting-and-need-to-know); change management over the bot's rules; monitoring of its output and exceptions |
| Outsource | Due diligence and service levels; a SOC 1® Type 2 report; the [complementary user entity controls](../soc-engagements/planning-and-performing-soc-engagements.md#complementary-user-entity-controls-cuecs) it assumes |
| Change systems | Project governance, testing, controls over data conversion, review after go-live |

### Comparing Costs and Benefits {/* #comparing-costs-and-benefits */}

Suppose Polar Inc. wants to cut the cost of entering and matching its 18,000 invoices a year. Done by hand as documented, entry takes 5 minutes an invoice and the match 6 more: 3,300 hours a year, or \$132,000 at \$40 an hour. Three options are on the table:

- **A. RPA.** A bot performs the match. 85% of invoices match, and clerks work the other 225 a month at 6 minutes each and still key every invoice: 1,770 hours a year. The bot costs \$20,000 to build and \$12,000 a year.
- **B. ERP configuration.** The ERP's invoice-capture module reads electronic invoices and scanned PDFs, and its own match runs on every invoice. Clerks check the captured data (1 minute an invoice) and work the same exceptions: 570 hours a year. Setup costs \$40,000, and the module \$18,000 a year.
- **C. Outsourcing.** A provider enters and matches invoices at \$4.00 each (\$72,000 a year). Polar keeps 240 hours a year of oversight: exceptions, the vendor master file, and the provider's SOC 1® report. The move costs \$15,000.

| Option | Annual cost | Annual saving | One-time cost | 3-year net benefit |
|---|---:|---:|---:|---:|
| Manual, as documented | \$132,000 | | | |
| A. RPA | \$82,800 | \$49,200 | \$20,000 | \$127,600 |
| B. ERP configuration | \$40,800 | \$91,200 | \$40,000 | \$233,600 |
| C. Outsourcing | \$81,600 | \$50,400 | \$15,000 | \$136,200 |

Annual cost is clerk hours at \$40 plus the option's fees; the 3-year net benefit is three years of savings less the one-time cost. All three pay back within six months (A in 4.9, B in 5.3, C in 3.6), so payback does not decide. Option B saves the most, and it alone captures each invoice once and keeps the match, the approval, and their evidence in the ERP system. Option A leaves the keying and adds a bot to maintain that does what the ERP can do itself. Option C saves less and makes Polar depend on a provider whose controls it must still monitor. Exam questions rarely turn on arithmetic alone: the best answer usually removes the root cause and keeps the control in the system of record, with the new controls the change requires.

---

## Case: Polar Inc. Purchase to Pay {/* #case-polar-inc-purchase-to-pay */}

In November 2026, Polar Inc.'s internal audit team, joined by an IT auditor, walks through accounts payable to reconcile the process to its documentation and recommend improvements. Try the reconciliation yourself before reading the solution.

### The Documented Process {/* #the-documented-process */}

Polar Inc.'s narrative, last revised in February 2025, reads:

> 1. The vendor master team in Purchasing sets up vendors and changes vendor details, including bank accounts, after verifying the vendor's tax ID and calling the vendor back at a number already on file. AP staff have view-only access to the vendor master file.
> 2. Buyers issue approved POs in the ERP system. Receiving records a receipt against the PO when goods arrive.
> 3. Vendors email invoices to the AP mailbox. An AP clerk keys each invoice into the ERP system.
> 4. The clerk performs a three-way match of every invoice against the PO and the receipt. Differences over 2% go back to the buyer.
> 5. Invoices over \$10,000 route through ERP workflow to the AP manager, who approves them in the ERP system. An invoice cannot be released for payment without the required approval.
> 6. Each Thursday the ERP system prints checks for invoices due. The controller reviews the check register and signs each check, and AP mails the checks.
> 7. The senior accountant reconciles the AP subledger to the general ledger each month.

The flowchart in the same file, with a box for each group in place of columns:

```mermaid
flowchart TB
    subgraph PUR["Purchasing"]
        P1["Set up or<br/>change vendor"] --> VM[("Vendor<br/>master")]
        P2["Issue PO,<br/>record receipt"] --> PR[("POs and<br/>receipts")]
    end
    subgraph AP["AP clerk"]
        A1@{ shape: doc, label: "Vendor<br/>invoice" } --> A2@{ shape: sl-rect, label: "Key invoice<br/>into ERP" }
        A2 --> A3["Three-way<br/>match, every<br/>invoice"]
        A3 --> A4{"Over<br/>$10,000?"}
    end
    subgraph MGT["AP manager and controller"]
        M1["Manager<br/>approves<br/>in ERP"]
        M2[/"Controller<br/>signs check"\]
        M2 --> M3@{ shape: doc, label: "Check to<br/>vendor" }
    end
    VM --> A2
    PR --> A3
    A4 -->|Yes| M1
    M1 --> M2
    A4 -->|No| M2
    classDef plain fill:transparent
    class A1,A2,M3 plain
    style PUR fill:transparent
    style AP fill:transparent
    style MGT fill:transparent
```

### The Walkthrough Notes {/* #the-walkthrough-notes */}

The team traced a \$14,600 invoice from Ursa Packaging LLC and a \$1,250 invoice from Kodiak Freight on November 17-19, 2026:

1. Invoices arrive as PDFs. The clerk first logs each one in a shared spreadsheet, the "AP log" (vendor, invoice number, PO, amount, due date), then keys the same fields into the ERP system: about 3 minutes for the log and 5 for the ERP. She says the log "is how we know what came in." No one else uses it; the ERP's open-invoice report shows the same fields.
2. For the Ursa Packaging invoice, the clerk opened the ERP match screen; quantities and prices agreed with the PO and receipt. For the Kodiak Freight invoice, she confirmed a PO number existed and posted it without matching. The clerks match only invoices over \$5,000, a practice the AP manager agreed to informally in 2025 when volume grew. In October, 1,200 of the 1,500 invoices were \$5,000 or less, totaling \$1.8 million; the other 300 totaled \$6.0 million.
3. The clerk sets up new vendors herself "when Purchasing is backed up." The ERP access listing shows the AP clerk role can create and change vendor records. The October change log shows 38 vendor master changes, 11 by AP clerks, including 2 changes to vendors' bank accounts.
4. The Ursa Packaging invoice needed the manager's approval, but the ERP shows the clerk released it. The manager had replied "OK to pay" to her email; he approves by email when away from his desk, and she then uses an override her role allows. Of October's 120 invoices over \$10,000, the ERP shows the manager's approval on 78 and a clerk's user ID on 42.
5. Asked to observe check signing, the controller said Polar stopped writing checks in March 2026 and pays every vendor by ACH. Each Thursday a treasury analyst exports the ERP's payment file to a shared folder and uploads it to the bank portal, where the treasurer approves the batch (the bank requires a second user). The team observed the November 19 run. No one compares the portal's batch total with the ERP payment proposal.
6. The October reconciliation of the AP subledger to the general ledger was prepared, reviewed, and agreed.

### Solution: The Reconciliation {/* #solution-the-reconciliation */}

| # | Documented | Observed | Classification |
|---:|---|---|---|
| 1 | Clerk keys each invoice into the ERP (step 3) | Clerk keys each invoice into a spreadsheet, then the ERP | Inefficiency |
| 2 | Three-way match of every invoice (step 4) | Match only over \$5,000: 80% of invoices, 23.1% of value, unmatched | Deviation |
| 3 | Only the vendor master team changes vendors (step 1) | AP clerks can and do change vendors, including bank accounts | Control gap |
| 4 | Manager approves invoices over \$10,000 in the ERP; no release without it (step 5) | Approval by email; clerk releases by override (42 of 120 in October) | Deviation and control gap |
| 5 | Controller signs checks (step 6) | No checks since March 2026; ACH batch approved in bank portal | Documentation update |
| 6 | Monthly AP reconciliation (step 7) | Performed as documented | No difference |

**1. Spreadsheet log.** A habit, and a document created but never used. It costs 75 clerk hours a month (900 hours, or \$36,000, a year) and keeps an ownerless copy of payables data that can disagree with the ERP. It is not a control, so dropping it loses nothing. **Recommendation:** stop the log and use the ERP report; then capture invoices directly (option B) so that no one keys them.

**2. Partial match.** A well-designed control is skipped for 80% of invoices by count and 23.1% by value, about \$21.6 million a year if October is typical. Matching every invoice by hand would take 150 hours a month; skipping the small ones cut that to 30, but no one approved the change or assessed its risk. Polar may pay for goods never received, and a fictitious invoice kept under \$5,000 is never compared with a receipt. **Recommendation:** turn on the ERP's automatic match for every PO invoice, with a tolerance and an exception queue. At an 85% match rate the exceptions take 22.5 hours a month, less than the 30 spent today matching a fifth of the invoices.

**3. Vendor master access.** The narrative says AP is view-only, but the ERP roles were never set up that way, so the described control does not exist and there is nothing to perform: a control gap rather than a deviation. And the clerks use the access. A clerk who can add a vendor or change its bank account, and also record and release its invoices, could pay a fictitious vendor or redirect a real vendor's payments to herself. The two October bank changes need follow-up now: confirm each with the vendor at an independently obtained number. **Recommendation:** remove vendor master rights from AP roles, route every change through the vendor master team and its callback, have someone outside AP and Purchasing review the monthly change report, and run the vendor and employee address match from [SQL Queries](./sql-queries.md#string-functions).

**4. Email approval.** For 42 of 120 large invoices (35%), the system names a clerk as approver, so the approval cannot be shown or tested from system data: a deviation. The override is a control gap, because a large invoice could be paid with no approval at all. The cause is practical: the manager travels, and approving in the ERP requires a desk login. **Recommendation:** enable mobile approval in ERP workflow, remove the override from clerk roles, and have the controller review a monthly report of large invoices released without the manager's approval.

**5. Check signing.** The documented control is gone because the process it controlled is gone. Dual approval in the bank portal is a reasonable replacement, so the finding is out-of-date documentation, but the new control has never been assessed, and it has a weakness: the file sits in a shared folder where it could be altered, and nobody agrees the batch to the ERP. **Recommendation:** rewrite step 6 and the flowchart for ACH, agree the batch's count and total to the ERP proposal before the treasurer approves (or send the file from the ERP to the bank over a secured connection), restrict the folder, and test the new controls.

Difference 6 is a reminder to record what agrees as well as what does not.

### The Improved Process {/* #the-improved-process */}

```mermaid
flowchart TB
    subgraph PUR["Purchasing"]
        VM[("Vendor<br/>master")]
        PR[("POs and<br/>receipts")]
    end
    subgraph ERP["ERP system"]
        I0@{ shape: doc, label: "E-invoice<br/>or PDF" } --> C1["Capture<br/>invoice data"]
        C1 --> C2["Match every<br/>invoice"]
        C2 --> G1{"Match?"}
        G1 -->|Yes| G2{"Over<br/>$10,000?"}
        C3["Send ACH<br/>file to bank"]
    end
    subgraph APC["AP clerk"]
        X1["Resolve<br/>exception"]
    end
    subgraph APR["Approvers"]
        M1["Manager<br/>approves<br/>in ERP"]
        M2["Treasurer<br/>approves in<br/>bank portal"]
    end
    VM --> C1
    PR --> C2
    G1 -->|No| X1
    X1 --> C2
    G2 -->|Yes| M1
    M1 --> C3
    G2 -->|No| C3
    C3 --> M2
    classDef plain fill:transparent
    class I0 plain
    style PUR fill:transparent
    style ERP fill:transparent
    style APC fill:transparent
    style APR fill:transparent
```

Compare it with the documented flowchart. The manual input symbol is gone, because invoice data is captured once. The match has moved from the clerk's lane to the ERP lane and covers every invoice, leaving the clerk only the exceptions. Approvals stay in the system, and the check has become an ACH file approved by a second person at the bank. The vendor master stays in Purchasing, as designed; the ERP roles now enforce it.

The numbers support the change. The clerks now spend 230 hours a month on this work (75 on the log, 125 on ERP entry, 30 on matching), less than the documented 275 only because 120 hours of matching are skipped. The improved process takes 47.5 hours and matches every invoice. With the module's \$18,000 a year, it costs \$40,800 a year against \$110,400 today, a saving of \$69,600 that repays the \$40,000 setup in about 7 months. [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md#improving-the-performance-of-an-ais) covers the same kinds of change from the AIS side.

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Business process model | A diagram of steps, decisions, documents, data, and roles; investigate it for improvements |
| Flowcharts | Sequence and control: documents, manual and computer steps, decisions, databases, connectors |
| Data flow diagrams | Data, not sequence: entities, processes, data stores, flows; context and level 0 must balance |
| BPMN | Pools, lanes, events, activities, gateways; sequence flow within a pool, message flow between pools |
| Reading for improvements | Bottlenecks, re-keying, duplicate entry, rework, missing controls, conflicting duties in a lane, single points of failure, unused documents, steps with no output, unowned data stores |
| Walkthroughs | Trace a transaction; compare each step, document, person, and tool with the documentation |
| Classifying differences | Documentation update, inefficiency, control gap (design), or deviation (operation) |
| Walkthrough limits | Shows implementation, not operating effectiveness over a period |
| Improvements | Eliminate, then configure, automate, outsource, or change systems; each change needs its own controls |
| Costs and benefits | Compare annual savings, one-time cost, and multi-year net benefit; prefer the change that fixes the root cause |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.**'s level 0 payroll DFD shows "2 Calculate pay" reading from "D1 Employee master" and "D2 Approved timesheets" and writing to "D3 Payroll register." Can it show whether supervisors approve timesheets before pay is calculated?

2. **Grizzly Inc.**'s level 0 sales DFD shows a process "4 Prepare commission report" that reads two data stores but has no outgoing flow. What is wrong, and what might it mean for the process?

3. **Panda Industries**' BPMN diagram for payroll has one lane, for the payroll clerk, holding "Add new employee," "Enter hours," "Calculate pay," and "Release direct deposits." What does it reveal, and what should change?

4. A walkthrough of **Cub Supply Inc.**'s sales process finds four differences from the narrative. Classify each.
   - (a) The narrative says the credit manager reviews orders over a customer's credit limit before entry; the ERP now blocks them and routes them to her for approval in the system.
   - (b) The narrative says the warehouse compares each order with the packing slip; on two of three days observed, it shipped without comparing.
   - (c) Neither the narrative nor practice compares shipments in the warehouse system with invoices in the ERP.
   - (d) Billing clerks file a printed copy of each invoice that no one retrieves; the ERP keeps an image.

5. After walking one invoice through Polar Inc.'s improved process, the AP manager says the automated match "is now operating effectively." Is that supported?

6. **Grizzly Inc.** runs an RPA bot that posts approved vendor invoices under the AP supervisor's user ID and password, which can also approve invoices and change vendor records. What is wrong, and what controls should the bot have?

7. **Kodiak Partners** reviews 2,000 expense reports a month by hand, at 9 minutes each and \$45 an hour. A bot could approve compliant reports and send the other 20% to reviewers, for \$30,000 to build and \$15,000 a year. What are the annual saving, the payback period, and the 3-year net benefit, and what else matters?

:::tip[Answers]

1. **No.** A DFD shows data flows and stores, not sequence or control. A store named "Approved timesheets" says what the data should be, not who approved it or when. A flowchart or BPMN diagram with the supervisor's approval, in its own lane, before the calculation would show it, and a walkthrough would confirm it.

2. It is a **black hole**, a process with inputs and no output. Either the diagram leaves out the output (the report sent to sales managers), or the step produces nothing anyone uses and can be eliminated.

3. A **segregation of duties** conflict: the clerk authorizes (adds employees), records (enters hours and calculates pay), and controls the payment (releases deposits), so could add and pay a fictitious employee. Move adding employees to HR, have someone else approve and release each payroll, enforce the split with system roles, and have someone independent review employee master changes.

4. (a) **Documentation update**; test the system's block. (b) **Deviation**; find out how often the comparison is skipped. (c) **Control gap**; nothing ensures every shipment is billed. (d) **Inefficiency**; stop printing.

5. **No.** A walkthrough shows design and implementation at a point in time. For an automated control, test its configuration (tolerance, coverage of every PO invoice, restricted overrides) and the IT general controls, such as change management and access, that keep it unchanged over the period, and confirm that someone works the exception queue.

6. The logs cannot tell the bot's actions from the supervisor's, the bot can approve invoices and change vendors though it only needs to post, and the supervisor's password sits in the bot's script. The bot needs its own user ID with **least privilege**, credentials in a secured vault, change management over its rules, and monitoring of its output and exceptions.

7. Today: 2,000 × 9 minutes = 300 hours a month, or 3,600 hours and \$162,000 a year. With the bot: 400 reports, 60 hours a month, or 720 hours (\$32,400) plus \$15,000, for \$47,400. The **annual saving is \$114,600**, **payback about 3.1 months** (\$30,000 ÷ \$114,600 × 12), and the **3-year net benefit \$313,800** (3 × \$114,600 - \$30,000). Also consider whether the policy rules are stable enough to automate, whether the expense system could do the checks itself, the bot's own controls, and sampling of auto-approved reports, which no longer get a human review.

:::
