---
uid: isc-enterprise-and-accounting-information-systems
---

# Enterprise and Accounting Information Systems

A sale at a modern company does not get typed into a journal. Someone enters an order, and the system takes it from there: it checks credit, reserves inventory, triggers shipping, creates an invoice, and posts revenue, receivables, and cost of goods sold to the general ledger. The systems that do this work are **enterprise resource planning (ERP) systems** and **accounting information systems (AIS)**. Because so much of the accounting happens inside them, a CPA has to understand how they are built, what other systems feed them, and which controls keep their processing complete and accurate.

This chapter describes ERP systems and the business processes an AIS supports, then the other systems that exchange data with them, including electronic data interchange and blockchain. It then covers controls over processing integrity, summarizes how an actual process is reconciled to its documentation (taught in full in [Business Process Models](../data-management/business-process-models.md)), and describes ways to improve an AIS. The exam tests this topic at all three skill levels ISC uses, from summarizing what these systems do up to detecting processing integrity deficiencies in a SOC 2® engagement.

---

## Enterprise Resource Planning (ERP) Systems {/* #enterprise-resource-planning-erp-systems */}

An **ERP system** is an integrated software platform that runs an organization's core business processes from one shared database. Instead of separate programs for finance, purchasing, sales, and human resources, each with its own copy of the data, the ERP system's modules all read from and write to the same records.

| Module | Business Functions |
|---|---|
| **Financial accounting** | General ledger, accounts payable, accounts receivable, fixed assets, financial reporting |
| **Management accounting** | Cost centers, profit centers, product costing |
| **Human resources** | Payroll, benefits, time tracking |
| **Procurement** | Requisitions, purchase orders, vendor management, receiving |
| **Sales and distribution** | Sales orders, pricing, shipping, billing, customer records |
| **Production planning** | Bills of materials, production scheduling, capacity planning |
| **Treasury** | Cash management, bank reconciliation, investments |

The value of an ERP system is **integration**: one entry updates every module it touches.

```mermaid
graph LR
    A["Sales Order<br/>(Sales Module)"] --> B["Invoice<br/>(AR Module)"]
    B --> C["Revenue Entry<br/>(GL Module)"]
    A --> D["Inventory Reduction<br/>(Inventory Module)"]
    D --> E["COGS Entry<br/>(GL Module)"]
```

**Example:** When **Polar Inc.** enters a sales order, its ERP system creates the receivable, reduces inventory, records cost of goods sold, and posts the related journal entries, all from that one entry. Nobody re-keys the data, so transcription errors disappear and the ledger is current.

Integration cuts both ways, though. If the sales module lets a clerk override prices without approval, the wrong price flows automatically into revenue, receivables, and margin reports. When you evaluate an ERP system, follow a control weakness downstream to every module it feeds.

<MultipleChoice>

Bear Co. used to run separate sales, inventory, and general ledger programs, and each night a clerk rekeyed the day's sales totals from the sales program into the general ledger. Bear has replaced them with an ERP system whose modules share one database and post entries as transactions are entered. A sales clerk now overrides a product's price without approval and enters a sales order at 40% below the approved list price. What is the most likely effect of the error under the ERP system?

- A general ledger clerk will catch it while rekeying the day's sales
  > The ERP system removed the rekeying step. No one reenters the sale, so no one sees it a second time.
- It will stay in the sales module until a month-end posting run
  > The ERP modules share one database and post entries as transactions are entered, so the sale does not wait for a batch run.
- [o] It will flow at once into receivables, revenue, and margin reports
  > One entry updates every module it touches, so the wrong price moves straight into the invoice, the receivable, revenue, and margin reporting.
- It will affect only the sales module's own copy of the price list
  > ERP modules do not keep their own copies of the data. They all read from and write to the same records.

Integration is the strength of an ERP system: one entry updates every module it touches, removes rekeying errors, and keeps the ledger current. It is also the risk. A weak input control in one module, such as a price override with no approval, sends the error automatically to every module the transaction feeds. That is why a control weakness in an ERP system is followed downstream, and why controls at the point of entry matter so much.

</MultipleChoice>

---

## Accounting Information Systems (AIS) {/* #accounting-information-systems-ais */}

An **accounting information system (AIS)** is the part of an organization's information system that collects, records, stores, and processes financial data to produce information for decision makers. An AIS may be a set of modules within an ERP system or a standalone application. The blueprint lists the key business processes an AIS supports:

| Business Process | Key Activities | Key Documents and Records |
|---|---|---|
| **Sales** | Order entry, credit approval, shipping, billing | Sales orders, shipping documents, invoices |
| **Cash collections** | Receiving and depositing payments, applying cash to receivables | Remittance advices, deposit records, bank statements |
| **Purchasing** | Requisitioning, selecting vendors, issuing purchase orders, receiving | Requisitions, purchase orders, receiving reports |
| **Disbursements** | Matching invoices, authorizing and making payments | Vendor invoices, payment vouchers, checks and electronic payments |
| **Human resources and payroll** | Hiring, time tracking, payroll processing, withholding | Personnel files, timesheets, payroll registers |
| **Production** | Work orders, material issues, labor tracking, cost allocation | Work orders, material requisitions, production reports |
| **Treasury** | Cash forecasting, investments, borrowing | Cash projections, bank and broker statements |
| **Fixed assets** | Acquisition, depreciation, impairment, disposal | Asset register, depreciation schedules |
| **General ledger and reporting** | Journal entries, trial balance, financial statements | Journal entries, trial balance, financial statements |

<MultipleChoice>

At Kodiak Corp., a buyer issues a purchase order after a department's requisition is approved, and the receiving dock prepares a receiving report when the goods arrive. When the vendor's invoice comes in, an accounts payable clerk compares it with the purchase order and the receiving report, and the system schedules payment only for invoices that agree. In which AIS business process does the clerk's comparison take place?

- Purchasing
  > Purchasing covers requisitioning, selecting vendors, issuing purchase orders, and receiving. It produces the purchase order and the receiving report, but the match against the invoice comes later.
- Cash collections
  > Cash collections covers receiving customers' payments and applying them to receivables. Kodiak is paying a vendor, not collecting from a customer.
- [o] Disbursements
  > Disbursements covers matching vendor invoices with purchase orders and receiving reports, and authorizing and making payments. The comparison decides whether Kodiak pays.
- General ledger and reporting
  > The general ledger process records journal entries and prepares the trial balance and financial statements. The invoice match happens before any payment is recorded.

The purchase-to-pay cycle spans two AIS business processes. Purchasing ends when the goods are received, with the requisition, the purchase order, and the receiving report as its records. Disbursements begins with the vendor's invoice: the three-way match of invoice, purchase order, and receiving report, then the authorization and payment. The facts about the buyer and the receiving dock describe purchasing, but the comparison the question asks about is the first control in disbursements.

</MultipleChoice>

<MultipleChoice>

At Panda Industries, the warehouse releases raw materials to the factory floor only against a material requisition that cites an open work order, and the hours of factory workers are charged to the same work order. A separate buying department issues purchase orders to vendors when stock runs low. In which AIS business process does the release of materials to the factory floor take place?

- Purchasing
  > Purchasing covers buying from vendors: purchase requisitions, purchase orders, and receiving. A material requisition asks the warehouse for goods Panda already owns, not a vendor.
- [o] Production
  > Production covers work orders, material issues, labor tracking, and cost allocation, and its documents include work orders and material requisitions. Issuing materials against a work order is a production activity.
- Sales
  > Sales covers order entry, credit approval, shipping, and billing to customers. The materials leave the warehouse for Panda's own factory, not for a customer.
- Human resources and payroll
  > Payroll covers timesheets and paying employees. The labor hours charged to the work order are a cost-tracking fact, and the question asks about the release of materials.

Each AIS business process has its own activities and documents. A material requisition is an internal request that moves materials from the warehouse into work in process against a work order, so it belongs to production, along with labor tracking and cost allocation. Buying from vendors, with its purchase requisitions and purchase orders, is purchasing, and shipping to customers is sales. The buying department in the facts is part of purchasing, but it plays no part in releasing materials to the factory.

</MultipleChoice>

---

## Systems That Interact with ERP and AIS {/* #systems-that-interact-with-erp-and-ais */}

An ERP system rarely works alone. It receives orders from e-commerce sites, sends payment files to banks, exchanges documents with customers and suppliers, sends data to payroll providers and data warehouses, and in some industries reads from or writes to a blockchain. The blueprint asks you to **recognize** these other systems, and it names two: electronic data interchange and blockchain.

Every one of these connections is an **interface**, and interfaces are control points. Data must arrive complete, accurate, and authorized, and it must not be duplicated or lost on the way. Typical interface controls include record counts and control totals compared on both sides, edit checks on incoming data, error queues that someone reviews, and reconciliations between the two systems.

<MultipleChoice>

Bear Co.'s e-commerce site sends each web order to its ERP system through an interface. Orders that fail the ERP system's edit checks, such as an order with an unknown product code or a missing shipping address, are held in an error queue for a clerk to correct and resubmit. The interface encrypts each order in transit. The clerk who worked the queue left, and for three weeks nobody reviewed it, while 140 orders built up there. What is the most likely effect?

- Invalid orders post to revenue and receivables uncorrected
  > The edit checks keep a rejected order out of the ERP system. It sits in the queue and posts nothing until someone corrects and resubmits it.
- Orders already filled are processed a second time
  > Duplicate processing comes from an order sent or entered twice. An unreviewed queue holds orders back rather than repeating them.
- [o] Customer orders go unfilled and unbilled
  > Many orders in the queue are real orders with fixable errors. Until someone corrects and resubmits them, they never reach the ERP system, so they are not shipped, invoiced, or recorded.
- Order details are altered on the way to the ERP system
  > Alteration in transit is a different interface risk, addressed here by encryption. The queued orders arrived intact but failed the edit checks.

An interface must deliver data complete, accurate, and authorized, without losing or duplicating it. Edit checks protect accuracy and validity by stopping bad records at the interface, but the records they stop are not discarded: they wait in an error queue. The queue is a control only if someone reviews it. Left alone, it becomes a place where transactions disappear, so completeness fails: Bear's customers do not get their goods, and Bear does not record the sales or receivables.

</MultipleChoice>

### Electronic Data Interchange (EDI) {/* #electronic-data-interchange-edi */}

**Electronic data interchange (EDI)** is the computer-to-computer exchange of business documents, such as purchase orders, invoices, shipping notices, and payment remittances, between trading partners in a standard format. Because the format is standard, the receiving system can process the document without anyone re-entering it. Partners connect directly over the internet or through a third-party network provider called a **value-added network (VAN)**, which receives, stores, and forwards each partner's documents.

EDI speeds up the order-to-cash (selling and collecting) and purchase-to-pay (buying and paying) cycles and removes keying errors. It also removes the paper trail and lets transactions flow with little human review, so the risks are unauthorized or fictitious transactions, transmission errors, and duplicate processing. Common controls are a **trading partner agreement** that sets out each party's responsibilities, authentication of each partner, encryption in transit, acknowledgments confirming each transmission was received, edit checks on incoming documents, and logs of all transactions sent and received.

**Example:** **Polar Inc.** sends purchase orders to **Bear Co.** by EDI, and each order automatically becomes a sales order in Bear Co.'s ERP system. Bear Co.'s system checks every incoming order against its customer master file and approved price list, sends Polar Inc. an acknowledgment, and compares the day's count of orders received with the count Polar Inc. reports sending.

<MultipleChoice>

Bear Co. receives customer purchase orders by EDI through a value-added network, and each order becomes a sales order in its ERP system without being rekeyed. Bear's controller is concerned that an order could be lost between a customer's system and the ERP system without anyone noticing. Which control would best detect a lost order?

- Encrypting each transmission between Bear and its trading partners
  > Encryption protects an order's confidentiality in transit. It does nothing to reveal an order that never arrives.
- [o] Comparing the daily count of orders received with the count customers sent
  > A lost order makes the count Bear received fall short of the count the customer sent, so comparing the two detects it. Acknowledgments of each transmission serve the same purpose.
- Checking each incoming order against the customer master file and approved price list
  > This validity check catches orders from unknown customers or at unapproved prices. It works only on orders that arrive, so it cannot detect one that was lost.
- Signing a trading partner agreement that sets out each party's duties
  > The agreement assigns responsibilities, which supports the other controls, but it does not detect any particular lost transmission.

EDI removes the rekeying and the paper trail, so the controls must be built into the exchange itself. Completeness of transmission is shown by comparing what was sent with what was received: record counts or control totals agreed between the partners, and acknowledgments confirming that each transmission arrived. Encryption addresses confidentiality and tampering in transit, validity and edit checks address the orders that do arrive, and the trading partner agreement assigns responsibilities. Only the count comparison would reveal an order that never arrived.

</MultipleChoice>

<MultipleChoice>

Polar Inc. sends purchase orders to Bear Co. by EDI through a value-added network, and each order becomes a sales order in Bear's ERP system. Bear checks each incoming order against its customer master file and approved price list. An outsider who has gained access to the network begins sending Bear orders formatted as if they came from Polar, using Polar's customer number and products on the approved price list. Which control would best prevent Bear from accepting these orders?

- [o] Authenticating each trading partner that sends documents
  > Authentication confirms that a document really comes from the partner it claims to come from, so orders from the outsider are rejected before they become sales orders.
- Checking each order against the customer master file and price list
  > Bear already performs this validity check, and the fictitious orders pass it because they carry Polar's real customer number and approved products and prices.
- Encrypting each transmission between Bear and its trading partners
  > Encryption keeps documents confidential and protects them from tampering in transit. It does not establish who sent a document.
- Logging every document Bear sends and receives
  > A log records the fictitious orders along with the real ones. It helps later investigation but does not stop Bear from accepting them.

EDI lets orders flow into the ERP system with little human review, so the risk of unauthorized or fictitious transactions must be met by controls built into the exchange. A validity check confirms that the details on a document are acceptable, but an impostor can copy valid details. Only authentication of the sending partner addresses who sent the document. Encryption protects documents in transit, and logs and acknowledgments help detect problems afterward, but none of them keeps an impostor's orders out.

</MultipleChoice>

### Blockchain {/* #blockchain */}

A **blockchain** is a ledger that is shared across a network of participants (called nodes) instead of being held by one party. New transactions are grouped into blocks. Each block carries a cryptographic hash (a digital fingerprint) of the block before it, so changing an old record would break the chain and be obvious to everyone. The participants follow a **consensus mechanism**, a set of rules for agreeing which new blocks are valid. Public blockchains let anyone participate; private or permissioned blockchains limit participation to approved members. Many blockchains also run **smart contracts**, programs that execute automatically when specified conditions are met, such as releasing a payment when a shipment is recorded.

For the exam, see blockchain as one more system that exchanges data with the ERP and accounting systems. A company might track inventory across its supply chain on a shared blockchain, settle payments on one, or hold digital assets recorded on one. The ERP system receives data from the blockchain, or sends data to it, through an interface. The blockchain does not replace the company's own books. The entity still records its transactions in its general ledger, and the same interface questions apply: is the data coming from the blockchain complete and accurate, does it reconcile to the ledger, and who controls the private keys that authorize transactions?

:::note[Removed for 2027]

The 2026 Blueprint also asked candidates to explain how the COSO internal control framework can be used to evaluate blockchain risks in financial reporting, based on COSO's *Blockchain and Internal Control: The COSO Perspective*. The 2027 Blueprint removed both that task and the publication, and the last ISC window under the 2026 Blueprint closed on October 31, 2026. If older review materials walk you through applying the five COSO components to blockchain, you can skip that material. What remains is recognizing blockchain as a system that exchanges data with the ERP system, and the interface questions above.

:::

<MultipleChoice>

Polar Inc. and its suppliers record each shipment of raw materials on a permissioned blockchain that only approved members can join. Each night, Polar's ERP system imports the day's shipment records through an interface and updates inventory. Polar's controller says that because every block carries a hash of the block before it, the imported data needs no further controls. Which is the best reply to the controller?

- Permissioned blockchains need interface controls, but public blockchains do not
  > Whether a blockchain is public or permissioned changes who may take part, not whether the data crossing an interface is complete and accurate. Both need interface controls.
- The blockchain replaces Polar's inventory records, so reconciliation is unnecessary
  > The blockchain does not replace Polar's own books. Polar still records inventory in its ledger and should reconcile it with the blockchain.
- Consensus among the nodes confirms that each recorded shipment actually occurred
  > The consensus mechanism checks that a new block follows the network's rules. It cannot confirm that a shipment entered by a member really happened as recorded.
- [o] Hashing reveals later tampering, not whether a record was accurate when entered
  > The hash links make a change to an old block obvious, but a shipment recorded wrongly in the first place stays wrong, and the import can still drop or duplicate records.

A blockchain is good at showing that its records have not been altered since they were added. It does not make those records accurate, and it does nothing for the interface that carries them into the ERP system. Polar still needs the usual interface controls (record counts or control totals compared on both sides, edit checks, and an error queue someone reviews), a reconciliation of the imported data with its ledger, and control over the private keys that authorize its own transactions.

</MultipleChoice>

---

## Controls Over Processing Integrity {/* #controls-over-processing-integrity */}

**Processing integrity** means that system processing is complete, valid, accurate, timely, and authorized to meet the entity's objectives. It is one of the five Trust Services categories, so it can be the subject of a SOC 2® engagement as well as an everyday control concern.

Processing controls are usually grouped by where they act:

| Control Type | Purpose | Examples |
|---|---|---|
| **Input controls** | Make sure data entered is complete, accurate, and authorized | Validation checks, required fields, approvals, batch totals |
| **Processing controls** | Make sure data is processed correctly and completely | Run-to-run totals, sequence checks, limit and reasonableness checks |
| **Output controls** | Make sure output is complete, accurate, and reaches only authorized recipients | Reconciling output to input, distribution lists, output logs |

Input validation deserves special attention because errors are cheapest to stop at the point of entry:

| Control | What It Does | Example |
|---|---|---|
| **Validity check** | Compares the entry with a list of valid values | The customer ID must exist in the customer master file |
| **Range (limit) check** | Confirms a value falls within set bounds | An hourly wage must be between \$7.25 and \$500.00 |
| **Completeness check** | Confirms required fields are filled in | An invoice cannot be saved without a purchase order number |
| **Check digit** | Uses a formula to catch mistyped identification numbers | Validates the last digit of a bank routing number |
| **Batch totals** | Compares control totals (record counts, dollar totals, hash totals) before and after processing | The total of invoices entered must equal the batch control total |
| **Duplicate check** | Rejects a transaction already entered | The system refuses a second payment of the same invoice number |

A **hash total** is the sum of a field that has no meaning as a total, such as vendor or employee numbers. Nobody uses the figure itself; it exists only so that a record added, dropped, or altered between two points changes the total and shows up.

<MultipleChoice>

Panda Industries' production department sends a batch of 60 job time tickets to the payroll office with a control slip showing the sum of the 60 employee numbers on the tickets. After the tickets are keyed, the payroll system adds up the employee numbers entered and compares the result with the control slip. Which control is this?

- Check digit
  > A check digit is computed by formula from the other digits of a single identification number, and it catches that number being mistyped at entry. It is not a total of a batch.
- Record count
  > A record count compares the number of documents, 60 here. The slip shows the sum of the employee numbers, and a count alone would miss a ticket keyed under the wrong employee number.
- Dollar total
  > A dollar (financial) total adds a field that has meaning as a total, such as hours or gross pay. Employee numbers mean nothing when added together.
- [o] Hash total
  > A hash total sums a field that has no meaning as a total, such as employee numbers, so that a ticket added, dropped, or keyed under a different employee number changes the total.

Batch totals compare a control figure prepared before entry with the same figure computed after entry. A record count compares the number of items, a dollar total compares a meaningful amount such as hours or pay, and a hash total compares the sum of a field, such as employee numbers, that no one uses as a total. The control slip here holds the sum of the employee numbers, so the control is a hash total. It would catch a ticket charged to the wrong employee, which neither a record count nor a total of hours would reveal.

</MultipleChoice>

<MultipleChoice>

Grizzly Inc. received a vendor's invoice by mail and, a week later, the same invoice as an emailed PDF. Two different clerks entered the copies, each with the same vendor number, invoice number, and amount, and the accounts payable system paid the invoice twice. The vendor number is in the vendor master file, the amount is within the limit set for that vendor, and every required field was filled in. Which input control would have prevented the second payment?

- Validity check
  > A validity check compares an entry with a list of valid values, such as the vendor master file. The vendor number was valid both times.
- [o] Duplicate check
  > A duplicate check rejects a transaction already entered, such as a second invoice with the same vendor and invoice number, which is exactly what was paid twice.
- Range check
  > A range or limit check confirms that a value falls within set bounds. The amount was within the vendor's limit both times.
- Completeness check
  > A completeness check confirms that required fields are filled in. Both entries were complete.

Each input validation control catches a different kind of error. The second entry here was valid, within range, and complete, so validity, range, and completeness checks all pass it. What made it wrong is that it repeated a transaction already recorded, and only a duplicate check, which compares a new invoice's vendor and invoice number with those already entered, would stop it.

</MultipleChoice>

### Processing Integrity in a SOC 2® Engagement {/* #processing-integrity-in-a-soc-2-engagement */}

In a SOC 2® engagement that includes processing integrity, the service auditor evaluates the service organization's controls against five additional criteria, on top of the common criteria that apply to every SOC 2® engagement:

| Criterion | In Plain English |
|---|---|
| **PI1.1** | The entity defines and communicates what it processes: data definitions and product and service specifications |
| **PI1.2** | Controls over inputs make them complete and accurate |
| **PI1.3** | Controls over processing produce the intended results |
| **PI1.4** | Output is delivered completely, accurately, and on time, in line with specifications |
| **PI1.5** | Inputs, items in processing, and outputs are stored completely and accurately |

The input, processing, and output controls above are the controls a service auditor maps to these criteria. Each finding is either a **design deficiency** (a needed control is missing, or would not meet the criterion even if performed perfectly, such as a data feed with no reconciliation at all) or an **operating deviation** (a suitably designed control that was not performed as designed, such as an unreconciled batch released without review). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell the two apart and how a finding reaches the report, and its [processing integrity case](../soc-engagements/evaluating-soc-2-controls.md#case-1-processing-integrity) follows a bank feed import check that could not detect files that never arrived.

<MultipleChoice>

Honeycomb & Hollow LLP is performing a SOC 2® Type 2 engagement on Kingfisher Industries' claims processing system, with processing integrity in scope. Which of the following findings is a design deficiency rather than an operating deviation?

- [o] Claims received through the client portal are posted with no comparison of counts received and posted
  > No control addresses the risk that a claim received is never posted, so processing could be incomplete even if every existing control were performed perfectly. A missing control is a design deficiency.
- A supervisor released 3 of 40 sampled batches without reviewing their batch totals against the control report
  > The batch total review is a suitably designed control that was not performed for 3 batches. A designed control that is skipped is an operating deviation.
- An input edit check on claim amounts was switched off for two days during an upgrade, against company policy
  > The edit check is suitably designed, and policy required it to stay on. Switching it off for two days is a failure to operate as designed, an operating deviation.
- A reviewer signed off on a weekly exception report without investigating 4 of the items listed on the report
  > The exception review is a suitably designed control. Signing off without following up the listed items means it was not performed as designed, an operating deviation.

Each SOC 2® finding is either a design deficiency, where a needed control is missing or would not meet the criterion even if performed perfectly, or an operating deviation, where a suitably designed control was not performed as designed. Three of the findings describe controls that exist and are suitable but were skipped, switched off, or done carelessly. Only the portal finding describes a risk that no control addresses: nothing would show that every claim received was posted, which the processing integrity criteria over complete inputs and processing (PI1.2 and PI1.3) require. The service auditor treats it as a design deficiency whether or not any claim was actually lost.

</MultipleChoice>

<MultipleChoice>

Kingfisher Industries runs a payroll processing service for client companies. It gives every client a document setting out the file layout and field definitions that client payroll files must follow, the deadlines for each pay period, and the specifications of the payroll registers it returns. Kingfisher updates the document whenever the service changes. In a SOC 2® engagement with processing integrity in scope, which criterion does this control most directly address?

- [o] PI1.1, which covers defining and communicating processing specifications
  > PI1.1 asks the entity to define and communicate what it processes: data definitions and product and service specifications. Kingfisher's document does exactly that.
- PI1.2, which covers controls over the completeness and accuracy of inputs
  > The document tells clients how inputs must look, but PI1.2 is met by controls that check the inputs received, such as edit checks and batch totals.
- PI1.4, which covers delivering output completely, accurately, and on time
  > The document describes the registers Kingfisher returns, but PI1.4 is met by controls over the output itself, such as reconciling it to input before delivery.
- PI1.5, which covers storing inputs and outputs completely and accurately
  > PI1.5 concerns how inputs, items in processing, and outputs are stored. Publishing specifications to clients is not a storage control.

The processing integrity criteria follow the flow of data. PI1.1 comes first: the entity defines what it processes and communicates the data definitions and service specifications to the people who rely on them. PI1.2 through PI1.4 then cover controls over inputs, processing, and outputs, and PI1.5 covers storage. A document that tells clients how to format their files and what reports they will get is a PI1.1 control, even though it mentions inputs and outputs, because it defines the specifications rather than checking data against them.

</MultipleChoice>

---

## Reconciling Actual Processes to Documented Procedures {/* #reconciling-actual-processes-to-documented-procedures */}

Organizations document their processes as **flowcharts**, **business process diagrams** (often in the standard Business Process Model and Notation, BPMN), and **narratives** that describe the steps, controls, and people in words, and the blueprint asks you to reconcile what actually happens in a key process to what that documentation says. The tool is a **walkthrough**: trace a transaction from initiation through processing, recording, and reporting, and compare each observed step, document, person, and tool with the documentation. Each difference is then sorted as out-of-date documentation, an inefficient step, a control missing from the design, or a documented control that was not performed (a deviation), and a walkthrough shows only that a control is implemented, not that it operated throughout a period. The [Business Process Models](../data-management/business-process-models.md#reconciling-the-observed-process-to-the-documented-process) chapter explains the method and works a full purchase-to-pay case.

<MultipleChoice>

In a walkthrough of Bear Co.'s purchasing process, the auditor compares each step with Bear's narrative. The narrative says the receiving clerk signs a paper receiving report for every delivery. The auditor observes that the clerk instead scans each packing slip into the ERP system, which records the quantity received, the clerk's user ID, and the time, and will not release payment until the receipt is recorded. The electronic record serves the same purpose as the signed report. How should the auditor classify this difference?

- [o] Out-of-date documentation
  > The control still operates, in electronic form, and does what the signed report did. The narrative simply has not caught up with the process and should be updated.
- An inefficient step
  > An inefficient step adds work without adding control. The electronic receipt replaced a manual step and still controls payment.
- A control missing from the design
  > Nothing is missing: the electronic receipt records who received the goods and blocks payment until it is entered, so the design still has the control.
- A deviation from a documented control
  > A deviation is a documented control that was not performed. Here the receiving control was performed, just in a different form than the narrative describes.

A walkthrough compares the observed process with the documentation, and each difference is sorted by what it means. When the process has changed but still achieves the same control, the documentation is out of date and should be revised. A deviation means a control was not performed, a design gap means a needed control does not exist, and an inefficient step is work that adds no control. The auditor would also note that the walkthrough shows the electronic control is implemented, not that it operated all year.

</MultipleChoice>

<MultipleChoice>

In a walkthrough of Kodiak Corp.'s sales process, the auditor traces an order from a new customer from order entry through shipping and billing. Each step, document, and person matches Kodiak's flowchart. Neither the flowchart nor the process includes any check of a new customer's credit before goods ship, and the order traced was shipped on open account to a customer with no credit history. How should the auditor classify this finding?

- Out-of-date documentation
  > Documentation is out of date when the process has changed but the flowchart has not. Here the flowchart and the process agree step for step.
- An inefficient step
  > An inefficient step is work that adds no control. The finding is not an extra step but a step that does not exist.
- A deviation from a documented control
  > A deviation is a documented control that was not performed. No credit check is documented, so none was skipped.
- [o] A control missing from the design
  > Neither the documentation nor the process addresses the risk of shipping to customers who cannot pay, so the design lacks a needed control.

A walkthrough sorts each finding by what it means. When the process and its documentation agree but neither includes a control the risks call for, the gap is in the design: performing the documented steps perfectly would still let goods ship to customers who cannot pay. A deviation needs a documented control that was skipped, out-of-date documentation needs a process that has moved away from its flowchart, and an inefficient step is work that adds nothing. Kodiak should add a credit check for new customers before shipment.

</MultipleChoice>

---

## Improving the Performance of an AIS {/* #improving-the-performance-of-an-ais */}

The blueprint also asks you to determine changes that would improve how an AIS performs. Three are named.

**Robotic process automation (RPA)** uses software "bots" to perform repetitive, rule-based tasks that people used to do by hand: matching invoices to purchase orders and receiving reports, comparing bank transactions to the ledger, posting recurring journal entries, or compiling standard reports. Bots work quickly, around the clock, and consistently, and they log what they do. The catch is that a bot automates whatever process it is given, flaws included. Bots also break when the systems they read from change, and each bot needs its own credentials, which should carry only the access the task requires. So RPA needs controls of its own: change management over the bot's logic, monitoring of its output, and least-privilege access.

**Example:** **Grizzly Inc.**'s accounts payable clerks match 2,000 vendor invoices a month to purchase orders and receiving reports by hand, at about 6 minutes each, or 200 hours a month. The work follows fixed rules and draws on stable systems, so it suits RPA. A bot matches the invoices that agree and routes the rest to a clerk. If 90% match automatically, the clerks review only 200 exceptions a month, about 20 hours of work. Grizzly Inc. should also add the bot's own controls: approval and testing of its matching rules, a clerk who works the exception queue every day, and a bot account that can match invoices but cannot approve payments.

**Outsourcing** moves a process, such as payroll or IT hosting, to a service organization. It can lower costs and bring in specialized skills, but the entity keeps responsibility for the process. It will need the provider's SOC report to understand the provider's controls, and it must perform the complementary user entity controls the report assumes.

**System changes** such as upgrading or replacing an AIS can improve integration and automate controls. They also bring conversion risk, which the [Change Management](./change-management.md) chapter covers.

Often the cheapest improvement is none of these: removing a step that adds nothing, or turning on features the ERP system already has, such as automatic matching and workflow approval. The [Polar Inc. case](../data-management/business-process-models.md#case-polar-inc-purchase-to-pay) in Business Process Models compares RPA, ERP configuration, and outsourcing for an accounts payable process, with their costs and the controls each needs.

<MultipleChoice>

Bear Co. is considering robotic process automation (RPA) for several accounting tasks. Which task is the best candidate for a software bot?

- Estimating the allowance for credit losses on overdue customer accounts
  > The estimate requires judgment about each customer's ability to pay. A bot follows fixed rules and cannot make that judgment.
- Negotiating payment terms with new suppliers by email
  > Negotiation is judgmental and differs from supplier to supplier, so there are no fixed rules for a bot to follow.
- [o] Matching 3,000 monthly vendor invoices to purchase orders and receipts
  > This is high-volume, repetitive work that follows fixed rules and draws on stable data, which suits RPA. The bot can route the invoices that do not match to a clerk.
- Pulling data from a legacy billing system scheduled for replacement next month
  > A bot reads screens and files the way a person does, so it breaks when the system it reads from changes. Building one for a system about to be replaced wastes the effort.

RPA suits tasks that are repetitive, high in volume, rule-based, and drawn from stable systems, such as matching invoices to purchase orders and receiving reports. It does not suit judgment (estimates and negotiations) or systems that are about to change. Even for a good candidate, Bear would need the bot's own controls: approval and testing of its matching rules under change management, a bot account with only the access the task requires, and someone who monitors its output and works its exceptions every day.

</MultipleChoice>

<MultipleChoice>

Polar Inc. outsources payroll processing to Kingfisher Industries to cut costs. Kingfisher's SOC 1® Type 2 report says that its controls achieve their objectives only if user entities review the change reports Kingfisher sends them each pay period, which list every change to pay rates and bank accounts. Polar's payroll manager has never reviewed the reports, reasoning that outsourcing moved responsibility for payroll controls to Kingfisher. Which statement is correct?

- Polar has no gap, because the Type 2 report shows Kingfisher's controls operated
  > The report's conclusions assume that user entities perform the controls it lists. Kingfisher's controls operating does not cover a review that only Polar can do.
- Polar has no gap, because outsourcing transferred responsibility for payroll
  > Outsourcing moves the work, not the responsibility. Polar remains responsible for its payroll and its financial reporting.
- Polar has a gap, but Kingfisher must close it by reviewing the reports itself
  > The review is assigned to user entities because only Polar knows which pay rate and bank account changes it authorized. Kingfisher cannot do it for Polar.
- [o] Polar has a gap, because it must perform the user controls the report assumes
  > The report lists the review as a complementary user entity control. Until Polar performs it, unauthorized changes to its payroll could go unnoticed.

Outsourcing can lower cost and bring in specialized skills, but the entity keeps responsibility for the outsourced process. It relies on the provider's SOC report to understand the provider's controls, and the report's conclusions hold only if the user entity performs the complementary user entity controls it lists. Polar should start reviewing the change reports each pay period, and its auditor would treat the missing review as a deficiency in Polar's own controls.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| ERP systems | One integrated database across business functions; a weakness in one module flows into others |
| AIS business processes | Sales, collections, purchasing, disbursements, payroll, production, treasury, fixed assets, and reporting |
| Interacting systems | EDI, blockchain, banks, e-commerce, and other systems connect through interfaces that need completeness and accuracy controls |
| Processing integrity | Input, processing, and output controls; in SOC 2®, criteria PI1.1-PI1.5 |
| Design vs. operation | A design deficiency fails even if performed perfectly; an operating deviation is a good control not performed as designed; see [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) |
| Walkthroughs | Trace a transaction, compare each step with the documentation, and classify the differences; see [Business Process Models](../data-management/business-process-models.md) |
| Improving an AIS | RPA, outsourcing, and system changes, each with its own control needs |

---

## Practice Questions {/* #practice-questions */}

1. **Bear Co.**'s ERP system accepted a sales order for a product that had been discontinued and removed from the product master file. What input control is missing?

2. **Polar Inc.**'s flowchart for cash disbursements requires two approvals for payments over \$10,000. In a walkthrough, the auditor sees that the second approval is routinely skipped for payments to long-standing vendors. Is this a design deficiency or an operating deviation?

3. **Bear Co.** uses an RPA bot to prepare bank reconciliations. Six months after the bot goes live, the bank changes its statement format and the bot begins misclassifying transactions. Nobody notices until quarter-end. Which controls over the bot failed?

4. **Kingfisher Industries** receives customer purchase orders electronically, in a standard format, directly into its ERP system. Last month several orders were processed twice. What kind of system is sending the orders, and which controls would catch the problem?

:::tip[Answers]

1. A **validity check**. The system should confirm that the product code on the order exists in the current product master file and reject the order if it does not.

2. An **operating deviation**. The documented control (two approvals over \$10,000) is suitably designed, but it is not being performed consistently.

3. **Change management and monitoring.** Changes to the systems a bot depends on should trigger review and testing of the bot, and someone should monitor the bot's output so errors are caught quickly.

4. The orders arrive through **electronic data interchange (EDI)**. A duplicate check on incoming documents (for example, rejecting a second order with the same customer purchase order number), together with comparing daily counts of orders received with the counts the customer reports sending, would catch the duplicates.

:::
