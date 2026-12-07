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

<MultipleChoice id="q-ursx4d">

Polar Inc.'s ERP system receives a vendor invoice for 500 cartons at \$4.00 each, which agrees with the purchase order's quantity and price. Receiving recorded 450 cartons against the purchase order. Polar's policy sends any difference over 2% back to the buyer. Under the three-way match, what should happen to the invoice?

- Pay it in full, because it agrees with the purchase order
  > Agreement with the purchase order is only a two-way match. The three-way match also compares the invoice with what Receiving recorded.
- Pay it in full, because the difference is within the 2% tolerance
  > The 50-carton difference is 10% of the invoiced quantity (\$200 of a \$2,000 invoice), far over the 2% tolerance.
- Pay for 450 cartons and close the rest of the purchase order
  > Deciding how to settle the difference is the buyer's job once the exception is raised. The match itself only stops the invoice.
- [o] Hold it as an exception and send it back to the buyer
  > The invoice bills 50 more cartons than Receiving recorded, a 10% difference, so the match fails and the invoice goes to the buyer to resolve before payment.

The three-way match compares the invoice with the purchase order (what Polar ordered, at what price) and with the receiving record (what actually arrived), so that Polar pays only for goods it ordered and received, at the agreed price. Here the price and the ordered quantity agree, but the invoice bills 500 cartons against 450 received: 50 cartons, or \$200, 10% of the \$2,000 invoice. The invoice fails the match and goes to the buyer, who may find a short shipment, a receipt not yet recorded, or a billing error.

</MultipleChoice>

<MultipleChoice id="q-hg54b2">

Polar Inc.'s ERP system performs a three-way match on every vendor invoice before the invoice can be paid. Which of the following errors is the three-way match designed to catch?

- A buyer orders goods that Polar does not actually need
  > The match compares the invoice with the purchase order, so an unneeded order that is billed as ordered passes. Approval of the purchase order is the control for that.
- [o] A vendor bills Polar for goods that never arrived
  > Comparing the invoice with the receiving record shows whether the goods billed were actually received. Goods that never arrived have no receipt to match.
- A vendor's bank account is changed to a fraudster's account
  > Bank accounts sit in the vendor master file, which the match never reads. A redirected payment can pass a perfect match.
- An invoice is recorded in the wrong accounting period
  > The match compares quantities and prices across three documents, not dates against the period end. Cutoff needs its own review.

The three-way match compares the purchase order (what Polar ordered, and at what price), the receiving record (what actually arrived), and the vendor's invoice (what the vendor bills). Its job is to see that Polar pays only for goods it ordered and received, at the agreed price, so it catches billings for goods never received, quantities billed above those received, and prices above the order. It does not judge whether the order was needed, where the money goes, or which period an invoice belongs to. Purchase order approval, vendor master controls, and cutoff reviews cover those risks.

</MultipleChoice>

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
    G --> H[\"Buyer<br/>resolves"/]
    H --> C
    F --> I(("A"))
    classDef plain fill:transparent
    class A,B,G plain
```

The clerk keys each invoice (manual input), and the ERP system compares it with the PO and receipt data in its database (a process). Matched invoices go to the open payables file; mismatches print on an exception report, which the buyer resolves by hand before the invoice is matched again. Connector A continues on the cash disbursements flowchart. Every manual step is a chance for error and delay, and every arrow pointing back up the page is rework.

<MultipleChoice id="q-3xcqgv">

A document flowchart of Panda Industries' payroll process shows the approved time cards flowing into an inverted triangle marked with the letter D. What does this symbol show?

- [o] The time cards are filed away by date
  > An inverted triangle is an offline file, where paper documents are kept, and the letter gives the filing order: A for alphabetical, N for numerical, and D for by date.
- The time cards are destroyed after processing
  > Flowcharts have no symbol for destruction marked D. The letter in an offline file shows how the documents are ordered.
- The time cards go to a decision point
  > A decision is drawn as a diamond that holds a question, not as an inverted triangle.
- The time cards are keyed into a database
  > Keying data is a manual input, drawn as a shape with a sloped top, and a database is drawn as a cylinder.

Each flowchart symbol has one meaning: a document has a wavy bottom, a manual input a sloped top, a computer process is a rectangle, a manual operation a trapezoid, a decision a diamond, a database a cylinder, and an offline file an inverted triangle marked A, N, or D for alphabetical, numerical, or date order. Panda's approved time cards are filed on paper in date order. For an auditor, the symbol says where the evidence is kept and how it is arranged, which is where a test of time card approval would select its sample.

</MultipleChoice>

<MultipleChoice id="q-m7hmz5">

Kodiak Corp.'s receiving clerk counts each delivery by hand and then types the quantities into the receiving screen of the ERP system, which updates the purchase order. In a flowchart of the receiving process, which symbol should represent the clerk's typing of the quantities?

- A rectangle, for a process performed by the computer
  > A rectangle is a step the computer performs, such as the ERP updating the purchase order. Typing is done by a person.
- A trapezoid, for an operation performed by hand
  > A trapezoid is a manual operation with no data entry, such as counting the delivery. Keying the count into the system is a different step.
- A shape with a wavy bottom, for a document
  > The document symbol shows a document, such as a packing slip. The clerk is entering data, not producing a document.
- [o] A shape with a sloped top, for manual input
  > Manual input is data keyed in by a person, which is exactly what the clerk does at the receiving screen.

Each flowchart symbol has one meaning. The clerk's count is a manual operation (a trapezoid), typing the count into the ERP is a manual input (a shape with a sloped top), and the ERP's update of the purchase order is a computer process (a rectangle). The distinction matters to a reviewer: every manual input is a point where data can be keyed wrong, so it is the natural place to look for an input control, or for a way to capture the data electronically, such as scanning bar codes.

</MultipleChoice>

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

<MultipleChoice id="q-7yj2my">

Grizzly Inc.'s context diagram for payroll shows one process, numbered 0, receiving time data from employees and sending paychecks to employees and a quarterly tax return to the IRS. Its level 0 diagram opens that process into four processes and two data stores, but no data flow to the IRS appears anywhere on it. Which rule does the level 0 diagram break?

- Every process must produce at least one data flow as output
  > A process with inputs and no output is a black hole. The facts show a flow missing from the diagram as a whole, not a particular process without output.
- Every process must receive at least one data flow as input
  > A process with outputs and no inputs is a miracle. Nothing in the facts describes a process without inputs.
- [o] Lower levels must match the context diagram's flows
  > Balancing requires the level 0 diagram to keep the context diagram's inputs from and outputs to external entities. The tax return to the IRS has disappeared.
- Every data flow must start or end at a numbered process
  > This rule stops data moving directly between entities and data stores. The problem here is a flow that is missing, not one drawn between the wrong elements.

A context diagram shows the whole process as one process and marks the system boundary: what comes in from external entities and what goes out to them. Each lower level opens a process into smaller processes and data stores, but it must keep the same flows across that boundary, a rule called balancing. Grizzly's level 0 diagram has lost the tax return to the IRS, so either the diagram is incomplete or the process that prepares the return is missing. The reviewer should find out which before relying on the diagram.

</MultipleChoice>

<MultipleChoice id="q-efu72h">

A draft level 0 data flow diagram of Polar Inc.'s accounts payable process shows an arrow labeled "Invoice" running from the external entity Vendor straight into the data store D2 Open payables, with no process between them. What should the reviewer conclude?

- The diagram is correct, because a vendor may send data to a data store
  > Data never moves directly between an entity and a data store. Something must receive the invoice and write it to the store, and in a DFD that is a process.
- The level 0 diagram no longer balances with its context diagram
  > Balancing compares the flows that cross the boundary. The invoice still comes from the vendor, so the boundary flows can still match.
- [o] A process that records the invoice is missing between the two
  > Every data flow starts or ends at a process. The diagram needs a process, such as "1 Record invoice," that receives the invoice and writes it to D2.
- D2 is a black hole, because data flows in but none flows out
  > A black hole is a process with inputs and no output, not a data store. The problem here is the missing process.

In a DFD, every data flow starts or ends at a process, so data never moves directly between two entities, two data stores, or an entity and a data store. An arrow from the vendor into D2 skips the work that turns an invoice into payables data, such as checking the vendor and keying or capturing the invoice. The reviewer should add the missing process, which is also where the input controls over invoices belong.

</MultipleChoice>

#### Logical and Physical DFDs {/* #logical-and-physical-dfds */}

A DFD can describe a process at two levels. A **logical DFD** shows what the process does: each process is named for the business activity it performs ("Record invoice," "Match invoice"), and each data store for the data it holds ("Open payables"), with nothing about who does the work or with what technology. The level 0 diagram above is logical. A **physical DFD** shows how the process is carried out today: its processes are named for the people, departments, or programs that perform them ("AP clerk," "ERP match program"), and its flows and stores name the actual documents, media, and files ("Invoice PDF by email," "Invoice spreadsheet").

Each has its use. A physical DFD records the current implementation, workarounds included, so it is the one to compare with what a walkthrough observes. A logical DFD states what must happen without assuming today's people, forms, or systems, so it is the one to start from when redesigning a process. Analysts often draw the current physical DFD, strip it down to the logical one, improve the logical design, and only then decide how each logical process will be performed, which gives the new physical DFD.

**Example:** a physical DFD of Polar Inc.'s invoice recording would show the AP clerk receiving each invoice as an emailed PDF and keying it into the ERP system, and, if the clerk also logged each invoice in a spreadsheet, as the case below finds, that spreadsheet too. The logical DFD shows only "1 Record invoice" writing invoice data to "D2 Open payables." The spreadsheet has no place in the logical design, because it performs no business function of its own, which is a clue that it can go.

<MultipleChoice id="q-yvrn2r">

Polar Inc.'s analyst is turning the current physical DFD of accounts payable into a logical DFD. On the physical DFD, one process is labeled "AP clerk keys invoice into ERP." How should that process be labeled on the logical DFD?

- [o] Record invoice
  > A logical process is named for the business activity it performs, with nothing about the person, department, or system that performs it.
- AP clerk
  > This names who performs the step, which belongs on a physical DFD. A logical DFD names the activity, not the performer.
- ERP invoice entry screen
  > This names the technology used, which is also physical. A logical DFD leaves out how the work is done.
- Keyed invoice data
  > This names data, which labels a data flow or a data store, not a process. A process is named for the work it does.

A logical DFD shows what a process does; a physical DFD shows how, and by whom, it is done today. Turning a physical DFD into a logical one strips out the people, departments, programs, documents, and media, and keeps the business activity: here, recording the invoice. The logical process "Record invoice" might later be performed by a clerk, by the ERP's invoice-capture module, or by an outside provider, which is why a redesign starts from the logical DFD.

</MultipleChoice>

<MultipleChoice id="q-vsnj24">

Kodiak Corp. plans to replace its billing system. The project team wants a model of what billing must accomplish, free of the current clerks, paper forms, and software, so that the new design is not limited by today's way of working. Which model should the team start from?

- A physical DFD of the current billing process
  > A physical DFD records today's people, forms, and programs, which is what the team wants to look past. It is the model to compare with a walkthrough.
- [o] A logical DFD of the billing process
  > A logical DFD shows the activities billing performs and the data they use without assuming who or what performs them, so the redesign can choose a new way to perform each one.
- A system flowchart of the current billing system
  > A system flowchart shows the current system's inputs, processing, files, and outputs, so it carries today's technology into the design.
- A document flowchart of billing in department columns
  > A document flowchart follows today's documents among today's departments, which ties the model to the current way of working.

A logical DFD states what a process must do, its activities and the data they use and produce, independent of the people, documents, and technology that carry it out today. That makes it the starting point for a redesign: the team improves the logical design, then decides how each process will be performed in the new system, which gives the new physical DFD. Physical DFDs and flowcharts of the current process describe today's implementation, which is what a walkthrough needs but what a redesign should look past.

</MultipleChoice>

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

<MultipleChoice id="q-pd2qux">

Bear Co. is drawing its order-to-cash process in BPMN. Bear Co. is one pool, with lanes for sales, the warehouse, and billing, and each customer is drawn as a separate pool. How should the diagram show a customer's purchase order arriving at Bear's sales lane?

- As a sequence flow, a solid arrow into the sales lane
  > Sequence flows show the order of activities within one pool. The customer is a separate participant, so its communication with Bear is not a sequence flow.
- As a gateway, a diamond marked X where the order enters
  > A gateway marks a point where the flow splits or merges, such as a decision. It does not show communication between participants.
- As a data flow, an arrow labeled with the document's name
  > Data flows belong to data flow diagrams. BPMN shows communication between participants in a different way.
- [o] As a message flow, a dashed arrow between the pools
  > Communication between pools is a message flow, drawn as a dashed arrow that starts from a small circle. It can trigger the start event in Bear's sales lane.

In BPMN, a pool is a participant and a lane is a role within it. Within a pool, sequence flows (solid arrows) carry the work from activity to activity; between pools, message flows (dashed arrows starting from a small circle) show communication. The customer's purchase order crosses from the customer's pool to Bear's, so it is a message flow, and it triggers the start event in the sales lane. Because message flows mark everything that crosses the boundary between Bear and outsiders, they show an auditor where data enters the process and needs input controls.

</MultipleChoice>

<MultipleChoice id="q-x9yw94">

Cub Supply Inc.'s BPMN diagram of cash receipts has three lanes. The mailroom lane holds "Open mail." The accounts receivable clerk's lane holds "List checks received," "Post payments to customer accounts," and "Prepare and take the bank deposit." The controller's lane holds "Reconcile the bank account." Which change best addresses the risk the diagram reveals?

- [o] Move listing and depositing the checks out of the clerk's lane
  > The clerk now has custody of the checks and also records the payments, so the clerk could keep a check and hide it by posting later receipts to that customer's account. Giving custody to someone independent of the records separates the duties.
- Have the controller reconcile the bank account weekly, not monthly
  > A more frequent reconciliation finds bank errors sooner, but the bank would still agree with the deposits the clerk chose to make. The conflict in the clerk's lane remains.
- Add a gateway that sends payments over \$10,000 to the controller
  > Routing large payments for review does nothing about smaller ones, and the clerk would still handle both the checks and the records.
- Merge the mailroom lane into the clerk's lane so one role owns receipts
  > Merging the lanes concentrates even more duties in one role, which makes the conflict worse.

In BPMN, each activity sits in the lane of the role that performs it, so one lane holding custody of an asset and the records for it shows a segregation of duties conflict at a glance. Cub's clerk lists and deposits the checks (custody) and posts them to customer accounts (recording), the setup for lapping, where one customer's payment is stolen and covered with the next customer's. The fix is to have the mailroom, or a cashier independent of accounts receivable, list the checks and make the deposit, to have the clerk post from that list, and to have someone independent compare the list, the deposit, and the postings.

</MultipleChoice>

#### Gateway Types {/* #gateway-types */}

The X in a gateway's diamond marks only one kind of gateway. BPMN uses the marker to say how the flow splits, and how it merges again:

| Gateway | Marker | When the flow splits | When flows merge |
|---|---|---|---|
| **Exclusive** | X (or none) | Exactly one path is taken, chosen by its condition | Each arriving flow passes straight through |
| **Parallel** | + | Every path is taken, with no conditions | The flow waits until every incoming path arrives |
| **Inclusive** | O | Every path whose condition is true is taken, one or more | The flow waits for every path that was started |

The difference matters when reading a model. Activities after a parallel split run at the same time, so together they take as long as the longest path, not the sum of all of them. A parallel or inclusive merge means the next activity cannot start until the work on every path that was started is done. And mistaking one gateway for another misreads the controls: an X before two approvals means one approval or the other, while a + means both.

**Example:** after "Receive order," Bear Co.'s order process splits at a parallel gateway into "Check credit" (4 hours) and "Check inventory" (3 hours), and a second parallel gateway merges the two paths before "Release order." Every order gets both checks, it is released only after both are done, and the checks together take 4 hours rather than 7. Drawn with exclusive gateways, the same diagram would mean that each order gets one check or the other.

<MultipleChoice id="q-yzk6ez">

Panda Industries' BPMN diagram of vendor setup shows, after "Receive vendor request," a gateway marked O with three outgoing paths: "Foreign vendor" leads to "Review tax forms," "Bank account supplied" leads to "Call back to verify bank account," and "Expected annual spend over \$100,000" leads to "Obtain credit report." A second gateway marked O merges the paths before "Activate vendor." A domestic vendor supplies its bank account and expects annual spend of \$250,000. Which activities does Panda perform, and when can it activate the vendor?

- All three activities, activating after all three are done
  > This reads the O as a parallel gateway, which takes every path whatever its condition. The vendor is domestic, so the tax forms review is never started.
- [o] The callback and credit report, activating after both are done
  > Two of the three conditions are true, so an inclusive gateway takes both of those paths, and the inclusive merge waits for both before the vendor is activated.
- The callback and credit report, activating after either is done
  > The split is read correctly, but an inclusive merge does not pass the first arrival straight through. It waits for every path that was started.
- Only the callback to verify the bank account
  > This reads the O as an exclusive gateway, which takes a single path. An inclusive gateway takes every path whose condition is true.

An inclusive gateway, marked O, takes every outgoing path whose condition is true, one or more, and the matching inclusive merge waits until every path that was started has arrived. For this vendor, "Foreign vendor" is false, while "Bank account supplied" and "Expected annual spend over \$100,000" are true. Panda therefore calls back to verify the bank account and obtains a credit report, and it activates the vendor only when both are done. An exclusive gateway would take one path, and a parallel gateway would take all three.

</MultipleChoice>

<MultipleChoice id="q-74u2cm">

Grizzly Inc.'s BPMN diagram of order handling shows "Enter order" (1 hour), then a parallel gateway that splits into "Check credit" (5 hours) and "Check inventory" (2 hours), a second parallel gateway that merges the two paths, and then "Pick and release order" (3 hours). Each time is the average elapsed time of the activity. Grizzly receives about 400 orders a week. Ignoring any other waits, how long does one order take from the start of "Enter order" to the end of "Pick and release order"?

- 5 hours
  > This is only the longer of the two checks. The order also spends 1 hour being entered and 3 hours being picked and released.
- 6 hours
  > This follows the shorter path, as if the order moved on once the inventory check finished. A parallel merge waits for both paths, so the 5-hour credit check sets the pace.
- [o] 9 hours
  > The two checks run at the same time, so together they take as long as the longer one, 5 hours: 1 + 5 + 3 = 9 hours.
- 11 hours
  > This adds both checks as if they ran one after the other. A parallel gateway starts them at the same time.

A parallel gateway starts every outgoing path at once, and the matching parallel merge waits until all of them arrive. So the time between the two gateways is that of the longest path, the 5-hour credit check, not the sum of both checks: 1 hour + 5 hours + 3 hours = 9 hours. Drawn in sequence, the same activities would take 11 hours, which is why running independent checks in parallel is a common way to shorten a process. The weekly order volume does not affect the time one order takes.

</MultipleChoice>

#### Intermediate and Boundary Events {/* #intermediate-and-boundary-events */}

Events can also happen in the middle of a process. An **intermediate event** is a circle with a double thin border, drawn on the sequence flow between two activities, and the symbol inside says what kind it is: a clock for a **timer** event, which waits for a period or until a date, and an envelope for a **message** event, which waits for, or sends, a message to or from another pool. A timer reading "30 days" between "Send payment reminder" and "Refer to collections" shows a wait built into the process.

An event can also sit on the edge of an activity. A **boundary timer event** fires if the activity is still under way when the time runs out, and the flow leaving it shows what happens then, usually an escalation. A solid double border means the event **interrupts** the activity, which stops and gives way to the new path. A dashed double border means it is **non-interrupting**: the activity carries on, and the new path runs alongside it.

For a reviewer, timer events are where waiting shows on a BPMN diagram, and boundary timers show how a process deals with work that stalls. **Example:** Polar Inc. could attach a non-interrupting timer reading "3 days" to the AP manager's "Approve invoice" activity, with a flow to "Notify controller." An approval still pending after three days would then be reported to the controller, while the manager could still approve it, an answer to the approvals that stall while the manager travels in the case below.

<MultipleChoice id="q-yx6qu3">

Bear Co.'s BPMN diagram of purchase requisitions shows a circle with a clock inside and a dashed double border, labeled "2 days," on the edge of the activity "Department head approves requisition." A sequence flow leads from it to "Notify purchasing manager." What does this show?

- Every requisition waits 2 days before the department head may review it
  > A built-in wait would be an intermediate timer drawn on the sequence flow before the activity. A timer on the activity's edge fires only if the activity runs too long.
- The department head must approve within 2 days, or the requisition is rejected outright
  > Nothing in the diagram rejects the requisition. The flow from the timer leads to a notification, not to a rejection or an end event.
- After 2 days without approval, the approval is canceled and the manager decides
  > That is how an interrupting boundary timer works, drawn with a solid double border. A dashed border leaves the approval activity running.
- [o] After 2 days without approval, the manager is notified while approval continues
  > The timer on the activity's edge fires after 2 days if approval is still pending, and its dashed border makes it non-interrupting, so the department head can still approve.

A boundary event sits on the edge of an activity and fires while the activity is under way. A timer fires when its time runs out, here 2 days without approval, and the flow leaving it shows what happens next. The dashed double border makes it non-interrupting: the purchasing manager is notified, and the department head's approval activity continues, so the requisition can still be approved in the normal way. A solid double border would interrupt the activity and send the requisition down the escalation path instead. An escalation like this keeps stalled approvals from pushing work outside the system.

</MultipleChoice>

### Which Notation Answers Which Question {/* #which-notation-answers-which-question */}

| Question | Best notation |
|---|---|
| In what order do the steps happen, and where are the decisions? | Flowchart or BPMN |
| Who performs each step, and are incompatible duties separated? | BPMN lanes, or a flowchart in department columns |
| Which documents are created, and where do they go? | Document flowchart |
| What data does each process read and write, and where is it kept? | DFD |
| What crosses the boundary between the company and outsiders? | DFD context diagram, or BPMN message flows |

A review often uses more than one model, each for the question it answers best. A DFD at level 0 or below shows every data store each process reads and writes, which makes it the starting point for planning tests of who can reach the data; the context diagram above it, with the whole process as one process, is too coarse to show any stores. A document flowchart traces each copy of a form from the department that prepares it to every department that receives it, down to the file where it ends. A flowchart or BPMN diagram then shows where the approvals and checks fall in the sequence, and a narrative fills in what no diagram shows, such as how an exception is resolved.

<MultipleChoice id="q-za8ug8">

Polar Inc.'s IT auditor is planning tests of who can read and change payroll data. She first needs a model that shows each payroll process, the data stores it reads from and writes to, and the external entities that send or receive data. Which model should she start from?

- A context diagram of payroll
  > A context diagram shows payroll as a single process with the entities around it. It marks the boundary but shows no data stores.
- [o] A level 0 data flow diagram of payroll
  > A level 0 DFD opens payroll into its main processes and shows each data store they read and write, along with the external entities.
- A document flowchart of payroll
  > A document flowchart follows documents between departments. It does not map each process to the data stores it uses.
- A BPMN diagram with a lane for each payroll role
  > BPMN lanes show who performs each activity and in what order. That helps with segregation of duties, but the auditor's first need is the data each process uses.

A data flow diagram shows what data each process reads and writes and where that data is kept, which is what the auditor needs to decide which data stores, and which programs and users that reach them, to test. The context diagram is the top level of the same notation, but it shows payroll as one process with no stores. Flowcharts and BPMN diagrams show sequence and roles, which the auditor will need later to see where the controls fall.

</MultipleChoice>

<MultipleChoice id="q-g2vp8y">

Bear Co.'s auditor wants to see what happens to each copy of the three-part receiving report: who prepares it, which departments receive a copy, and where each copy is filed and in what order. Which model shows this best?

- A system flowchart of the receiving system
  > A system flowchart shows inputs, computer processing, files, and outputs. It follows data through the computer, not copies of a form between departments.
- A level 0 data flow diagram of purchasing
  > A DFD shows data moving between processes and data stores, with no departments and no filing. It cannot show where each copy goes.
- A BPMN diagram with message flows between pools
  > Message flows show communication between participants, such as Bear and a vendor. The receiving report moves among departments inside Bear.
- [o] A document flowchart in department columns
  > A document flowchart follows documents among departments, usually one column each, and its offline file symbols, marked A, N, or D, show where and in what order each copy is filed.

A document flowchart is built for this job. It traces each document, and each copy of a multipart form, from the department that prepares it to every department that receives it, ending in an offline file marked for alphabetical, numerical, or date order. The auditor sees at once which department holds each copy as evidence, and whether any copy goes to a department that never uses it, a candidate for elimination.

</MultipleChoice>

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

<MultipleChoice id="q-zwyawc">

Kodiak Corp.'s flowchart of its billing process shows the warehouse system recording each shipment and printing a packing slip. A billing clerk then keys the customer, items, and quantities from the packing slip into the ERP system to create the invoice, and a supervisor reviews a sample of the invoices each week for keying errors. Which change addresses the root cause of the keying errors?

- Have the supervisor review every invoice instead of a sample
  > A full review would catch more errors, but it adds cost and leaves the cause in place: data that already exists electronically is still keyed by hand.
- [o] Send shipment data from the warehouse system to the ERP electronically
  > The flowchart shows manual input of data that already exists in the warehouse system. Capturing it once and passing it to the ERP removes the keying, and with it the keying errors.
- Add a second billing clerk so that invoices are keyed faster
  > More staff relieves a bottleneck, but a second clerk would make the same kind of keying errors.
- Stop printing packing slips and have the clerk key from the warehouse screen
  > Changing the source the clerk reads from does not change how invoice data reaches the ERP. The data would still be keyed by hand.

On a flowchart, manual re-keying shows as a manual input of data that already exists electronically, and the typical improvement is to capture the data once. An interface from the warehouse system to the ERP, with record counts reconciled between the two systems, removes the keying cost and the errors it causes, and lets the supervisor's review move to the interface's exceptions. Reviewing more invoices, adding staff, or changing the document the clerk reads from treats the symptom and leaves the root cause in place.

</MultipleChoice>

<MultipleChoice id="q-zaxub5">

Grizzly Inc.'s flowchart of its weekly vendor payment run shows every approved invoice flowing to one treasury analyst, who builds the payment file and uploads it to the bank portal, where the treasurer approves the batch. No other person or path appears. When the analyst was out sick for a week, vendors were paid late and Grizzly lost early-payment discounts. Which improvement does the model point to?

- Add an approval of each invoice before it reaches the analyst
  > The invoices are already approved, and the treasurer approves the batch. The problem is not a missing control but a path that depends on one person.
- [o] Train a backup and document how to build and upload the file
  > One person on the only path is a single point of failure. A trained backup and a documented procedure keep payments moving when the analyst is away.
- Route the invoices to the analyst by amount, largest first
  > Routing work by rules relieves a bottleneck, where too much work reaches one step. Here the work stops entirely when the one person is absent.
- Eliminate the payment file and pay every vendor by check
  > Eliminating a step makes sense only when it adds nothing. Payments are essential, and checks would still need someone to prepare them.

Reading a model means asking of each step whether it adds value, whether it is controlled, and whether it could be done with less risk. One person on the only path, with no backup anywhere on the diagram, is a single point of failure, and the late payments and lost discounts show its cost. The usual improvements are to cross-train a backup and document the procedure, while keeping the treasurer's approval so that whoever builds the file still cannot approve the batch.

</MultipleChoice>

### Value-Added Analysis {/* #value-added-analysis */}

A second way to read a model is to sort its steps by whom they serve. A **value-adding** step does work the customer of the process would pay for: in purchase to pay, buying what was needed and paying the right vendor the right amount on time. A **business value-adding** step adds nothing the customer would notice but is needed to run or control the business, such as an approval, a three-way match, a reconciliation, or a step a law requires. A **non-value-adding** step is neither: waiting, moving documents from desk to desk, keying data that already exists electronically, rework, and copies no one uses.

Each class calls for a different response. Non-value-adding steps are the ones to eliminate. Business value-adding steps stay, because dropping a control to save a few minutes trades a small cost for a large risk, but they can often be made cheaper, usually by automating them. Value-adding steps are kept and made faster.

**Example:** in Polar Inc.'s documented process, typing invoice data that already exists in the vendor's PDF is non-value-adding (the invoice must be recorded, but not typed again); the three-way match, the manager's approval, and the monthly reconciliation are business value-adding; and paying the vendor is value-adding. That sorting points to the improved process in the case below: capture the invoice data instead of typing it, automate the match, and keep the approval in the system.

<MultipleChoice id="q-csq2e9">

Panda Industries' flowchart of its employee expense reimbursement process includes the four steps below. Which step is business value-adding?

- Reports wait in a tray until the weekly batch is keyed in
  > Waiting adds time and nothing else, so it is non-value-adding and a candidate for elimination.
- An assistant photocopies every receipt before filing the original in a binder
  > A copy that no one uses is a duplicate record, which is non-value-adding.
- The employee receives the reimbursement by direct deposit
  > Paying the employee is the outcome the process exists to deliver, so it is value-adding rather than business value-adding.
- [o] The manager approves each report against the travel policy
  > The approval adds nothing the employee would pay for, but it controls the business's spending, so it is business value-adding: keep it, and make it cheaper if possible.

Value-added analysis sorts every step by whom it serves. Value-adding steps deliver what the process's customer wants, here the employee's reimbursement. Business value-adding steps serve the business rather than the customer, chiefly controls such as the manager's approval, and they stay in the process, though they can often be automated. Non-value-adding steps, such as waiting for a batch and copying receipts no one uses, are candidates for elimination. Only the manager's approval is business value-adding.

</MultipleChoice>

### Cycle Time and Capacity {/* #cycle-time-and-capacity */}

Two measures put numbers on the waiting and the bottlenecks a diagram shows. **Cycle time** is the elapsed time from the start of a process to its end for one item, such as an invoice from receipt to approval for payment. **Touch time** is the time someone, or some system, actually works on the item. Touch time divided by cycle time, often called **cycle time efficiency**, shows how much of the cycle is spent working rather than waiting, and in administrative processes it is usually tiny. An invoice that takes 5 working days of 8 hours (2,400 minutes) to approve but only 12 minutes of work has an efficiency of 12 ÷ 2,400 = 0.5%. Working faster would hardly change the cycle time; removing the waits would.

**Capacity** is how many items a step can handle in a period. The step with the lowest capacity is the **bottleneck**, and the process as a whole can handle no more than its bottleneck. If invoices are captured at 120 an hour, matched at 90 an hour, and approved at 60 an hour, the process can handle 60 an hour, however fast the other steps run. Adding staff anywhere else adds nothing to the output; it only lengthens the queue in front of the bottleneck. And once the bottleneck is relieved, the next slowest step becomes the limit: an extra approver who raises approval to 90 an hour raises the process to 90, not beyond, because matching, also at 90, now limits it.

<MultipleChoice id="q-2ha9ja">

Grizzly Inc. timed a sample of vendor invoices through its approval process. On average, an invoice took 5 working days of 8 hours (40 working hours) from receipt to approval for payment. A clerk spent 18 minutes keying and matching it, and the approver spent 6 minutes reviewing it. Grizzly's clerks are paid \$40 an hour. What is the process's cycle time efficiency?

- 0.75%
  > This counts only the clerk's 18 minutes. The approver's 6 minutes of review are touch time too.
- [o] 1.00%
  > Touch time is 18 + 6 = 24 minutes, and cycle time is 40 hours, or 2,400 minutes, so the efficiency is 24 ÷ 2,400 = 1%.
- 60.00%
  > This divides 24 minutes by 40 hours without converting the hours to minutes. Both times must be in the same unit.
- 99.00%
  > This is the share of the cycle spent waiting (2,376 of 2,400 minutes), not the share spent working.

Cycle time efficiency is touch time divided by cycle time. Touch time is the work actually done on the invoice: 18 minutes by the clerk and 6 by the approver, or 24 minutes. Cycle time is 40 working hours, or 2,400 minutes. 24 ÷ 2,400 = 1%, so the invoice spends 99% of its cycle waiting. The clerks' pay rate does not enter the calculation. The improvement to look for is removing the waits, for example by routing approvals through workflow, rather than speeding up the 24 minutes of work.

</MultipleChoice>

<MultipleChoice id="q-bjtqb7">

Kodiak Corp.'s invoice process has three steps in sequence, each staffed by its own team. Capture has 4 clerks, each handling 30 invoices an hour; matching has 3 clerks, each handling 25 an hour; and approval has 2 approvers, each handling 45 an hour. In peak season, 85 invoices arrive an hour. Kodiak adds one clerk to matching. After the change, how many invoices an hour can the process handle?

- 85
  > This is the number of invoices arriving each hour, the demand on the process, not its capacity.
- [o] 90
  > Matching rises to 100 an hour, which makes approval, at 90 an hour, the new bottleneck. The process can handle no more than its slowest step.
- 100
  > This is matching's new capacity. Once matching rises above approval's 90 an hour, approval becomes the bottleneck.
- 120
  > This is capture's capacity. Invoices can be captured that fast, but they then queue in front of the slower steps.

A process can handle no more than its bottleneck, the step with the lowest capacity. Before the change, capture handles 4 × 30 = 120 invoices an hour, matching 3 × 25 = 75, and approval 2 × 45 = 90, so matching is the bottleneck at 75. A fourth matching clerk raises matching to 100, and approval, at 90, becomes the bottleneck. The process can now handle 90 invoices an hour, enough for the peak of 85. More matching clerks would add nothing until approval's capacity rises too.

</MultipleChoice>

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

<MultipleChoice id="q-4d9ne4">

During a walkthrough of Panda Industries' sales process, the billing supervisor explains that the ERP system blocks any order that would take a customer over its credit limit until the credit manager approves it in the system. Which step would best confirm that the process works as she describes?

- [o] Trace an actual over-limit order through the ERP and inspect its approval
  > Tracing a real over-limit order shows whether the system blocked it and whether the credit manager's approval was recorded before release, which is evidence of what actually happens.
- Ask the credit manager to describe the approval process in the same detail
  > A second description corroborates the first, but both are still inquiry, and people describe a process the way it is supposed to work.
- Read the narrative to see whether it describes the block in the same way
  > The narrative is the documentation being reconciled. Agreement between the supervisor and the narrative says nothing about what the system does.
- Obtain a signed statement from the supervisor that the block works
  > A signed statement is written inquiry. It adds formality, not evidence of how the system behaves.

Inquiry alone is not enough in a walkthrough, because people describe a process the way it is supposed to work. The reviewer selects a real transaction, here an order that took a customer over its limit, and traces it through the system, inspecting the block, the approval, and who released the order. That shows the control has been implemented. Whether it operated all year needs more testing, such as testing the system's configuration and the IT general controls that keep it from changing.

</MultipleChoice>

<MultipleChoice id="q-zj7tur">

Polar Inc.'s internal auditors plan a walkthrough of accounts payable. Invoices under \$10,000 are paid after the ERP's automatic match; invoices of \$10,000 or more also need the AP manager's approval in the ERP; and invoices for services, which have no purchase order, are approved by the requesting department's head by email. Which selection best suits the walkthrough?

- The single largest invoice paid during the year
  > One invoice follows only one path. The largest invoice shows nothing about invoices under \$10,000 or about service invoices approved by email.
- [o] One invoice from each of the three paths, traced to payment
  > A walkthrough traces a real transaction for each significant variation of the process, so each path, with its own controls, is seen at least once.
- A random sample of 25 invoices from the year, tested for approval
  > Testing a sample over the period is a test of operating effectiveness, which comes after the walkthrough. A random sample may also miss the service invoices entirely.
- Every invoice of \$10,000 or more paid during the last month
  > This covers only one path, and it tests many items of that path rather than showing how each path works.

A walkthrough selects a real transaction, or one for each significant variation, and traces it from initiation through processing, recording, and reporting. Polar's invoices take three paths, each with different controls: a match only, a match plus the manager's approval in the ERP, and an emailed approval with no match at all. One invoice from each shows how every path works and whether its controls are in place. The service invoices deserve particular attention, because nothing in the system records their approval.

</MultipleChoice>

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

<MultipleChoice id="q-gsem2c">

Panda Industries' payroll narrative states that only the human resources department can add employees to the employee master file. During a walkthrough, the IT auditor inspects the system's access listing and finds that the payroll clerk's role can also add employees. The clerk says she has never used that ability, and the year's change log confirms that HR added every new employee. How should the auditor classify this difference?

- [o] A control gap, because the restriction was never set up in the system
  > The narrative describes a restriction the system does not enforce, so there is nothing to perform and nothing to stop the clerk from adding a fictitious employee. That is a design problem, whether or not she has used the access.
- A deviation, because the clerk's role does not match the documented policy
  > A deviation is a well-designed control that was not performed. Here the control itself does not exist in the system, which is a design problem.
- A documentation update, because no unauthorized employee was ever added
  > A documentation update fits a process that changed for an acceptable reason with the risk still covered. The risk of a fictitious employee is not covered.
- No difference, because the clerk has not used the access to add employees
  > The difference lies between the documented control and the system as it is set up. Unused access is still a risk, because nothing stops it from being used.

Two questions sort a difference: does it affect a control, and would the control as documented address the risk if people performed it? Here the documented control, restricting additions to HR, was never put in place, so there is nothing to perform: a control gap, a deficiency in design. Because the payroll clerk can also enter hours and run payroll, she could add and pay a ghost employee. The clean change log shows that the gap has not been used, which matters for what to test, but it does not close the gap. The auditor would recommend removing the right from the payroll role and having someone independent review the employee master change log.

</MultipleChoice>

<MultipleChoice id="q-8y2s43">

Bear Co.'s payroll narrative says the payroll supervisor reviews the payroll register before each payroll is released. In a walkthrough, the auditor watches her review it as described. The register she reviews shows only total hours and total pay for each department, not amounts for each employee, so an added employee or a changed pay rate would not stand out. How should the auditor classify this finding?

- A deviation, because the review does not work as the narrative intends
  > A deviation is a well-designed control that is not performed, or not performed as designed. The supervisor performs the review exactly as designed.
- [o] A control gap, because the review would fail even when performed
  > As designed, the review cannot detect an added employee or a changed rate. A control that would fail even when performed perfectly is a deficiency in design.
- A documentation update, because the register's format has changed
  > Nothing suggests the format changed, and a documentation update applies only when the risk is still covered. Here it is not.
- An inefficiency, because the review takes time and adds no control
  > An inefficiency is a step with no control purpose. This review is meant to be a control but is designed badly, which calls for a redesign rather than removal.

Two questions sort a finding: does it affect a control, and would the control as documented address the risk if people performed it? The supervisor's review is a control and is performed, but a register of department totals cannot reveal a ghost employee or a raised rate, so the control would fail even when performed perfectly: a control gap. The fix is a redesign, such as a report each period of changes to employee master data and pay rates, reviewed by someone independent of payroll.

</MultipleChoice>

#### Compensating Controls {/* #compensating-controls */}

Before deciding how much a control gap or deviation matters, look for a **compensating control**: another control that addresses the same risk, often a detective one later in the process. A compensating control does not erase the finding. The gap or deviation is still recorded and still fixed, but the risk it leaves is lower, because an error or fraud that gets past the weakness would probably be caught elsewhere.

A control compensates only if it addresses the same risk, is performed by someone independent of the weakness (a clerk reviewing her own work catches nothing she wants hidden), and is precise enough, and frequent enough, to catch the problem the missing control would have stopped. Like any control the reviewer relies on, it must also actually operate. A quarterly comparison of total spending with the budget fails the precision test for unmatched small invoices: a \$1,250 bill for goods never received disappears inside a department's quarterly total.

**Example:** Polar Inc.'s AP clerks can change vendor records, a control gap the case below describes. A monthly review, by someone outside AP and Purchasing, of a system report listing every vendor master change, with a call to each vendor whose bank account changed, would compensate: it addresses the risk of redirected payments, it is independent, and it would catch a changed bank account within a month. The gap would still be reported and closed by fixing the clerks' roles, but until then a redirected payment would be far less likely to go unnoticed.

<MultipleChoice id="q-qz7wy7">

Kodiak Corp.'s ERP system lets the cash receipts clerk, who posts customer payments, also issue credit memos to customer accounts, so the clerk could keep a customer's check and hide the theft with a credit memo. Until the clerk's role is changed, which existing control would best compensate for this weakness?

- The clerk initials each credit memo she issues to show who prepared it
  > Initials record who issued a memo, but no one else looks at it. The clerk would not flag her own concealment.
- The controller compares each month's total sales with the budget
  > A comparison of monthly totals is far too coarse to reveal one credit memo that hides one stolen payment.
- [o] The credit manager reviews every credit memo against its support weekly
  > The review addresses the same risk, is performed by someone independent of cash receipts, and looks at each memo, so a memo with no valid support would surface within a week.
- Internal audit reviews the whole credit memo process once every three years
  > A review every three years is far too infrequent to catch a concealment in time, and it examines the process rather than each memo.

A compensating control addresses the same risk as the weakness, is performed by someone independent of it, and is precise and frequent enough to catch the error or fraud the weakness allows. A weekly review by the credit manager of every credit memo against its support meets all three tests: an unsupported memo hiding a stolen payment would surface within a week. The clerk's initials lack independence, a monthly comparison of sales with the budget lacks precision, and a review every three years comes too seldom. The weakness itself is still reported, and fixed by removing credit memo rights from the clerk's role.

</MultipleChoice>

<MultipleChoice id="q-tuym7r">

In a walkthrough of Grizzly Inc.'s payroll process, the auditor finds that the payroll clerk's system role can change employees' pay rates, though the narrative says only human resources can. The auditor also finds that each pay period an HR manager reviews a system report of every pay rate change against approved change forms, and tests of that review show it operated throughout the year. How should the auditor treat the finding about the clerk's access?

- [o] Report it as a control gap whose severity the HR review lowers
  > The restriction the narrative describes was never set up in the system, a control gap. The HR review is an effective compensating control, so the gap matters less, but it is still reported and the clerk's access removed.
- Report it as a deviation, because a different control was performed
  > A deviation is a well-designed control that was not performed. Here the documented restriction was never set up, which is a problem of design.
- Report it as a documentation update that describes the HR review
  > A documentation update fits a process that changed for an acceptable reason with the risk still covered by design. The access the narrative forbids still exists.
- Close the finding, since the HR review fully covers the risk
  > A compensating control lowers the risk a weakness leaves; it does not remove the weakness. The clerk can still change pay rates, so the finding stands.

A compensating control lowers the severity of a weakness without erasing it. The clerk's ability to change pay rates is a control gap: the documented restriction does not exist in the system. The HR manager's review addresses the same risk, is independent of payroll, examines every change, and operated all year, so a raised pay rate would probably be caught within a pay period. The auditor reports the gap, takes the compensating control into account in judging how serious it is, and recommends removing the right from the clerk's role, which would prevent the problem rather than detect it.

</MultipleChoice>

### What a Walkthrough Does Not Show {/* #what-a-walkthrough-does-not-show */}

A walkthrough shows how a process works and whether a control has been implemented. It does not show that the control operated throughout a period: one invoice matched correctly in November says nothing about the other 17,999 that year. That takes testing a sample over the period, or testing an automated control along with the IT general controls that keep it from changing. A walkthrough that finds a deviation, though, already shows the control failed at least once; the next question is how often.

<MultipleChoice id="q-5fh9rs">

In a walkthrough of Grizzly Inc.'s purchasing process, the auditor traces one \$32,000 purchase order and finds that the buyer issued it without the purchasing manager's approval, which the narrative requires for orders over \$25,000. The buyer says the manager was traveling that week. What should the auditor conclude from the walkthrough?

- The control operated all year apart from this one order
  > One order says nothing about the rest of the year. A walkthrough cannot show how a control operated throughout a period, in either direction.
- The control was never put in place at all, so this is a control gap
  > Nothing suggests the approval step is missing from the process; the buyer skipped it because the manager was away. Skipping a well-designed control is a deviation, not a gap.
- [o] The control failed at least once, and its frequency needs testing
  > A walkthrough that finds a deviation already shows the control failed once. The next question is how often, which takes testing a sample of large orders over the period.
- The deviation is isolated, because the buyer gave a reason for it
  > A reason explains a deviation; it does not make it isolated. The manager may travel often, and other buyers may skip the approval too.

A walkthrough shows how a process works and whether a control has been implemented; it does not show that a control operated throughout a period. Finding a deviation changes the question: the control failed at least once, so the auditor needs to know how often, by selecting orders over \$25,000 from the whole period and checking each for the manager's approval. The cause matters too. If the manager's travel regularly stalls approvals, a delegate with approval authority in the system would fix it.

</MultipleChoice>

<MultipleChoice id="q-ztuqpc">

In a walkthrough of Bear Co.'s purchasing process, the auditor traces one \$40,000 purchase order and sees the purchasing manager's approval recorded in the ERP system before the order was issued, as the narrative requires for orders over \$25,000. Bear issued about 600 orders over \$25,000 during the year. What can the auditor conclude from the walkthrough alone?

- The approval control operated effectively all year
  > One order says nothing about the other 599. Concluding on the whole year takes testing a sample of large orders from across the period.
- The approval control is suitably designed but was bypassed
  > Nothing in the walkthrough shows a bypass. The one order traced was approved as the narrative requires.
- [o] The approval control has been implemented
  > A walkthrough shows how a process works and whether a control is in place. An approved order traced through the system shows that the approval step exists and is used.
- The approval control needs no further testing this year
  > Implementation is only the first question. Relying on the control still requires evidence that it operated throughout the period.

A walkthrough shows how a process works and whether a control has been implemented, not that it operated throughout a period. Bear's one approved order shows that the approval step exists in practice. To conclude that it operated all year, the auditor tests a sample of the 600 large orders from across the year, or, if the ERP itself blocks unapproved orders, tests that configuration along with the IT general controls that keep it from changing. Had the walkthrough found an unapproved order instead, it would already show that the control failed at least once.

</MultipleChoice>

### Process Mining {/* #process-mining */}

A walkthrough traces one transaction down each path; **process mining** looks at every transaction. Process mining software reads the **event log** that an ERP system writes as it works and rebuilds the process from it. Each event needs three fields: a **case ID** that ties the event to one transaction (an invoice number, say), the **activity** performed (invoice recorded, invoice matched, invoice approved, payment released), and a **timestamp**. Most logs also carry the user ID that performed the activity, which shows who did each step.

From those fields the software **discovers** the process as it actually ran: a map of every path the cases took, how many cases took each one, and how long they waited between steps. **Conformance checking** then compares each case with the documented process and lists every case that departed from it, such as invoices paid without a match, payments released before approval, or invoices approved by the user who entered them. Where a walkthrough of Polar Inc.'s accounts payable found one large invoice released by a clerk, conformance checking of a year's events would list every such invoice, with the user who released it.

Process mining sees only what the system records. An approval given by email, a spreadsheet kept on the side, or a step done on paper leaves no event, so mining complements the walkthrough rather than replacing it: the walkthrough shows how people work and why, and mining shows how often each path occurs across the whole population.

<MultipleChoice id="q-6mf3vr">

Bear Co.'s internal auditors plan to apply process mining to the order-to-cash events recorded in Bear's ERP system. Which fields must every record in the event log contain?

- [o] A case ID, an activity, and a timestamp
  > The case ID ties each event to one transaction, the activity says what happened, and the timestamp puts the events in order. Those three are enough to rebuild the process.
- A user ID, an activity, and a document amount
  > Without a case ID the events cannot be grouped into transactions, and without a timestamp they cannot be put in order. A user ID and an amount are useful extras.
- A case ID, a customer ID, and a document amount
  > This identifies the transactions but says nothing about what happened to them or when, so no process can be rebuilt.
- A user ID, a department, and a timestamp
  > This records who acted and when, but not on which transaction or what was done, so the events cannot be linked into cases.

Process mining rebuilds a process from an event log in which each event has at least a case ID, an activity, and a timestamp. The case ID groups events into transactions (one sales order, say), the activity names each step, and the timestamps put the steps in order and measure the waits between them. User IDs, amounts, and other attributes enrich the analysis, for example by showing who performed each step, but the three core fields are what make discovery and conformance checking possible.

</MultipleChoice>

<MultipleChoice id="q-athce7">

Kodiak Corp.'s internal auditors have completed a walkthrough of purchasing and now apply process mining to a year of purchasing events from the ERP system. Which question can process mining answer that the walkthrough could not?

- Why buyers phone some urgent orders to vendors before entering them
  > The reason for a practice comes from asking the people involved. An event log records what happened in the system, not why.
- Whether a buyer keeps a personal spreadsheet of open orders
  > A spreadsheet outside the ERP system leaves no event in its log. Only a walkthrough, by observing and asking, would find it.
- How the purchasing manager approves orders while traveling
  > If approvals are given outside the system, by email or phone, the log shows only what was entered later. The walkthrough is the way to see how they are given.
- [o] How many orders this year were issued before approval
  > Conformance checking compares every case in the log with the documented sequence, so it can count each order issued before its approval event across the whole year.

A walkthrough traces one transaction down each path and shows how people work and why; process mining reads the system's event log for every transaction and shows how often each path occurs. Only mining can count the orders issued before approval across a year, by checking each case's sequence of events against the documented process. Mining cannot see what the system does not record, such as phone calls, personal spreadsheets, and approvals given outside the system, or the reasons behind a practice, which is why the two techniques are used together.

</MultipleChoice>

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

<MultipleChoice id="q-jund6p">

Bear Co. plans to outsource payroll processing to a service organization, which will calculate pay, file payroll tax returns, and send direct deposits. Bear's management, and its external auditor, want to rely on the provider's controls over payroll throughout the year. Which report should Bear obtain from the provider?

- A SOC 1® Type 1 report on the design of the provider's controls as of a date
  > A Type 1 report covers only the design and implementation of controls as of a date. Relying on controls throughout the year requires evidence that they operated effectively over a period.
- [o] A SOC 1® Type 2 report on the provider's controls over a period
  > A SOC 1® report covers controls relevant to user entities' financial reporting, and a Type 2 report adds tests of their operating effectiveness over a period, which reliance on the payroll controls needs.
- A SOC 2® Type 2 report on the provider's security and availability controls
  > SOC 2® reports address the Trust Services categories, such as security and availability, not controls relevant to financial reporting. Payroll expense and liabilities call for a SOC 1® report.
- A SOC 3® report on the provider's controls, for general distribution
  > A SOC 3® report is a general-use summary of a SOC 2® examination. It covers the Trust Services categories, not financial reporting, and gives no detailed tests of controls.

Outsourcing moves the process but not the responsibility for it. For a process that feeds the financial statements, such as payroll, Bear needs a SOC 1® report, which covers controls relevant to financial reporting, and a Type 2 report, which adds tests of operating effectiveness over a period rather than design as of a date. Bear must also perform the complementary user entity controls the report assumes, such as approving the pay changes it sends to the provider and reviewing each payroll register, and it should monitor the provider's service levels.

</MultipleChoice>

<MultipleChoice id="q-3w8hye">

Kodiak Corp. is considering robotic process automation (RPA) for four tasks. For which task is RPA best suited?

- Deciding which disputed customer charges deserve a credit
  > Judging disputes calls for case-by-case judgment. A bot follows fixed rules and cannot weigh the facts of each dispute.
- Matching invoices to purchase orders, which the ERP's own match can do
  > When the system of record can do the work itself, configuring it is better than adding a bot to maintain. The control then lives in the ERP, with its audit trail.
- Keying data from a vendor portal whose screens change every month
  > A bot reads screens the way a person does, so it breaks when the screens change. Monthly changes would mean constant rework.
- [o] Copying daily rates from a carrier's site that offers no interface
  > The task is repetitive, rule-based, and stable, and it moves data between systems that cannot be connected directly, which is the work RPA suits.

RPA bots perform repetitive, rule-based tasks through screens and files the way a person would, and they suit stable, high-volume work between systems that cannot be connected directly. They are poor choices for work that needs judgment, for screens that change often, and for work the system of record can do itself, where configuring the ERP keeps the control in the system with its audit trail. Even a well-chosen bot needs controls of its own: its own least-privilege account, change management over its rules, and monitoring of its output and exceptions.

</MultipleChoice>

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

<MultipleChoice id="q-cez6dn">

Grizzly Inc.'s accounts payable clerks key and match 12,000 vendor invoices a year, worth about \$9,600,000, at 8 minutes an invoice and \$45 an hour. Grizzly is considering its ERP system's invoice-capture module. With it, clerks would check the captured data at 1 minute an invoice and resolve the 15% of invoices that fail the automatic match at 6 minutes each. The module costs \$30,000 to set up and \$12,000 a year. What is the module's 3-year net benefit?

- [o] \$98,700
  > Today the work takes 1,600 hours, or \$72,000 a year. With the module it takes 380 hours (\$17,100) plus the \$12,000 fee, or \$29,100. Three years of \$42,900 savings, less the \$30,000 setup cost, is \$98,700.
- \$123,000
  > This leaves out the 1,800 invoices that fail the match and the 180 hours a year spent resolving them, which overstates each year's saving by \$8,100.
- \$128,700
  > This is three years of savings without subtracting the \$30,000 setup cost.
- \$134,700
  > This leaves out the module's \$12,000 annual fee, so each year's saving is \$54,900 instead of \$42,900.

| Item | Hours a year | Annual cost |
|---|---:|---:|
| Today: 12,000 invoices × 8 minutes | 1,600 | \$72,000 |
| Check captured data: 12,000 × 1 minute | 200 | 9,000 |
| Resolve exceptions: 1,800 × 6 minutes | 180 | 8,100 |
| Module fee | | 12,000 |
| With the module | 380 | \$29,100 |

The annual saving is \$72,000 - \$29,100 = \$42,900, so the 3-year net benefit is 3 × \$42,900 - \$30,000 = \$98,700, and the setup cost pays back in about 8.4 months. The invoice value does not enter the calculation. Beyond the numbers, the module captures each invoice once and keeps the match in the system of record, but it needs controls of its own: change management over its tolerance and matching rules, and someone who works the exception queue.

</MultipleChoice>

<MultipleChoice id="q-kymfep">

Panda Industries spends \$120,000 a year to process vendor invoices by hand. It is comparing two improvements:

| Option | One-time cost | Annual cost after the change |
|---|---:|---:|
| RPA bot | \$10,000 | \$80,000 |
| ERP invoice-capture module | 60,000 | 50,000 |

Which option has the shorter payback period, and which has the higher 3-year net benefit, respectively?

- ERP invoice-capture module; ERP invoice-capture module
  > The module saves more each year (\$70,000 against \$40,000), but its \$60,000 cost takes about 10.3 months to recover, against 3 months for the bot. A larger saving does not mean a faster payback.
- ERP invoice-capture module; RPA bot
  > This reverses both comparisons. The bot pays back faster (3 months against about 10.3), and the module's 3-year net benefit is higher (\$150,000 against \$110,000).
- [o] RPA bot; ERP invoice-capture module
  > The bot recovers its \$10,000 from \$40,000 of annual savings in 3 months, against about 10.3 months for the module. Over three years, though, the module nets \$150,000 against the bot's \$110,000.
- RPA bot; RPA bot
  > The bot's low cost gives it the faster payback, but its smaller annual saving leaves it behind over three years: \$110,000 against the module's \$150,000.

| Option | Annual saving | Payback | 3-year net benefit |
|---|---:|---:|---:|
| RPA bot | \$40,000 | 3.0 months | \$110,000 |
| ERP invoice-capture module | 70,000 | 10.3 months | 150,000 |

Each annual saving is \$120,000 less the option's annual cost. Payback is the one-time cost divided by the annual saving (\$10,000 ÷ \$40,000 × 12 = 3.0 months; \$60,000 ÷ \$70,000 × 12 = 10.3 months), and the 3-year net benefit is three years of savings less the one-time cost. Payback measures only how fast the one-time cost comes back and ignores everything after that, so the two measures can disagree. When both options pay back within a year, the net benefit and the qualitative questions, such as whether the change removes the root cause and keeps the control in the system of record, decide; here both favor the module.

</MultipleChoice>

#### Benefits Beyond Clerk Time {/* #benefits-beyond-clerk-time */}

The comparison above counts only clerk hours and fees, but a faster, better-controlled process often brings other benefits that can be measured. The largest is often **early-payment discounts**. Terms of 2/10, net 30 offer a 2% discount for paying within 10 days of the invoice date instead of 30, so an invoice that takes two weeks to approve loses the discount. Others are duplicate and erroneous payments avoided, late-payment fees no longer charged, and staff time freed for other work, though saved hours become a cash saving only if the work, or the cost of the staff, actually goes away.

Count a benefit only if it follows from the change and can be estimated reasonably, and count it for every option that produces it.

**Example:** Panda Industries buys \$500,000 a month from vendors whose terms are 2/10, net 30. Approval takes about 15 days, so Panda takes almost no discounts. A workflow change that let it pay 80% of those invoices within 10 days would earn \$500,000 × 12 × 80% × 2% = \$96,000 a year in discounts, a benefit that can outweigh the saving in clerk time and belongs in the comparison beside it.

<MultipleChoice id="q-eqpfre">

Grizzly Inc. buys \$600,000 a month from vendors whose terms are 2/10, net 30. Its approval process takes about 18 days, so Grizzly now takes no discounts. An ERP workflow module would let Grizzly pay 75% of those invoices within 10 days and would save 200 clerk hours a year at \$40 an hour. The module costs \$25,000 to set up and \$9,000 a year. What is the module's 3-year net benefit?

- (\$28,000)
  > This counts only clerk time and the fee, as the comparison of options above does. The module's main benefit is the discounts, \$108,000 a year.
- \$272,000
  > This leaves out the \$8,000 a year of clerk time the module saves.
- [o] \$296,000
  > Discounts of \$108,000 plus clerk time of \$8,000, less the \$9,000 fee, give \$107,000 a year. Three years is \$321,000, less the \$25,000 setup cost.
- \$404,000
  > This assumes every invoice is paid within the discount period. Only 75% will be, so the discounts are \$108,000 a year, not \$144,000.

| Item | Annual amount |
|---|---:|
| Discounts: \$600,000 × 12 × 75% × 2% | \$108,000 |
| Clerk time: 200 hours × \$40 | 8,000 |
| Module fee | (9,000) |
| Net annual benefit | \$107,000 |

Three years of \$107,000 is \$321,000; less the \$25,000 setup cost, the 3-year net benefit is \$296,000. Counted on clerk time alone, the module would look like a loss of \$28,000, which is why benefits beyond clerk time belong in the comparison.

</MultipleChoice>

### Blocking and Warning Controls {/* #blocking-and-warning-controls */}

Configuring a control in the ERP system raises a design choice: should the system **block** the transaction or only **warn** the user? A blocking control, often called a hard stop, will not let the transaction go on until the condition is met, such as refusing to release an invoice over \$10,000 until the manager's approval is recorded. A warning control, or soft stop, shows a message that the user can acknowledge before carrying on, such as a notice that an invoice's vendor, amount, and date match an invoice already recorded.

Warnings have their place where legitimate exceptions are common and a block would stop good work: a vendor may really send two invoices for the same amount on the same day. But a warning is only as strong as the review of the overrides. Each warning control needs a log of who passed each warning and when, and a regular review of that log by someone independent of the users who passed the warnings. A block needs less follow-up, provided no one can get around it: a block that a user's role can override is in effect a warning without a review. That is what the Polar Inc. case below shows, where the system was meant to block release without approval but the clerks' role allowed an override.

<MultipleChoice id="q-43v5qs">

Bear Co. configures its ERP system to compare each new vendor invoice with the invoices already recorded for the same vendor. When an invoice's amount and date match an earlier one, the system shows a warning that the AP clerk can acknowledge before posting the invoice. Bear records about 2,000 invoices a month. Which additional control does this design most need?

- A second warning when the clerk acknowledges the first one
  > A second message is still answered by the same clerk. It adds a click, not an independent review.
- Training for clerks on reading each warning before posting
  > Training helps clerks judge warnings, but the clerk who passes a warning is still the only one who sees it.
- A monthly reconciliation of the AP subledger to the general ledger
  > A duplicate invoice is recorded in both ledgers, so they still agree. The reconciliation cannot find it.
- [o] An independent review of a report of overridden warnings
  > A warning is only as strong as the review of its overrides. Someone independent of the clerks reviewing each override would find a duplicate posted in error or on purpose.

A warning control lets the user carry on, so it depends on the review of overrides. A warning suits Bear's duplicate check, since a vendor may send two genuine invoices for the same amount on the same day, but each override should be logged and reviewed by someone independent of the clerks, who confirms that each invoice passed was not a duplicate. A second warning or more training still leaves the clerk as the only check, and a subledger reconciliation cannot detect a duplicate that is recorded in both ledgers. The invoice volume does not change what the design needs.

</MultipleChoice>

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
        M2[\"Controller<br/>signs check"/]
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

<MultipleChoice id="q-747p6y">

Under the documented process in Polar Inc.'s narrative, which step is designed to prevent an AP clerk from redirecting a vendor's payments to her own bank account?

- [o] Step 1, under which only the vendor master team changes vendor details
  > Bank accounts are kept in the vendor master file. Step 1 leaves changes to the vendor master team, which verifies them by calling the vendor back, and gives AP staff view-only access.
- Step 4, under which the clerk matches every invoice to the PO and receipt
  > The match compares quantities and prices. It does not look at where the payment will go, so a changed bank account passes it.
- Step 5, under which the AP manager approves invoices over \$10,000
  > The manager approves the invoice, not the vendor's bank details, and invoices of \$10,000 or less need no approval at all.
- Step 7, under which the AP subledger is reconciled to the general ledger
  > Payments sent to a redirected account are still recorded in both ledgers, so the reconciliation would agree.

The risk of redirected payments sits in the vendor master file, where bank accounts are kept, so the control must sit there too: changes made only by the vendor master team, verified by a callback to a number already on file, with AP limited to view-only access. That keeps the duty of changing whom Polar pays apart from recording and releasing invoices. The walkthrough notes test whether this design was actually put in place.

</MultipleChoice>

<MultipleChoice id="q-kpzrcz">

Compare Polar Inc.'s narrative with the flowchart in the same file. Which control described in the narrative does not appear on the flowchart at all?

- The three-way match of every invoice (step 4)
  > The flowchart shows the match as a step in the AP clerk's box, fed by the PO and receipt data.
- The AP manager's approval in the ERP system (step 5)
  > The flowchart's decision "Over \$10,000?" sends large invoices to "Manager approves in ERP."
- The controller's signature on each check (step 6)
  > The flowchart shows "Controller signs check" as a manual operation, followed by the check to the vendor.
- [o] The reconciliation of the AP subledger (step 7)
  > Nothing on the flowchart shows the senior accountant's monthly reconciliation of the AP subledger to the general ledger. Only the narrative describes it.

A flowchart follows each transaction: its documents, inputs, processing, decisions, and approvals. A control that runs apart from that flow, such as a monthly reconciliation of the subledger to the general ledger, has no natural place on it, so only the narrative records it. That is why a narrative fills in what diagrams leave out, and why the first step of a walkthrough lists every step, document, system, and control the documentation describes, whichever document describes it. The walkthrough notes later confirm that the October reconciliation was performed.

</MultipleChoice>

### The Walkthrough Notes {/* #the-walkthrough-notes */}

The team traced a \$14,600 invoice from Ursa Packaging LLC and a \$1,250 invoice from Kodiak Freight on November 17-19, 2026:

1. Invoices arrive as PDFs. The clerk first logs each one in a shared spreadsheet, the "AP log" (vendor, invoice number, PO, amount, due date), then keys the same fields into the ERP system: about 3 minutes for the log and 5 for the ERP. She says the log "is how we know what came in." No one else uses it; the ERP's open-invoice report shows the same fields.
2. For the Ursa Packaging invoice, the clerk opened the ERP match screen; quantities and prices agreed with the PO and receipt. For the Kodiak Freight invoice, she confirmed a PO number existed and posted it without matching. The clerks match only invoices over \$5,000, a practice the AP manager agreed to informally in 2025 when volume grew. In October, 1,200 of the 1,500 invoices were \$5,000 or less, totaling \$1.8 million; the other 300 totaled \$6.0 million.
3. The clerk sets up new vendors herself "when Purchasing is backed up." The ERP access listing shows the AP clerk role can create and change vendor records. The October change log shows 38 vendor master changes, 11 by AP clerks, including 2 changes to vendors' bank accounts.
4. The Ursa Packaging invoice needed the manager's approval, but the ERP shows the clerk released it. The manager had replied "OK to pay" to her email; he approves by email when away from his desk, and she then uses an override her role allows. Of October's 120 invoices over \$10,000, the ERP shows the manager's approval on 78 and a clerk's user ID on 42.
5. Asked to observe check signing, the controller said Polar stopped writing checks in March 2026 and pays every vendor by ACH. Each Thursday a treasury analyst exports the ERP's payment file to a shared folder and uploads it to the bank portal, where the treasurer approves the batch (the bank requires a second user). The team observed the November 19 run. No one compares the portal's batch total with the ERP payment proposal.
6. The October reconciliation of the AP subledger to the general ledger was prepared, reviewed, and agreed.

<MultipleChoice id="q-yjx2uk">

Compare step 6 of Polar Inc.'s narrative with walkthrough note 5. How should the team classify the change from checks signed by the controller to ACH payments that the treasurer approves in the bank portal?

- A deviation, because the controller no longer signs checks
  > A deviation is a control that should have been performed and was not. The checks no longer exist, so there is nothing for the controller to sign.
- A control gap, because payments are no longer approved by anyone
  > Payments are still approved: the treasurer approves each batch in the bank portal, and the bank requires a second user.
- [o] A documentation update, because a new process replaced the old one
  > The process changed for an acceptable reason, and a new approval covers the payment risk, so the documentation must be updated and the new control assessed and tested.
- An inefficiency, because uploading the file adds a step to the process
  > An inefficiency is a step with no control purpose. The upload and the treasurer's approval are how payments are now made and approved.

A documented control can disappear for a good reason. Here the process it controlled is gone, because Polar stopped writing checks. Dual approval in the bank portal replaces the controller's signature, so the payment risk is still covered and the difference is a documentation update: step 6 and the flowchart must be rewritten for ACH. That does not end the work. The new control has never been assessed, and the notes show weaknesses in it, such as the shared folder where the payment file sits and the lack of any comparison between the bank batch and the ERP's payment proposal.

</MultipleChoice>

<MultipleChoice id="q-ke9sbs">

Compare step 3 of Polar Inc.'s narrative with walkthrough note 1. How should the team classify the clerk's practice of logging each invoice in the shared "AP log" spreadsheet before keying it into the ERP system?

- [o] An inefficiency, because the log adds time but serves no control
  > The log takes about 3 minutes an invoice, no one else uses it, and the ERP's open-invoice report shows the same fields. A step that adds cost but no control is an inefficiency.
- A deviation, because the narrative does not mention the spreadsheet
  > A deviation is a well-designed control that is not performed, or not as designed. The clerk still keys every invoice into the ERP; the log is an extra step, not a skipped control.
- A control gap, because the spreadsheet keeps payables data outside the ERP
  > The ownerless copy is a risk worth removing, but no control is missing: the ERP remains the record of payables, and dropping the log loses nothing.
- A documentation update, because the clerk relies on the log to track invoices
  > A documentation update fits a process that changed for an acceptable reason. The log duplicates the ERP's report, so the response is to stop it, not to document it.

Two questions sort a difference: does it affect a control, and would the control as documented address the risk if performed? The log affects no control. It repeats fields the ERP already holds and shows in its open-invoice report, no one else uses it, and it costs about 3 minutes an invoice. That makes it an inefficiency, a document created but never used, and the response is to eliminate it. Its ownerless copy of payables data, which can disagree with the ERP, is one more reason to stop.

</MultipleChoice>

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

<MultipleChoice id="q-xg5m7p">

Kodiak Corp.'s narrative says the controller approves every manual journal entry over \$50,000 in the ERP system before it posts. In a walkthrough, the team finds that when the controller is traveling she approves large entries by email, and the senior accountant then posts them using an override that his ERP role allows. How should the team classify the emailed approvals and the override, respectively?

- Control gap; control gap
  > The override is a control gap, but the approval itself is a sound control. Performing it by email rather than in the system is a deviation.
- Control gap; deviation
  > This reverses the two. The approval control is well designed but was performed by email, and the override is the flaw in the design.
- [o] Deviation; control gap
  > Approving by email instead of in the system is a well-designed control not performed as designed. The override lets an entry post with no approval at all, a flaw in the design.
- Deviation; deviation
  > The emailed approvals are a deviation, but the override is not a failure to perform a control. It is a hole in the design that lets a large entry post unapproved.

One difference can be both a deviation and a control gap. The documented approval is a sound control, so approving by email instead of in the ERP is a deviation: the approval leaves no evidence in the system and cannot be tested from system data. The override is a control gap, because the system lets a large entry post whether or not anyone approved it. The fixes match the two findings: let the controller approve in the ERP while traveling, for example through mobile workflow approval, remove the override from the accountant's role, and review a report of large entries posted without the controller's approval in the system.

</MultipleChoice>

<MultipleChoice id="q-r5r9ad">

Grizzly Inc.'s AP clerks match only invoices over \$3,000 to the purchase order and receiving record, an informal practice that no one approved. In June, which management says was a typical month, Grizzly recorded 1,400 invoices: 1,000 of \$3,000 or less, totaling \$900,000, and 400 over \$3,000, totaling \$5,100,000. If June is typical, what value of invoices goes unmatched each year?

- \$900,000
  > This is one month's unmatched value. The question asks for a year.
- [o] \$10,800,000
  > The 1,000 small invoices total \$900,000 a month, and twelve typical months give \$10,800,000 paid without a match.
- \$61,200,000
  > This is the value matched each year (\$5,100,000 × 12), the invoices over \$3,000, not the value that skips the match.
- \$72,000,000
  > This is the total value of all invoices for a year (\$6,000,000 × 12), matched and unmatched together.

The extent of a deviation is measured by count and by value. By count, 1,000 of 1,400 invoices, about 71%, skip the match; by value, \$900,000 of \$6,000,000, or 15%. Over a year, \$900,000 × 12 = \$10,800,000 is paid with no comparison to a receipt, so Grizzly could pay for goods it never received, and a fictitious invoice kept at \$3,000 or less would never be matched. Turning on the ERP's automatic match for every invoice, with a tolerance and an exception queue, would close the gap.

</MultipleChoice>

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

<MultipleChoice id="q-vf3dhr">

Polar Inc.'s improved process moves the three-way match from the AP clerk to the ERP system, which matches every invoice automatically within a 2% tolerance and sends the rest to an exception queue. Which new control does this change require?

- [o] Change management over the match's tolerance and rules
  > Once the match is automated, whoever can change its tolerance or rules can change which invoices pass. Changes need approval, testing, and a record, under the ERP's IT general controls.
- A callback to the vendor before any bank account change
  > The callback belongs to the vendor master control in step 1, which Polar needs whether or not the match is automated.
- The AP manager's approval of invoices over \$10,000
  > Approval of large invoices was required before the change and stays in place. Automating the match does not create this need.
- A monthly reconciliation of the AP subledger to the ledger
  > The reconciliation was performed before the change and still is. It does not address the new risk that the automated match is altered.

Every improvement needs controls of its own. Configuring the ERP to match invoices moves the control from a person to the system, where it runs the same way every time, but only as long as its configuration stays as approved. So Polar needs change management over the tolerance and matching rules, roles that restrict who can change them, tests of the automated match, and someone who works the exception queue. The other three controls were needed before the change and are still needed after it.

</MultipleChoice>

<MultipleChoice id="q-swkzwa">

Polar Inc.'s improved flowchart still shows the vendor master file in Purchasing's box, exactly where the documented flowchart put it. How does the improved process deal with the finding that AP clerks could create and change vendor records, including bank accounts?

- The vendor master file moves into the ERP system's box
  > The improved flowchart leaves the vendor master in Purchasing. Moving a symbol on a diagram would change nothing about who can edit the file.
- The AP clerk now handles vendor changes as exceptions
  > The clerk's lane holds only match exceptions. Giving AP any part in vendor changes would recreate the conflict.
- The treasurer approves vendor changes in the bank portal
  > The treasurer approves payment batches in the bank portal, not changes to vendor records in the ERP.
- [o] ERP roles now limit vendor changes to Purchasing
  > The documented design was always right; the system never enforced it. Removing vendor master rights from AP roles makes the ERP match the diagram.

A diagram shows who is supposed to do what; system access decides who can. Polar's documented design already kept the vendor master in Purchasing, but the ERP roles let AP clerks create and change vendors, a control gap no flowchart could show. The improved process keeps the design and enforces it: AP roles lose vendor master rights, every change goes through the vendor master team and its callback, and someone outside AP and Purchasing reviews the monthly change report. That is why a walkthrough inspects the access listing as well as the flowchart.

</MultipleChoice>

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

1. {/* #q-yk48vv */} **Bear Co.**'s level 0 payroll DFD shows "2 Calculate pay" reading from "D1 Employee master" and "D2 Approved timesheets" and writing to "D3 Payroll register." Can it show whether supervisors approve timesheets before pay is calculated?

2. {/* #q-frymuw */} **Grizzly Inc.**'s level 0 sales DFD shows a process "4 Prepare commission report" that reads two data stores but has no outgoing flow. What is wrong, and what might it mean for the process?

3. {/* #q-mxftkj */} **Panda Industries**' BPMN diagram for payroll has one lane, for the payroll clerk, holding "Add new employee," "Enter hours," "Calculate pay," and "Release direct deposits." What does it reveal, and what should change?

4. {/* #q-9vxqcb */} A walkthrough of **Cub Supply Inc.**'s sales process finds four differences from the narrative. Classify each.
   - (a) The narrative says the credit manager reviews orders over a customer's credit limit before entry; the ERP now blocks them and routes them to her for approval in the system.
   - (b) The narrative says the warehouse compares each order with the packing slip; on two of three days observed, it shipped without comparing.
   - (c) Neither the narrative nor practice compares shipments in the warehouse system with invoices in the ERP.
   - (d) Billing clerks file a printed copy of each invoice that no one retrieves; the ERP keeps an image.

5. {/* #q-7uyxhb */} After walking one invoice through Polar Inc.'s improved process, the AP manager says the automated match "is now operating effectively." Is that supported?

6. {/* #q-8m3z9a */} **Grizzly Inc.** runs an RPA bot that posts approved vendor invoices under the AP supervisor's user ID and password, which can also approve invoices and change vendor records. What is wrong, and what controls should the bot have?

7. {/* #q-mkkt6f */} **Kodiak Partners** reviews 2,000 expense reports a month by hand, at 9 minutes each and \$45 an hour. A bot could approve compliant reports and send the other 20% to reviewers, for \$30,000 to build and \$15,000 a year. What are the annual saving, the payback period, and the 3-year net benefit, and what else matters?

:::tip[Answers]

1. **No.** A DFD shows data flows and stores, not sequence or control. A store named "Approved timesheets" says what the data should be, not who approved it or when. A flowchart or BPMN diagram with the supervisor's approval, in its own lane, before the calculation would show it, and a walkthrough would confirm it.

2. It is a **black hole**, a process with inputs and no output. Either the diagram leaves out the output (the report sent to sales managers), or the step produces nothing anyone uses and can be eliminated.

3. A **segregation of duties** conflict: the clerk authorizes (adds employees), records (enters hours and calculates pay), and controls the payment (releases deposits), so could add and pay a fictitious employee. Move adding employees to HR, have someone else approve and release each payroll, enforce the split with system roles, and have someone independent review employee master changes.

4. (a) **Documentation update**; test the system's block. (b) **Deviation**; find out how often the comparison is skipped. (c) **Control gap**; nothing ensures every shipment is billed. (d) **Inefficiency**; stop printing.

5. **No.** A walkthrough shows design and implementation at a point in time. For an automated control, test its configuration (tolerance, coverage of every PO invoice, restricted overrides) and the IT general controls, such as change management and access, that keep it unchanged over the period, and confirm that someone works the exception queue.

6. The logs cannot tell the bot's actions from the supervisor's, the bot can approve invoices and change vendors though it only needs to post, and the supervisor's password sits in the bot's script. The bot needs its own user ID with **least privilege**, credentials in a secured vault, change management over its rules, and monitoring of its output and exceptions.

7. Today: 2,000 × 9 minutes = 300 hours a month, or 3,600 hours and \$162,000 a year. With the bot: 400 reports, 60 hours a month, or 720 hours (\$32,400) plus \$15,000, for \$47,400. The **annual saving is \$114,600**, **payback about 3.1 months** (\$30,000 ÷ \$114,600 × 12), and the **3-year net benefit \$313,800** (3 × \$114,600 - \$30,000). Also consider whether the policy rules are stable enough to automate, whether the expense system could do the checks itself, the bot's own controls, and sampling of auto-approved reports, which no longer get a human review.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="q-geu52d">

Bear Co.'s flowchart of sales order processing ends at the bottom of the page with a symbol shaped like home plate, marked B. The billing flowchart, filed behind it, begins with the same symbol, also marked B. What does the symbol show?

- [o] The flow continues on another page
  > The pentagon shaped like home plate is an off-page connector. The matching letter B shows where the sales order flow picks up on the billing flowchart.
- The flow continues elsewhere on this page
  > A flow that continues on the same page uses an on-page connector, a small circle with a letter.
- The process ends at this point
  > The start or end of a process is a terminal symbol, a box with rounded ends. A connector means the flow goes on.
- A document is sent to the billing department
  > A document is drawn with a wavy bottom. A connector carries the flow itself onward, whatever moves along it.

Connectors keep a flowchart readable without long lines across it. An on-page connector, a small circle with a letter, joins two points on the same page; an off-page connector, shaped like home plate, continues the flow on another page, where a symbol with the same letter picks it up. Bear's sales order flowchart therefore hands off to its billing flowchart at connector B. Mermaid has no off-page symbol, which is why this chapter draws connector A, which continues on the cash disbursements flowchart, as a circle.

</MultipleChoice>

<MultipleChoice id="q-y68seb">

Polar Inc.'s flowchart of invoice processing shows a cylinder labeled "Vendor master" feeding the step where the clerk keys each invoice. An analyst is now drawing a level 0 data flow diagram of the same process. How should the vendor master appear on the DFD?

- As an external entity, drawn as a rectangle, that sends vendor data
  > External entities are people, organizations, or systems outside the process. The vendor master is data kept inside it.
- As a process, drawn as a rounded rectangle, that supplies vendor data
  > A process does work that transforms data. The vendor master holds data at rest and does no work.
- [o] As a data store, drawn as two parallel lines, read by a process
  > A database on a flowchart is data at rest, which a DFD draws as a data store. The process that records invoices reads vendor data from it.
- As a data flow, drawn as an arrow labeled with vendor data
  > The arrow from the store to the process is a data flow, but the vendor master itself is where the data is kept.

The two notations draw the same thing differently. A flowchart shows a database as a cylinder; a DFD shows data at rest as a data store, drawn as two parallel lines, and connects it to a process with a labeled data flow. In this chapter's level 0 diagram, "D1 Vendor master" sends vendor data to "1 Record invoice." Because every data flow starts or ends at a process, the store connects to the recording process, never directly to the vendor or to another store.

</MultipleChoice>

<MultipleChoice id="q-3vnsy8">

Kodiak Corp.'s level 0 data flow diagram of cash disbursements shows the process "3 Print payment register" sending a payment register to the treasurer, an external entity. No data flow enters process 3 from any process, data store, or entity. What is wrong with the diagram?

- Process 3 is a black hole, a process with no output
  > A black hole has inputs and no output. Process 3 has an output, the register, and no inputs.
- [o] Process 3 is a miracle, a process with no inputs
  > A process that produces output from nothing is a miracle. Either the diagram leaves out its input, such as payment data from a data store, or the process cannot work as drawn.
- The diagram does not balance with its context diagram
  > Balancing compares the flows that cross the boundary with those on the context diagram. Nothing suggests a boundary flow is missing; one process lacks an input.
- A process cannot send data to an external entity
  > Every data flow must start or end at a process, and this one starts at process 3, so a flow to an external entity is allowed.

A DFD process transforms inputs into outputs, so it needs both. A process with inputs but no output is a black hole; one with outputs but no inputs, like process 3, is a miracle. A payment register must be built from payment data, so the diagram probably leaves out a flow into process 3 from a data store of payments made. The reviewer should correct the diagram before relying on it, and confirm where the register's data actually comes from.

</MultipleChoice>

<MultipleChoice id="q-jakf4a">

Grizzly Inc. is drawing its order-to-cash process in BPMN. Grizzly's ERP system performs the credit check on each order automatically, and Grizzly's customers and its bank also take part in the process. How should the diagram show the ERP system?

- As a separate pool that exchanges messages with Grizzly
  > A pool is a participant, such as Grizzly, a customer, or the bank. The ERP system is part of Grizzly, not a separate participant.
- As a gateway that routes each order down one path
  > A gateway splits or merges the flow. The ERP system performs work, and work belongs to a lane.
- As an event that starts each credit check
  > An event is something that happens, such as an order arriving. The ERP system is what performs the check.
- [o] As a lane in Grizzly's pool holding its activities
  > A lane is a role or system within a participant. Putting the credit check in the ERP system's lane shows that the system performs it.

In BPMN, a pool is a participant and a lane is a role or system within it. Grizzly, its customers, and its bank are separate participants, each with its own pool, and communication among them is drawn as message flows. The ERP system belongs to Grizzly, so it is a lane in Grizzly's pool beside the lanes for people, and the activities it performs, such as the automated credit check, sit in that lane, as they do in the ERP system's lane in this chapter's diagram of Polar Inc.

</MultipleChoice>

<MultipleChoice id="q-9f2gyb">

Bear Co.'s auditor wants a one-page model that shows every flow of data between Bear's payroll process and the parties outside it (employees, Bear's bank, and the tax authorities), without any of the internal steps. Which model fits best?

- [o] A context diagram of payroll
  > A context diagram shows the whole process as one process with every external entity around it, so it shows what crosses the boundary and nothing else.
- A level 0 data flow diagram of payroll
  > A level 0 DFD keeps the same boundary flows but opens payroll into its internal processes and data stores, which the auditor wants to leave out.
- A document flowchart of payroll
  > A document flowchart follows documents among departments step by step. It shows the internal flow, not a one-page summary of the boundary.
- A BPMN diagram with a lane for each payroll role
  > Message flows to other pools would show what crosses the boundary, but the lanes would show every internal activity as well.

Each model answers its own question. What crosses the boundary between a process and the parties outside it is shown by a DFD context diagram, or by BPMN message flows, but only the context diagram shows nothing else: payroll as a single process, numbered 0, with time data coming in from employees and pay, payments, and returns going out to employees, the bank, and the tax authorities. Lower-level DFDs, flowcharts, and BPMN diagrams add the internal steps the auditor does not want here.

</MultipleChoice>

<MultipleChoice id="q-tdv5mh">

Kodiak Corp.'s flowchart of accounts payable shows an arrow from "Buyer resolves exception" back up to "ERP matches invoice." Of the 2,000 invoices Kodiak receives each month, 20% fail the first match, nearly all because purchase order prices are out of date. Each failure takes 15 minutes of a buyer's time and 6 minutes of a clerk's time, and both cost \$40 an hour. What does the loop cost Kodiak a year?

- \$5,600
  > This is one month's cost, 140 hours at \$40. The question asks for a year.
- \$48,000
  > This counts only the buyers' 15 minutes a failure. The clerks' 6 minutes are part of the rework too.
- [o] \$67,200
  > 400 failures a month at 21 minutes each is 140 hours a month, or 1,680 hours a year, which at \$40 an hour is \$67,200.
- \$336,000
  > This applies the 21 minutes to all 2,000 invoices. Only the 20% that fail the first match go around the loop.

An arrow back to an earlier step is rework. 20% of 2,000 is 400 failed matches a month, each taking 15 + 6 = 21 minutes: 8,400 minutes, or 140 hours, a month. Over a year that is 1,680 hours, or \$67,200 at \$40 an hour. The improvement is to fix the cause upstream, by keeping purchase order prices current so that invoices pass the first match, rather than to staff the exception queue the loop feeds.

</MultipleChoice>

<MultipleChoice id="q-2zkdxj">

During a walkthrough of Panda Industries' payroll process, the reviewer finds that the monthly reconciliation of the payroll clearing account was prepared, reviewed, and approved exactly as the narrative describes. How should the reviewer treat this step in the reconciliation table?

- Leave it out, because the table records only differences
  > The table compares every documented step with what was observed. A step left out cannot be told apart from one that was never examined.
- [o] Record it as agreeing, with the evidence inspected
  > Recording what agrees, with the evidence seen, shows that the step was examined and found as documented, which completes the comparison.
- Classify it as a documentation update to confirm the narrative
  > A documentation update applies when the process has changed. This step has not changed, so the narrative needs nothing.
- Classify it as an inefficiency, since it raised no exceptions
  > A reconciliation that finds nothing is still a control. Finding no exceptions does not take away a step's control purpose.

A reconciliation compares every documented step, document, person, and tool with what was observed, so the result covers each step, not only the differences. A step that agrees is recorded as no difference, with the evidence inspected, as difference 6 is in the Polar Inc. case. Leaving it out would make a step that agreed look the same as one that was never examined. Agreement in a walkthrough shows that the step has been implemented; whether it operated all year still takes testing over the period.

</MultipleChoice>

<MultipleChoice id="q-7n2dz4">

Kodiak Corp.'s accounts payable team prints a 40-page vendor aging report each week and delivers copies to five managers. Asked about it, none of the managers uses the report, and none relies on it for any approval or review. The IT team proposes a software bot that would email the report automatically each week. What should Kodiak do?

- [o] Stop producing the report
  > The report is used by no one and serves no control, so the best change is to eliminate it. Automating a useless step only makes it faster.
- Have the bot email the report each week
  > This automates a step that adds nothing, and it adds a bot to maintain and control. Eliminate before you automate.
- Outsource preparing the report to a provider
  > Outsourcing moves the work and adds a provider to oversee, all for a report no one uses.
- Print the report monthly instead of weekly
  > Printing less often cuts the cost, but it still pays for a report no one uses.

Improvements are considered roughly in order: eliminate, then configure, automate, outsource, or change systems. A report no one reads is a document never used, and because the managers do not rely on it for any approval or review, it is not a control, so eliminating it loses nothing. Automating it, outsourcing it, or printing it less often all keep paying for something no one needs, and the bot would add an account and a set of rules that need controls of their own.

</MultipleChoice>

<MultipleChoice id="q-cckt2f">

Grizzly Inc. is replacing its accounts payable system and will move 3,200 open vendor invoices, totaling \$4.6 million, from the old system to the new one over a weekend. Which control best addresses the risk that invoices are lost or changed in the move?

- Approval of the conversion plan by the project steering committee
  > Approving the plan is part of project governance, but it does not show whether the invoices arrived intact.
- Training for AP clerks on the new system before it goes live
  > Training prepares the clerks to use the system. It does not check the data moved into it.
- [o] Agreement of the invoices' count and total to the old system
  > Comparing the number of invoices and their total in the new system with the same figures from the old one shows whether invoices were lost, duplicated, or changed in amount in the move.
- Restriction of access to the new system by user role
  > Role-based access controls who can use the new system, not whether the converted data is complete and accurate.

A system change needs project governance, testing, controls over data conversion, and a review after go-live. The risk named here lies in the conversion: invoices dropped, duplicated, or altered as they move. Agreeing the record count and total amount loaded into the new system to the same figures from the old system, 3,200 invoices and \$4.6 million, shows whether anything was lost or changed; a hash total of invoice numbers, or a comparison invoice by invoice, adds detail and catches errors that happen to offset. Plan approval, training, and access restrictions are needed too, but none of them would detect a missing invoice.

</MultipleChoice>

<MultipleChoice id="q-n6njdn">

Polar Inc. chooses option C from the comparison of improvements, outsourcing invoice entry and matching to a provider at \$4.00 an invoice. Which of the following tasks stays with Polar's own staff?

- Keying each vendor invoice into the provider's system
  > The provider enters the invoices; that is the work Polar pays \$4.00 an invoice for.
- Matching each invoice to its purchase order and receipt
  > Matching is also part of the outsourced work.
- [o] Reviewing the provider's SOC 1® report
  > Polar keeps responsibility for the process, so it evaluates the provider's controls through the SOC 1® report and performs the user controls the report assumes, along with handling exceptions and the vendor master file.
- Issuing the opinion in the provider's SOC 1® report
  > The opinion belongs to the service auditor, an independent CPA firm the provider engages. Polar uses the report; it does not prepare it.

Outsourcing moves the work but not the responsibility. Under option C, the provider enters and matches invoices for \$4.00 each, or \$72,000 a year, but Polar keeps 240 hours a year of oversight: resolving exceptions, maintaining the vendor master file, and reviewing the provider's SOC 1® report, including the complementary user entity controls it expects Polar to perform. Those hours are part of option C's annual cost of \$81,600 (\$72,000 plus 240 × \$40 = \$9,600). The report itself comes from the provider and its service auditor, who issues the opinion.

</MultipleChoice>

<MultipleChoice id="q-f9gekj">

Bear Co. is comparing two ways to improve invoice processing. An RPA bot would key each invoice into the ERP system and run the match through its screens. Configuring the ERP system's own invoice-capture module would capture each invoice's data once and match it within the system. Both options have the same 3-year net benefit, and both pay back within six months. Which consideration should decide between them?

- Which option recovers its one-time cost sooner
  > Both pay back within six months, so a difference of a few weeks says little, and payback ignores everything after the cost is recovered.
- Which option requires the smaller one-time outlay
  > The one-time cost is already in the 3-year net benefit, which is the same for both.
- Which option charges the lower fee each year
  > Annual fees are already in the 3-year net benefit, which is the same for both.
- [o] Which option removes the root cause, the keying
  > The module captures each invoice once and keeps the match, with its evidence, in the system of record. The bot leaves the keying in place, done by software, and adds a bot to maintain and control.

When the numbers tie, the qualitative questions decide, and the chapter's test is whether a change removes the root cause and keeps the control in the system of record. Keying data that already exists electronically is the root cause of the cost and the errors. The bot keeps the keying, merely moving it to software that reads screens and breaks when they change, and it adds a bot account and rules that need their own controls. The ERP module captures each invoice once and keeps the match and its evidence in the ERP system. Payback, one-time cost, and annual fees are already reflected in the equal net benefits and short payback periods.

</MultipleChoice>

<MultipleChoice id="q-m9qvp8">

Polar Inc.'s internal auditors apply process mining to a year of accounts payable events from the ERP system, including its log of vendor master changes. Which of these differences from the walkthrough notes leaves no trace in the ERP system's event log?

- Clerks skip the match on invoices of \$5,000 or less
  > The log would show each of these invoices posted with no match event, so conformance checking would list them.
- [o] Clerks log each invoice in a shared spreadsheet first
  > The spreadsheet sits outside the ERP system, so logging an invoice in it leaves no event in the ERP's log. Only observation found it.
- Clerks release large invoices by override without approval
  > Each release under a clerk's user ID, with no approval event by the manager, would appear in the log.
- Clerks create and change vendor records, bank accounts included
  > The ERP's change log records each vendor master change and the user who made it, so the clerks' changes would surface.

Process mining sees only what the ERP system records. Three of these differences leave events: invoices posted without a match event, releases under a clerk's user ID with no manager approval, and vendor master changes made by clerks, all of which conformance checking or a query of the change log would list across the whole year. The AP log is a spreadsheet outside the system, so nothing in the ERP's log shows it; the walkthrough found it by watching the clerk and asking what she does. That is why mining complements a walkthrough rather than replacing it.

</MultipleChoice>

<MultipleChoice id="q-nbz98u">

Polar Inc.'s walkthrough notes say that each Thursday a treasury analyst exports the ERP system's payment file to a shared folder and uploads it to the bank portal, where the treasurer approves the batch. No one compares the batch in the portal with the ERP's payment proposal. Which control best addresses the risk that a payment is added, or an amount changed, after the file leaves the ERP system?

- [o] Agreeing the batch's count and total to the ERP proposal
  > The comparison ties what the bank will pay back to what the ERP proposed, so a payment added or an amount changed in the folder would show as a difference before the treasurer approves.
- Having the treasurer also approve each invoice in the ERP
  > Invoice approval happens before the payment file exists, so it cannot detect a change made to the file afterward.
- Having a second analyst upload the file each week
  > A second person moving the same file compares nothing, so an altered file would be uploaded just the same.
- Reconciling the AP subledger to the ledger each month
  > Both ledgers record the payments the ERP proposed, so they would still agree with each other after the file was altered.

Between the ERP export and the bank upload, the payment file sits in a shared folder, where a payment could be added or an amount changed. The treasurer's approval in the portal would then approve the altered batch, because nothing ties it back to what the ERP proposed. Agreeing the batch's record count and total to the ERP's payment proposal before approval closes that gap. The case also recommends restricting the folder, or sending the file from the ERP to the bank over a secured connection, which removes the exposure altogether; a bank account number changed in the file with no change in amount would need those stronger measures, since the count and total would still agree.

</MultipleChoice>

<MultipleChoice id="q-9ydm6w">

In Polar Inc.'s improved process, the ERP system captures all 1,500 invoices a month, a clerk spends 1 minute checking each invoice's captured data, and the clerk spends 6 minutes on each invoice that fails the automatic match. At an 85% match rate, the work takes 47.5 hours a month. If better purchase order data raised the match rate to 95%, how many clerk hours a month would the process take?

- 7.5 hours
  > This counts only the 75 exceptions. The clerk still checks the captured data on all 1,500 invoices.
- 15.0 hours
  > This is the reduction from 47.5 hours, not the hours that remain.
- 25.0 hours
  > This counts only the checking of captured data and leaves out the 75 invoices that still fail the match.
- [o] 32.5 hours
  > Checking 1,500 invoices at 1 minute each takes 25 hours, and 75 exceptions at 6 minutes each take 7.5 hours, for 32.5 hours a month.

The clerk's time has two parts. Checking captured data takes 1,500 × 1 minute = 25 hours a month, whatever the match rate. Exceptions depend on it: at 95%, 5% of 1,500 = 75 invoices fail the match, and 75 × 6 minutes = 7.5 hours. The total is 32.5 hours, down from 47.5 hours at 85% (225 exceptions, 22.5 hours). Improving the purchase order data upstream so that fewer invoices fail is the same root-cause fix that a rework loop calls for.

</MultipleChoice>
